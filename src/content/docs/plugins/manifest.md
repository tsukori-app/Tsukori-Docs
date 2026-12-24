---
title: "Manifest"
description: "Every field of plugin.json."
---

Every `.tsukori-plugin` ZIP archive MUST contain a valid `plugin.json` file at the **archive root**.

### Top-Level Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `schema_version` | `u32` | Yes | Manifest schema version. Must be `1`. |
| `id` | `string` | Yes | Globally unique plugin identifier matching `^[a-z0-9][a-z0-9._-]{1,63}$` (e.g. `tsukori.postgres`, `acme.clickhouse`, `community.example`). |
| `name` | `string` | Yes | Human-readable display name shown in the Plugin Manager and Connection dialog. |
| `engine_id` | `string` | Yes | Engine identifier registered in `DriverRegistry` (`^[a-z0-9][a-z0-9._-]{0,63}$`). Built-in engine IDs: `postgres`, `sqlite`, `mysql`, `mssql`, `clickhouse`, `redis`, `mongodb`, `duckdb`. Third-party plugins should namespace custom engines (e.g. `community.example`, `acme.surrealdb`). |
| `version` | `string` | Yes | Plugin SemVer string (e.g. `0.1.0`, `1.2.3-beta.1`). |
| `protocol_version` | `u32` | Yes | Supported Tsukori Plugin Protocol version. Must be `1`. |
| `min_app_version` | `string` | Yes | Minimum Tsukori Desktop version required (SemVer, e.g. `0.1.0`). |
| `wire_format` | `"msgpack" \| "json"` | No | Framing codec used on `stdin`/`stdout`. Defaults to `"msgpack"`. |
| `author` | `string` | Yes | Author or organization name. |
| `homepage` | `string` | No | Project or repository HTTPS URL. |
| `license` | `string` | Yes | SPDX license identifier (e.g. `Apache-2.0`, `MIT`). |
| `description` | `string` | Yes | Short summary displayed in the Plugin Manager. |
| `entrypoint` | `PlatformEntrypoints` | Conditional | Relative paths to compiled executables per OS: `{ "windows"?: string, "macos"?: string, "linux"?: string }`. Paths MUST be relative (no leading `/` or `\`, no drive letters, no `..`). Required unless `command` is specified. |
| `command` | `string \| null` | Conditional | Runtime executable resolved via `PATH` (e.g. `"node"`, `"python3"`). Spawned with `current_dir` set to the plugin's extracted install directory. Required if `entrypoint` is omitted. |
| `runtime_args` | `string[]` | No | Arguments passed to `command` (e.g. `["index.mjs"]` or `["-u", "plugin.py"]`). Defaults to `[]`. |
| `icon_svg` | `string \| null` | No | Optional inline `<svg ...>...</svg>` badge icon rendered in the UI. |
| `uri_schemes` | `string[]` | No | Connection URI schemes handled by this plugin (e.g. `["postgres", "postgresql"]`). |
| `file_extensions` | `string[]` | No | Local file extensions for file-based engines (e.g. `["db", "sqlite", "sqlite3"]`). |
| `default_port` | `u16` | No | Default TCP port pre-filled in the Connection dialog (`0` for file-based/in-memory engines). |
| `default_username` | `string` | No | Default username pre-filled in the Connection dialog (`""` when unused). |
| `capabilities` | `DriverCapabilities` | Yes | Feature flags controlling enabled Tsukori workspace panels. |
| `dialect_hint` | `DialectHint \| null` | No | SQL dialect hint for autocomplete, syntax highlighting, quoting, and staged DML generation. Values: `"postgres"`, `"sqlite"`, `"mysql"`, `"mssql"`, `"clickhouse"` (alias `"click_house"`), `"duckdb"` (alias `"duck_db"`), `"generic_sql"`, `"none"`. |
| `connection_fields` | `ConnectionFieldSpec[]` | No | Custom connection form fields rendered dynamically by Tsukori and passed in `ConnectionProfile.extra_options`. |

### `capabilities` (`DriverCapabilities`)

```json
{
  "schemas": true,
  "enums": false,
  "transactions": true,
  "inline_editing": true,
  "modify_table_ddl": false,
  "lock_linter": false,
  "query_cancellation": true,
  "is_file_based": false,
  "view_mode": "sql"
}
```

- `view_mode` is one of `"sql"`, `"key_value"`, or `"document"`.
- Only set a capability flag to `true` if your plugin implements the corresponding RPC method(s).

### `connection_fields` (`ConnectionFieldSpec`)

Custom fields let third-party plugins declare engine-specific settings (warehouse name, auth token, CSV delimiter, TLS CA path, cluster mode, etc.) without modifying Tsukori's UI:

| Field | Type | Description |
| --- | --- | --- |
| `key` | `string` | Key stored inside `ConnectionProfile.extra_options` (e.g. `"csv_path"`). |
| `label` | `string` | Human-readable label shown in the connection form. |
| `kind` | `"text" \| "number" \| "secret" \| "select" \| "file_path" \| "bool"` | Input widget type. |
| `required` | `bool` | Whether the user must provide a non-empty value before connecting. |
| `default_value` | `string \| null` | Optional initial string value (for `"bool"`, use `"true"` or `"false"`). |
| `placeholder` | `string \| null` | Optional input placeholder text. |
| `options` | `string[]` | Choice list when `kind == "select"`. |

### Example A: Compiled Binary Plugin (`wire_format: "msgpack"`)

```json
{
  "schema_version": 1,
  "id": "acme.duckdb",
  "name": "DuckDB",
  "engine_id": "duckdb",
  "version": "0.1.0",
  "protocol_version": 1,
  "min_app_version": "0.1.0",
  "wire_format": "msgpack",
  "author": "Acme Data Tools",
  "homepage": "https://github.com/acme/tsukori-driver-duckdb",
  "license": "Apache-2.0",
  "description": "High-speed analytical DuckDB driver plugin for Tsukori.",
  "entrypoint": {
    "windows": "tsukori-driver-duckdb.exe",
    "macos": "tsukori-driver-duckdb",
    "linux": "tsukori-driver-duckdb"
  },
  "uri_schemes": ["duckdb"],
  "file_extensions": ["duckdb", "ddb", "parquet"],
  "default_port": 0,
  "default_username": "",
  "capabilities": {
    "schemas": true,
    "enums": true,
    "transactions": true,
    "inline_editing": true,
    "modify_table_ddl": true,
    "lock_linter": false,
    "query_cancellation": true,
    "is_file_based": true,
    "view_mode": "sql"
  },
  "dialect_hint": "duckdb",
  "connection_fields": [
    {
      "key": "memory_limit",
      "label": "Memory Limit",
      "kind": "text",
      "required": false,
      "default_value": "4GB",
      "placeholder": "4GB",
      "options": []
    }
  ]
}
```

### Example B: Interpreted Script Plugin (`wire_format: "json"`)

See the working reference plugin at `examples/community-plugin-node/plugin.json`, which uses `"wire_format": "json"`, `"command": "node"`, and `"runtime_args": ["index.mjs"]`.
