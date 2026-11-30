//! Where a relayed webhook is allowed to go.
//!
//! The user chooses the target URL. The relay, and through it anyone who knows the webhook URL,
//! chooses the path and query of every forwarded request. Those two parts are therefore set as
//! URL components of the target, never concatenated to it as text: concatenation lets a path
//! rewrite the host or the port. Redirects sent back by the local application are bound to the
//! origin for the same reason.
//!
//! The relay server applies the same path rule before accepting a webhook, in
//! `is_safe_relay_path` of the `play` crate: the two crates share no runtime dependency, so
//! `relay-path-vectors.json` holds them to the same verdicts. Add every new case there.

use std::time::Duration;

use anyhow::{Context, Result, bail};
use percent_encoding::percent_decode_str;
use reqwest::Url;
use reqwest::redirect::Policy;

const FORWARD_TIMEOUT: Duration = Duration::from_secs(30);

/// HTTP client used to deliver relayed webhooks.
///
/// A redirect is followed only while it stays on the origin the request was first sent to, within
/// reqwest's default hop limit; any other redirect is returned to the caller as the response.
pub fn forwarding_client(accept_invalid_certs: bool) -> reqwest::Result<reqwest::Client> {
    reqwest::Client::builder()
        .timeout(FORWARD_TIMEOUT)
        .tls_danger_accept_invalid_certs(accept_invalid_certs)
        .redirect(Policy::custom(|attempt| {
            let leaves_origin = attempt
                .previous()
                .first()
                .is_some_and(|first| first.origin() != attempt.url().origin());
            if leaves_origin {
                attempt.stop()
            } else {
                Policy::default().redirect(attempt)
            }
        }))
        .build()
}

/// Build the URL a relayed request is delivered to: `path` appended under the target's own path,
/// and `query` appended to the target's own query.
///
/// Fails when the target is not an HTTP(S) URL, or when `path` is not absolute, holds a control
/// character, or holds a `.` or `..` segment, with or without `;` parameters. The result always
/// keeps the target's origin and stays under its path.
pub fn request_url(target: &str, path: &str, query: Option<&str>) -> Result<Url> {
    let mut url = Url::parse(target).context("Invalid target URL")?;
    // A URL such as `localhost:3000` parses with `localhost` as its scheme, and silently ignores
    // any later change of path.
    if !matches!(url.scheme(), "http" | "https") {
        bail!("Target URL must start with http:// or https://");
    }
    if !is_safe_path(path) {
        bail!("Refusing to forward request path {path:?}");
    }

    let full_path = format!("{}{path}", url.path().trim_end_matches('/'));
    url.set_path(&full_path);

    let full_query = [url.query(), query]
        .into_iter()
        .flatten()
        .filter(|part| !part.is_empty())
        .collect::<Vec<_>>()
        .join("&");
    url.set_query(Some(full_query.as_str()).filter(|q| !q.is_empty()));
    url.set_fragment(None);

    Ok(url)
}

/// Whether `path` is absolute and cannot climb out of the path it is appended to.
///
/// It is judged after one round of percent-decoding, with `\` counted as a separator: URL parsers
/// treat `%2e` as a dot and `\` as a slash, drop tabs and newlines, and local servers may decode
/// `%2F` before routing. A segment is named by what precedes its first `;`, because some servers
/// strip such parameters first and then read `..;x` as `..`.
fn is_safe_path(path: &str) -> bool {
    let decoded: Vec<u8> = percent_decode_str(path).collect();

    path.starts_with('/')
        && !decoded.iter().any(u8::is_ascii_control)
        && !decoded
            .split(|byte| matches!(byte, b'/' | b'\\'))
            .filter_map(|segment| segment.split(|byte| *byte == b';').next())
            .any(|name| name == b"." || name == b"..")
}
