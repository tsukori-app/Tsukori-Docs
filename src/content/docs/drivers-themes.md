---
title: "Drivers and themes"
description: "Install, update and remove plugins."
---

Database drivers and color themes are plugins. Open **Settings → Database Plugins** to manage them.

## Install and update

![The list of plugins](../../assets/screens/en/settings-plugins.webp)

Type in the search box to find a plugin, or show only those that are installed or not installed.

Select **Install** next to a plugin. A new driver works at once, without a restart. If you open a connection whose driver is missing, Tsukori offers to install it.

**Check for Updates** looks for newer versions, and official plugins can update by themselves. If an update fails, the installed version stays.

## Themes

Install a theme from the same list, then choose it in **Settings → Appearance**. You can also use the built-in light and dark themes, or follow the operating system. A theme holds only colors and never runs code.

## Plugins from other sources

You can install a plugin from an HTTPS address or a `.tsukori-plugin` file.

:::caution
Tsukori does not check these plugins. A driver runs as a program on your computer and can see the passwords and queries of the connections that use it. Install one only if you trust its author.
:::

To make a driver or theme of your own, see [Build a plugin](/plugins/overview/).
