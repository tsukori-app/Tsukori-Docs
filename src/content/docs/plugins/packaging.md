---
title: "Test, package and publish"
description: "Package a plugin, install it locally and submit it."
---

## Testing, Packaging & Sideloading

### Testing Checklist

Before packaging, verify your plugin with an automated subprocess test (like `examples/community-plugin-node/plugin.test.mjs`) covering:
1. `handshake` returns `protocol_version: 2` and rejects mismatched protocol versions with `protocol_mismatch`.
2. `test_connection` succeeds on valid targets and returns `connection_failed` on bad credentials/paths.
3. `load_schema` emits valid `SchemaOverview` with PascalCase `DataTypeCategory` values.
4. `fetch_table_page` emits valid `ColumnarResult` with externally-tagged `ColumnBuffer` arrays (`{ "Int": [...] }`, `{ "Text": [...] }`, etc.) matching `row_count`.
5. `execute_sql` & `commit_staged_sql` handle both success and error/rollback cleanly.
6. If `capabilities.query_cancellation == true`, `cancel_running_query` interrupts an in-flight query concurrently without deadlocking `stdin`.
7. Zero non-protocol output ever appears on `stdout` (all logs on `stderr`).
8. A request with an unknown method gets an `unsupported` error with the same `id`.
9. `shutdown` returns `{ "ok": true }` and exits with code `0`.

### Packaging into `.tsukori-plugin`

A `.tsukori-plugin` file is a standard ZIP archive named `<id>-<version>-<target>.tsukori-plugin` containing `plugin.json` at the root plus your platform binary or script files.

Valid target labels:
- `windows-x64`, `windows-arm64`
- `macos-arm64`, `macos-x64`
- `linux-x64`, `linux-arm64`
- `any` (themes, and cross-platform runtime plugins using `command` + `runtime_args`)

#### Windows (PowerShell 5.1 / PowerShell 7)

```powershell
# Package a directory-based script plugin:
powershell -ExecutionPolicy Bypass -File .\scripts\package-plugin.ps1 `
  -PluginDir .\examples\community-plugin-node `
  -Target any

# Package a compiled native binary + manifest:
pwsh -File .\scripts\package-plugin.ps1 `
  -Manifest .\crates\driver-postgres\plugin.json `
  -Binary .\target\release\tsukori-driver-postgres.exe `
  -Target windows-x64
```

#### macOS & Linux (Bash)

```bash
# Package a directory-based script plugin:
./scripts/package-plugin.sh \
  --plugin-dir examples/community-plugin-node \
  --target any

# Package a compiled native binary + manifest:
./scripts/package-plugin.sh \
  --manifest crates/driver-postgres/plugin.json \
  --binary target/release/tsukori-driver-postgres \
  --target linux-x64
```

Both scripts:
1. Validate every required field in `plugin.json` and block path traversal (`..` / absolute paths).
2. Create a deterministic POSIX-path ZIP archive in `dist/plugins/<id>-<version>-<target>.tsukori-plugin` (preserving `0755` Unix executable bits on macOS/Linux).
3. Compute the exact byte size and lowercase hex SHA-256 digest (`<archive>.sha256`).

### Local Install Layout & Sideloading

Tsukori stores installed plugins under the OS local application data directory:
- **Windows:** `%LOCALAPPDATA%\tsukori\plugins\`
- **macOS:** `~/Library/Application Support/tsukori/plugins/`
- **Linux:** `$XDG_DATA_HOME/tsukori/plugins/` (or `~/.local/share/tsukori/plugins/`)

Layout:
```text
plugins/
├── installed.json
├── tsukori.driver.postgres/
│   └── 0.1.0/
│       ├── plugin.json
│       └── tsukori-driver-postgres[.exe]
└── community.example/
    └── 0.1.0/
        ├── plugin.json
        └── index.mjs
```

To sideload during development:
1. Open **Settings → Database Plugins** and go to **Sideload Third-Party Plugin**.
2. Optionally paste the SHA-256 digest, then choose **Install .tsukori-plugin File...**, or enter the HTTPS address of the archive and choose **Install from URL**.
3. Confirm the explicit security prompt. Tsukori validates `plugin.json`, checks `protocol_version == 2`, extracts with zip-slip protection, marks the binary executable on Unix, and hot-registers the engine into `DriverRegistry` immediately — no app restart required.

## Submitting to the Community Plugin Registry

Once your plugin is tested, open-source (or publicly inspectable), and published with tagged GitHub Release assets:

### 1. Build & Hash Release Archives

Package your `.tsukori-plugin` archives for each supported platform (`windows-x64`, `macos-arm64`, `linux-x64`, or `any`) and publish them under an immutable HTTPS release URL (e.g. GitHub Releases).

### 2. Registry Entry Format (`registry.json`)

Community plugins appear in Tsukori's Ed25519-signed `registry.json` catalog using this exact schema:

```json
{
  "schema_version": 1,
  "generated_at": "2026-12-20T00:00:00Z",
  "sequence": 1766188800,
  "expires_at": "2027-01-19T00:00:00Z",
  "plugins": [
    {
      "id": "community.example",
      "name": "Community CSV & KV Engine (Node.js)",
      "engine_id": "community.example",
      "version": "0.1.0",
      "protocol_version": 2,
      "min_app_version": "0.1.0",
      "trust_tier": "community",
      "author": "Your Name or Org",
      "homepage": "https://github.com/your-org/tsukori-plugin-example",
      "license": "Apache-2.0",
      "description": "Short description of the database engine.",
      "icon_svg": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\">...</svg>",
      "capabilities": {
        "schemas": true,
        "enums": false,
        "transactions": true,
        "inline_editing": true,
        "modify_table_ddl": false,
        "query_cancellation": true,
        "is_file_based": true,
        "view_mode": "sql"
      },
      "artifacts": {
        "any": {
          "url": "https://github.com/your-org/tsukori-plugin-example/releases/download/v0.1.0/community.example-0.1.0-any.tsukori-plugin",
          "fallback_url": null,
          "size_bytes": 15334,
          "sha256": "<64-char-lowercase-hex-sha256>"
        }
      }
    }
  ]
}
```

A theme has `"kind": "theme"` and `themes`, copied from its `plugin.json`, in place of `engine_id`, `protocol_version` and `capabilities`. Its only artifact is `any`. The app skips an entry it cannot read, such as a newer kind of plugin.

### 3. Open a Community Registry Pull Request

Include in your PR description:
1. Link to the public source repository and exact release tag.
2. Exact `sha256` and `size_bytes` for every target `.tsukori-plugin` archive (immutable release URLs — never floating `latest` URLs).
3. Test output showing your plugin passes Protocol v2 `handshake`, `connect`, `load_schema`, `fetch_table_page`, `execute_sql`, and `shutdown`.
4. Confirm catalog schema validity locally with:
   ```bash
   node scripts/sign-registry.mjs --validate-only path/to/registry.json
   ```

After maintainer review and merge, Tsukori's release pipeline re-signs the exact raw bytes of `registry.json` into `registry.json.sig` using `scripts/sign-registry.mjs` (Ed25519) and publishes it to `https://plugins.tsukori.com/v1/registry.json` + GitHub Releases.
