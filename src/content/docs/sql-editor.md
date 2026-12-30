---
title: "SQL editor"
description: "Write, check and run SQL."
---

Open a query console with `Ctrl+T` (`⌘T`). Consoles are saved, and `Ctrl+Shift+T` (`⌘⇧T`) reopens the last one you closed. The keys on this page are those of the default set; see [Keyboard shortcuts](/shortcuts/) for the other one.

![A console with two statements and a result tab for each](../../assets/screens/en/sql-results.webp)

## Toolbar

| Button | Does |
| --- | --- |
| Run | Runs the selection or the statement at the cursor |
| **Inline results** | Shows results below their statement in the editor |
| **Query History** | Lists the queries you ran |
| **View Parameters** | Lists the parameters of the query |
| **Settings** | Opens the settings |
| **Tx: Auto** | Chooses how [transactions](#transactions) end |
| Stop | Stops the running query |
| Connection and schema, at the right | Chooses where the console runs |

## Run SQL

- `Ctrl+Enter` (`⌘↵`) runs the selection, or the statement at the cursor.
- To change what runs without a selection, open **Settings → General**: the statement, everything from there to the end, the entire script, or ask each time.
- `Ctrl+F2` (`⌘F2`) stops the query of the tab in front.

A script runs one statement at a time and stops at the first error. Statements before the error stay in effect. To undo them all instead, turn on **Run a script in one transaction** in the editor settings. This works on PostgreSQL, SQL Server, MySQL and SQLite, in **Tx: Auto**, when no transaction is open and the script does not start or end one itself.

Tsukori asks before it runs a `DELETE` or `UPDATE` without `WHERE`.

A mark in the margin shows how each statement ended: a green check, or a red mark for an error.

### Results

Each statement that returns rows gets its own result tab, up to 20. A query shows its first 500 rows, and reads on when you scroll to the end or choose **Load more** or **All rows**. In a script, only the last statement can load more, and not when the script runs in one transaction. Sorting, filtering and copying use the rows loaded so far.

- Pin a result tab to keep it for the next run. You can also rename it or open it as an editor tab.
- **Output** lists every statement with its time, rows and errors. `Alt+8` (`⌘8`) opens it.
- **Inline results** shows results below their statement in the editor. It is off by default.
- You can [edit a result like a table](/data-grid/#edit-data) when a simple `SELECT` includes every primary-key column. The console must be in **Tx: Auto** with no open transaction.

![The Output tab after a run](../../assets/screens/en/sql-output.webp)

### Parameters

Write `:name` in a query and Tsukori asks for the value when you run it.

```sql
SELECT * FROM orders WHERE customer_id = :customer;
```

![The dialog asks for customer and minimum](../../assets/screens/en/sql-parameters.webp)

Numbers, `true`, `false` and `NULL` are used as you type them. Any other value becomes text, also `007` and `1e5`. An empty field means `NULL`. **Run unchanged** sends the query with the names still in it.

### History

Press `Ctrl+Alt+E` (`⌥⌘E`) to search the queries you ran before, including those from earlier sessions. 
![The query history with a preview of the chosen query](../../assets/screens/en/query-history.webp)

Type to filter the list, then choose **Insert into Console**, **Replace Console**, **Copy** or **Delete from History**. **Only This Connection** hides the queries of the others.

## Transactions

Each console has its own session, so variables, temporary tables and a typed `BEGIN` stay in it. Consoles share a session if you choose that for the connection, or, in **Tx: Auto**, if another session cannot be opened. Switch a console from **Tx: Auto** to **Tx: Manual** to commit or roll back yourself. This works on PostgreSQL, MySQL, SQL Server and SQLite files. On the first three you can also choose the isolation level.

Closing a console with an open transaction asks first.

## Autocomplete and formatting

Suggestions appear as you type and know your schema. Press `Ctrl+Space` (`⌃Space`) to open them yourself, and `Tab` or `Enter` to accept one.

![Suggestions for the columns of customers with details of the column id](../../assets/screens/en/sql-completion.webp)

The box beside the list shows the type of a column, its keys and an example. `★` marks the best guess, and `↑` something you used recently.

`Ctrl+Alt+L` (`⌥⌘L`) formats the script. Change the style in **Settings → Code Style (SQL)**.

### Live templates

A live template is a short word that expands to SQL. Type the word and accept it from the list. Three come with the app:

| Word | Writes |
| --- | --- |
| `cnt` | `SELECT count(*)` for a table |
| `cte` | A `WITH` query around the selection |
| `tx` | `BEGIN` and `COMMIT` around the selection |

To put a selection inside a template, press `Ctrl+Alt+J` (`⌥⌘J`). Add your own in **Settings → Code Completion**.

## Problems and quick changes

The editor underlines text and brackets without an end, statements it cannot read, tables and columns that are not in the loaded schema, `UPDATE` or `DELETE` without `WHERE`, and errors of the last run. Press `F2` or `Shift+F2` to go from one to the next.

Press `Alt+Enter` (`⌥↵`) for quick changes: replace `*` with the columns, add or rename an alias, correct a table name, or create the table an `INSERT` needs.

![A misspelled table name with the change that corrects it](../../assets/screens/en/sql-quick-changes.webp)

Rest the mouse on a table, column or function, or press `Ctrl+Q` (`F1` on macOS), to see its columns, keys and comments. A second press also shows the first 10 rows. `Ctrl`+click (`⌘`+click) opens the table.

`INSERT` statements show the column in front of each value. **Edit INSERT Rows as a Table** in the right-click menu opens their rows in a table.

## Find your way in long scripts

- Fold a block with the arrow beside its line number, or with `Ctrl+-` and `Ctrl++` (`⌘-` and `⌘+`). `-- region` and `-- endregion` mark a block of your own.
- The minimap shows the whole script. Turn it off in Settings.
- **Split Right** and **Split Down** in the menu of a tab show two scripts at once. `F6` moves between the panes.
