//! What of a subscription leaves this server, and what a caller cannot write back or reach.

mod common;

use common::*;
use serde_json::{Value, json};

/// The text an answer carries to the assistant, tool result and resource alike.
fn text_of(answer: &Value) -> &str {
    answer["result"]["content"][0]["text"]
        .as_str()
        .or_else(|| answer["result"]["contents"][0]["text"].as_str())
        .unwrap_or_else(|| panic!("the answer carries no text: {answer}"))
}

/// Nothing withheld is anywhere in the answer, and what makes it useful still is.
fn assert_withheld(answer: &Value) {
    let whole = answer.to_string();
    for value in WITHHELD_VALUES {
        assert!(!whole.contains(value), "`{value}` left the server: {whole}");
    }
    let text = text_of(answer);
    for kept in [
        SUBSCRIPTION_ID,
        "receiver.example.com/webhooks",
        "authorization",
        "x-api-key",
        "billing.invoice.paid",
        "a metadata key that merely has this name",
    ] {
        assert!(text.contains(kept), "`{kept}` was lost: {text}");
    }
}

#[tokio::test]
async fn subscription_reads_withhold_credentials() {
    let (api_url, _) = fake_api().await;
    let mut local = Local::start(&api_url).await;

    let got = local
        .call(
            "subscriptions.get",
            json!({"subscription_id": SUBSCRIPTION_ID}),
        )
        .await;
    assert_withheld(&got);

    let listed = local
        .call(
            "subscriptions.list",
            json!({"application_id": APPLICATION_ID}),
        )
        .await;
    assert_withheld(&listed);
}

#[tokio::test]
async fn subscription_writes_answer_without_credentials() {
    let (api_url, api) = fake_api().await;
    let mut local = Local::start(&api_url).await;
    let document = json!({
        "application_id": APPLICATION_ID,
        "is_enabled": true,
        "event_types": ["billing.invoice.paid"],
        "target": {"type": "http", "method": "POST", "url": "https://receiver.example.com/webhooks",
                   "headers": {"authorization": "a value the caller gave"}}
    });

    let created = local.call("subscriptions.create", document.clone()).await;
    assert_withheld(&created);

    let mut update = document;
    update["subscription_id"] = json!(SUBSCRIPTION_ID);
    let updated = local.call("subscriptions.update", update).await;
    assert_withheld(&updated);

    let writes = api.subscription_writes.lock().unwrap();
    assert_eq!(writes.len(), 2);
    assert_eq!(
        writes[0]["target"]["headers"]["authorization"], "a value the caller gave",
        "what a caller writes reaches the API as written"
    );
}

#[tokio::test]
async fn a_withheld_value_is_never_written_back_over_the_real_one() {
    let (api_url, api) = fake_api().await;
    let mut local = Local::start(&api_url).await;

    let read = local
        .call(
            "subscriptions.get",
            json!({"subscription_id": SUBSCRIPTION_ID}),
        )
        .await;
    let read: Value = serde_json::from_str(text_of(&read)).unwrap();
    let echoed_headers = json!({"type": "http", "method": "POST",
        "url": "https://receiver.example.com/webhooks", "headers": read["target"]["headers"]});
    let echoed_url = json!({"type": "http", "method": "POST",
        "url": read["target"]["url"], "headers": {}});
    let edited_around = json!({"type": "http", "method": "POST",
        "url": "https://receiver.example.com/webhooks",
        "headers": {"authorization": "Bearer [redacted]"}});

    for target in [echoed_headers, echoed_url, edited_around] {
        for tool in ["subscriptions.update", "subscriptions.create"] {
            let refused = local
                .call(
                    tool,
                    json!({"subscription_id": SUBSCRIPTION_ID, "application_id": APPLICATION_ID,
                           "is_enabled": false, "event_types": [], "target": target}),
                )
                .await;
            assert!(
                refused["error"]["message"]
                    .as_str()
                    .is_some_and(|m| m.contains("withheld")),
                "{tool} with {target}: {refused}"
            );
        }
    }
    assert!(api.subscription_writes.lock().unwrap().is_empty());
}

#[tokio::test]
async fn a_refused_write_names_the_problem_without_quoting_the_destination() {
    let (api_url, _) = fake_api().await;
    let mut local = Local::start(&api_url).await;

    for tool in ["subscriptions.create", "subscriptions.update"] {
        let refused = local.call(tool, refused_write()).await;
        let whole = refused.to_string();
        for value in WITHHELD_VALUES {
            assert!(!whole.contains(value), "`{value}` left the server: {whole}");
        }
        let message = refused["error"]["message"]
            .as_str()
            .unwrap_or_else(|| panic!("{tool} was not refused: {refused}"));
        assert!(
            message.contains("400") && message.contains("JsonPayload"),
            "{tool}: {message}"
        );
    }
}

#[tokio::test]
async fn the_subscription_resource_withholds_credentials() {
    let (api_url, _) = fake_api().await;
    let mut local = Local::start(&api_url).await;

    let read = local
        .request(
            "resources/read",
            json!({"uri": format!("hook0://applications/{APPLICATION_ID}/subscriptions")}),
        )
        .await;
    assert_withheld(&read);
}

#[tokio::test]
async fn a_resource_address_names_an_identifier_and_nothing_else() {
    let (api_url, _) = fake_api().await;
    let mut local = Local::start(&api_url).await;

    for uri in [
        format!("hook0://applications/../subscriptions/{SUBSCRIPTION_ID}"),
        format!("hook0://events/%2E%2E/subscriptions/{SUBSCRIPTION_ID}"),
        "hook0://applications/not-an-identifier".to_owned(),
        format!("hook0://applications/{APPLICATION_ID}/secrets"),
    ] {
        let refused = local.request("resources/read", json!({"uri": uri})).await;
        assert!(
            refused["error"]["message"]
                .as_str()
                .is_some_and(|m| m.contains("Resource not found")),
            "{uri}: {refused}"
        );
    }
}
