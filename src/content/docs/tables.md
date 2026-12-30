---
title: "Create and change tables"
description: "Change columns, keys and indexes with a form, and generate SQL."
---

## Change a table

Open a table and press `Ctrl+F6` (`⌘F6`), or right-click it in the explorer and choose **Modify Table...**.

![The Modify Table dialog with a new comment and the SQL it runs](../../assets/screens/en/modify-table.webp)

1. Choose a column, key, foreign key, check or index in the list on the left.
2. Change its fields on the right.
3. Read the statements under **Preview**. They change as you type.
4. Choose **Run**, or **Open in Console** to edit the script first.

The buttons above the list add an item, remove it, duplicate it, or move it up and down.

| Item | You can set |
| --- | --- |
| Column | Name, comment, type, default, **Not null**, **Primary key** and **Auto increment** |
| Key | Its columns |
| Foreign key | Its columns, the table and columns it points at, and what happens on delete and on update |
| Check | The condition |
| Index | Its columns and whether it is unique |

What is available depends on the database. An index that exists can only be renamed or dropped: to change it, duplicate it, edit the copy and drop the old one. If a database cannot change something in a table that exists, the dialog says so.

:::caution
Removing a column deletes its data. Read the preview before you choose **Run**.
:::

Nothing can be run on a read-only connection. Unlock it first.

## Create a table

1. Select a schema in the explorer.
2. Choose **New Table...** from the **+** menu, or from the right-click menu of the schema.
3. Name the table and add its columns, keys and indexes.
4. Check the preview and choose **Run**.

The **+** menu also has **New Column...**, **New Index...** and **New Schema...**.

![The + menu of the explorer](../../assets/screens/en/new-object.webp)

## Edit a view, routine or trigger

Select the object and press `Ctrl+B` (`⌘B`) to open its source. When the database lets you change it, the console has three more buttons:

| Button | Does |
| --- | --- |
| **Submit Changes to the Server** | Replaces the object with your version |
| **Compare with the Server** | Shows your version beside the one on the server |
| **Undo Changes** | Drops the changes you did not send and goes back to the last version from the server |

If somebody else changed the object after you opened it, nothing is sent. You can then compare both versions and choose one.

## SQL generator

`Ctrl+Alt+G` (`⌥⌘G`) writes the SQL that creates the open table again, or the whole database when no table is open. For one schema, right-click it and choose **SQL Generator...**.

![SQL for the table orders with the options on the left](../../assets/screens/en/sql-generator.webp)

| Option | Effect |
| --- | --- |
| **Schema names** | Puts the schema in front of each name |
| **IF NOT EXISTS** | Skips tables and indexes that are already there. Not on SQL Server; indexes only on PostgreSQL, SQLite and DuckDB |
| **Drop first** | Adds `DROP` statements before the `CREATE` statements |
| **Constraints after the tables** | Adds foreign keys, unique keys and checks at the end, so the order of the tables does not matter. Not every database can do this |
| **Indexes**, **Comments**, **Triggers** | Includes them |

Choose **Copy**, **Save to File...** or **Open in Console** for the result.

For a single statement, right-click a table and choose **Generate SQL**, or **Copy** for its name, column list or `CREATE TABLE` statement.
