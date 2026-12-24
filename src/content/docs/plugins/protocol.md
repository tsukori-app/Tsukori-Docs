---
title: "Protocol"
description: "Message framing, envelopes, errors and methods."
---

## Wire Transport & Dual Framing (`msgpack` / `json`)

Tsukori communicates with every plugin exclusively over OS pipes:
- **`stdin`**: Host -> Plugin RPC request frames.
- **`stdout`**: Plugin -> Host RPC response frames.
- **`stderr`**: Plugin diagnostic logs (UTF-8 lines captured into a bounded ring buffer by `ProcessDriver`).

Maximum frame payload size in **both** formats is **64 MiB (`67_108_864` bytes)**. Any frame exceeding 64 MiB is rejected and tears down the connection cleanly.

### Format 1: `msgpack` (Length-Prefixed Named MessagePack)

Recommended for compiled binaries (Rust, Go, C++, Zig).

```text
┌──────────────────────────────┬────────────────────────────────────────┐
│ 4-byte unsigned big-endian   │ Named-field MessagePack payload        │
│ payload length N (u32)       │ (N bytes, 1 <= N <= 67,108,864)        │
└──────────────────────────────┴────────────────────────────────────────┘
```

- **Named fields required:** Structs MUST serialize as MessagePack **maps with string keys** matching the JSON field names identically (in Rust: `rmp_serde::to_vec_named`, NEVER positional array encoding `to_vec`). This guarantees 100% interoperability between Rust, Go, Node.js, and Python MessagePack libraries.
- Flush `stdout` after writing each frame.

### Format 2: `json` (Newline-Delimited JSON / NDJSON)

Recommended for zero-dependency Node.js, Python, Deno, or shell-prototyped plugins.

```text
{"id":1,"method":"handshake","params":{"protocol_version":1,"app_version":"0.1.0"}}\n
{"id":1,"ok":true,"result":{"protocol_version":1,"plugin_id":"community.example",...}}\n
```

- Exactly one compact UTF-8 JSON object per line terminated by `\n` (`0x0A`).
- Must not contain raw embedded newlines inside the serialized frame.
- Flush `stdout` after every line (in Python, pass `flush=True` or run with `python3 -u`).


## RPC Envelopes & Error Codes

Both `msgpack` and `json` carry the exact same logical envelope structure.

### Request Envelope (Host -> Plugin)

```json
{
  "id": 1,
  "method": "<snake_case_method>",
  "params": { }
}
```

- `id` (`u64`): Monotonically increasing request ID assigned by the host. Responses MUST echo the exact `id` of the request they answer.
- `method` (`string`): Snake-case RPC method name (one of the 13 methods below).
- `params` (`object`): Method parameter object (`{}` for methods that take no parameters).

### Response Envelope (Plugin -> Host)

Success:

```json
{
  "id": 1,
  "ok": true,
  "result": { }
}
```

Error:

```json
{
  "id": 1,
  "ok": false,
  "error": {
    "code": "query_failed",
    "message": "relation \"users\" does not exist",
    "details": "LINE 1: SELECT * FROM users"
  }
}
```

- `error.details` is optional (`null` or omitted when not needed).

### Standard Error Codes

| Code | When to Return |
| --- | --- |
| `protocol_mismatch` | Client `handshake.protocol_version` is not supported by this plugin. |
| `not_connected` | A query or schema method was called before `connect` succeeded. |
| `connection_failed` | Network, TLS, authentication, or local file error during `test_connection` or `connect`. |
| `query_failed` | SQL syntax error, constraint violation, permission error, or runtime execution error. |
| `query_cancelled` | An in-flight query was cancelled via `cancel_running_query`. |
| `unsupported` | Optional method (e.g. `cancel_running_query`) not supported by this engine. |
| `invalid_params` | Missing or malformed RPC parameters or JSON frame. |
| `internal_error` | Unexpected internal panic/exception inside the plugin. |


## Protocol v1 RPC Methods (All 13 Methods)

| # | Method | Required? | `params` Shape | `result` Shape |
| --- | --- | --- | --- | --- |
| 1 | `handshake` | **Yes** | `{ protocol_version, app_version }` | `{ protocol_version, plugin_id, engine_id, plugin_version, capabilities }` |
| 2 | `test_connection` | **Yes** | `{ profile, password }` | `{ server_version, latency_ms }` |
| 3 | `connect` | **Yes** | `{ profile, password }` | `{ connected, server_version }` |
| 4 | `load_schema` | **Yes** | `{}` | [`SchemaOverview`](/plugins/types/#schemaoverview) |
| 5 | `fetch_table_page` | **Yes** | [`TablePageRequest`](/plugins/types/#tablepagerequest) | [`ColumnarResult`](/plugins/types/#columnarresult--columnbuffer) |
| 6 | `execute_sql` | **Yes** | `{ sql }` | [`ColumnarResult`](/plugins/types/#columnarresult--columnbuffer) |
| 7 | `commit_staged_sql` | **Yes** | `{ sql }` | `{ message }` |
| 8 | `cancel_running_query` | Recommended | `{ target_request_id? }` | `{ message }` |
| 9 | `shutdown` | **Yes** | `{}` | `{ ok: true }` |

Unsupported optional methods MUST return `{ "ok": false, "error": { "code": "unsupported", "message": "..." } }` rather than crashing or hanging.

### Detailed Method Contracts

#### 1. `handshake`
Sent immediately after the host spawns the plugin process.

- **Params:**
  ```json
  { "protocol_version": 1, "app_version": "0.1.0" }
  ```
- **Result:**
  ```json
  {
    "protocol_version": 1,
    "plugin_id": "community.example",
    "engine_id": "community.example",
    "plugin_version": "0.1.0",
    "capabilities": { "...DriverCapabilities..." }
  }
  ```

#### 2. `test_connection`
Tests connectivity without keeping a long-lived session open (the host spawns an ephemeral subprocess, runs `handshake` -> `test_connection` -> `shutdown`).

- **Params:**
  ```json
  { "profile": { "...ConnectionProfile..." }, "password": "secret-or-empty-string" }
  ```
- **Result:**
  ```json
  { "server_version": "PostgreSQL 16.4", "latency_ms": 14.2 }
  ```

#### 3. `connect`
Establishes the dedicated connection owned by this subprocess for its remaining lifetime.

- **Params:**
  ```json
  { "profile": { "...ConnectionProfile..." }, "password": "secret-or-empty-string" }
  ```
- **Result:**
  ```json
  { "connected": true, "server_version": "PostgreSQL 16.4" }
  ```

#### 4. `load_schema`
Introspects schemas/databases, tables/collections, columns, primary/foreign keys, enums, indexes, and RLS policies.

- **Params:** `{}`
- **Result:** [`SchemaOverview`](/plugins/types/#schemaoverview)

#### 5. `fetch_table_page`
Fetches a paginated, optionally filtered & sorted slice of a table for Tsukori's virtualized Data Grid.

- **Params:** [`TablePageRequest`](/plugins/types/#tablepagerequest) directly (not nested):
  ```json
  {
    "schema": "public",
    "table": "users",
    "limit": 100,
    "offset": 0,
    "where_clause": null,
    "order_by_clause": null,
    "filter": { "column": "active", "op": "Equals", "value": "true" },
    "sort": { "column": "id", "direction": "Asc" }
  }
  ```
- **Result:** [`ColumnarResult`](/plugins/types/#columnarresult--columnbuffer)

#### 6. `execute_sql`
Executes arbitrary SQL or engine command text from the Workbench editor.

- **Params:**
  ```json
  { "sql": "SELECT id, name FROM users LIMIT 50;" }
  ```
- **Result:** [`ColumnarResult`](/plugins/types/#columnarresult--columnbuffer)

#### 7. `commit_staged_sql`
Executes a transactional DML batch generated by Tsukori's Staged Diffs engine (e.g. `BEGIN; UPDATE ...; INSERT ...; COMMIT;`). If any statement fails, the entire batch MUST roll back atomically.

- **Params:**
  ```json
  { "sql": "BEGIN;\nUPDATE \"public\".\"users\" SET \"active\" = TRUE WHERE \"id\" = 3;\nCOMMIT;" }
  ```
- **Result:**
  ```json
  { "message": "Committed 1 statement(s) atomically." }
  ```

#### 8. `cancel_running_query`
Requests immediate cancellation of an in-flight query on this connection. Sent **concurrently** while `execute_sql` or `fetch_table_page` is still running!

- **Params:**
  ```json
  { "target_request_id": 4 }
  ```
  (`target_request_id` is `u64 | null`; if `null` or omitted, cancel the currently active query.)
- **Result:**
  ```json
  { "message": "Cancelled query request #4." }
  ```

#### 9. `shutdown`
Gracefully closes the database connection, flushes the response, and exits the subprocess with exit code `0`.

- **Params:** `{}`
- **Result:** `{ "ok": true }`
