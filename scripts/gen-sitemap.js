/* Regenerates sitemap.xml from data/roster.js. Run after adding roster members (after scripts/prerender.js):
     node scripts/gen-sitemap.js
   Lists every page plus every roster/<slug>.html page. lastmod = the date of the file's last git commit (today if unknown);
   data-driven pages also follow data/*.js. */
const fs = require("fs"), path = require("path"), cp = require("child_process");
global.window = {};
require(path.join(__dirname, "..", "data", "roster.js"));
require(path.join(__dirname, "..", "data", "episodes.js"));
const R = window.KCW_ROSTER, EP = window.KCW_EPISODES;
const STUBS = new Set(require("./seo-stubs.js")); // thin roster pages: noindex,follow, not listed here
const BASE = "https://krazychampionshipwrestling.github.io/";
const today = process.env.SITEMAP_DATE || new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
let dirty = new Set(); try { dirty = new Set(cp.execSync("git status --porcelain -uall", { cwd: path.join(__dirname, ".."), stdio: ["ignore", "pipe", "ignore"] }).toString().split("\n").map(l => l.slice(3).trim()).filter(Boolean)); } catch (e) {}
const gitDate = (...files) => { let best = ""; for (const f of files) if (dirty.has(f)) return today; for (const f of files) { try { const d = cp.execSync(`git log -1 --format=%cs -- "${f}"`, { cwd: path.join(__dirname, ".."), stdio: ["ignore", "pipe", "ignore"] }).toString().trim(); if (d > best) best = d; } catch (e) {} } return best || today; };
const DATA = ["data/site.js", "data/roster.js", "js/main.js"];
const pages = [["", "1.0", "weekly"], ["home.html", "1.0", "weekly"], ["roster.html", "0.9", "weekly"], ["videos.html", "0.9", "weekly"], ["events.html", "0.8", "weekly"], ["episodes.html", "0.9", "weekly"], ["merch.html", "0.6", "monthly"], ["about.html", "0.5", "monthly"], ["app/", "0.7", "monthly"], ["contact.html", "0.5", "monthly"], ["seo-playbook-v2.html", "0.3", "monthly"]];
const dynamic = new Set(["", "home.html", "roster.html", "videos.html", "events.html", "episodes.html", "merch.html", "about.html", "contact.html"]);
const file = p => p === "" ? "index.html" : p.endsWith("/") ? p + "index.html" : p;
const urls = pages.map(([p, pr, cf]) => ({ loc: BASE + p, pr, cf, lm: dynamic.has(p) ? gitDate(file(p), ...DATA) : gitDate(file(p)) }))
  .concat(EP.map(e => ({ loc: BASE + "swarm/" + e.slug + ".html", pr: "0.8", cf: "monthly", lm: gitDate("swarm/" + e.slug + ".html", "data/episodes.js") })))
  .concat(R.filter(w => !STUBS.has(w.slug)).map(w => ({ loc: BASE + "roster/" + encodeURIComponent(w.slug) + ".html", pr: "0.7", cf: "monthly", lm: gitDate("roster/" + w.slug + ".html", "data/roster.js") })));
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${u.loc.replace(/&/g, "&amp;")}</loc><lastmod>${u.lm}</lastmod><changefreq>${u.cf}</changefreq><priority>${u.pr}</priority></url>`).join("\n") + "\n</urlset>\n";
fs.writeFileSync(path.join(__dirname, "..", "sitemap.xml"), xml);
console.log("sitemap.xml:", urls.length, "URLs, lastmod", today);
