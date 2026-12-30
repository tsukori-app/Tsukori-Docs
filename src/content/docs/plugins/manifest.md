---
title: "Manifest"
description: "Every field of plugin.json."
---

Every `.tsukori-plugin` ZIP archive MUST contain a valid `plugin.json` file at the **archive root**.

### Top-Level Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `schema_version` | `u32` | Yes | Manifest schema version. Must be `1`. |
| `kind` | `"driver" \| "theme"` | No | What the plugin adds. Defaults to `"driver"`. The rest of this table describes a driver; see [Theme Plugins](/plugins/manifest/#theme-plugins-kind-theme) for a theme. |
| `id` | `string` | Yes | Globally unique plugin identifier matching `^[a-z0-9][a-z0-9._-]{1,63}$` (e.g. `acme.clickhouse`, `community.example`). Ids that start with `tsukori.` are reserved for official plugins. |
| `name` | `string` | Yes | Human-readable display name shown in the Plugin Manager and Connection dialog. |
| `engine_id` | `string` | Yes | Engine identifier registered in `DriverRegistry` (`^[a-z0-9][a-z0-9._-]{0,63}$`). Reserved for official plugins, with their aliases: `postgres`, `sqlite`, `mysql`, `mssql`, `clickhouse`, `redis`, `mongodb`, `duckdb`, `bigquery`, `cassandra`, `cockroachdb`, `dynamodb`, `oracle`, `redshift`, `snowflake` and everything that starts with `tsukori.`. Third-party plugins must namespace custom engines (e.g. `community.example`, `acme.surrealdb`). |
| `version` | `string` | Yes | Plugin SemVer string (e.g. `0.1.0`, `1.2.3-beta.1`). |
| `protocol_version` | `u32` | Yes | Supported Tsukori Plugin Protocol version. Must be `2`. |
| `min_app_version` | `string` | Yes | Minimum Tsukori Desktop version required (SemVer, e.g. `0.1.0`). An older app does not install or load the plugin. |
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
| `advanced_options` | `{ key, placeholder }[]` | No | Names the Advanced tab of the connection form suggests, each with an example value. They arrive in `ConnectionProfile.extra_options`. The form warns about any other name. |

### Theme Plugins (`kind: "theme"`)

A theme plugin holds only colors and never runs code. It carries one or more themes. The user installs it like any sideloaded plugin, then picks one of its themes in **Settings > Appearance**.

```json
{
  "schema_version": 1,
  "kind": "theme",
  "id": "example.night",
  "name": "Night",
  "version": "1.0.0",
  "min_app_version": "0.1.0",
  "author": "Example",
  "license": "MIT",
  "description": "A dark theme.",
  "themes": [
    {
      "id": "night",
      "name": "Night",
      "base": "dark",
      "colors": { "canvas": "#101418", "border": "#FFFFFF1C" },
      "syntax": { "keyword": "#7AA2F7" }
    }
  ]
}
```

- `id` (letters, digits, `.`, `-`, `_`) is unique in the plugin and stays the same between versions, because the settings of the user keep it. `name` is what the user sees, so write it in full: `GitHub Dark`, not `Dark`.
- `base` is `"dark"` or `"light"`. It supplies every color you leave out, and decides whether the app counts as dark or light.
- `colors` maps a color name to `#RRGGBB` or `#RRGGBBAA` (the last two digits are the opacity). An unknown name or a bad value stops the install, and the error names the entry.
- `syntax` sets the colors of SQL and JSON text in the same format. A name you leave out takes its color from the palette: keywords use `accent`, strings use `emerald`.
- `entrypoint`, `command`, `runtime_args` and `engine_id` are refused. `protocol_version` and `capabilities` are not needed.
- A theme and a driver cannot replace each other under the same `id`.
- When the chosen theme is removed, disabled, blocked by policy or its file is damaged, the app goes back to the built-in appearance.

Color names, the same as the fields of `AppPalette` in `crates/app/src/theme.rs`:

| Group | Names |
| --- | --- |
| Surfaces | `canvas`, `surface`, `elevated`, `panel_header`, `table_header_bg`, `row_alt`, `backdrop`, `backdrop_subtle` |
| Lines | `border`, `border_subtle`, `table_header_border`, `selection_border` |
| Text and icons | `text`, `text_muted`, `text_dim`, `icon_muted`, `on_accent` |
| Interaction | `accent`, `accent_bg`, `selection_bg`, `hover`, `active`, `close_hover_bg` |
| Status | `emerald`, `emerald_bg`, `amber`, `amber_bg`, `yellow`, `crimson`, `crimson_bg`, `sky`, `sky_bg`, `violet`, `violet_bg` |

Names for `syntax`: `keyword`, `data_type`, `function`, `string`, `number`, `comment`, `operator`, `punctuation`, `table`, `column`. In JSON, keys use `data_type`, and `true`, `false` and `null` use `function`.

**Limits:** ER diagrams, the AI chat glow and other separate palettes keep their built-in dark or light colors, chosen by `base`. The install dialog for a file or URL shows the same native code warning as for a driver, because the archive has not been opened at that point.

The official themes are in `themes/`: `nord` is the shortest example, `github` carries five themes. Package one with `--plugin-dir themes/nord`; the target is always `any`. A theme based on the work of others needs their `LICENSE` file beside `plugin.json`, which goes into the package.

### `capabilities` (`DriverCapabilities`)

```json
{
  "schemas": true,
  "enums": false,
  "transactions": true,
  "inline_editing": true,
  "modify_table_ddl": false,
  "query_cancellation": true,
  "is_file_based": false,
  "view_mode": "sql"
}
```

- `view_mode` is one of `"sql"`, `"key_value"`, or `"document"`.
- `checked_commit` (default `false`): `commit_staged_sql` rolls the whole script back and returns an error when an `UPDATE` or `DELETE` in it does not match exactly one row. The grid then adds the loaded values of edited cells to `WHERE`, so an edit never overwrites a newer one. Count matched rows, not changed rows.
- `object_source` (default `false`): the plugin answers `object_source`.
- `session_setup` (default `false`): the plugin runs the statements of `profile.session_setup(engine)` (advanced options, time zone and startup SQL) on every session it opens, also after a reconnect, and fails to connect when one fails. Without the flag the app refuses to connect a profile that has them.
- `tls_files` (default `false`): the plugin uses the CA file, client certificate and client key in `profile.options.tls`, or fails to connect. Without the flag the app refuses to connect a profile that has them.
- `inline_editing`, `modify_table_ddl`, `transactions`, `query_cancellation`: without the flag the app leaves out the commands that need it, or says why they do nothing.
- `grid_filtering` (default `true`): `fetch_table_page` applies `filters` and `sort`. Set it to `false` to leave filters and sorting out of the grid.
- `read_only` (default `false`): the plugin refuses every statement that writes, also from a console.
- The list of engines shows a level that follows from these flags: "View only" with `read_only`; "Full support" with `inline_editing` and, for SQL engines, `modify_table_ddl`; otherwise "Basic support".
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
  "engine_id": "acme.duckdb",
  "version": "0.1.0",
  "protocol_version": 2,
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
