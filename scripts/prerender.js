/* Pre-renders the site for search engines, social link previews and AI crawlers that don't run JavaScript.
   The live script (js/main.js) still runs on every page and rebuilds everything, so visitors see no change.
   Needs jsdom (dev only, not shipped):  npm i jsdom  (in any folder; set NODE_PATH to its node_modules)
   Run from the repo root:  node scripts/prerender.js
   - Re-renders home, roster, videos, events, episodes, merch, about and contact in place.
   - Writes one static page per roster member: roster/<slug>.html (from wrestler.html) and one per episode: swarm/<slug>.html (from episode.html).
   Time-dependent bits (countdown, next Sunday dates, Event markup) are left out of the snapshot on purpose. */
const fs = require("fs"), path = require("path");
const { JSDOM, VirtualConsole, requestInterceptor } = require("jsdom");
const ROOT = path.join(__dirname, "..");
const BASE = "https://krazychampionshipwrestling.github.io/";
global.window = {};
require(path.join(ROOT, "data", "roster.js"));
require(path.join(ROOT, "data", "episodes.js"));
const STUBS = new Set(require(path.join(ROOT, "scripts", "seo-stubs.js")));
const ROSTER = window.KCW_ROSTER, EPISODES = window.KCW_EPISODES; delete global.window;

const MIME = { ".js": "application/javascript", ".css": "text/css", ".json": "application/json" };
const loader = requestInterceptor(request => {
  const url = request.url;
  if (!url.startsWith(BASE)) return new Response("", { status: 204 }); // fonts, YouTube etc. are not needed for the snapshot
  const p = path.join(ROOT, decodeURIComponent(url.slice(BASE.length).split(/[?#]/)[0]) || "index.html");
  if (!fs.existsSync(p)) return new Response("", { status: 404 });
  return new Response(fs.readFileSync(p), { headers: { "Content-Type": MIME[path.extname(p)] || "application/octet-stream" } });
});
const vc = new VirtualConsole(); vc.on("jsdomError", e => !/Could not load link/.test(e.message) && console.error("  [jsdom]", String(e.message || e).slice(0, 160)));
const isLD = n => n.tagName === "SCRIPT" && n.type === "application/ld+json";

async function render(srcHtml, url, post) {
  // Count the JSON-LD blocks that are part of the source (not made by the script).
  const plain = new JSDOM(srcHtml);
  const srcLD = [...plain.window.document.querySelectorAll('script[type="application/ld+json"]')].filter(n => !n.hasAttribute("data-prerendered")).length;
  const dom = new JSDOM(srcHtml, { url, runScripts: "dangerously", resources: { interceptors: [loader] }, pretendToBeVisual: true, virtualConsole: vc });
  await new Promise(r => dom.window.addEventListener("load", r));
  await new Promise(r => setTimeout(r, 250));
  const d = dom.window.document;
  d.querySelectorAll(".site-header,.site-footer,[data-gen]").forEach(n => n.setAttribute("data-prerendered", "1"));
  const lds = [...d.head.querySelectorAll('script[type="application/ld+json"]')];
  lds.slice(srcLD).forEach(n => {
    let t = ""; try { t = JSON.parse(n.textContent)["@type"]; } catch (e) {}
    if (t === "Event") n.remove(); else n.setAttribute("data-prerendered", "1");
  });
  // Evergreen text in place of time-dependent bits (the script fills the real values on load).
  const set = (sel, html) => { const el = d.querySelector(sel); if (el) el.innerHTML = html; };
  set("#next-when", "Every Sunday &middot; 7 PM ET");
  set("#countdown", "");
  set("#upcoming", '<p>KCW Sunday Night SWARM streams every Sunday at 7 PM ET, exclusively on the KCW YouTube channel.</p>');
  if (post) post(d);
  const html = ("<!doctype html>\n" + d.documentElement.outerHTML + "\n").replace(/\n{2,}/g, "\n");
  dom.window.close();
  return html;
}

(async () => {
  const pages = ["home", "roster", "videos", "events", "episodes", "merch", "about", "contact"];
  for (const p of pages) {
    const f = path.join(ROOT, p + ".html");
    fs.writeFileSync(f, await render(fs.readFileSync(f, "utf8"), BASE + p + ".html"));
    console.log("rendered", p + ".html");
  }
  const tpl = fs.readFileSync(path.join(ROOT, "wrestler.html"), "utf8");
  fs.mkdirSync(path.join(ROOT, "roster"), { recursive: true });
  for (const w of ROSTER) {
    let html = await render(tpl, BASE + "wrestler.html?w=" + encodeURIComponent(w.slug), d => {
      d.body.setAttribute("data-slug", w.slug);
      const base = d.createElement("base"); base.href = BASE; d.head.insertBefore(base, d.head.firstChild.nextSibling);
    });
    if (STUBS.has(w.slug)) html = html.replace(/<meta name="robots" content="[^"]*">/, '<meta name="robots" content="noindex,follow">');
    fs.writeFileSync(path.join(ROOT, "roster", w.slug + ".html"), html);
  }
  console.log("rendered", ROSTER.length, "roster pages");
  const etpl = fs.readFileSync(path.join(ROOT, "episode.html"), "utf8");
  fs.mkdirSync(path.join(ROOT, "swarm"), { recursive: true });
  for (const e of EPISODES) {
    const html = await render(etpl, BASE + "episode.html?ep=" + e.n, d => {
      d.body.setAttribute("data-ep", e.slug);
      const base = d.createElement("base"); base.href = BASE; d.head.insertBefore(base, d.head.firstChild.nextSibling);
    });
    fs.writeFileSync(path.join(ROOT, "swarm", e.slug + ".html"), html);
  }
  console.log("rendered", EPISODES.length, "episode pages");
})().catch(e => { console.error(e); process.exit(1); });
