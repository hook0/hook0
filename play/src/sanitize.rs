//! Header and input sanitization

use percent_encoding::percent_decode_str;
use std::collections::HashMap;
use thiserror::Error;

/// Maximum number of headers allowed
const MAX_HEADERS: usize = 100;
/// Maximum size of a single header (name + value) in bytes
const MAX_HEADER_SIZE: usize = 8192; // 8KB
/// Maximum total size of all headers in bytes
const MAX_TOTAL_HEADERS_SIZE: usize = 65536; // 64KB

#[derive(Debug, Error)]
pub enum SanitizeError {
    #[error("Too many headers: {count} (max: {max})")]
    TooManyHeaders { count: usize, max: usize },

    #[error("Header too large: {name} ({size} bytes, max: {max} bytes)")]
    HeaderTooLarge {
        name: String,
        size: usize,
        max: usize,
    },

    #[error("Total headers too large: {size} bytes (max: {max} bytes)")]
    TotalHeadersTooLarge { size: usize, max: usize },
}

/// Sanitize and validate HTTP headers
///
/// - Validates header names contain only valid HTTP header characters (RFC 7230)
/// - Limits the number of headers
/// - Limits individual header size
/// - Limits total headers size
pub fn sanitize_headers(
    headers: HashMap<String, String>,
) -> Result<HashMap<String, String>, SanitizeError> {
    if headers.len() > MAX_HEADERS {
        return Err(SanitizeError::TooManyHeaders {
            count: headers.len(),
            max: MAX_HEADERS,
        });
    }

    let mut sanitized = HashMap::with_capacity(headers.len());
    let mut total_size: usize = 0;

    for (name, value) in headers {
        // Validate header name (RFC 7230: token characters)
        if !is_valid_header_name(&name) {
            // Skip headers with invalid names instead of rejecting the whole request
            continue;
        }

        let size = name.len() + value.len();
        if size > MAX_HEADER_SIZE {
            return Err(SanitizeError::HeaderTooLarge {
                name,
                size,
                max: MAX_HEADER_SIZE,
            });
        }

        total_size += size;
        if total_size > MAX_TOTAL_HEADERS_SIZE {
            return Err(SanitizeError::TotalHeadersTooLarge {
                size: total_size,
                max: MAX_TOTAL_HEADERS_SIZE,
            });
        }

        sanitized.insert(name, value);
    }

    Ok(sanitized)
}

/// Validate that a header name contains only valid HTTP token characters (RFC 7230)
fn is_valid_header_name(name: &str) -> bool {
    if name.is_empty() {
        return false;
    }
    name.bytes().all(is_tchar)
}

/// Check if a byte is a valid HTTP token character (RFC 7230 Section 3.2.6)
/// tchar = "!" / "#" / "$" / "%" / "&" / "'" / "*" / "+" / "-" / "." /
///         "^" / "_" / "`" / "|" / "~" / DIGIT / ALPHA
fn is_tchar(b: u8) -> bool {
    matches!(b,
        b'!' | b'#' | b'$' | b'%' | b'&' | b'\'' | b'*' | b'+' | b'-' | b'.' |
        b'^' | b'_' | b'`' | b'|' | b'~' |
        b'0'..=b'9' | b'A'..=b'Z' | b'a'..=b'z'
    )
}

/// Whether a webhook sub-path may be relayed to a client's local server.
///
/// `path` is the router's already decoded capture. Clients append it under a path of their own, so
/// it must hold no control character and no `.` or `..` segment. It is decoded once more before
/// being judged, with `\` counted as a separator: clients that append it as text let their URL
/// parser treat `%2e` as a dot, `\` as a slash, and drop tabs and newlines.
///
/// The CLI applies the same rule before forwarding. If the rule changes here, change
/// `is_safe_path` in the `cli` crate too: the two crates share no runtime dependency.
pub fn is_safe_relay_path(path: &str) -> bool {
    let decoded: Vec<u8> = percent_decode_str(path).collect();

    !decoded.iter().any(u8::is_ascii_control)
        && !decoded
            .split(|byte| matches!(byte, b'/' | b'\\'))
            .any(|segment| segment == b"." || segment == b"..")
}

/// Validate an HTTP status code is within valid range
pub fn is_valid_status_code(status: u16) -> bool {
    (100..=599).contains(&status)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn ordinary_sub_paths_are_relayed() {
        for path in [
            "",
            "a",
            "a/b/",
            "a//b",
            "v1.2/..hidden/...",
            "with space",
            "50%",
            "caf\u{e9}",
        ] {
            assert!(is_safe_relay_path(path), "{path:?} is relayed");
        }
    }

    #[test]
    fn dot_segments_and_control_characters_are_not_relayed() {
        for path in [
            ".",
            "..",
            "../a",
            "a/..",
            "a/./b",
            "%2e%2e/a",
            ".%2E/a",
            "..%2fa",
            "..\\a",
            "%2e%2e%5ca",
            ".\t./a",
            ".\n./a",
            "a%00",
            "a\u{7f}",
        ] {
            assert!(!is_safe_relay_path(path), "{path:?} is not relayed");
        }
    }
}
