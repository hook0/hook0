# MCP Server for AI Assistants

Control your Hook0 webhook infrastructure using natural language with Claude, Cursor, Windsurf, or any MCP-compatible AI assistant.

## What is MCP?

The [Model Context Protocol (MCP)](https://modelcontextprotocol.io/) is an open standard that enables AI assistants to interact with external tools and data sources. Hook0's MCP server exposes your webhook infrastructure as a set of tools that AI assistants can use on your behalf.

**With Hook0 MCP, you can:**

- List and inspect applications, events, and subscriptions
- Create new webhook subscriptions through conversation
- Debug failed deliveries and retry them instantly
- Send test events without writing code
- Manage your entire webhook infrastructure using plain English

---

## Quick Start

### 1. Install the MCP Server

```bash
# Install via Cargo (Rust package manager)
cargo install hook0-mcp

# Verify installation: which version cargo put on your PATH
hook0-mcp --version
```

:::note Two flags, and everything else in the environment
`hook0-mcp --version` prints the version and `hook0-mcp --help` prints the variables it reads; both answer before any configuration is loaded, so they work on a machine with no token set. Everything else is an environment variable, which is what an MCP client can set in the block it launches a server from. An argument the binary has no meaning for is reported and exits in failure rather than being dropped, so a mistyped flag does not silently start a server.

Run it with no argument and no `HOOK0_API_TOKEN` and it prints what it wants, then exits; run it with the token set and it starts serving on stdio and waits.
:::

:::tip Don't have Rust installed?
Install Rust first: `curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh`
:::

### 2. Create a Service Token

Service tokens authenticate the MCP server with your Hook0 organization.

1. Log in to [Hook0](https://app.hook0.com/)
2. Select your **Organization** from the dropdown
3. Click **Service Tokens** in the left sidebar
4. Click **Create Service Token**
5. Name it (e.g., "Claude MCP" or "Cursor AI")
6. Open it from the list and **copy the token**, which is your `HOOK0_API_TOKEN`

:::warning Security Best Practice
Service tokens have access to all the applications of your organization. For production environments, consider using [token attenuation](../how-to-guides/manage-service-tokens.md#token-attenuation) to restrict permissions to specific applications.

By default, the token you copy from the dashboard cannot do [sensitive actions](../how-to-guides/manage-service-tokens.md#sensitive-actions). Among the tools of the MCP server, this only concerns `applications.delete`, which answers with an error.
:::

### 3. Configure Your AI Assistant

Choose your AI assistant below and add the configuration:

#### Claude Desktop

**macOS:** `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows:** `%APPDATA%\Claude\claude_desktop_config.json`
**Linux:** `~/.config/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "hook0": {
      "command": "hook0-mcp",
      "env": {
        "HOOK0_API_TOKEN": "your-service-token-here"
      }
    }
  }
}
```

#### Cursor

**Settings → Features → MCP Servers → Add Server**

```json
{
  "hook0": {
    "command": "hook0-mcp",
    "env": {
      "HOOK0_API_TOKEN": "your-service-token-here"
    }
  }
}
```

#### Windsurf

**Settings → Cascade → MCP Servers**

```json
{
  "mcpServers": {
    "hook0": {
      "command": "hook0-mcp",
      "env": {
        "HOOK0_API_TOKEN": "your-service-token-here"
      }
    }
  }
}
```

#### Cline (VS Code Extension)

Open Cline settings and add to MCP servers:

```json
{
  "hook0": {
    "command": "hook0-mcp",
    "env": {
      "HOOK0_API_TOKEN": "your-service-token-here"
    }
  }
}
```

### 4. Start Using It

Restart your AI assistant, then try these prompts:

> "List my Hook0 applications"

> "Show me the last 10 events for my Order Notifications app"

> "Create a webhook subscription to send user.created events to https://api.example.com/webhooks"

> "Why did my last webhook delivery fail?"

---

## Configuration Reference

| Environment Variable | Default | Description |
|---------------------|---------|-------------|
| `HOOK0_API_TOKEN` | *required* | Your Hook0 service token |
| `HOOK0_API_URL` | `https://app.hook0.com` | Hook0 API base URL (change for self-hosted) |
| `HOOK0_READ_ONLY` | `false` | Restrict to read-only operations |
| `MCP_TRANSPORT` | `stdio` | Transport protocol. Only `stdio` is supported; `sse` is reserved and not implemented |
| `MCP_SSE_PORT` | `3000` | Reserved for SSE transport, which is not implemented |

### Self-Hosted Configuration

For self-hosted Hook0 instances, set the API URL:

```json
{
  "mcpServers": {
    "hook0": {
      "command": "hook0-mcp",
      "env": {
        "HOOK0_API_TOKEN": "your-token",
        "HOOK0_API_URL": "https://hook0.your-domain.com"
      }
    }
  }
}
```

### Read-Only Mode

Enable read-only mode for safe observability access. Only query operations are available, and no modification is possible:

```json
{
  "mcpServers": {
    "hook0": {
      "command": "hook0-mcp",
      "env": {
        "HOOK0_API_TOKEN": "your-token",
        "HOOK0_READ_ONLY": "true"
      }
    }
  }
}
```

This is recommended for:
- Shared team environments
- Monitoring and debugging without risk
- Demo or training scenarios

:::tip Token-level read-only enforcement
`HOOK0_READ_ONLY` restricts the MCP server's tool list, but the token itself still has full permissions. For defense in depth, combine it with a **read-only service token** that enforces restrictions at the API level. See [Create a read-only service token](../how-to-guides/manage-service-tokens.md#create-a-read-only-service-token) for the step-by-step guide and the Datalog claim to paste.
:::

---

## Available Tools

Twenty-three, one per operation the API document marks for this server, named `<entity>.<operation>`, as in `applications.list`, `events.ingest`, `subscriptions.create` and `events.replay`. Thirteen read and ten write; read-only mode leaves the thirteen.

The whole table, with the method and path each tool reaches, is on the [MCP server reference page](sdk/mcp.md#the-tools). It is kept in one place because the list is generated from the API document rather than written down, and a second copy is a second thing to forget.

You rarely name a tool yourself. You ask for what you want, and the assistant picks:

> "What apps do I have?"

> "Show delivery history for event X"

> "Retry the failed delivery for event X"

> "Send a test user.created event"

---

## Resources

MCP resources provide direct access to Hook0 data through URI-based navigation. Your AI assistant can browse these like a file system.

| Resource URI | Description |
|--------------|-------------|
| `hook0://organizations` | List all organizations |
| `hook0://applications` | List all applications |
| `hook0://applications/{id}` | Single application details |
| `hook0://applications/{id}/events` | Events for an application |
| `hook0://applications/{id}/subscriptions` | Subscriptions for an application |
| `hook0://applications/{id}/event_types` | Event types for an application |
| `hook0://events/{id}` | Single event details |
| `hook0://events/{id}/attempts` | Delivery attempts for an event |

`{id}` is the UUID of the application or of the event. Any other address is answered as not found.

---

## Withheld Values

No answer of this server carries a subscription's credentials, whatever the token allows: the signing secret is removed, the values of the destination headers are replaced by `[redacted]` (their names are kept), and so is a user or password written in the destination URL. The rest of the URL is returned, so put destination credentials in a header rather than in the path or query string. This limits what the server answers, not what the token can read.

When the API refuses a `subscriptions.create` or `subscriptions.update` call, the assistant gets the status and the name of the problem only, because the detail may quote the destination.

A subscription update replaces the whole subscription. A `subscriptions.create` or `subscriptions.update` call carrying a withheld marker is refused: give the assistant the real values, or make the change in the dashboard.

---

## Guided Prompts

The MCP server includes 3 guided prompts that walk you through common workflows step-by-step.

### `create_webhook_subscription`

Interactive guide to create a new webhook subscription.

**What it does:**
1. Helps you select the target application
2. Guides you through event type selection
3. Configures the webhook endpoint URL
4. Sets up any additional options

**Example:**
> "I want to create a webhook subscription"

### `debug_event_delivery`

Troubleshoot webhook delivery issues systematically.

**What it does:**
1. Examines the event details and payload
2. Reviews all delivery attempts
3. Analyzes HTTP status codes and response times
4. Suggests fixes based on common issues

**Example:**
> "Help me debug why my webhooks are failing"

### `setup_application`

Complete guide for initial application setup.

**What it does:**
1. Creates a new application
2. Registers your event types
3. Sets up your first subscription
4. Sends a test event

**Example:**
> "I'm new to Hook0, help me set up my first application"

---

## Example Conversations

### Listing and Inspecting

```
You: Show me my applications

Claude: I'll list your Hook0 applications.

[Uses applications.list tool]

You have 3 applications:

| Name | ID | Created |
|------|-----|---------|
| Order Service | app_abc123 | 2024-01-15 |
| User Events | app_def456 | 2024-02-20 |
| Inventory | app_ghi789 | 2024-03-10 |

Which application would you like to explore?
```

### Creating a Subscription

```
You: Create a webhook for order events to https://api.myapp.com/webhooks

Claude: I'll create a webhook subscription. Let me first check your applications...

[Uses applications.list tool]
[Uses eventTypes.list tool]

I found your "Order Service" application with these event types:
- order.created
- order.updated
- order.completed
- order.cancelled

Which event types should trigger this webhook? Or should I subscribe to all of them?

You: All order events

Claude: [Uses subscriptions.create tool]

Done! Created webhook subscription:
- **Target:** https://api.myapp.com/webhooks
- **Events:** order.* (all order events)
- **Status:** Enabled
- **Signing secret:** copy it from the subscription's page in the Hook0 dashboard, you need it to verify signatures

The webhook is now active and will receive events immediately.
```

### Debugging Failed Deliveries

```
You: Why are my webhooks failing?

Claude: I'll investigate your recent delivery failures.

[Uses applications.list tool]
[Uses events.list tool]
[Uses requestAttempts.read tool]

I found 3 failed deliveries in the last hour:

| Event | Status | Error |
|-------|--------|-------|
| evt_123 | 503 | Service Unavailable |
| evt_124 | 503 | Service Unavailable |
| evt_125 | Timeout | No response in 30s |

All failures are for your endpoint `https://api.example.com/webhooks`.
The 503 errors suggest your server is overloaded or down.

**Recommended actions:**
1. Check your server health and logs
2. Verify the endpoint is accessible: `curl https://api.example.com/webhooks`
3. Once fixed, I can retry these deliveries for you

You: The server is back up, retry them

Claude: [Uses events.replay tool x3]

All 3 deliveries have been retried:
- evt_123: ✅ 200 OK
- evt_124: ✅ 200 OK
- evt_125: ✅ 200 OK

All webhooks are now delivered successfully!
```

### Sending Test Events

```
You: Send a test event to check my webhook

Claude: I'll send a test event. Which application and event type?

You: Order Service, order.created

Claude: [Uses events.ingest tool]

Test event sent:
- **Event ID:** evt_test_abc123
- **Type:** order.created
- **Payload:** {"test": true, "timestamp": "2024-01-15T10:30:00Z"}

[Uses requestAttempts.read tool]

Delivery status:
- **Subscription:** Production Webhook
- **Status:** ✅ 200 OK
- **Response time:** 145ms

Your webhook is working correctly!
```

---

## Security Best Practices

### Service Token Management

Service tokens have access to every application of the organization by default. For production use, follow these security practices:

1. **[Use token attenuation](../how-to-guides/manage-service-tokens.md#token-attenuation)** to restrict access to specific applications
2. **[Set expiration dates](../how-to-guides/manage-service-tokens.md#how-to-attenuate-your-token)** for tokens used in temporary contexts
3. **[Create separate tokens](../how-to-guides/manage-service-tokens.md#best-practices)** for different environments and team members

For the complete guide, see **[Managing Service Tokens](../how-to-guides/manage-service-tokens.md)**.

:::warning Security Best Practice
When using MCP with AI assistants, always [attenuate your token](../how-to-guides/manage-service-tokens.md#token-attenuation) to limit access to only the applications the assistant needs.
:::

### Environment-Specific Configuration

**Development** (full access to test app):
```json
{
  "env": {
    "HOOK0_API_TOKEN": "dev-token-attenuated-to-test-app",
    "HOOK0_READ_ONLY": "false"
  }
}
```

**Production Monitoring** (read-only):
```json
{
  "env": {
    "HOOK0_API_TOKEN": "prod-token-attenuated",
    "HOOK0_READ_ONLY": "true"
  }
}
```

---

## Troubleshooting

### "Tool not found" Error

**Cause:** The MCP server isn't running or not configured correctly.

**Fix:**
1. Verify installation: `command -v hook0-mcp`
2. Check the config file path is correct for your OS
3. Restart your AI assistant after configuration changes

### "Authentication failed" Error

**Cause:** Invalid or expired service token.

**Fix:**
1. Verify your token in the Hook0 dashboard
2. Check the token hasn't been revoked
3. Ensure no extra whitespace in the config file
4. For attenuated tokens, verify they haven't expired

### "Tool not available in read-only mode" Error

**Cause:** `HOOK0_READ_ONLY=true` is set but you're trying to use a write operation tool.

**Error message:** `Tool 'X' is not available in read-only mode. Set HOOK0_READ_ONLY=false to enable write operations.`

**Fix:**
- Set `HOOK0_READ_ONLY=false` if you need write access
- Or use a different configuration for write operations

### MCP Server Not Starting

**Cause:** Various startup issues.

**Debug steps:**
```bash
# Run manually to see errors
HOOK0_API_TOKEN=your-token hook0-mcp

# Check if another process is using the port (SSE mode)
lsof -i :3000
```

### No Tools Appearing

**Cause:** AI assistant hasn't loaded the MCP server.

**Fix:**
1. Completely quit and restart your AI assistant
2. Check for JSON syntax errors in the config file
3. Verify the `command` path is correct (try absolute path)

### Your Assistant Connects On a Different Protocol Revision Than It Asked For

**Cause:** MCP is versioned by dated revisions, and the client and the server settle on one when they connect. If your assistant asks for a revision this server has not implemented, the server answers with the newest one it has rather than refusing, and the session continues on that. `2026-07-28` is the revision currently not implemented, since it asks for a stateless lifecycle, `subscriptions/listen` and input-required tool handling the server does not provide.

**Fix:**
- Usually nothing. Assistants negotiate down on their own and every tool keeps working.
- If yours refuses to negotiate down, pin it to a revision the server answers on. The list is in the [`hook0-mcp` README](https://crates.io/crates/hook0-mcp#protocol-revisions), which ships with the binary you installed and is kept honest by the server's own test suite.

---

## Advanced Usage

### SSE / HTTP Transport Mode

Not implemented. The server speaks MCP over stdio only.

`MCP_TRANSPORT=sse` is accepted as a configuration value but the server exits with
an error rather than starting, so there is no HTTP or SSE endpoint to connect to.
For web-based integrations, run `hook0-mcp` behind a process that bridges stdio to
your transport of choice.

### Programmatic Integration

`hook0-mcp` is a library as well as a binary, so a process you already run can serve the same tools instead of spawning one beside itself. The [MCP server reference page](sdk/mcp.md#embedding-it) has the code, compiled against the crate on every build.

### Docker Deployment

```dockerfile
FROM rust:latest
RUN cargo install hook0-mcp
ENV HOOK0_API_TOKEN=your-token
CMD ["hook0-mcp"]
```

---

## FAQ

### Is my data sent to the AI?

The AI assistant only sees the data returned by the tools it calls. Hook0 does not send your data to any third party. The MCP server runs locally on your machine and communicates directly with the Hook0 API.

### Can I use this with ChatGPT?

Currently, MCP is primarily supported by Claude (Anthropic), Cursor, Windsurf, and other compatible assistants. ChatGPT does not natively support MCP, but may in the future.

### What happens if I delete something by accident?

Deleted resources cannot be automatically restored. By default, the tokens you copy from the dashboard cannot delete an application, but they can delete event types and subscriptions. Use [read-only mode](#read-only-mode) to prevent accidental modifications, or create attenuated tokens with limited permissions.

### Can multiple team members use MCP?

Yes! Each team member should create their own service token. This allows individual token revocation if needed and follows the principle of least privilege.

### Does this work with self-hosted Hook0?

Yes. Set `HOOK0_API_URL` to your self-hosted instance URL.
