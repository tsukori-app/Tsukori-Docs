---
title: "Types and lifecycle"
description: "Shared data types, process lifecycle and cancellation."
---

## Shared `db-core` & `db-driver` Serde Types Reference

> **Important Serde Casing Note for Non-Rust Authors (Go / Node.js / Python):**
> Rust's `serde` serializes enums **externally tagged** using PascalCase variant names unless annotated with `#[serde(rename_all = "snake_case")]`. Pay close attention to exact casing below — especially `DataTypeCategory`, `ColumnBuffer`, `SslMode`, `EnvironmentTag`, `FilterOp`, and `SortDirection`.

### `ConnectionProfile`

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000",
  "name": "Local Analytics DB",
  "engine": "postgres",
  "engine_id": "community.example",
  "host": "127.0.0.1",
  "port": 5432,
  "database": "app",
  "username": "postgres",
  "file_path": null,
  "ssl_mode": "Prefer",
  "environment": "Local",
  "read_only": false,
  "is_demo": false,
  "extra_options": {
    "namespace": "main"
  }
}
```

- `ssl_mode`: `"Disable"` | `"Prefer"` | `"Require"` | `"VerifyFull"`
- `environment`: `"Local"` | `"Staging"` | `"Production"`
- `engine`: `"postgres"` | `"sqlite"` | `"mysql"` | `"mssql"` | `"click_house"` | `"redis"` | `"mongo_db"` | `"duck_db"` (legacy enum; plugins should inspect `engine_id` and `extra_options`).
- `password` is **never** inside `ConnectionProfile`; it is supplied separately in `test_connection` and `connect` params from the OS Keychain.

### `SchemaOverview`

```json
{
  "server_version": "Community Example Engine 0.1.0",
  "current_database": "demo_db",
  "current_user": "local",
  "roles": ["local"],
  "tables": [
    {
      "schema": "main",
      "name": "users",
      "estimated_rows": 3,
      "total_size_bytes": 512,
      "rls_enabled": false,
      "columns": [
        {
          "name": "id",
          "pg_type": "integer",
          "category": "Integer",
          "nullable": false,
          "is_primary_key": true,
          "default_expr": null,
          "foreign_key": null
        },
        {
          "name": "org_id",
          "pg_type": "uuid",
          "category": "Uuid",
          "nullable": false,
          "is_primary_key": false,
          "default_expr": null,
          "foreign_key": {
            "schema": "public",
            "table": "organizations",
            "column": "id"
          }
        }
      ],
      "policies": [
        {
          "policy_name": "tenant_isolation",
          "command": "SELECT",
          "permissive": true,
          "roles": ["authenticated"],
          "using_expr": "(org_id = current_org())",
          "check_expr": null
        }
      ],
      "indexes": [
        {
          "name": "users_pkey",
          "columns": ["id"],
          "is_unique": true,
          "is_primary": true,
          "method": "btree",
          "size_bytes": 16384,
          "scans": 42
        }
      ]
    }
  ],
  "enums": [
    {
      "schema": "public",
      "name": "user_role",
      "variants": ["admin", "member", "viewer"]
    }
  ]
}
```

#### `DataTypeCategory` Wire Values (`ColumnMeta.category`)

- Unit variants (JSON strings):
  `"Boolean"`, `"Integer"`, `"Float"`, `"Numeric"`, `"Text"`, `"Uuid"`, `"Timestamp"`, `"Date"`, `"Jsonb"`, `"Bytea"`, `"Vector"`
- Struct / tuple variants (externally tagged JSON objects):
  - Enum: `{ "Enum": { "type_name": "user_role", "variants": ["admin", "member"] } }`
  - Array: `{ "Array": { "element_type": "text" } }`
  - Other: `{ "Other": "inet" }`

### `TablePageRequest`

```json
{
  "schema": "public",
  "table": "users",
  "limit": 100,
  "offset": 0,
  "where_clause": "active = true",
  "order_by_clause": "id DESC",
  "filter": {
    "column": "email",
    "op": "Contains",
    "value": "@tsukori.com"
  },
  "sort": {
    "column": "id",
    "direction": "Desc"
  }
}
```

- `filter.op` (`FilterOp`): `"Equals"` | `"NotEquals"` | `"Contains"` | `"GreaterThan"` | `"LessThan"` | `"IsNull"` | `"IsNotNull"`
- `sort.direction` (`SortDirection`): `"Asc"` | `"Desc"`

### `ColumnarResult` & `ColumnBuffer`

Tsukori transfers query results in **column-oriented arrays** (`buffers[col_index]` has length `row_count`) rather than arrays of row maps, dramatically reducing allocations and wire size.

```json
{
  "columns": [
    { "name": "id", "pg_type": "integer", "category": "Integer", "nullable": false, "is_primary_key": true, "default_expr": null, "foreign_key": null },
    { "name": "name", "pg_type": "text", "category": "Text", "nullable": false, "is_primary_key": false, "default_expr": null, "foreign_key": null },
    { "name": "active", "pg_type": "boolean", "category": "Boolean", "nullable": false, "is_primary_key": false, "default_expr": null, "foreign_key": null },
    { "name": "score", "pg_type": "double precision", "category": "Float", "nullable": true, "is_primary_key": false, "default_expr": null, "foreign_key": null },
    { "name": "metadata", "pg_type": "jsonb", "category": "Jsonb", "nullable": true, "is_primary_key": false, "default_expr": null, "foreign_key": null }
  ],
  "buffers": [
    { "Int": [1, 2, 3] },
    { "Text": ["Ada Lovelace", "Grace Hopper", "Alan Turing"] },
    { "Bool": [true, true, false] },
    { "Float": [99.5, 98.0, null] },
    { "Json": ["{\"role\":\"admin\"}", "{\"role\":\"maintainer\"}", null] }
  ],
  "row_count": 3,
  "total_rows_estimate": 3,
  "execution_ms": 1.24,
  "command_tag": "SELECT 3",
  "executed_sql": "SELECT * FROM \"main\".\"users\" LIMIT 100 OFFSET 0"
}
```

Valid `ColumnBuffer` variants (externally tagged single-key object):
- `{ "Bool": Array<boolean | null> }`
- `{ "Int": Array<int64 | null> }`
- `{ "Float": Array<float64 | null> }`
- `{ "Text": Array<string | null> }`
- `{ "Json": Array<string | null> }` (each non-null element is a JSON-encoded **string**)


## Process Lifecycle & Concurrent `request_id` Cancellation

### 1-Subprocess-Per-Connection Model

Tsukori spawns **one plugin subprocess per open database connection** (plus an ephemeral subprocess for `test_connection`). A crash, memory leak, or stuck native C driver inside one connection never affects Tsukori's GPUI UI or other open database tabs.

```text
Host (ProcessDriver)                                  Plugin Subprocess
   │                                                          │
   ├── spawn(entrypoint / command + runtime_args) ───────────▶│
   ├── id=1  handshake { protocol_version: 1 } ──────────────▶│
   │◀─ id=1  ok { plugin_id, capabilities, ... } ─────────────┤
   ├── id=2  connect { profile, password } ──────────────────▶│
   │◀─ id=2  ok { connected: true, server_version } ──────────┤
   ├── id=3  load_schema {} ─────────────────────────────────▶│
   │◀─ id=3  ok { SchemaOverview } ───────────────────────────┤
   │                                                          │
   ├── id=4  execute_sql { sql: "SELECT pg_sleep(30)" } ─────▶│ (runs on worker task/thread)
   │         ... user clicks Cancel ...                       │
   ├── id=5  cancel_running_query { target_request_id: 4 } ──▶│ (read loop NEVER blocked!)
   │◀─ id=5  ok { message: "Cancelled query request #4." } ───┤
   │◀─ id=4  err { code: "query_cancelled", message: "..." } ─┤
   │                                                          │
   ├── id=6  shutdown {} ────────────────────────────────────▶│
   │◀─ id=6  ok { ok: true } ─────────────────────────────────┤
   │         process exits with code 0                        X
```

### Mandatory Concurrency Rules

1. **Never block the `stdin` reader loop on query execution:** If your plugin advertises `capabilities.query_cancellation: true`, dispatch `execute_sql` / `fetch_table_page` onto an async task, goroutine, or worker thread so `cancel_running_query` can be read and executed immediately.
2. **Synchronize writes to `stdout`:** Responses may complete out of order (e.g. `id=5` returning before `id=4`). Protect `stdout` writes with a mutex or single writer channel so two concurrent frames never interleave bytes.
3. **Exit cleanly on `shutdown` OR `stdin` EOF:** If the host drops `ProcessDriver`, `tokio::process::Command::kill_on_drop(true)` closes `stdin` and terminates the child process. Always exit cleanly when `stdin` reaches EOF so no orphan sidecars remain.
