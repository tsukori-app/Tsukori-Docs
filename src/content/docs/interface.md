---
title: "The main window"
description: "What each part of the Tsukori window is for."
---

![The main window with the database explorer on the left and the table orders open in a tab](../../assets/screens/en/main-window.webp)

The pictures in this guide use a sample database of a coffee shop. Select a picture to enlarge it.

## Areas of the window

| Area | What you do there |
| --- | --- |
| Title bar | Open the main menu, switch projects, search everywhere, open the settings, and change between the light and dark theme |
| Tool strip, far left | Open the explorer, files, connections and SQL console |
| Side panel | Browse the [database explorer](/explorer/) or your [files](/projects-files/#files) |
| Tabs | Work in tables, consoles and diagrams |
| Lower panel | Read the output and the results of a console, the history of a table, or the open sessions |
| Status bar | See the connection, the last message and the position of the cursor |

## Tool strip

| Button | Opens |
| --- | --- |
| **Database Explorer** | The tree of your connections. Select it again, or press `Alt+1` (`⌘1`), to hide the panel |
| **Files** | Query files and attached folders. `Alt+4` (`⌘4`) |
| **Connections / Data Sources** | The connection form. A green dot means that a connection is open |
| **SQL Console** | The last console, or a new one |
| **Bottom panel** | The lower panel of the tab in front |
| **Settings** | The [settings](/settings/) |

## Tabs

Each table, console and diagram opens in its own tab. The **+** at the end of the row opens a new query console.

Right-click a tab to:

- show two tabs at once with **Split Right** or **Split Down**, or move one with **Move to Other Pane**. `F6` moves between the panes
- rename, save or duplicate a console
- close it, the other tabs, or the tabs to the right

A click with the middle mouse button also closes a tab. `Ctrl+Shift+T` (`⌘⇧T`) reopens the console you closed last.

## Status bar

- **App sessions** opens the list of [connections and running queries](/sessions/#app-sessions).
- The path beside it shows the connection, schema and object of the tab in front.
- The bell lists earlier messages.
- With a console in front, you also see the line and column, and the indentation, line ends and encoding of the file. Select one of the last three to change it.
- When you select numbers in a grid, their sum, average, minimum and maximum appear here.
- The lock shows whether the connection is read-only. Select it to lock or unlock the connection.

## Find anything

Press `Shift` twice to search everywhere, or `Ctrl+P` (`⌘P`) to go to a table, console or connection.

![Search for "ord" with tables, columns and commands in the list](../../assets/screens/en/search-everywhere.webp)

1. Type part of a name.
2. Choose a group, such as **tables**, **columns**, **Files** or **Commands**, to see only those.
3. Move with the arrow keys and press `Enter`.

`Ctrl+Shift+A` (`⇧⌘A`) lists the commands of the app. Use it when you know what you want to do but not where the button is.
