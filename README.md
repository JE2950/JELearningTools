# JE Learning Tools

Mr J Easton's library of learning tools: a searchable catalogue of the games, reference pages and revision tools hosted on GitHub Pages. It replaces the "Mr J Easton - Learning tools" Padlet.

Live at https://je2950.github.io/JELearningTools/ (Settings → Pages → Deploy from a branch → main, / root).

The site is read-only for visitors: search, subject filter, type filter, sort, and a light/dark switch. There is no editor or settings on the page.

## Files

| File | What it does |
|---|---|
| `index.html` | The whole site. |
| `links.json` | The catalogue: every tool, its subject, type, tags, link and picture. `"hidden": true` keeps a tool off the site. |
| `img/` | Gemini pictures: `icon.png`, `hero.jpg`, `shelves/<subject>.jpg`, `tools/<id>.jpg`. Missing ones fall back to the subject's colour and icon. |
| `tools/` | Single-file HTML tools with no repo of their own. |
| `GEMINI-PROMPTS.md` | Prompts and filenames for the pictures. |

## Adding a tool

Done by hand, through Claude: when a new project goes up on GitHub, Claude asks whether to add it here. On a yes, Claude adds the entry to `links.json` (and the offline copy inside `index.html`), saves the live version to a backup branch, then pushes.
