---
title: "Compare data and schemas"
description: "See what differs, and bring one side in line with the other."
---

## Compare the data of two tables

Select a table in the explorer and press `Ctrl+D` (`⌘D`), or right-click it and choose **Compare Data With...**. With two tables selected, choose **Compare Data of Both Tables...**. The tables can be on different connections and database engines.

![Two versions of the table products side by side](../../assets/screens/en/compare-data.webp)

1. Check the key columns. Rows are paired by them.
2. Ignore columns that may differ, such as a time of change, and set a tolerance for numbers if you need one.
3. Compare. Rows are shown side by side; **Only differences** hides those that are the same.

| Color | Meaning |
| --- | --- |
| Yellow | The value is different |
| Green | Only the left table has the row |
| Red | Only the right table has the row |

The arrows go to the previous and next difference, and the button between the names swaps the tables. The line at the bottom counts the rows.

**Open Sync SQL in Console** writes a script that makes the right table like the left one. Rows that only the right table has are deleted only if you turn that on. Nothing runs by itself: read the script, then run it. If it would be larger than 5 MB, copy the table instead.

If not every row was read, the result says that the comparison is not complete.

## Compare two schemas

Right-click a schema and choose **Compare Schemas...**. Both schemas must be on the same kind of database.

![The differences between the schemas shop and shop_staging, with the script](../../assets/screens/en/compare-schemas.webp)

1. Choose the origin and the target. The target is the one that would change.
2. Select the differences you want to bring over, and read the SQL of each.
3. Choose **Open in Console** to get the script, or **Run** to change the target directly.

| Mark | What the script does in the target |
| --- | --- |
| `+` | Creates the object |
| `~` | Changes the object |
| `-` | Drops the object |

Below the list, **Script Preview** shows the script, **Properties** the changed properties of the selected line, and **DDL** its definition on both sides. **Show identical** also lists what is the same.

Before it runs, Tsukori shows how many statements there are, and how many things they would drop with the data in them.

:::caution
A renamed column looks like one dropped and one added. Dropping it loses its data, so rename it first if that is what happened.
:::
