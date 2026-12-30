---
title: "Sessions and local services"
description: "See what is running, query several databases at once and find local servers."
---

## App sessions

![The list of sessions with one open connection and three consoles](../../assets/screens/en/app-sessions.webp)

The **App sessions** button at the left of the status bar lists your open connections with the state of each tab. From there you can stop a query, commit or roll back an open transaction, or disconnect.

## Query several connections at once

**Multiple sources** in the same panel runs one read-only `SELECT` over 2 to 12 connections. It works with PostgreSQL, MySQL, SQLite and DuckDB, and needs the DuckDB driver. SQLite and DuckDB sources must be existing database files, without an SSH tunnel. PostgreSQL and MySQL sources cannot use certificate files, a local socket, a named pipe, or SSH together with Verify Full, and PostgreSQL must sign in with a password, not a password file. DuckDB may have to download an extension first; Tsukori asks you to allow it for that run.

## Local databases

**Find local services** looks for Docker containers and Kubernetes pods with a database, using the command-line tools on your computer. You can start or stop a container, read its logs, forward a port of a pod and create a read-only connection.

## Debug Oracle procedures

With the experimental Oracle plugin, the panel can debug a procedure: load it, compile it for debugging, then step through it and watch variables. It must be a standalone procedure without parameters in your own schema. You need Oracle Instant Client and a connection that is not read-only.

:::caution
Debugging runs the procedure on the server. It may change data or hold locks.
:::
