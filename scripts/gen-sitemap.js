/* Regenerates sitemap.xml from data/roster.js. Run after adding roster members:
     node scripts/gen-sitemap.js
   Lists every page plus every wrestler.html?w=<slug> URL. */
const fs = require("fs"), path = require("path");
global.window = {};
require(path.join(__dirname, "..", "data", "roster.js"));
const R = window.KCW_ROSTER;
const BASE = "https://krazychampionshipwrestling.github.io/";
const today = process.env.SITEMAP_DATE || new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
const pages = [["", "1.0", "weekly"], ["home.html", "1.0", "weekly"], ["roster.html", "0.9", "weekly"], ["videos.html", "0.9", "weekly"], ["events.html", "0.8", "weekly"], ["merch.html", "0.6", "monthly"], ["about.html", "0.5", "monthly"], ["app/", "0.7", "monthly"], ["contact.html", "0.5", "monthly"], ["seo-playbook-v2.html", "0.3", "monthly"]];
const urls = pages.map(([p, pr, cf]) => ({ loc: BASE + p, pr, cf })).concat(R.map(w => ({ loc: BASE + "wrestler.html?w=" + encodeURIComponent(w.slug), pr: "0.7", cf: "monthly" })));
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map(u => `  <url><loc>${u.loc.replace(/&/g, "&amp;")}</loc><lastmod>${today}</lastmod><changefreq>${u.cf}</changefreq><priority>${u.pr}</priority></url>`).join("\n") + "\n</urlset>\n";
fs.writeFileSync(path.join(__dirname, "..", "sitemap.xml"), xml);
console.log("sitemap.xml:", urls.length, "URLs, lastmod", today);
