# JE Learning Tools

Mr J Easton's library of learning tools: a searchable catalogue of the games, reference pages and revision tools hosted on GitHub Pages. It replaces the "Mr J Easton - Learning tools" Padlet.

Live at https://je2950.github.io/JELearningTools/

Light and dark mode: the moon/sun button in the top bar. It starts with the device's setting and remembers the choice.

## Files

| File | What it does |
|---|---|
| `index.html` | The whole site. Search, shelves (subjects), type filter, sorting, and the Librarian editor. |
| `links.json` | The catalogue. Every tool, its shelf, type, tags and link, plus the settings (shelves, types, repos never to list). |
| `scripts/sync-catalogue.mjs` | Finds public repos with a live GitHub Pages site that are not yet in `links.json` and adds them. |
| `.github/workflows/catalogue.yml` | Runs that script every hour, and after every save. |
| `GEMINI-PROMPTS.md` | Prompts and filenames for the site's pictures. |
| `img/` | Pictures made in Gemini: `icon.png`, `hero.jpg`, `shelves/<subject>.jpg`, `tools/<id>.jpg`. Any that are missing fall back to the subject's colour and icon. |
| `tools/` | HTML files uploaded through the editor (for tools that are a single file and have no repo of their own). |
| `backups/` | A copy of `links.json` saved before every change. |

## How it stays up to date

Once an hour, GitHub runs the catalogue check. Any public repo of JE2950 that has a live Pages site and is not in the catalogue is added to the **New arrivals** shelf, visible straight away, using the page's title and description. Move it to the right subject later in the editor.

Repos listed under `settings.ignore` in `links.json` are never added (personal sites, admin tools, old versions). Deleting a tool in the editor adds its repo to that list, so it does not come back.

To run the check straight away: open the repo's **Actions** tab, choose **Keep catalogue up to date**, then **Run workflow**. Or sign in as Librarian and press **Check GitHub for new repos**.

GitHub pauses scheduled workflows in a repo with no activity for 60 days and sends an email first. Pressing **Run workflow** (or saving any change) restarts it.

## Editing the catalogue (Librarian)

1. Make a fine-grained token at GitHub → Settings → Developer settings → Fine-grained tokens. Repository access: only `JE2950/JELearningTools`. Permissions: **Contents: Read and write**.
2. On the site, click **Librarian** at the bottom of the page and paste the token. It stays in that browser only. Do not sign in on a pupil or shared machine.
3. Add, edit, hide, reorder or delete tools. **Upload an HTML file** puts a single-file tool in `tools/` and links it.
4. Press **Save to GitHub**. The live `links.json` is copied to `backups/` first, then replaced. Pupils see the change within a few minutes.

Hidden tools stay in the catalogue (so the hourly check leaves them alone) but pupils do not see them.

## Sharing a filtered view

Choose a subject, type or search, then **Copy link to this view**. The link opens the site with the same filter, e.g. `?shelf=french` or `?q=CE%20Level%201`.
