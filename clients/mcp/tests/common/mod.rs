//! What the in-process suites share: a stand-in for the Hook0 API that records what it is asked,
//! and a client talking to the server in front of it.
//!
//! Each suite is its own binary and uses the part it needs, hence the `dead_code` allowance.
#![allow(dead_code)]

use axum::extract::State;
use axum::http::StatusCode;
use axum::routing::{get, put};
use axum::{Json, Router};
use hook0_mcp::{Config, Hook0Client, Hook0McpServer, Transport};
use rmcp::ServiceExt;
use serde_json::{Value, json};
use std::sync::{Arc, Mutex};
use std::time::Duration;
use tokio::io::{AsyncBufReadExt, AsyncWriteExt, BufReader};
use url::Url;

pub const GOOD_TOKEN: &str = "service-token-123";

pub const APPLICATION_ID: &str = "11111111-1111-1111-1111-111111111111";
pub const SUBSCRIPTION_ID: &str = "22222222-2222-2222-2222-222222222222";

/// The values of a subscription no answer of this server may carry.
pub const SIGNING_SECRET: &str = "99999999-aaaa-bbbb-cccc-dddddddddddd";
pub const HEADER_CREDENTIAL: &str = "Bearer destination-credential-value";
pub const SECOND_HEADER_CREDENTIAL: &str = "destination-api-key-value";
pub const URL_PASSWORD: &str = "destination-url-password";
/// A destination host the stand-in API refuses, quoting what it was sent as Hook0 does for a value
/// it cannot read.
pub const REFUSED_HOST: &str = "refused.example.com";
pub const WITHHELD_VALUES: [&str; 4] = [
    SIGNING_SECRET,
    HEADER_CREDENTIAL,
    SECOND_HEADER_CREDENTIAL,
    URL_PASSWORD,
];

/// Longest one exchange over the stdio-like pipe is given.
const EXCHANGE_TIMEOUT: Duration = Duration::from_secs(10);

#[derive(Default)]
pub struct Api {
    /// The body of every subscription write that reached the API.
    pub subscription_writes: Mutex<Vec<Value>>,
}

/// A subscription as the API answers it to a caller allowed to configure it.
pub fn subscription() -> Value {
    json!({
        "application_id": APPLICATION_ID,
        "subscription_id": SUBSCRIPTION_ID,
        "is_enabled": true,
        "event_types": ["billing.invoice.paid"],
        "description": "invoices",
        "secret": SIGNING_SECRET,
        "metadata": {"secret": "a metadata key that merely has this name"},
        "labels": {"team": "billing"},
        "target": {
            "type": "http",
            "method": "POST",
            "url": format!("https://hooks:{URL_PASSWORD}@receiver.example.com/webhooks"),
            "headers": {
                "authorization": HEADER_CREDENTIAL,
                "x-api-key": SECOND_HEADER_CREDENTIAL
            }
        }
    })
}

pub async fn fake_api() -> (String, Arc<Api>) {
    let api = Arc::new(Api::default());
    let write = |State(api): State<Arc<Api>>, Json(body): Json<Value>| async move {
        let target = body["target"].clone();
        if target["url"]
            .as_str()
            .is_some_and(|url| url.contains(REFUSED_HOST))
        {
            let detail = format!(
                "JSON deserialization error: invalid value: string {}, headers {}",
                target["url"], target["headers"]
            );
            let problem = json!({"id": "JsonPayload", "detail": detail});
            return (StatusCode::BAD_REQUEST, Json(problem));
        }
        api.subscription_writes.lock().unwrap().push(body);
        (StatusCode::CREATED, Json(subscription()))
    };
    let app = Router::new()
        .route(
            "/api/v1/subscriptions/",
            get(|| async { Json(json!([subscription()])) }).post(write),
        )
        .route(
            "/api/v1/subscriptions/{subscription_id}",
            put(write).get(|| async { Json(subscription()) }),
        )
        .route(
            "/api/v1/applications/{application_id}/subscriptions/",
            get(|| async { Json(json!([subscription()])) }),
        )
        .with_state(api.clone());
    let listener = tokio::net::TcpListener::bind("127.0.0.1:0").await.unwrap();
    let url = format!("http://{}", listener.local_addr().unwrap());
    tokio::spawn(async move { axum::serve(listener, app).await.unwrap() });
    (url, api)
}

fn client(api_url: &str, token: &str) -> Hook0Client {
    Hook0Client::new(&Config {
        api_url: Url::parse(api_url).unwrap(),
        api_token: token.to_owned(),
        transport: Transport::Stdio,
        read_only: false,
    })
    .unwrap()
}

/// A subscription write the stand-in API refuses, carrying every kind of destination credential.
pub fn refused_write() -> Value {
    json!({
        "application_id": APPLICATION_ID,
        "subscription_id": SUBSCRIPTION_ID,
        "is_enabled": true,
        "event_types": [],
        "target": {"type": "http", "method": "POST",
                   "url": format!("https://hooks:{URL_PASSWORD}@{REFUSED_HOST}/webhooks"),
                   "headers": {"authorization": HEADER_CREDENTIAL}}
    })
}

/// The server as a local assistant reaches it: newline-delimited JSON-RPC over a pipe.
pub struct Local {
    to_server: tokio::io::WriteHalf<tokio::io::DuplexStream>,
    from_server: tokio::io::Lines<BufReader<tokio::io::ReadHalf<tokio::io::DuplexStream>>>,
    sent: u64,
}

impl Local {
    pub async fn start(api_url: &str) -> Self {
        let (near, far) = tokio::io::duplex(1024 * 1024);
        let server = Hook0McpServer::new(client(api_url, GOOD_TOKEN), false);
        tokio::spawn(async move {
            let running = server
                .serve(tokio::io::split(far))
                .await
                .expect("the handshake completes");
            let _ = running.waiting().await;
        });
        let (read, write) = tokio::io::split(near);
        let mut local = Self {
            to_server: write,
            from_server: BufReader::new(read).lines(),
            sent: 0,
        };
        local
            .request(
                "initialize",
                json!({"protocolVersion": "2025-11-25", "capabilities": {},
                       "clientInfo": {"name": "suite", "version": "0"}}),
            )
            .await;
        local
            .send(json!({"jsonrpc": "2.0", "method": "notifications/initialized"}))
            .await;
        local
    }

    async fn send(&mut self, message: Value) {
        self.to_server
            .write_all(format!("{message}\n").as_bytes())
            .await
            .unwrap();
    }

    pub async fn request(&mut self, method: &str, params: Value) -> Value {
        self.sent += 1;
        let id = self.sent;
        self.send(json!({"jsonrpc": "2.0", "id": id, "method": method, "params": params}))
            .await;
        tokio::time::timeout(EXCHANGE_TIMEOUT, async {
            loop {
                let line = self
                    .from_server
                    .next_line()
                    .await
                    .unwrap()
                    .expect("the server is still answering");
                let answer: Value = serde_json::from_str(&line).unwrap();
                if answer["id"] == id {
                    return answer;
                }
            }
        })
        .await
        .expect("the server answers inside the deadline")
    }

    pub async fn call(&mut self, tool: &str, arguments: Value) -> Value {
        self.request("tools/call", json!({"name": tool, "arguments": arguments}))
            .await
    }
}
