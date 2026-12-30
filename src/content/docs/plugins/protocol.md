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
{"id":1,"method":"handshake","params":{"protocol_version": 2,"app_version":"0.1.0"}}\n
{"id":1,"ok":true,"result":{"protocol_version": 2,"plugin_id":"community.example",...}}\n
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
| `unsupported` | Unknown method, or an optional one (e.g. `cancel_running_query`) this engine does not have. |
| `invalid_params` | Missing or malformed RPC parameters or JSON frame. |
| `internal_error` | Unexpected internal panic/exception inside the plugin. |

## Protocol v2 RPC Methods

| # | Method | Required? | `params` Shape | `result` Shape |
| --- | --- | --- | --- | --- |
| 1 | `handshake` | **Yes** | `{ protocol_version, app_version }` | `{ protocol_version, plugin_id, engine_id, plugin_version, capabilities }` |
| 2 | `test_connection` | **Yes** | `{ profile, password, tunnel? }` | `{ server_version, latency_ms }` |
| 3 | `connect` | **Yes** | `{ profile, password, tunnel? }` | `{ connected, server_version }` |
| 4 | `load_schema` | **Yes** | `{}` | [`SchemaOverview`](/plugins/types/#schemaoverview) |
| 5 | `fetch_table_page` | **Yes** | [`TablePageRequest`](/plugins/types/#tablepagerequest) | [`ColumnarResult`](/plugins/types/#columnarresult--columnbuffer) |
| 6 | `execute_sql` | **Yes** | `{ sql, max_rows? }` | [`ColumnarResult`](/plugins/types/#columnarresult--columnbuffer) with `cursor_id?` |
| 7 | `commit_staged_sql` | **Yes** | `{ sql }` | `{ message }` |
| 8 | `cancel_running_query` | Recommended | `{ target_request_id? }` | `{ message }` |
| 9 | `open_session` | Recommended | `{ database? }` | `{ session_id }` |
| 10 | `close_session` | With `open_session` | `{}` | `{}` |
| 11 | `fetch_more` | With `cursor_id` | `{ cursor_id, max_rows }` | [`ColumnarResult`](/plugins/types/#columnarresult--columnbuffer) with `cursor_id?` |
| 12 | `close_cursor` | With `cursor_id` | `{ cursor_id }` | `{}` |
| 13 | `object_source` | With the `object_source` flag | `{ object }` | `{ source }` |
| 14 | `shutdown` | **Yes** | `{}` | `{ ok: true }` |
| 15 | `estimate_query` | Metered engines | `{ sql }` | Unsigned 64-bit byte count |
| 16 | `execute_approved` | Metered engines | `{ sql, estimated_bytes }` | `ColumnarResult` |
| 17 | `debug_procedure` | Oracle debugger | `{ action }` | `{ text, line, paused }` |

Unsupported optional methods, and any method your plugin does not know, MUST return `{ "ok": false, "error": { "code": "unsupported", "message": "..." } }` rather than crashing or hanging. Read `id` and `method` before `params`: newer apps send methods your plugin has never seen, and a request without a reply waits forever.

### Detailed Method Contracts

#### 1. `handshake`
Sent immediately after the host spawns the plugin process.

- **Params:**
  ```json
  { "protocol_version": 2, "app_version": "0.1.0" }
  ```
- **Result:**
  ```json
  {
    "protocol_version": 2,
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

When the host opened an SSH tunnel, `tunnel` is `{ "host", "port" }`. Dial that address instead of the one in `profile`, and keep `profile.host` as the name for TLS checks. The same holds for `connect`.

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
- **Missing file (optional):** a file-based plugin that does not want to create a database at a mistyped path fails with `The database file does not exist: <path>`. The app then asks the user, and connects again with `extra_options.create_file` set to `"true"` when a new file is wanted. The option is never saved.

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

With `max_rows`, a query with more rows than that can return only the first ones; see [Large results](/plugins/types/#large-results). A plugin that ignores it returns every row, as before.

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

#### `object_source`
Returns the SQL that created a view, routine, trigger or sequence. The app asks when the user opens the object, so `load_schema` does not need to read it.

- **Params:**
  ```json
  { "object": { "kind": "function", "schema": "public", "name": "total", "table": "", "signature": "order_id integer" } }
  ```
  `kind` is `view`, `materialized_view`, `function`, `procedure`, `trigger` or `sequence`. `table` is the table of a trigger. `signature` is the one `load_schema` returned, which tells functions of one name apart.
- **Result:**
  ```json
  { "source": "CREATE OR REPLACE FUNCTION public.total(order_id integer) ..." }
  ```

#### 14. `shutdown`
Gracefully closes the database connection, flushes the response, and exits the subprocess with exit code `0`.

- **Params:** `{}`
- **Result:** `{ "ok": true }`

---

### Experimental engine methods

The v2 host dispatches these methods only to the matching engine IDs. Every experimental plugin ships with its own `plugin.json`. Test both NDJSON and MessagePack with the shared protocol suite before publishing a build.

- `snowflake` and `bigquery` use an OAuth access token in the password field. The host requests an estimate for a single read-only statement, shows the bytes and asks for confirmation. An estimate is advisory. Keep only the latest estimate per session and consume it on the next execution attempt. Reject different SQL, a different byte count or an estimate aged 120 seconds or more. Reject direct SQL, grid reads and staged writes. Automatic refresh is unavailable.
- `cassandra` and `dynamodb` accept one table name or `SELECT * FROM table`. Return JSON documents. Keep native continuation tokens inside the plugin and expose an opaque cursor to the host. Table browsing starts at offset zero and advances in order. No joins, sorting, server filters or writes. DynamoDB uses AWS CLI v2 with a local profile and region. Scans can incur charges.
- `oracle` requires a separately installed Instant Client. For `debug_procedure`, use an action such as `{"Source":"MY_PROC"}`, `{"Compile":"MY_PROC"}`, `{"Start":{"name":"MY_PROC","points":[4,9]}}` or `{"Watch":"TOTAL"}`. Unit actions are strings: `"Over"`, `"Into"`, `"Out"`, `"Resume"` or `"Stop"`. Lines start at one. Zero means no source line. Only standalone, parameterless procedures in the connected user's schema are supported for execution. Require confirmation for compilation and execution. A read-only connection allows only source lookup and stop. Stop both sessions on close or error. Procedure side effects may persist if the procedure commits.
