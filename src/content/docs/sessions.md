---
title: "Sessions and local services"
description: "See what is running, query several databases at once and find local servers."
---

## App sessions

The **App sessions** button in the title bar lists your open connections with the state of each tab. From there you can stop a query, commit or roll back an open transaction, or disconnect.

## Query several connections at once

**Multiple sources** in the same panel runs one read-only `SELECT` over 2 to 12 connections. It works with PostgreSQL, MySQL, SQLite and DuckDB, and needs the DuckDB driver. DuckDB may have to download an extension first; Tsukori asks you to allow it for that run.

## Local databases

**Find local services** looks for Docker containers and Kubernetes pods with a database, using the command-line tools on your computer. You can start or stop a container, read its logs, forward a port of a pod and create a read-only connection.

## Debug Oracle procedures

With the experimental Oracle plugin, the panel can debug a procedure: load it, compile it for debugging, then step through it and watch variables.

:::caution
Debugging runs the procedure on the server. It may change data or hold locks.
:::
