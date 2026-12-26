---
name: tsukori-workflow
description: Writing, check, commit and PR workflow for the Tsukori docs site (Starlight). Use for every page, translation, style or config change in this repository.
---

# Tsukori-Docs workflow

## Start
- Work on a focused branch from `main`: `feat/`, `fix/`, `refactor/`, `docs/` or `chore/`.
- For a feature or bug without an issue, create one with `gh issue create`, unless the user opts out. Redact passwords, tokens and connection strings. Report vulnerabilities privately, never in a public issue.

## Where changes go
- `src/content/docs/`: English pages. `src/content/docs/vi/`: Vietnamese pages with the same file names. When you change an English page, update its translation too.
- Use `.md` for plain pages, and `.mdx` only when the page needs components.
- `astro.config.mjs`: add every new page to the sidebar.
- `src/styles/brand.css`: copied from the website's `src/app/globals.css`; keep them the same.
- `plugins/` comes from `../Tsukori/docs/PLUGIN_SDK.md`; keep the two in step.

## Writing
- Check every feature, shortcut and default against the app's code in `../Tsukori`. Do not document what you cannot confirm.
- Write short sentences for people who use the app. Give shortcuts for Windows / Linux and macOS.
- This repository is public: no unreleased plans, private repository contents or personal data.

## Checks
Fix every error and warning before you push.
```sh
npm run build    # also checks internal links
```

## Ship
1. Check `git status` and `git diff --stat` for stray files. Never commit `.env`, keys or personal paths.
2. Commit with Conventional Commits: `<type>(<scope>): <imperative summary>`.
3. Push the branch, never `main` directly. Never skip hooks (`--no-verify`, `git commit -n`, changing `core.hooksPath`).
4. Open a pull request into `main` with `gh pr create`, using a Conventional Commit title, a short summary, the checks you ran and `Closes #<id>` when there is an issue.
