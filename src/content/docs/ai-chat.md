---
title: "AI chat"
description: "Ask about your schema, write queries and fix errors."
---

The AI assistant is optional and off until you turn it on.

## Set it up

![The AI Assistant page of the settings](../../assets/screens/en/settings-ai.webp)

Open **Settings → AI Assistant**, turn the assistant on and choose a service:

- **On your computer:** Ollama or LM Studio. Nothing leaves your computer.
- **With your own API key:** Claude, ChatGPT (OpenAI), Gemini, OpenRouter, or any service with an OpenAI-compatible address. The key is saved in the keychain of the operating system.

Enter the address, or enter your key and select **Save key**. Then select **Test connection** and choose a model.

## Ask

Open the chat with `Ctrl+Shift+I` (`⇧⌘I`).

![The chat panel with the list of commands](../../assets/screens/en/ai-chat.webp)

Below the message box you choose the connection, the model, and whether the assistant may run queries. You can also choose the schema when the tab in front has several. In the message box:

| Type | To |
| --- | --- |
| `/` | Choose a command, such as explaining the query or fixing the last error |
| `#` | Add a table |
| `@` | Add the current query, the last error, results or the structure of another connection, or choose which AI answers |

Each SQL block in an answer has buttons to run it or put it in the editor. You can search and export results in the chat, and open them as a tab.

## Queries of the assistant

On PostgreSQL, MySQL and SQLite, the assistant can ask to run a `SELECT`. Each one waits for your approval. You can let a chat run them without asking, for that chat only; Production connections always ask. At most 200 rows of a query are sent to the service.

## What is sent

A service on the internet receives your message, your SQL, table and column names, and database errors. Rows of your tables are sent only when you attach results or allow a query. **Settings → AI Assistant** has a switch for each thing the chat may use.

Chats are saved on this computer without encryption, including the rows the assistant read.

## Suggestions while you type

**Suggest SQL while typing** shows gray text after the cursor, which `Tab` accepts. It works offline, also with the assistant off. It is off by default.
