---
title: "AI apps (MCP)"
description: "Let AI apps on your computer read the databases you choose."
---

AI apps that support MCP, such as Claude Code and Codex, can read your databases through Tsukori. This is off by default and works with PostgreSQL, MySQL and SQLite connections.

## Connect an app

![The AI Apps page with the allowed tools and databases](../../assets/screens/en/settings-mcp.webp)

1. Open **Settings → AI Apps (MCP)**, turn on access, and choose the databases AI apps may read.
2. Use the button for Claude Code or Codex. For another app, choose **Copy MCP config** and paste it into its MCP settings.
3. Start a new session in the AI app, and keep Tsukori open while you use it.

## What apps can do

Each tool can be switched off under **Allowed tools**.

| Tool | Does |
| --- | --- |
| `list_connections` | Lists the connections you share |
| `list_schemas` | Lists the schemas of a shared connection, also those hidden in the explorer |
| `describe_schema` | Lists tables and columns, or one table in detail |
| `get_object_source` | Reads the definition of an object |
| `explain_query` | Estimates a `SELECT` without running it |
| `run_query` | Runs one `SELECT` and returns at most 200 rows |
| `list_recent_queries` | Returns up to ten new queries of a shared connection. They may contain sensitive data, so it is off until you turn it on |

## Your approval

Each query waits for you: deny it, allow it once, or allow that database until you close Tsukori. Apps can only read and never see your passwords. Results are sent to the AI service behind the app.
