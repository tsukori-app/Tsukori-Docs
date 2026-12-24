---
title: "Connections"
description: "Connect to a database directly or through an SSH tunnel."
---

Open the connection dialog with `Ctrl+Shift+D` (`⌘⇧D` on macOS). Fill in the fields, or start from a connection URL.

## Connection URLs

| Database | Schemes |
| --- | --- |
| PostgreSQL | `postgres://`, `postgresql://` |
| MySQL, MariaDB | `mysql://`, `mariadb://` |
| SQL Server | `mssql://`, `sqlserver://` |
| ClickHouse | `clickhouse://`, `clickhouses://` (TLS) |
| Redis, Valkey | `redis://`, `valkey://`, `rediss://` and `valkeys://` (TLS) |
| MongoDB | `mongodb://`, `mongodb+srv://` (TLS) |

## Environments

Label each connection **Local**, **Staging** or **Production**. Production connections are read-only by default, so a stray edit cannot reach live data.

## TLS

| Mode | Behavior |
| --- | --- |
| Disable | Never use TLS |
| Prefer | Use TLS when the server offers it (default) |
| Require | Refuse to connect without TLS |
| VerifyFull | Require TLS and check the server's certificate and host name |

Use **VerifyFull** for databases you reach over the internet.

## SSH tunnels

For a database behind a bastion, open the **SSH/SSL** tab and turn on the tunnel. You can sign in with a password, a private key file or your SSH agent, and add a jump host.

The first time you reach a server, Tsukori shows its fingerprint. Compare it with the one your administrator gave you before you trust it.

## Passwords

When you choose to save a password, it goes to Windows Credential Manager, the macOS Keychain or the Linux Secret Service.
