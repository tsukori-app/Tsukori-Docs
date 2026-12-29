---
title: "Plugin SDK overview"
description: "How database plugins work, and what Tsukori trusts."
---

Tsukori runs every database driver as a separate process. To add an engine, you ship a `.tsukori-plugin` archive with a `plugin.json` manifest and your program, written in Rust, Go, Node.js, Python or any language that can use `stdin` and `stdout`.

:::note
File paths such as `examples/` and `scripts/` refer to the Tsukori source repository, which is not public yet.
:::

These pages describe protocol 2. A driver made for protocol 1 must be updated before Tsukori loads it.

## Architecture at a Glance

```text
┌─────────────────────────────────────────────────────────────────────────┐
│ Tsukori Desktop App (GPUI + Tokio Host)                                 │
│  ┌────────────────┐     ┌─────────────────────────────────────────────┐ │
│  │ PluginManager  │────▶│ DriverRegistry (keyed by engine_id)         │ │
│  │ (install/verify│     │   └─ ProcessDriverFactory -> ProcessDriver  │ │
│  │  Ed25519+SHA256)     └──────────────────────┬──────────────────────┘ │
└────────────────────────────────────────────────┼────────────────────────┘
                                                 │ 1 subprocess per connection
                    stdin  (RPC requests)  ──────▼──────▶  ┌──────────────────────────┐
                    stdout (RPC responses) ◀─────────────  │ Plugin Sidecar Process   │
                    stderr (diagnostic logs) ◀─ ring buf   │ (Rust / Go / Node / Py)  │
                                                           └─────────────┬────────────┘
                                                                         │ Native DB wire protocol
                                                                         ▼
                                                                 Target Database
```

Key design principles:
- **Zero-copy-friendly binary codec or effortless JSON:** Compiled drivers (Rust, Go, C++) typically choose `wire_format: "msgpack"` for high-throughput columnar result transfer. Scripted or lightweight plugins (Node.js, Python) can choose `wire_format: "json"` (NDJSON) with zero external dependencies.
- **Strict `stdout` hygiene:** `stdout` is **exclusively** for Protocol v2 frames. Write all diagnostics, warnings, and debug logs to `stderr` (Tsukori captures `stderr` in a bounded ring buffer for crash reports and logs).
- **100% Free-tier plugins:** All database engine plugins work for Free, Pro, and Team users.

## Security & 3-Tier Trust Model

> **Security Boundary Note:** Database plugins execute as **native OS subprocesses under the user's OS account** — subprocess separation provides **crash isolation, deterministic memory reclamation, OS Keychain credential scoping, and scrubbing of host-only secret environment variables**, **NOT an OS security sandbox**. Community and sideloaded plugins are also prevented from claiming the reserved names of official plugins (see `id` and `engine_id` in the manifest table) or replacing higher-trust installed plugins.

Because database plugins run as native OS subprocesses with access to active connection credentials passed over `stdin`, Tsukori enforces a strict **3-tier trust model**:

| Tier | `trust_tier` | Distribution & Verification | Enterprise Policy |
| --- | --- | --- | --- |
| **Tier 1: Official** | `"official"` | Built by Tsukori GitHub Actions (`release-plugins.yml`), served from Cloudflare R2 (`https://plugins.tsukori.com/v1/...`) with dedicated GitHub Releases fallback tag (`plugins-v1`). Catalog verified via embedded **Ed25519** public key (`registry.json.sig` via `ring::signature::ED25519`) + `sequence` anti-rollback & `expires_at` freshness + per-artifact **SHA-256**. | Always allowed |
| **Tier 2: Community Registry** | `"community"` | Submitted via Pull Request to Tsukori's registry, source-reviewed by maintainers, and **SHA-256-pinned** inside the Ed25519-signed `registry.json` catalog. | Allowed (pinned hash verified on download) |
| **Tier 3: Sideloaded** | `"sideloaded"` | Local `.tsukori-plugin` file or direct HTTPS URL. Requires an **explicit user confirmation prompt** warning that native code will execute on the machine (optional SHA-256 pin supported). | **Blocked** when the workspace `PluginInstallPolicy.block_sideloaded_plugins == true` (set by a host extension) |

### Plugin Author Security Checklist

- **Never log credentials:** Never write `params.password`, connection URIs with embedded passwords, or JWT secrets to `stderr`, temp files, or error messages.
- **Never pass secrets on CLI args or env vars:** Tsukori passes credentials exclusively over the private `stdin` pipe during `test_connection` and `connect`.
- **Validate TLS certificates by default:** Respect `profile.ssl_mode` (`Require` / `VerifyFull`); never silently disable certificate validation when `VerifyFull` is requested.
- **Keep archives clean:** Never include symlinks, `..` traversal paths, or unrelated files in `.tsukori-plugin` archives (Tsukori's extractor rejects any archive entry containing `..` or absolute paths).
