// Adds any public repo with a live GitHub Pages site that is not yet in links.json.
// Run by .github/workflows/catalogue.yml every hour. Also refreshes the fallback copy inside index.html.
// New entries go on the "New arrivals" shelf. They stay hidden from pupils unless settings.autoPublish is true.
// Repos in settings.ignore are skipped.

import fs from "node:fs";

const ROOT = new URL("..", import.meta.url).pathname;
const LINKS = ROOT + "links.json";
const INDEX = ROOT + "index.html";

const data = JSON.parse(fs.readFileSync(LINKS, "utf8"));
const owner = process.env.OWNER || data.settings.owner;
const self = (process.env.GITHUB_REPOSITORY || "").split("/")[1] || data.settings.repo;
const token = process.env.GITHUB_TOKEN;
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "je-learning-tools-catalogue",
  ...(token ? { Authorization: `Bearer ${token}` } : {})
};

async function gh(path) {
  const r = await fetch("https://api.github.com" + path, { headers });
  if (!r.ok) { const e = new Error(`${r.status} ${path}`); e.status = r.status; throw e; }
  return r.json();
}

const decode = s => s
  .replace(/&mdash;/g, "—").replace(/&ndash;/g, "–").replace(/&amp;/g, "&").replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
const slug = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "item";
function guessType(text) {
  if (/\b(video|animation|animated)\b/i.test(text)) return "Video";
  if (/\bquiz\b/i.test(text)) return "Quiz";
  if (/\b(game|escape|adventure|quest|play)\b/i.test(text)) return "Game";
  if (/\b(revision|revise)\b/i.test(text)) return "Revision";
  return "Tool";
}

const repos = [];
for (let page = 1; ; page++) {
  const batch = await gh(`/users/${owner}/repos?per_page=100&page=${page}&type=owner`);
  repos.push(...batch);
  if (batch.length < 100) break;
}

const listed = new Set(data.items.map(i => (i.repo || "").toLowerCase()).filter(Boolean));
const ignore = new Set((data.settings.ignore || []).map(s => s.toLowerCase()));
const fresh = repos.filter(r =>
  !r.private && !r.fork && !r.archived && r.has_pages &&
  r.name.toLowerCase() !== self.toLowerCase() &&
  !listed.has(r.name.toLowerCase()) && !ignore.has(r.name.toLowerCase()));

console.log(`${repos.length} repos checked; ${fresh.length} new with a live page.`);

const today = new Date().toISOString().slice(0, 10);
for (const r of fresh) {
  let title = r.name, desc = r.description || "", url = `https://${owner.toLowerCase()}.github.io/${r.name}/`;
  try { const p = await gh(`/repos/${owner}/${r.name}/pages`); if (p.html_url) url = p.html_url; } catch {}
  try {
    const f = await gh(`/repos/${owner}/${r.name}/contents/index.html`);
    const html = Buffer.from(f.content, "base64").toString("utf8");
    const t = html.match(/<title[^>]*>([^<]*)<\/title>/i);
    if (t && t[1].trim()) title = decode(t[1].trim());
    const d = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']*)["']/i);
    if (!desc && d) desc = decode(d[1]);
  } catch {}
  let id = slug(title);
  while (data.items.some(x => x.id === id)) id += "-2";
  data.items.push({
    id, title, name: "", desc, url, subject: "new", type: guessType(`${title} ${desc}`),
    years: "", tags: [], status: "", hidden: !data.settings.autoPublish, repo: r.name, added: today
  });
  console.log(`+ ${r.name} -> ${title}`);
}

if (fresh.length) {
  // Keep the version being replaced, as a backup, before writing the new one.
  fs.mkdirSync(ROOT + "backups", { recursive: true });
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace("T", "-").slice(0, 15);
  fs.copyFileSync(LINKS, `${ROOT}backups/links-${stamp}.json`);
  data.updated = today;
  fs.writeFileSync(LINKS, JSON.stringify(data, null, 2) + "\n");
}

// Refresh the offline fallback copy inside index.html so it matches links.json.
const json = fs.readFileSync(LINKS, "utf8").trim().replace(/<\//g, "<\\/");
const html = fs.readFileSync(INDEX, "utf8");
const next = html.replace(
  /(<script type="application\/json" id="fallback">)[\s\S]*?(<\/script>)/,
  (_, a, b) => `${a}${json}${b}`);
if (next !== html) fs.writeFileSync(INDEX, next);
