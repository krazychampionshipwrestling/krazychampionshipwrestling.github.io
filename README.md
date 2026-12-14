# KCW — Krazy Championship Wrestling website

A plain HTML/CSS/JavaScript website. No build step and nothing to install.
Open `index.html` in a browser to preview the splash page, then use **Click here to join the Hive** to enter the site. Or upload the whole folder to any web host.

## Pages
| File | Page |
|---|---|
| `index.html` | Splash: official KCW logo and a “Click here to join the Hive” button that enters the site |
| `home.html` | Home: logo, next show and countdown, roster preview, latest matches, socials |
| `roster.html` | Full roster grid with filters and search. Click a card to open the bio |
| `roster/<slug>.html` | Individual bio page: photo, bio, stats, socials, KCW intro video, match history |
| `events.html` | Upcoming shows (Sunday Night SWARM) and past events |
| `videos.html` | KCW match videos, official uploads, Tron intros, TikTok intros |
| `about.html` | About KCW / The Hive, our stance, staff, sponsors |
| `contact.html` | Follow / contact on YouTube, TikTok, Instagram, Facebook, Threads, and email |

## Add or edit a wrestler
1. **Photo:** save the image to `assets/roster/` and name it after the wrestler, e.g. `assets/roster/new-guy.jpg`.
   Wide 16:9 images (like the KCW Tron graphics, 1280×720) look best. If you don't have a photo yet,
   leave `photo: ""` and the card shows a "Photo coming soon" silhouette.
2. **Info:** open `data/roster.js` in any text editor (Notepad or TextEdit works). Copy an existing `{ ... },` block,
   paste it where you want the wrestler to appear in the list, and change the fields:

```js
{
  slug: "new-guy",                 // unique, lowercase, dashes. Becomes wrestler.html?w=new-guy
  name: "New Guy",
  nickname: "The Rookie",          // or ""
  category: "Singles",             // Singles | Tag Team | Manager | Announce Team | Officials
  photo: "assets/roster/new-guy.jpg",
  bio: "Official bio text here.",  // "" shows 'Bio coming soon'
  bioSource: "KCW Instagram",
  stats: [
    { label: "Hometown", value: "Providence, RI" },
    { label: "Finisher", value: "The Stinger" }
  ],
  socials: [
    { type: "instagram", url: "https://www.instagram.com/handle" }   // instagram|tiktok|youtube|facebook|threads|x|website
  ],
  intro: { youtube: "VIDEO_ID", tiktok: "https://www.tiktok.com/@krazycwrestling/video/..." },
  matches: [
    { title: "New Guy vs Somebody", youtube: "VIDEO_ID", promotion: "KCW", date: "Dec 6, 2026", kcw: true }
  ],
  partners: ["other-slug"]         // optional: tag partner / manager
},
```

- The YouTube **VIDEO_ID** is the part after `watch?v=` in a YouTube link (for example `gcMrXoAlM04`).
- Matches with `kcw: true` show under "In KCW" and also appear on the Videos page automatically.
- Watch the commas and quotes. Each block ends with `},`. If the roster page goes blank, a comma or quote is usually missing.
- To remove a wrestler, delete their block. To reorder the roster, move the blocks.

## Edit shows, socials, sponsors
Open `data/site.js`:
- `events`: upcoming shows (date format `2026-12-06T19:00:00-05:00`). Weekly Sundays are filled in automatically after the last listed show.
- `pastEvents`, `featured` (official YouTube uploads), `sponsors`, `merchUrl`.
- `socials`: official YouTube, TikTok, Instagram, Facebook and Threads links.
- `email`: the official KCW contact and merch address (`krazycwrestling@gmail.com`).

## Upload / host (free options)
- **Netlify Drop:** go to https://app.netlify.com/drop and drag this whole folder onto the page. You get a live link right away, and you can add your own domain later in Netlify settings.
- **GitHub Pages:** create a public repository, upload all files (keep the folder structure), then go to Settings → Pages → Deploy from branch → `main` / root.
- **Cloudflare Pages** (also free) or any regular web host: upload the folder contents to the site's root (`public_html`).

Note: YouTube won't play embedded videos when the site is opened directly from your computer (`file://`), so clicking a video opens it on YouTube instead. Once the site is hosted, videos play right on the page.

## Merchandise

- Official store URL is `merchUrl` in `data/site.js` (KCW's Spreadshop). The Merch page (`merch.html`) is also in the site nav.
- If a wrestler has a verified personal store, add it on their object in `data/roster.js`:

```js
merch: { type: "store", url: "https://example.com/shop", label: "Official merch", image: "assets/merch/name-store.jpg" }
```

- Wrestlers without a verified store use a **concept tee** built from that person's official KCW Tron (or official intro) name logo and photo. No generated likenesses and no invented wordmarks when an official logo exists. Files: the dark-tee mockup (`image`) and the flat official graphic (`design`):

```js
merch: {
  type: "concept",
  image: "assets/merch/slug-tee.jpg",
  design: "assets/merch/slug-design.jpg",
  title: "Name Tron concept tee",
  kind: "tron",  // or "intro-card" if no YouTube Tron was posted
  source: "Official KCW Tron title card (YouTube: ...)"
}
```

Concept orders go by email to `email` in `data/site.js` (subject includes the wrestler's name and design). Replace the images in `assets/merch/` if you print a final design.

## Logo

The site logo is the official KCW YouTube channel avatar (highest-resolution official graphic we could pull from KCW socials), not a photo of the business card. Files live in `assets/img/` (`kcw-logo.png`, `kcw-logo-sm.png`, favicons, `og-image.jpg`, `kcw-banner.jpg` from the official YouTube banner).

## SEO

- Every page has its own `<title>`, description, canonical URL, Open Graph and Twitter tags, and JSON-LD structured data. Wrestler pages (`wrestler.html?w=<slug>`) and the roster, home, videos and shows pages build their tags and JSON-LD from `data/roster.js` and `data/site.js` automatically (`js/main.js`, "SEO" section).
- After adding or removing roster members, regenerate the sitemap: `node scripts/gen-sitemap.js` (writes `sitemap.xml` with every `wrestler.html?w=<slug>` URL).
- When a new Sunday Night SWARM episode is added to `pastEvents` in `data/site.js` (title containing "Episode N" plus the `youtube` id), the TVSeries and VideoObject structured data pick it up automatically.

## SEO build (search engines, link previews, AI crawlers)
The site is JavaScript-driven, so the pages are also **pre-rendered** into plain HTML for crawlers that don't run scripts (the script still runs and rebuilds everything for visitors).
After changing `data/site.js`, `data/roster.js`, `js/main.js` or any page, from the repo root run:

```
npm i jsdom                      # once, in any folder; then: export NODE_PATH=<that folder>/node_modules
node scripts/sync-yt-meta.js     # refreshes data/yt-meta.js (real titles/dates of YouTube uploads, for VideoObject markup)
node scripts/prerender.js        # re-renders the main pages and writes roster/<slug>.html for every roster member
node scripts/gen-sitemap.js      # rebuilds sitemap.xml (git dates for lastmod)
```
Roster profile URLs are `roster/<slug>.html` (canonical). `wrestler.html?w=<slug>` still works and points to the canonical page.
IndexNow: the key file `e047272d6eb60b6fde71b14641189691.txt` is at the site root; after publishing, ping Bing/Yandex etc. by POSTing changed URLs to `https://api.indexnow.org/indexnow` (`host`, `key`, `keyLocation`, `urlList`).
The generated `roster/*.html` pages are shipped through the deploy workflow's `_payload` mechanism (chunks `assets.tar.b64.bd` and `.be` hold a plain tar of the `roster/` folder, unpacked at deploy). After re-running `scripts/prerender.js`, re-pack them with `tar -cf - roster | base64 -w0 | split -b 760000 - /tmp/rp_` and commit the pieces under the next unused chunk names (for example `assets.tar.b64.bf`, `.bg`) so they unpack after the earlier ones.

### Episodes and written content
`data/episodes.js` holds the real facts for each Sunday Night SWARM episode (from KCW's official YouTube titles, descriptions and chapters) plus the dated KCW timeline. Add a block there when a new episode posts, then run the four commands above (the prerender writes `episodes.html`, `swarm/episode-N.html` and every roster page). Wrestler pages build their "in KCW" section from `data/episodes.js`, `data/yt-meta.js` and the `intro` / `matches` fields in `data/roster.js`. Only publish facts KCW has published.

### A wrestler's own website and news (optional)
On a roster block, `site: { url, display, label }` adds a prominent button under the name and links `display` wherever it appears in the bio. `news: { heading, intro, sourceName, moreUrl, moreLabel, items: [{ title, date: "YYYY-MM-DD", url, excerpt }] }` adds a "Latest news" section of outside stories (real headlines and links only). A `shop` merch block may also set `displayName`, `seller: { name }` and `metaLine` for stores that are not Pro Wrestling Merch. Used on Vertabreaker and The One Man Riot (verte840.com).

### Thin roster pages (noindex)
`scripts/seo-stubs.js` lists roster pages that are still thin. `prerender.js` gives them `<meta name="robots" content="noindex,follow">` and `gen-sitemap.js` leaves them out of `sitemap.xml`. They stay linked from `roster.html` and are not blocked in `robots.txt`. When a wrestler gets a real bio, remove the slug from that list and re-run both scripts.
