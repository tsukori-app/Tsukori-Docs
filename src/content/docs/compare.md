---
title: "Compare data and schemas"
description: "See what differs, and bring one side in line with the other."
---

## Compare the data of two tables

Select a table in the explorer and press `Ctrl+D` (`⌘D`), or right-click it and choose **Compare Data With...**. With two tables selected, choose **Compare Data of Both Tables...**. The tables can be on different connections and database engines.

1. Check the key columns. Rows are paired by them.
2. Ignore columns that may differ, such as a time of change, and set a tolerance for numbers if you need one.
3. Compare. Rows are shown side by side; **Only differences** hides those that are the same.

**Open Sync SQL in Console** writes a script that makes the right table like the left one. Rows that only the right table has are deleted only if you turn that on. Nothing runs by itself: read the script, then run it.

If not every row was read, the result says that the comparison is not complete.

## Compare two schemas

Right-click a schema and choose **Compare Schemas...**. Both schemas must be on the same kind of database.

1. Choose the origin and the target. The target is the one that would change.
2. Select the differences you want to bring over, and read the SQL of each.
3. Choose **Open in Console** to get the script, or **Run** to change the target directly.

Before it runs, Tsukori shows how many statements there are and how many would drop something with its data.

:::caution
A renamed column looks like one dropped and one added. Dropping it loses its data, so rename it first if that is what happened.
:::
