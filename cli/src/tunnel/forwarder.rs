//! HTTP request forwarder - forwards webhook requests to local server

use anyhow::{Context, Result};
use std::collections::HashMap;
use std::time::{Duration, Instant};

use super::message::ServerRequestData;
use super::target::request_url;

/// Result of forwarding a request to the local server
#[derive(Debug)]
pub struct ForwardResult {
    /// HTTP status code
    pub status: u16,
    /// Response headers
    pub headers: HashMap<String, String>,
    /// Response body
    pub body: Vec<u8>,
    /// Time taken for the request
    pub duration: Duration,
}

/// Forward a webhook request to the local server
pub async fn forward_request(
    client: &reqwest::Client,
    target_url: &str,
    request: &ServerRequestData,
) -> Result<ForwardResult> {
    let start = Instant::now();

    let url = request_url(target_url, &request.path, request.query.as_deref())?;

    // Decode the body
    let body = base64::Engine::decode(&base64::engine::general_purpose::STANDARD, &request.body)
        .context("Failed to decode request body")?;

    // Build the request
    let method = request
        .method
        .parse::<reqwest::Method>()
        .unwrap_or(reqwest::Method::POST);

    let mut req_builder = client.request(method, url);

    // Add headers
    for (name, value) in &request.headers {
        // Skip hop-by-hop headers
        if !is_hop_by_hop_header(name) {
            req_builder = req_builder.header(name, value);
        }
    }

    // Send request
    let response = req_builder
        .body(body)
        .send()
        .await
        .context("Failed to send request to local server")?;

    let status = response.status().as_u16();

    // Collect response headers
    let headers: HashMap<String, String> = response
        .headers()
        .iter()
        .filter(|(name, _)| !is_hop_by_hop_header(name.as_str()))
        .filter_map(|(name, value)| {
            value
                .to_str()
                .ok()
                .map(|v| (name.to_string(), v.to_string()))
        })
        .collect();

    // Get response body
    let body = response
        .bytes()
        .await
        .context("Failed to read response body")?
        .to_vec();

    Ok(ForwardResult {
        status,
        headers,
        body,
        duration: start.elapsed(),
    })
}

/// Check if a header is a hop-by-hop header that shouldn't be forwarded
fn is_hop_by_hop_header(name: &str) -> bool {
    let name_lower = name.to_lowercase();
    matches!(
        name_lower.as_str(),
        "connection"
            | "keep-alive"
            | "proxy-authenticate"
            | "proxy-authorization"
            | "te"
            | "trailers"
            | "transfer-encoding"
            | "upgrade"
            | "host"
    )
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::tunnel::forwarding_client;
    use tokio::io::{AsyncReadExt, AsyncWriteExt};
    use tokio::sync::mpsc;

    /// Local application stand-in: answers every request with `response` and reports each request
    /// line, so a test can tell which server was reached and on which path.
    async fn local_app(response: String) -> (u16, mpsc::UnboundedReceiver<String>) {
        let listener = tokio::net::TcpListener::bind("127.0.0.1:0")
            .await
            .expect("bind");
        let port = listener.local_addr().expect("local address").port();
        let (tx, rx) = mpsc::unbounded_channel();
        tokio::spawn(async move {
            while let Ok((mut stream, _)) = listener.accept().await {
                let mut buffer = [0u8; 4096];
                let read = stream.read(&mut buffer).await.expect("read");
                let head = String::from_utf8_lossy(&buffer[..read]).into_owned();
                let line = head.lines().next().unwrap_or_default().to_string();
                tx.send(line).expect("test is listening");
                stream.write_all(response.as_bytes()).await.expect("write");
            }
        });
        (port, rx)
    }

    fn ok() -> String {
        "HTTP/1.1 200 OK\r\ncontent-length: 0\r\nconnection: close\r\n\r\n".to_string()
    }

    fn redirect(location: &str) -> String {
        format!(
            "HTTP/1.1 307 Temporary Redirect\r\nlocation: {location}\r\ncontent-length: 0\r\nconnection: close\r\n\r\n"
        )
    }

    /// Paths the relay and the CLI must judge alike, with the leading slash the relay adds.
    fn shared_paths(key: &str) -> Vec<String> {
        let shared = include_str!("../../../relay-path-vectors.json");
        let mut parsed = serde_json::from_str::<serde_json::Value>(shared).expect("shared vectors");
        let paths = serde_json::from_value::<Vec<String>>(parsed[key].take()).expect("path list");
        assert!(!paths.is_empty());
        paths.into_iter().map(|path| format!("/{path}")).collect()
    }

    fn relayed(path: &str, query: Option<&str>) -> ServerRequestData {
        ServerRequestData {
            id: "1".to_string(),
            method: "POST".to_string(),
            path: path.to_string(),
            body: String::new(),
            headers: HashMap::new(),
            query: query.map(str::to_string),
        }
    }

    #[tokio::test]
    async fn forwards_path_and_query_under_the_target() {
        let (port, mut received) = local_app(ok()).await;
        let client = forwarding_client(false).expect("client");

        for (base, path, query, expected) in [
            ("", "/", None, "/"),
            ("", "/a/b", Some("x=1&y=2"), "/a/b?x=1&y=2"),
            ("/hooks", "/", None, "/hooks/"),
            ("/hooks/", "/stripe", None, "/hooks/stripe"),
            ("/hooks", "//twice", None, "/hooks//twice"),
            ("/hooks", "/a%20b/c d", None, "/hooks/a%20b/c%20d"),
            (
                "/hooks",
                "/v1.2/..hidden/...",
                None,
                "/hooks/v1.2/..hidden/...",
            ),
            ("/hooks", "/what?#", None, "/hooks/what%3F%23"),
            ("/hooks?key=k", "/a", None, "/hooks/a?key=k"),
            ("/hooks?key=k", "/a", Some("x=1"), "/hooks/a?key=k&x=1"),
        ] {
            let target = format!("http://127.0.0.1:{port}{base}");
            forward_request(&client, &target, &relayed(path, query))
                .await
                .expect("forwarded");
            assert_eq!(
                received.try_recv().expect("request received"),
                format!("POST {expected} HTTP/1.1"),
                "base {base:?}, path {path:?}"
            );
        }
    }

    #[tokio::test]
    async fn relayed_path_cannot_change_the_server() {
        let (port, mut received) = local_app(ok()).await;
        let (other_port, mut other_received) = local_app(ok()).await;
        let client = forwarding_client(false).expect("client");
        let target = format!("http://127.0.0.1:{port}");

        for path in [
            format!("@127.0.0.1:{other_port}/x"),
            format!(":{other_port}/x"),
            ".example.invalid/x".to_string(),
            String::new(),
        ] {
            let result = forward_request(&client, &target, &relayed(&path, None)).await;
            assert!(result.is_err(), "path {path:?} must be refused");
        }

        assert!(received.try_recv().is_err());
        assert!(other_received.try_recv().is_err());
    }

    #[tokio::test]
    async fn relayed_path_cannot_climb_above_the_target_path() {
        let (port, mut received) = local_app(ok()).await;
        let client = forwarding_client(false).expect("client");
        let target = format!("http://127.0.0.1:{port}/hooks");

        for path in shared_paths("refused") {
            let result = forward_request(&client, &target, &relayed(&path, None)).await;
            assert!(result.is_err(), "path {path:?} must be refused");
        }
        assert!(received.try_recv().is_err());

        for path in shared_paths("relayed") {
            forward_request(&client, &target, &relayed(&path, None))
                .await
                .expect("forwarded");
            let line = received.try_recv().expect("request received");
            assert!(
                line.starts_with("POST /hooks/"),
                "path {path:?} left the target path: {line}"
            );
        }
    }

    #[tokio::test]
    async fn refuses_a_target_that_is_not_http() {
        let client = forwarding_client(false).expect("client");
        let error = forward_request(&client, "localhost:3000", &relayed("/", None))
            .await
            .expect_err("refused");
        assert_eq!(
            error.to_string(),
            "Target URL must start with http:// or https://"
        );
    }

    #[tokio::test]
    async fn redirect_to_another_origin_is_returned_not_followed() {
        let (other_port, mut other_received) = local_app(ok()).await;
        let (port, mut received) =
            local_app(redirect(&format!("http://127.0.0.1:{other_port}/x"))).await;
        let client = forwarding_client(false).expect("client");

        let result = forward_request(
            &client,
            &format!("http://127.0.0.1:{port}"),
            &relayed("/a", None),
        )
        .await
        .expect("forwarded");

        assert_eq!(result.status, 307);
        assert!(received.try_recv().is_ok());
        assert!(other_received.try_recv().is_err());
    }

    #[tokio::test]
    async fn redirect_on_the_same_origin_is_followed_within_the_hop_limit() {
        let (port, mut received) = local_app(redirect("/again")).await;
        let client = forwarding_client(false).expect("client");

        let result = forward_request(
            &client,
            &format!("http://127.0.0.1:{port}"),
            &relayed("/a", None),
        )
        .await;

        assert!(
            result.is_err(),
            "an endless redirect must hit the hop limit"
        );
        assert_eq!(received.try_recv().expect("first"), "POST /a HTTP/1.1");
        let followed: Vec<String> = std::iter::from_fn(|| received.try_recv().ok()).collect();
        assert_eq!(followed, vec!["POST /again HTTP/1.1"; 10]);
    }
}
