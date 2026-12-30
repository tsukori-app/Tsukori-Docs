---
title: "Import, export and copy"
description: "Move data in and out of files and between connections."
---

## Import files

Choose **Import from file…** in the table toolbar, or in the right-click menu of a schema. Tsukori reads `.csv`, `.tsv`, `.txt`, `.xlsx`, `.xlsm`, `.xls` and `.ods`.

![The import dialog with a CSV file for the table customers](../../assets/screens/en/import.webp)

1. Add one file or several. Each goes into its own new table, or all go into the open one.
2. Check the encoding, the separator and how the file's columns map to the table. For a new table, Tsukori reads every row to choose the column types. You can edit the `CREATE TABLE` statement first.
3. Start the import. A file that fails does not stop the others, unless you turn on **Stop on error**. It stays in the dialog, so you can correct it and run it again.

Values such as `+84901234567` or `00701` stay text in a new table, because a number column would change them.

### Options

| Option | Effect |
| --- | --- |
| **Encoding**, **Separator** | How the text file is read |
| **First row is header** | Uses the first row as names, not as data |
| **Trim whitespace** | Removes spaces around values |
| **NULL text** | The text in the file that means `NULL` |
| **Insert inconvertible values as NULL** | Stores `NULL` when a value does not fit the column |
| **Write errors to file** | Saves the rows that were refused |
| **Stop on error** | Ends the import when a file fails |

Beside each column of the table, choose the column of the file that fills it, or **(skip)**.

For a table that exists, **Disable indexes and triggers** makes large imports faster. It switches off triggers on PostgreSQL, triggers, foreign keys and checks on SQL Server, and the upkeep of non-unique indexes on MySQL. They return to their earlier state at the end. If that fails, Tsukori shows the SQL that restores them.

## Export

**Export Data** in the table toolbar saves a table or result to a file or copies it to the clipboard.

![The list of export formats](../../assets/screens/en/export-formats.webp)

1. Choose the format in the toolbar.
2. Select **Export Data**, then save to a file or copy to the clipboard.

| Format | Notes |
| --- | --- |
| CSV, TSV | Or a CSV format of your own |
| JSON, JSON Lines | |
| SQL | `INSERT` or `UPDATE` statements |
| Excel | To a file only |
| HTML, XML, Markdown | |

**CSV Formats…** sets up your own delimiter, quotes, line ends and text for `NULL`, with a live preview. **Block Spreadsheet Formulas** keeps a spreadsheet from running a value as a formula.

An export that fails or is cancelled leaves the file it was to replace as it was.

To copy only some rows, select them, right-click and use **Copy Rows As**. **WHERE Condition** gives a condition that finds the same rows.

## Copy a table to another connection

Open both connections, right-click a table and choose **Copy Table To…**. The target can be a new table or one that exists, also on another database engine.

![The Copy Table dialog with the types of each column](../../assets/screens/en/copy-table.webp)

- A new table gets the columns and the primary key. Defaults, indexes and other constraints are not copied.
- In a table that exists, the rows are added to those already there.
- The copy stops with the column and value when something does not fit.
