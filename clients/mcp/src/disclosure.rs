//! What of an API answer an assistant is given.
//!
//! # Design
//!
//! What this server answers is read by a model somebody else may run, and stays in that
//! conversation. A subscription as the API answers it can hold three credentials: its signing
//! secret, the values of the headers sent to its destination, and a password in the destination
//! URL. An assistant needs none of them to list subscriptions or explain a delivery, so they stop
//! here, whatever the tool, the resource or the rights of the token.
//!
//! The rule goes by the shape of the document rather than by the operation asked, so a new route
//! to a subscription is covered without being listed here. `labels` and `metadata` are maps the
//! user fills with any key, and are not looked into.
//!
//! The rest of the destination URL is returned, because explaining a failed delivery starts with
//! it. A credential written into its path or query therefore travels with it, which the
//! documentation says.
//!
//! A refusal is the other way back out: the API quotes a value it cannot read, so [`refusal`] drops
//! the prose answering a call that carried a destination.
//!
//! A value replaced here must not come back as the new one: a subscription update overwrites the
//! whole document, so [`carries_withheld`] lets the dispatcher refuse a write holding a marker.

use crate::error::Hook0McpError;
use serde_json::{Map, Value};
use url::Url;

/// What stands where a header value was.
const WITHHELD: &str = "[redacted]";

/// What stands where the userinfo of a URL was. Brackets would be percent-encoded there.
const WITHHELD_USERINFO: &str = "redacted";

/// An API answer as it is handed to the caller: credentials withheld, then written as JSON.
pub(crate) fn render(mut answer: Value) -> String {
    withhold(&mut answer);
    serde_json::to_string_pretty(&answer).unwrap_or_else(|_| answer.to_string())
}

fn withhold(value: &mut Value) {
    match value {
        Value::Array(items) => items.iter_mut().for_each(withhold),
        Value::Object(object) => {
            if object.contains_key("subscription_id") || object.contains_key("target") {
                object.remove("secret");
            }
            if let Some(Value::Object(target)) = object.get_mut("target") {
                withhold_target(target);
            }
            object
                .iter_mut()
                .filter(|(key, _)| !matches!(key.as_str(), "labels" | "metadata"))
                .for_each(|(_, inner)| withhold(inner));
        }
        _ => {}
    }
}

/// Keep the name of every header, which says what the destination is sent, and none of the values.
fn withhold_target(target: &mut Map<String, Value>) {
    match target.get_mut("headers") {
        Some(Value::Object(headers)) => headers
            .values_mut()
            .for_each(|value| *value = WITHHELD.into()),
        // A shape this rule does not know is withheld whole rather than trusted.
        Some(other) if !other.is_null() => *other = WITHHELD.into(),
        _ => {}
    }

    let Some(Value::String(written)) = target.get_mut("url") else {
        return;
    };
    if let Ok(mut url) = Url::parse(written)
        && (!url.username().is_empty() || url.password().is_some())
        // Both setters only fail on a URL with no host, which carries no userinfo either.
        && url.set_username(WITHHELD_USERINFO).is_ok()
        && url.set_password(None).is_ok()
    {
        *written = url.into();
    }
}

/// What is repeated of an API error answering a call with these arguments.
///
/// An error is both answered and logged, and the API may quote in it what it was sent, a destination
/// URL with its password among others. A call carrying a destination therefore keeps the status and
/// the name of the problem, which is what a caller acts on, and none of the prose.
pub(crate) fn refusal(arguments: &Map<String, Value>, error: Hook0McpError) -> Hook0McpError {
    match error {
        Hook0McpError::Api { status, message } if arguments.contains_key("target") => {
            // Hook0 names a problem in letters only. Anything else in that place is not a name.
            let problem = message
                .split(':')
                .next()
                .filter(|name| !name.is_empty() && name.chars().all(|c| c.is_ascii_alphabetic()))
                .unwrap_or("Refused");
            Hook0McpError::Api {
                status,
                message: format!(
                    "{problem} (details withheld, since they may quote the destination)"
                ),
            }
        }
        other => other,
    }
}

/// Whether a call would write one of the markers above into a subscription.
pub(crate) fn carries_withheld(arguments: &Map<String, Value>) -> bool {
    let Some(target) = arguments.get("target") else {
        return false;
    };
    let in_headers = target
        .get("headers")
        .is_some_and(|headers| headers.to_string().contains(WITHHELD));
    let in_url = target
        .get("url")
        .and_then(Value::as_str)
        .and_then(|written| Url::parse(written).ok())
        .is_some_and(|url| url.username() == WITHHELD_USERINFO);
    in_headers || in_url
}

#[cfg(test)]
mod tests {
    use super::*;
    use proptest::prelude::*;
    use serde_json::json;

    proptest! {
        /// Whatever the values are and however deep the subscription sits, none of them is in
        /// what is rendered, and every header name is.
        #[test]
        fn no_credential_survives_rendering(
            secret in "S[a-zA-Z0-9]{16,40}",
            header in "x-[a-z]{1,12}",
            credential in "C[a-zA-Z0-9]{16,40}",
            password in "P[a-zA-Z0-9]{16,40}",
            depth in 0_usize..4,
        ) {
            let mut answer = json!({
                "subscription_id": "s",
                "secret": secret,
                "target": {"type": "http", "url": format!("https://user:{password}@example.com/hook"),
                           "headers": {header.clone(): credential}},
            });
            for _ in 0..depth {
                answer = json!([{"items": answer}]);
            }

            let rendered = render(answer);

            prop_assert!(!rendered.contains(&secret), "{rendered}");
            prop_assert!(!rendered.contains(&credential), "{rendered}");
            prop_assert!(!rendered.contains(&password), "{rendered}");
            prop_assert!(rendered.contains(&header), "{rendered}");
        }

        /// A document holding no subscription is handed on as it arrived.
        #[test]
        fn what_is_not_a_subscription_is_untouched(
            key in "[a-z_]{1,12}",
            said in "[ -~]{0,40}",
        ) {
            prop_assume!(key != "subscription_id" && key != "target");
            let answer = json!({"secret": said.clone(), key: said});
            let rendered: Value = serde_json::from_str(&render(answer.clone())).unwrap();
            prop_assert_eq!(rendered, answer);
        }
    }

    #[test]
    fn maps_the_user_fills_are_left_as_they_are() {
        let answer = json!({"subscription_id": "s",
            "labels": {"target": "billing", "secret": "kept"},
            "metadata": {"subscription_id": "m", "secret": "kept"}});
        let rendered: Value = serde_json::from_str(&render(answer.clone())).unwrap();
        assert_eq!(rendered, answer);
    }

    #[test]
    fn headers_of_an_unknown_shape_are_withheld_whole() {
        let rendered = render(json!({"target": {"headers": ["authorization: value"]}}));
        assert!(!rendered.contains("authorization"), "{rendered}");
    }

    #[test]
    fn only_a_marker_stops_a_write() {
        let writes =
            |target: Value| carries_withheld(json!({ "target": target }).as_object().unwrap());
        assert!(writes(json!({"headers": {"a": WITHHELD}})));
        assert!(writes(json!({"headers": WITHHELD})));
        assert!(writes(json!({"url": "https://redacted@example.com/"})));
        assert!(!writes(
            json!({"url": "https://example.com/redacted", "headers": {"a": "b"}})
        ));
        assert!(!carries_withheld(&Map::new()));
    }
}
