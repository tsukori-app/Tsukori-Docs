---
title: "Projects, files and Git"
description: "Keep work apart, and use SQL files from your folders."
---

## Projects

A project has its own connections, settings and consoles. Only the AI settings are shared by all projects. What you had before you made a second one is the default project.

![The Projects dialog](../../assets/screens/en/projects.webp)

Select the project name in the title bar to create, rename, delete or switch projects. Switching restarts the app, so save your work and let running queries finish first. Deleting a project deletes its local consoles.

## Files

![The Files panel with three query consoles](../../assets/screens/en/files.webp)

`Alt+4` (`⌘4`) opens the **Files** panel. It lists your query files by connection, and the `.sql` files in folders you attach with **Attach folder**. Removing a folder from the panel does not delete anything on disk.

## Git

For a script in an attached folder that is a Git repository, the Files panel can:

- compare it with the last commit (**Compare with HEAD**)
- show who changed each line (**Blame**)
- commit the file
- switch the branch, pull and push

Save the script first. After you switch the branch or pull, reopen scripts to load the changes from disk; tabs that are not saved keep their contents.

:::caution
Git can run the hooks of a repository. Only continue if you trust the repository.
:::
