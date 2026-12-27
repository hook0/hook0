//! Hook0 MCP Server
//!
//! A Model Context Protocol (MCP) server for Hook0 Webhooks-as-a-Service.
//!
//! This crate provides an MCP server that allows AI agents to interact with
//! the Hook0 API for managing webhooks, subscriptions, and events.
//!
//! # Features
//!
//! - **Tools**: Actions like creating applications, subscriptions, and ingesting events
//! - **Resources**: Read-only access to organizations, applications, and event history
//! - **Prompts**: Guided workflows for common tasks
//!
//! # Usage
//!
//! Set the required environment variables and run the server:
//!
//! ```bash
//! export HOOK0_API_TOKEN="your-api-token"
//! export HOOK0_API_URL="https://app.hook0.com"  # optional
//! hook0-mcp
//! ```
//!
//! # Environment Variables
//!
//! - `HOOK0_API_TOKEN` (required): Your Hook0 API token
//! - `HOOK0_API_URL` (optional): API base URL (default: https://app.hook0.com)
//! - `MCP_TRANSPORT` (optional): Transport type (default: stdio). Only "stdio" is
//!   supported; "sse" is reserved and the server exits with an error if it is set.
//! - `MCP_SSE_PORT` (optional): Reserved for SSE transport, which is not implemented

pub mod client;
pub mod config;
mod disclosure;
pub mod error;
pub mod prompts;
pub mod server;

pub use client::Hook0Client;
pub use config::{Config, Transport};
pub use error::{Hook0McpError, McpError};
pub use server::Hook0McpServer;

/// Whether a log event may be written: everything but what the protocol library says below `warn`.
///
/// That library echoes what it receives, arguments included, at `debug` and `trace` for a call and
/// at `info` for a call sent without an id, which it reads as a notification. A subscription write
/// carries the credentials of its destination. The binary installs this as a
/// filter of its own, which `RUST_LOG` cannot loosen; a program embedding this crate installs it
/// with its subscriber, through `tracing_subscriber::filter::filter_fn`.
pub fn keeps_arguments_out(metadata: &tracing::Metadata<'_>) -> bool {
    // A lower level is a greater `Level`.
    !(metadata.target().starts_with("rmcp") && *metadata.level() > tracing::Level::WARN)
}
