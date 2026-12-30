---
title: "Charts and values"
description: "Draw results, and read or edit one record or value at a time."
---

## Charts

![A bar chart of orders per month below the grid](../../assets/screens/en/chart.webp)

1. Open a table or run a query.
2. Choose **View as** in the toolbar, then **Show Chart**. The chart opens below the grid.
3. Choose the kind of chart with the buttons at the left.
4. Choose the X axis, one or more Y columns, and how to combine values, such as a sum or an average. **+** adds another series.

The chart draws the loaded rows only.

There are bar, line, area, pie, histogram, scatter, bubble, stock and range charts. **Split by** makes one series for each value of a column. With more than six values, it shows the five most frequent ones and puts the rest under **Other**.

Hold `Ctrl` (`⌘`) and scroll to zoom, and drag to move. **Export to PNG** saves the picture.

The status bar shows the sum, average, minimum and maximum of the numbers you select.

## The panel beside the grid

The last button of the grid toolbar opens the panel.

![The Record tab with one product](../../assets/screens/en/record.webp)

| Tab | Shows | Shortcut |
| --- | --- | --- |
| **Record** | The selected row, column by column. You can edit it here | `Ctrl+Shift+Enter` (`⇧⌘↵`) |
| **Value** | One cell in a large editor | `Shift+Enter` (`⇧↵`) |
| **Aggregates** | Count, sum, average, median, minimum, maximum and standard deviation of the selected cells | |

![A JSON value in the Value tab](../../assets/screens/en/value-json.webp)

The **Value** tab adapts to the value:

- **JSON** and **XML** are colored and can be formatted. JSON errors are marked.
- **PostgreSQL arrays** are edited as a list.
- **Binary values** are shown as hex, and PNG, JPEG, GIF and WebP as pictures. You can load a value from a file or save it to one.
- **Spatial values** are drawn as shapes.

Press `Ctrl+Enter` (`⌘↵`) to write the value to its cell, then submit it like any other edit.

### Map background

The map behind spatial values is off by default. When you turn it on, the tile server receives the numbers of the map tiles you look at, which reveal the visible area, and your IP address. The values of the table stay on your computer.
