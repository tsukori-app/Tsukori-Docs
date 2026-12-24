# Tsukori Docs

Documentation for [Tsukori](https://tsukori.com), a native desktop database workbench. Built with [Starlight](https://starlight.astro.build).

## Contribute

For a small fix, use the **Edit page** link at the bottom of any page. For anything larger:

```bash
npm ci
npm run dev      # preview at http://localhost:4321
npm run build    # also checks internal links
```

- English pages are in `src/content/docs/`. Vietnamese pages use the same file names in `src/content/docs/vi/`.
- A page without a translation shows the English text, so you can translate one page at a time.
- Use `.md` for plain pages, and `.mdx` only when you need components.
- Add new pages to the sidebar in `astro.config.mjs`.

Then open a pull request. The build must pass before we merge it.
