#!/usr/bin/env node

/**
 * Generates configuration.md from Hook0 API /environment_variables endpoint
 *
 * Usage:
 *   node scripts/generate-configuration.js [API_URL]
 *
 * Default API_URL: http://localhost:8081/api/v1
 */

const fs = require('fs');
const path = require('path');

const API_URL = process.argv[2] || 'http://localhost:8081/api/v1';
const OUTPUT_FILE = path.join(__dirname, '..', 'reference', 'configuration.md');

async function fetchEnvVars() {
  const response = await fetch(`${API_URL}/environment_variables`);
  if (!response.ok) {
    throw new Error(`Failed to fetch environment variables: ${response.status}`);
  }
  return response.json();
}

function groupByGroup(envVars) {
  const groups = {};
  for (const envVar of envVars) {
    const group = envVar.group || 'Other';
    if (!groups[group]) {
      groups[group] = [];
    }
    groups[group].push(envVar);
  }
  return groups;
}

function generateMarkdown(envVars) {
  const grouped = groupByGroup(envVars);

  // Define preferred group order
  const groupOrder = [
    'Web Server',
    'Reverse Proxy',
    'Database',
    'Auth',
    'Email',
    'Frontend',
    'Rate Limiting',
    'Quotas',
    'Housekeeping',
    'Reactivation',
    'Subscription Health',
    'Monitoring',
    'Hook0 Client',
    'Object Storage',
    'Pulsar',
    'Google Ads',
    'Deprecated',
  ];

  // Sort groups: preferred order first, then alphabetically
  const sortedGroups = Object.keys(grouped).sort((a, b) => {
    const aIndex = groupOrder.indexOf(a);
    const bIndex = groupOrder.indexOf(b);
    if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
    if (aIndex !== -1) return -1;
    if (bIndex !== -1) return 1;
    return a.localeCompare(b);
  });

  let md = `# Configuration Reference

<!--
  ⚠️  AUTO-GENERATED FILE - DO NOT EDIT MANUALLY

  This file is generated from the Hook0 API /environment_variables endpoint.
  To regenerate, run: npm run generate:config
-->

Environment variables for configuring Hook0.

:::tip Source of Truth
The authoritative reference for all configuration options is running the executable with \`--help\`:

\`\`\`bash
hook0-api --help
hook0-output-worker --help
\`\`\`

This documentation may not cover all options or reflect recent changes.
:::

:::note The dashboard is not here
Everything below is read by \`hook0-api\` and \`hook0-output-worker\` at startup. The dashboard is a
separate build with variables of its own, named \`VITE_*\` and compiled into the bundle rather than
read when anything starts; they are listed under
[bare metal self-hosting](../self-hosting/bare-metal.md#ui-building). The \`Frontend\` group below is
API configuration about the dashboard, such as the URL to link to in an email, not the dashboard's
own build.
:::

## API

`;

  for (const group of sortedGroups) {
    const vars = grouped[group].sort((a, b) => a.env_var.localeCompare(b.env_var));

    md += `### ${group}\n\n`;
    md += `| Variable | Description | Default | Required |\n`;
    md += `|----------|-------------|---------|----------|\n`;

    for (const v of vars) {
      const desc = (v.description || '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
      const defaultVal = v.default !== null ? `\`${v.default}\`` : '-';
      const required = v.required ? '✓' : '';
      const sensitive = v.sensitive ? ' 🔒' : '';

      md += `| \`${v.env_var}\`${sensitive} | ${desc} | ${defaultVal} | ${required} |\n`;
    }

    md += '\n';
  }

  // Add output-worker section (not auto-generated)
  md += `## Output Worker

The output-worker is a separate binary with its own configuration. Run \`hook0-output-worker --help\` for the authoritative reference.

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| \`SENTRY_DSN\` | Optional Sentry DSN for error reporting | - |  |
| \`SENTRY_DEBUG\` | Enable Sentry SDK debug mode | \`false\` |  |
| \`SENTRY_SEND_DEFAULT_PII\` | Send default PII (IP addresses, cookies, etc.) to Sentry | \`false\` |  |
| \`SENTRY_ENABLE_LOGS\` | Enable sending logs (INFO level and above) to Sentry | \`false\` |  |
| \`OTLP_METRICS_ENDPOINT\` | Optional OTLP endpoint that will receive metrics | - |  |
| \`OTLP_TRACES_ENDPOINT\` | Optional OTLP endpoint that will receive traces | - |  |
| \`OTLP_LOGS_ENDPOINT\` | Optional OTLP endpoint that will receive logs | - |  |
| \`OTLP_AUTHORIZATION\` 🔒 | Optional value for OTLP \`Authorization\` header (for example: \`Bearer mytoken\`) | - |  |
| \`DATABASE_URL\` 🔒 | Database URL (with credentials) | - | ✓ |
| \`MAX_DB_CONNECTIONS\` | Maximum number of connections to database (for a worker with pg queue type, it should be equal to CONCURRENT); the worker also opens up to 2 connections for housekeeping | \`5\` |  |
| \`PULSAR_BINARY_URL\` | Pulsar binary URL | - |  |
| \`PULSAR_TOKEN\` 🔒 | Pulsar token | - |  |
| \`PULSAR_TENANT\` | Pulsar tenant | - |  |
| \`PULSAR_NAMESPACE\` | Pulsar namespace | - |  |
| \`OBJECT_STORAGE_HOST\` | Host of the S3-like object storage (without https://) | - |  |
| \`OBJECT_STORAGE_FORCE_HTTP_SCHEME\` | Force endpoint scheme to be HTTP (by default it is HTTPS) | \`false\` |  |
| \`OBJECT_STORAGE_KEY_ID\` | Key ID of the S3-like object storage | - |  |
| \`OBJECT_STORAGE_KEY_SECRET\` 🔒 | Key secret of the S3-like object storage | - |  |
| \`OBJECT_STORAGE_MAX_ATTEMPTS\` | Maximum number of attempts for object storage operations | \`3\` |  |
| \`OBJECT_STORAGE_CONNECT_TIMEOUT\` | Connect timeout for object storage operations (time to initiate socket connection) | \`3s\` |  |
| \`OBJECT_STORAGE_READ_TIMEOUT\` | Read timeout for object storage operations (time to first byte) | \`5s\` |  |
| \`OBJECT_STORAGE_OPERATION_ATTEMPT_TIMEOUT\` | Operation attempt timeout for object storage operations | \`10s\` |  |
| \`OBJECT_STORAGE_OPERATION_TIMEOUT\` | Operation timeout for object storage operations | \`30s\` |  |
| \`OBJECT_STORAGE_BUCKET_NAME\` | Bucket name of the S3-like object storage | - |  |
| \`STORE_RESPONSE_BODY_AND_HEADERS_IN_OBJECT_STORAGE\` | If true, new response bodies and headers will be stored in object storage instead of database | \`false\` |  |
| \`STORE_RESPONSE_BODY_AND_HEADERS_IN_OBJECT_STORAGE_ONLY_FOR\` | A comma-separated list of applications ID whose response bodies and headers should be stored in object storage; if empty (default), all response bodies and headers will be stored in object storage regardless of application ID | - |  |
| \`WORKER_NAME\` | Worker name (as defined in the infrastructure.worker table) | - | ✓ |
| \`WORKER_VERSION\` | Worker version (if empty, will use version from Cargo.toml) | - |  |
| \`CONCURRENT\` | Number of request attempts to handle concurrently (for a worker with pg queue type, this means opening 1 connection to PostgreSQL per concurrent unit) | \`1\` |  |
| \`HP_RETRY_CUTOFF\` | Retry count cutoff for queue priority classification: if retry_count >= cutoff, item is placed in low priority queue | \`2\` |  |
| \`CONCURRENT_HP_RESERVED\` | Number of concurrent slots reserved exclusively for high-priority jobs (first attempts and early retries) | \`0\` |  |
| \`CONCURRENT_LP_RESERVED\` | Number of concurrent slots reserved exclusively for low-priority jobs (later retries) | \`0\` |  |
| \`MAX_RETRIES\` | Maximum number of delivery retries before giving up (the effective number of retries is limited by \`MAX_RETRIES\`, \`MAX_RETRY_WINDOW\` and the retry policy) | \`24\` |  |
| \`MAX_RETRY_WINDOW\` | Maximum time window for delivery retries before giving up (the effective number of retries is limited by \`MAX_RETRIES\`, \`MAX_RETRY_WINDOW\` and the retry policy) | \`8d\` |  |
| \`RETRY_JITTER_RATIO\` | Ratio of a retry's base delay used as the width of the random jitter window added on top of it, bounded by an internal minimum and by \`RETRY_JITTER_MAX_SPREAD\` (set to 0 to disable jitter and get strictly deterministic retry delays) | \`0.1\` |  |
| \`RETRY_JITTER_MAX_SPREAD\` | Maximum width of the random jitter window added on top of a retry's base delay; takes precedence over the internal minimum (set to "0s" to disable jitter) | \`15m\` |  |
| \`MONITORING_HEARTBEAT_URL\` 🔒 | Heartbeat URL that should be called regularly | - |  |
| \`MONITORING_HEARTBEAT_MIN_PERIOD_IN_S\` | Minimal duration (in second) to wait between sending two heartbeats | \`60\` |  |
| \`DISABLE_TARGET_IP_CHECK\` | If set to false (default), webhooks that target IPs that are not globally reachable (like "127.0.0.1" for example) will fail | \`false\` |  |
| \`CONNECT_TIMEOUT\` | Timeout for establishing a connection to the target (if exceeded, request attempt will fail) | \`5s\` |  |
| \`TIMEOUT\` | Timeout for obtaining a HTTP response from the target, including connect phase (if exceeded, request attempt will fail) | \`15s\` |  |
| \`MAX_RESPONSE_BODY_SIZE\` | Maximum size of a webhook response body that is read and stored (for example "512KiB" or "1MiB"); the rest of a longer body is discarded and the connection is closed, without changing the delivery outcome; "0" disables reading response bodies; cannot exceed "256MiB" | \`1MiB\` |  |
| \`DNS_TIMEOUT\` | Total wall-clock budget for resolving the target's hostname, across every name server query it takes (if exceeded, request attempt will fail); must be at least "3ms" | \`5s\` |  |
| \`DNS_CACHE_MAX_TTL\` | Maximum duration a successful DNS answer is kept in the worker's in-process DNS cache (shorter record TTLs are still honored) | \`5m\` |  |
| \`DNS_NEGATIVE_CACHE_MAX_TTL\` | Maximum duration a negative DNS answer (for example NXDOMAIN) is kept in the worker's in-process DNS cache | \`30s\` |  |
| \`DNS_IP_STRATEGY\` | Which IP address families to query when resolving a webhook target's hostname; \`ipv4-only\` ignores AAAA records entirely, which is useful when a target's IPv6 address is not globally reachable | \`ipv4-and-ipv6\` |  |
| \`DNS_APPEND_SEARCH_DOMAINS\` | If set to false (default), a webhook target's hostname is resolved exactly as written; if true, the worker host's resolv.conf search domains are appended to it | \`false\` |  |
| \`SIGNATURE_HEADER_NAME\` | Name of the header containing webhook's signature | \`X-Hook0-Signature\` |  |
| \`ENABLED_SIGNATURE_VERSIONS\` | A comma-separated list of enabled signature versions | \`v1\` |  |
| \`LOAD_WAITING_REQUEST_ATTEMPTS_INTO_PULSAR\` | Loads request attempts that haven't been delivered yet from the DB into Pulsar before starting work; \`all\` loads everything; \`due-now\` skips request attempts scheduled more than ~10 s in the future; this is useful when migrating to a Pulsar worker (only for Pulsar workers) | \`off\` |  |
| \`REQUEST_ATTEMPT_DB_COMMIT_GRACE_PERIOD\` | Grace period to wait for database commit before dropping unfound request attempts (only for Pulsar workers) | \`10s\` |  |
| \`PULSAR_CONSUMER_STATS_INTERVAL\` | Period of Pulsar consumer stats collection (set to "0s" to disable) (only for Pulsar workers) [this feature is unstable/unreliable] | \`0\` |  |
| \`PULSAR_SEND_RECEIPT_TIMEOUT\` | Maximum time to wait for the Pulsar broker to acknowledge a sent message (only for Pulsar workers) | \`10s\` |  |
| \`THROUGHPUT_LOG_INTERVAL\` | Interval between periodic throughput log lines (set to "0s" to disable) | \`60s\` |  |
| \`SLOT_METRICS_INTERVAL\` | Period at which free concurrency slots are sampled for the throughput log and OTel gauges (set to "0s" to disable) (only for Pulsar workers) | \`15s\` |  |
| \`DEGRADED_SUBSCRIPTION_MIN_RETRY_DELAY\` | Minimum delay before retrying a request attempt whose subscription is degraded or recovering (the effective delay is \`max(this, normal retry delay including Retry-After)\`) | \`1h\` |  |
| \`PAUSED_REQUEST_ATTEMPTS_RELEASE_PERIOD\` | Duration to wait between two passes releasing paused request attempts; each pass's release phase is also bounded by this duration (must be at least 1s) | \`30s\` |  |
| \`PAUSED_REQUEST_ATTEMPTS_RELEASE_WINDOW\` | Duration of the sliding window over which recently processed request attempts are counted when releasing paused ones; the per-minute targets are scaled to this window (must be at least 1s) | \`1m\` |  |
| \`PAUSED_REQUEST_ATTEMPTS_RELEASE_TARGET_DEGRADED\` | Target number of request attempts per minute (processed + waiting) for a degraded subscription that has paused request attempts | \`50\` |  |
| \`PAUSED_REQUEST_ATTEMPTS_RELEASE_TARGET_RECOVERING\` | Target number of request attempts per minute (processed + waiting) for a recovering subscription that has paused request attempts | \`500\` |  |
| \`PAUSED_REQUEST_ATTEMPTS_RELEASE_TARGET_HEALTHY\` | Target number of request attempts per minute (processed + waiting) for a healthy subscription that still has paused request attempts left over from a previous degraded period | \`5000\` |  |

`;

  md += `## Notes

- 🔒 indicates sensitive values (their value is not printed by \`--help\`)
- Boolean values: \`true\`, \`false\` (case-insensitive)
- Durations: Use humantime format (\`1h\`, \`30m\`, \`7d\`) where supported, otherwise seconds
- Lists: Comma-separated
- URLs: Must be valid URLs with scheme
`;

  return md;
}

async function main() {
  console.log(`Fetching environment variables from ${API_URL}/environment_variables...`);

  try {
    const envVars = await fetchEnvVars();
    console.log(`Found ${envVars.length} environment variables`);

    const markdown = generateMarkdown(envVars);

    fs.writeFileSync(OUTPUT_FILE, markdown, 'utf8');
    console.log(`Generated ${OUTPUT_FILE}`);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

main();
