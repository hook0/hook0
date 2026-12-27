//! What the binary writes to standard error when every level is asked for.
//!
//! Run as a process, so that the subscriber under test is the one the binary installs.

mod common;

use common::*;
use serde_json::{Value, json};
use std::process::Stdio;
use std::time::Duration;
use tokio::io::{AsyncBufReadExt, AsyncReadExt, AsyncWriteExt, BufReader};
use tokio::process::Command;

/// Longest the process is given to answer and to leave.
const PROCESS_TIMEOUT: Duration = Duration::from_secs(30);

/// Send these messages to a server logging everything, wait for an answer to each one carrying an
/// id, close its input and return what it wrote to standard error.
async fn stderr_of(api_url: &str, messages: &[Value]) -> String {
    let mut child = Command::new(env!("CARGO_BIN_EXE_hook0-mcp"))
        .env_remove("MCP_TRANSPORT")
        .env_remove("HOOK0_READ_ONLY")
        .env("RUST_LOG", "trace")
        .env("HOOK0_API_URL", api_url)
        .env("HOOK0_API_TOKEN", GOOD_TOKEN)
        .stdin(Stdio::piped())
        .stdout(Stdio::piped())
        .stderr(Stdio::piped())
        .kill_on_drop(true)
        .spawn()
        .unwrap();
    let mut stdin = child.stdin.take().unwrap();
    let mut answers = BufReader::new(child.stdout.take().unwrap()).lines();
    let mut stderr = child.stderr.take().unwrap();
    // Read as it is written: a full pipe would stop the server.
    let log = tokio::spawn(async move {
        let mut log = String::new();
        stderr.read_to_string(&mut log).await.unwrap();
        log
    });

    let exchange = async {
        for message in messages {
            // A server that has given up on the client no longer reads it.
            if stdin
                .write_all(format!("{message}\n").as_bytes())
                .await
                .is_err()
            {
                break;
            }
            if message.get("id").is_some() {
                answers.next_line().await.unwrap().expect("an answer");
            }
        }
        drop(stdin);
        child.wait().await.unwrap();
        log.await.unwrap()
    };
    tokio::time::timeout(PROCESS_TIMEOUT, exchange)
        .await
        .expect("the server did not finish in time")
}

fn initialize() -> Value {
    json!({"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {
        "protocolVersion": "2025-11-25", "capabilities": {},
        "clientInfo": {"name": "test", "version": "0"}}})
}

/// A subscription write, as a call when it has an id and as a notification otherwise.
fn write(id: Option<u32>, arguments: Value) -> Value {
    let mut message = json!({"jsonrpc": "2.0", "method": "tools/call",
        "params": {"name": "subscriptions.create", "arguments": arguments}});
    if let Some(id) = id {
        message["id"] = id.into();
    }
    message
}

fn assert_holds_no_credential(log: &str) {
    for secret in WITHHELD_VALUES.into_iter().chain([GOOD_TOKEN]) {
        assert!(!log.contains(secret), "`{secret}` was logged:\n{log}");
    }
}

#[tokio::test]
async fn no_destination_credential_is_logged_by_a_running_server() {
    let (api_url, api) = fake_api().await;

    // The stand-in API takes this one, and answers it with a signing secret.
    let mut accepted = refused_write();
    accepted["target"]["url"] =
        format!("https://hooks:{URL_PASSWORD}@receiver.example.com/").into();

    let messages = [
        initialize(),
        write(None, refused_write()),
        write(Some(2), refused_write()),
        write(Some(3), accepted),
    ];
    let log = stderr_of(&api_url, &messages).await;

    // A call reached the API, and the log was verbose enough to say so.
    assert_eq!(api.subscription_writes.lock().unwrap().len(), 1);
    assert!(log.contains("Dispatching tool"), "{log}");
    assert_holds_no_credential(&log);
}

#[tokio::test]
async fn a_client_skipping_initialize_does_not_get_its_message_logged() {
    let (api_url, _) = fake_api().await;

    let log = stderr_of(&api_url, &[write(None, refused_write())]).await;

    assert!(log.contains("Failed to start server"), "{log}");
    assert_holds_no_credential(&log);
}
