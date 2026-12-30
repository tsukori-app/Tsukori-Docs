---
title: "Explorer and ER diagram"
description: "Find tables, search everywhere and draw the relationships."
---

## Database explorer

The explorer lists your connections with their databases, schemas, tables, views, routines and sequences. On PostgreSQL, MySQL, SQL Server and ClickHouse it lists all databases of the server. Expand a table to see its columns, keys, indexes, checks and triggers.

![The database explorer with the tables of the schema shop](../../assets/screens/en/explorer.webp)

The number beside a table is an estimate of its rows. A dot beside a connection shows whether it is open.

### Common tasks

| To | Do this |
| --- | --- |
| Connect | Click the connection |
| Open the data of a table or view | Double-click it, or press `F4` |
| Open its source | Press `Ctrl+B` (`⌘B`) |
| Choose which databases and schemas are listed | Select the count at the end of the row, such as `2/2` |
| Filter the names | Select the magnifier in the toolbar and type |
| Read the structure again | Press `Ctrl+F5` (`⌘R`) |

### Toolbar

The first row belongs to the panel:

| Button | Does |
| --- | --- |
| **Select Open Table** | Finds the table of the tab in front in the tree |
| **Expand All**, **Collapse All** | Opens or closes all branches |
| **Explorer Options** | Chooses what the tree shows |
| **Hide** | Hides the panel |

The second row acts on the selection: **New...**, **Connection Properties...**, **Refresh Schema**, **Disconnect**, **Go to Console...**, **Open Table Data** and **Open Source Code**. In a narrow panel some of them move to **More Actions**.

### Explorer options

![The menu of explorer options](../../assets/screens/en/explorer-options.webp)

- **Follow the Editor** selects the table of each tab you go to.
- **Open Tables with One Click** opens a table without a double-click.
- The **Show** items hide or show a kind of object, comments, row estimates and empty branches.
- **Group by Name Prefix** puts tables such as `order` and `order_items` under one row.
- **Columns Directly under Table** leaves out the branch between a table and its columns.

### Menu of a table

![The right-click menu of a table](../../assets/screens/en/table-menu.webp)

| Item | Does |
| --- | --- |
| **Open Table Data** | Opens the [data grid](/data-grid/) |
| **Show Related Tables Diagram** | Draws the table with the tables it refers to |
| **Modify Table...** | [Changes columns, keys and indexes](/tables/) |
| **New Query Console (SELECT *)** | Opens a console with a query on the table |
| **Count Rows (SELECT count(*))** | Counts the rows exactly |
| **Generate SQL**, **Copy** | Writes a statement, or copies the name, columns or `CREATE TABLE` |
| **Export Table** | [Saves the table to a file](/import-export/#export) |
| **Full-Text Search...** | [Looks for a text in the rows](#full-text-search) |
| **Compare Data With...** | [Compares it with another table](/compare/) |
| **Copy Table To…** | [Copies it to another connection](/import-export/#copy-a-table-to-another-connection) |

### Menu of a schema

![The right-click menu of a schema](../../assets/screens/en/schema-menu.webp)

From a schema you can also create a table, [generate SQL](/tables/#sql-generator) for everything in it, [compare it](/compare/#compare-two-schemas) with another schema and draw its diagram.

## Search

`Ctrl+P` (`⌘P`) goes to a table, console or connection. Press `Shift` twice to search everywhere, including columns, views, routines and SQL files. See [Find anything](/interface/#find-anything).

### Full-text search

Full-text search looks for a text in the rows of your tables. Use it when you know a value but not where it is stored.

![Full-text search for "example" with matches in the table customers](../../assets/screens/en/full-text-search.webp)

1. Right-click a table, schema or connection and choose **Full-Text Search...**, or press `Ctrl+Alt+Shift+F` (`⌥⇧⌘F`).
2. Type the text. Choose **Match case** or **Whole word** if you need them.
3. Choose the kinds of columns to read: **Text**, **Numbers**, **Dates**, or **JSON, UUID and others**.
4. Select **Search**. **Stop** ends it early.
5. Double-click a table in the list to open the rows that match.

It shows up to 50 rows of each table and gives each table at most 30 seconds. Clear the tables you do not need, because a search may read them completely.

## ER diagram

`Ctrl+Alt+Shift+U` (`⌥⇧⌘U`) draws the schema of the open table and the foreign keys in it. Without an open table, it draws all listed tables. For a large schema, right-click a table and choose **Show Related Tables Diagram**.

![ER diagram of the schema shop](../../assets/screens/en/er-diagram.webp)

Drag a table to move it, and drag the background to move the whole diagram.

| Control | Does |
| --- | --- |
| **Find table…** | Finds a table by name |
| **Key columns only**, **All columns** | Chooses which columns are drawn |
| **Infer foreign keys** | Guesses relationships from column names, for schemas without foreign keys |
| **Show comments on hover** | Shows the comment of a table or column under the mouse |
| **Table centrality** | Marks the tables with the most connections |
| **Copy diagram as Mermaid** | Copies the diagram as text. A second button copies only the tables you picked with `Shift`+click |
| **Line style** | Straight, right-angle or curved |
| **Line ends** | Crow's foot or arrow |
| Zoom | Makes it larger or smaller, or fits it to the window |
| **Re-layout** | Arranges the tables again |

To write the SQL of a table or schema, see [SQL generator](/tables/#sql-generator).
