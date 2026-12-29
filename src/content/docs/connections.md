---
title: "Connections"
description: "Connect to a database directly or through an SSH tunnel."
---

Open the connection form with `Ctrl+Alt+Shift+S` (`⌘;` on macOS). Fill in the fields, or paste a connection URL and select **Parse**. **Test Connection** checks the details without saving them.

In the list, a click selects a connection and a double-click connects. You can also duplicate, move or delete the selected connection, or copy its URL without the password. **Apply** saves your changes without connecting.

## Connection URLs

| Database | Schemes |
| --- | --- |
| PostgreSQL | `postgres://`, `postgresql://` |
| MySQL, MariaDB | `mysql://`, `mariadb://` |
| SQL Server | `mssql://`, `sqlserver://` |
| ClickHouse | `clickhouse://`, `clickhouses://` (TLS) |
| Redis, Valkey | `redis://`, `valkey://`, `rediss://` and `valkeys://` (TLS) |
| MongoDB | `mongodb://`, `mongodb+srv://` (TLS) |
| SQLite, DuckDB | `sqlite://`, `duckdb://` and the path of the file |

TLS settings and certificate files in the URL are read too. A URL with an unknown TLS mode, or with a certificate file the engine cannot use, is refused.

## Sign in

A user name and password work everywhere they are needed. Some databases have more ways, chosen on the **General** tab:

| Database | Other ways to sign in |
| --- | --- |
| PostgreSQL | A `pgpass` file, or an IAM token |
| SQL Server | Windows, or Microsoft Entra ID |
| MongoDB | X.509 client certificate |

For X.509 with MongoDB, choose **Verify Full**, use one PEM file with both the client certificate and its key, and connect without an SSH tunnel.

The same tab takes a named instance for SQL Server, a local socket for PostgreSQL and MySQL, a replica set for MongoDB, and Sentinel or Cluster for Redis.

When you choose to save a password, it goes to Windows Credential Manager, the macOS Keychain or the Linux Secret Service.

## Files

For SQLite and DuckDB, choose a file. If it does not exist, Tsukori asks before it creates a new, empty database.

## Environments and read-only

Label each connection **Local**, **Staging** or **Production**. Production connections are read-only by default, so a stray edit cannot reach live data. You can make any connection read-only on the **Options** tab, or lock and unlock an open one from the title bar.

A read-only connection runs only statements that are known to read. PostgreSQL, MySQL, ClickHouse, SQLite and DuckDB refuse writes themselves as well.

## TLS

| Mode | Behavior |
| --- | --- |
| Disable | Never use TLS |
| Prefer | Use TLS when the server offers it (default) |
| Require (TLS) | Refuse to connect without TLS |
| Verify CA | Require TLS and check who signed the certificate, but not the host name. PostgreSQL only |
| Verify Full | Require TLS and check the certificate and the host name |

Use **Verify Full** for databases you reach over the internet. PostgreSQL and MySQL connections can also use your own CA file, and a client certificate with its key.

## SSH tunnels

For a database behind a bastion, open the **SSH/SSL** tab and turn on the tunnel. You can sign in with a password, a private key file or your SSH agent, and add a jump host.

SSH settings have a name, so several connections can share them. **Test SSH** checks the tunnel alone. When a connection fails, the message tells you whether SSH or the database was the problem.

The first time you reach a server, Tsukori shows its fingerprint. Compare it with the one your administrator gave you before you trust it. Known hosts and revoked keys in your `known_hosts` file are respected.

## Options

The **Options** tab holds settings for the sessions of one connection:

- **Schemas** and **Objects**: patterns for the names the explorer lists, such as `public, app_*`. `!tmp_*` leaves names out.
- Manual transactions in new consoles (PostgreSQL, MySQL, SQL Server and SQLite files).
- One session for all consoles (PostgreSQL, SQL Server, SQLite and DuckDB). It cannot be combined with manual transactions.
- Load only the structure when you refresh.
- **Keep Alive** and **Idle Limit**: seconds between checks while idle, and seconds without use until it disconnects.
- **Time Zone** (PostgreSQL and MySQL) and **Startup SQL**, used for every new session. They appear when the driver supports them.

The **Advanced** tab takes session settings such as `statement_timeout`, `sql_mode` or `busy_timeout`. It suggests the names a driver knows. Do not put passwords on these two tabs: they are saved without encryption.

## Folders and colors

Right-click a connection to move it to a folder or give it a color. The color tints its rows in the explorer, its editor tabs and the status bar. A connection without a color takes the one of its folder. Production is red until you choose another color.

## Cloud databases

The connection form can list RDS, Cloud SQL and Azure databases. It uses the command-line tool of the provider, which must be installed and signed in. Databases you select are added as read-only connections.
