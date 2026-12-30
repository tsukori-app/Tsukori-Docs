---
title: "Connections"
description: "Connect to a database directly or through an SSH tunnel."
---

Open the connection form with `Ctrl+Alt+Shift+S` (`⌘;` on macOS), or with **New Data Source** in the **+** menu of the explorer.

![The connection form with the General tab](../../assets/screens/en/connection-general.webp)

## Add a connection

1. Select **+** above the list.
2. Choose the **Engine**. If its driver is not installed, Tsukori offers to install it.
3. Enter the host, port, user, password and database. You can also paste a connection URL and select **Parse** to fill in the fields.
4. Choose the **Environment**: Local, Staging or Production.
5. Select **Test Connection**. It checks the details without saving them.
6. Select **Save & Connect**.

For a connection that exists the last button is **Update & Connect**. **Apply** saves your changes without connecting.

### Buttons above the list

| Button | Does |
| --- | --- |
| **+** | Adds a connection |
| **−** | Deletes the selected connection and its saved password. The database is not changed |
| Duplicate | Copies the connection, so you can change a few details |
| Link | Copies the URL without the password |
| Folder | Sets the folder and color |
| **AWS**, **GCP**, **Azure** | List [cloud databases](#cloud-databases) |

A click in the list selects a connection, and a double-click connects.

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

Label each connection **Local**, **Staging** or **Production**. Production connections are read-only by default, so a stray edit cannot reach live data. You can make any connection read-only on the **Options** tab, or lock and unlock an open one from the status bar.

A read-only connection runs only statements that are known to read. PostgreSQL, MySQL, ClickHouse, SQLite and DuckDB refuse writes themselves as well.


## TLS

Choose the mode on the **SSH/SSL** tab.

![The SSH/SSL tab with TLS modes, certificate files and the SSH tunnel](../../assets/screens/en/connection-ssh-ssl.webp)

| Mode | Behavior |
| --- | --- |
| Disable | Never use TLS |
| Prefer | Use TLS when the server offers it (default) |
| Require (TLS) | Refuse to connect without TLS |
| Verify CA | Require TLS and check who signed the certificate, but not the host name. PostgreSQL only |
| Verify Full | Require TLS and check the certificate and the host name |

Use **Verify Full** for databases you reach over the internet. PostgreSQL and MySQL connections can also use your own CA file, and a client certificate with its key.

## SSH tunnels

For a database behind a bastion:

1. Open the **SSH/SSL** tab and turn on **SSH tunnel**.
2. Enter the host and user of the SSH server. Sign in with a password, a private key file or your SSH agent.
3. Add a jump host if you need one.
4. Select **Test SSH**, then **Test Connection**.

SSH settings have a name, so several connections can share them. **Test SSH** checks the tunnel alone. When a connection fails, the message tells you whether SSH or the database was the problem.

The first time you reach a server, Tsukori shows its fingerprint. Compare it with the one your administrator gave you before you trust it. Known hosts and revoked keys in your `known_hosts` file are respected.

## Options

![The Options tab](../../assets/screens/en/connection-options.webp)

The **Options** tab holds settings for the sessions of one connection:

- **Schemas** and **Objects**: patterns for the names the explorer lists, such as `public, app_*`. `!tmp_*` leaves names out.
- **Manual Transactions in New Consoles** (PostgreSQL, MySQL, SQL Server and SQLite files).
- **One Session for All Consoles** (PostgreSQL, SQL Server, SQLite and DuckDB). It cannot be combined with manual transactions.
- **Load the Structure Only on Refresh**: Tsukori shows what it read before until you refresh.
- **Keep Alive** and **Idle Limit**: seconds between checks while idle, and seconds without use until it disconnects.
- **Time Zone** (PostgreSQL and MySQL) and **Startup SQL**, used for every new session. They appear when the driver supports them.

![The Advanced tab with the options a PostgreSQL driver knows](../../assets/screens/en/connection-advanced.webp)

The **Advanced** tab takes session settings such as `statement_timeout`, `sql_mode` or `busy_timeout`. It suggests the names a driver knows. Do not put passwords on these two tabs: they are saved without encryption.

## Folders and colors

Right-click a connection to move it to a folder or give it a color. The color tints its rows in the explorer, its editor tabs and the status bar. A connection without a color takes the one of its folder. Production is red until you choose another color.

## Cloud databases

The connection form can list RDS, Cloud SQL and Azure databases. It uses the command-line tool of the provider, which must be installed and signed in. Databases you select are added as read-only connections.
