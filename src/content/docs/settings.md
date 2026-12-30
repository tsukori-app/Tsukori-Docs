---
title: "Settings"
description: "What you can change, page by page."
---

Open the settings with `Ctrl+Alt+S` (`⌘,`). Type in the search box to find a page by its name or a keyword.

![The Appearance page of the settings](../../assets/screens/en/settings-appearance.webp)

**Apply** keeps the window open, **OK** closes it, and **Cancel** drops changes you did not apply. The AI pages and the read-only switch of the current session take effect at once.

The settings are stored on your computer and belong to the current [project](/projects-files/#projects). Only the AI pages are shared by all projects.

## Appearance & Behavior

| Page | What you can change |
| --- | --- |
| **Appearance** | The language of the app, the color theme, and how high the rows are |
| **Font & Typography** | The font of the editor and grid, and the size of all text |
| **Keymap** | The [shortcuts](/shortcuts/). Click one and press the new keys |

The app is available in English, Vietnamese, Japanese, Korean, Chinese (Simplified) and Spanish.

## Editor

### General

- **Line numbers**, **Minimap** and **Soft Word Wrap in SQL Editor** are on by default.
- **When Running without a Selection** decides [what runs](/sql-editor/#run-sql).
- **Run a script in one transaction** undoes earlier statements when a later one fails, [where the database allows it](/sql-editor/#run-sql).

### Code Completion

| Option | Effect |
| --- | --- |
| **Auto-open autocomplete** | Shows suggestions while you type |
| **Column names in INSERT** | Shows the column in front of each value |
| **Auto-Space Chaining on Accept** | Adds a space after a column or operator you accept |
| **Keyword Case**, **Identifier Case** | How accepted words are written |
| **Insert table alias** | Adds an alias to a table in `FROM` and `JOIN` |
| **Invert JOIN ON Operands** | Writes the joined table first in `ON` |
| **Accept on `.`** | Accepts the suggestion and lists what is in it |
| **Custom Table Aliases** | Your own alias for a table |
| **Live Templates** | Short words that expand to SQL. See [Live templates](/sql-editor/#live-templates) |

### Code Style (SQL)

Sets how `Ctrl+Alt+L` (`⌥⌘L`) lays out a script. The preview on the right changes with each option.

![The Code Style page with a preview of the formatted SQL](../../assets/screens/en/settings-code-style.webp)

The tabs group the options: **General** for indentation, line length, commas and upper case, and one tab each for `SELECT`, `FROM` / `WHERE`, `INSERT`, `UPDATE` / `DELETE` and `CREATE TABLE`.

## Database

| Page | What you can change |
| --- | --- |
| **Data Editor & Viewer** | Rows per page (100 by default), row stripes, how `NULL` and dates look, and the lines of [ER diagrams](/explorer/#er-diagram) |
| **Safety & Guardrails** | Whether Production connections are read-only, and read-only for the current session |
| **Database Plugins** | [Drivers and themes](/drivers-themes/) |

## Tools

| Page | What you can change |
| --- | --- |
| **AI Assistant** | The [chat](/ai-chat/) and suggestions while you type |
| **AI Apps (MCP)** | Which databases [other AI apps](/ai-apps/) may read |
| **Privacy** | The check for new versions, and removing all local data |

**Reset Defaults** returns the options to how they were when you installed the app, except those of the AI pages. Nothing changes until you apply it. **Factory Reset** on the **Privacy** page is different: it also [deletes your connections and consoles](/installation/#remove-your-data).
