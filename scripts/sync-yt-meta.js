/* Keeps data/yt-meta.js (real titles, upload dates, descriptions of KCW YouTube uploads) up to date from the
   channel's public RSS feed. Used for VideoObject structured data. Run: node scripts/sync-yt-meta.js
   Only adds/updates videos the feed returns; older entries already in the file are kept. */
const fs = require("fs"), path = require("path");
const FILE = path.join(__dirname, "..", "data", "yt-meta.js");
const FEED = "https://www.youtube.com/feeds/videos.xml?channel_id=UC7VwjdN0vcW1ipxGQ_l0HzA";
let meta = {};
try { global.window = {}; eval(fs.readFileSync(FILE, "utf8")); meta = window.KCW_YT_META || {}; } catch (e) {}
const dec = s => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
const clip = (s, n) => { s = s.replace(/https?:\/\/\S+/g, "").replace(/#\w+/g, "").replace(/\s+/g, " ").trim(); return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "\u2026"; };
/* Full description text without links, hashtags, chapter lines and emoji (shown on wrestler and episode pages). */
const full = d => d.split("\n").map(l => l.trim()).filter(l => l && !/^(\u23F1|\uD83D\uDCAC|\uD83D\uDD25|\u25B6|\uD83D\uDD14|\uD83C\uDF10|\uD83D\uDCC5|\uD83C\uDFAC|\uD83D\uDC64|\uD83D\uDED2|\uD83D\uDCF2|\u26A0|\uD83C\uDFA5|#|\d+:\d\d)/.test(l) && !/^Catch KCW Sunday Night SWARM every|^See the whole match in/.test(l))
  .join("\n\n").replace(/https?:\/\/\S+/g, "").replace(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF\uFE0F\u200d]/gu, "").replace(/[ \t]+/g, " ").replace(/ +([.!?,])/g, "$1").trim().slice(0, 1000);
(async () => {
  const xml = await (await fetch(FEED)).text();
  let n = 0;
  for (const m of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const e = m[1], g = re => (re.exec(e) || [])[1];
    const id = g(/<yt:videoId>([^<]+)/), title = dec(g(/<title>([^<]*)/) || ""), pub = g(/<published>([^<]+)/), desc = dec(g(/<media:description>([\s\S]*?)<\/media:description>/) || "");
    if (!id || !pub || !title) continue;
    meta[id] = Object.assign({}, meta[id], { t: title, d: new Date(pub).toISOString(), x: clip(desc, 300) || title, y: full(desc) || title }); n++;
  }
  const body = "/* Real title / upload date / description for KCW YouTube uploads (source: the channel's public feed and YouTube pages). Regenerate: node scripts/sync-yt-meta.js */\nwindow.KCW_YT_META = " + JSON.stringify(meta, null, 1) + ";\n";
  fs.writeFileSync(FILE, body); console.log("yt-meta:", Object.keys(meta).length, "videos (" + n + " from feed)");
})();
