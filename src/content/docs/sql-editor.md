---
title: "SQL editor"
description: "Write, check and run SQL."
---

Open a query console with `Ctrl+T` (`⌘T`). Consoles are saved, and `Ctrl+Shift+T` (`⌘⇧T`) reopens the last one you closed.

## Run SQL

- `Ctrl+Enter` (`⌘↵`) runs the statement at the cursor.
- `Ctrl+Shift+Enter` (`⌘⇧↵`) runs the whole script.

### Parameters

Write `:name` in a query and Tsukori asks for the value when you run it.

```sql
SELECT * FROM orders WHERE customer_id = :customer;
```

### History

Press `Ctrl+Shift+H` (`⌘⇧H`) to search the queries you ran before, including those from earlier sessions.

## Autocomplete and formatting

Suggestions appear as you type and know your schema. Press `Ctrl+Space` (`⌃Space`) to open them yourself, and `Tab` or `Enter` to accept one. `Shift+Alt+F` (`⌥⇧F`) formats the script; change the style in **Settings**.

## Lock linter

On PostgreSQL, Tsukori checks your SQL for statements that lock tables or destroy data.

| Rule | Finds |
| --- | --- |
| PG001 | `CREATE INDEX` without `CONCURRENTLY` |
| PG002 | `DROP INDEX` without `CONCURRENTLY` |
| PG003 | `DELETE` without `WHERE` |
| PG004 | `UPDATE` without `WHERE` |
| PG005 | `ALTER COLUMN TYPE`, which may rewrite the table |
| PG006 | `ADD COLUMN ... NOT NULL` without a default |
| PG007 | `ADD COLUMN` with a volatile default |
| PG008 | `ADD CONSTRAINT` without `NOT VALID` |
| PG009 | `TRUNCATE` and destructive DDL |
| PG010 | `VACUUM FULL` |
| PG011 | Explicit `LOCK TABLE` |
| PG012 | `ALTER TABLE` on Production without `lock_timeout` |
