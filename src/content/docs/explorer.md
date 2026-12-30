---
title: "Explorer and ER diagram"
description: "Find tables, search everywhere and draw the relationships."
---

## Database explorer

For each schema, the explorer lists its tables, views, routines and sequences. On PostgreSQL, MySQL, SQL Server and ClickHouse it also lists the databases of the server. Expand a table to see its columns, keys, indexes, checks and triggers.

- `F4` opens the data of the selected table or view, and `Ctrl+B` (`⌘B`) opens its source.
- Right-click an object for more, such as **Modify Table...** or its `CREATE` statement. Tsukori shows the SQL before it changes anything.
- The count at the end of a connection's row chooses which databases and schemas are listed.
- **Explorer Options** hides kinds of objects, shows comments and groups objects by name prefix.

## Search

- `Ctrl+P` (`⌘P`) goes to a table, console or connection.
- Press `Shift` twice to search everywhere, including columns, views, routines and SQL files.
- `Ctrl+Alt+Shift+F` (`⌥⇧⌘F`) opens **Full-Text Search**, which looks for a text in the rows of many tables, a schema or a whole connection. It reads every row of the chosen tables, so it can take long on a large database. Double-click a table in the list to open the rows that match.

## ER diagram

`Ctrl+Alt+Shift+U` (`⌥⇧⌘U`) draws the current schema. For a large schema, right-click a table and choose **Show Related Tables Diagram**.

- Type a name to find a table, and drag tables to arrange them.
- **Infer foreign keys** guesses relationships from column names, for schemas without foreign keys.
- **Table centrality** marks the tables with the most connections.
- Copy the diagram, or the tables you picked with `Shift`+click, as Mermaid text.

## SQL generator

`Ctrl+Alt+G` (`⌥⌘G`) writes the SQL that creates a table, or everything in a schema, again. Copy it, open it in a console or save it to a file.
