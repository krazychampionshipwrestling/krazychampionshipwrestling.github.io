/* KCW site script: shared header/footer + page renderers. No build step. */
(function () {
  const S = window.KCW_SITE, R = window.KCW_ROSTER || [];
  const $ = (q, el = document) => el.querySelector(q);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ytThumb = id => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
  const ytUrl = id => `https://www.youtube.com/watch?v=${id}`;

  function merchMailto(name, title) {
    const addr = S.email;
    const subject = `KCW Merch Inquiry: ${name} Concept Tee`;
    const body = `Hi KCW,\n\nI'm interested in the ${title || (name + " concept tee")}.\n\nSize:\nQuantity:\n\nThanks!`;
    return `mailto:${addr}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
  function storeBtn(w) {
    const st = w.merch && w.merch.store;
    return st ? `<a class="btn" href="${esc(st.url)}" target="_blank" rel="noopener">Shop ${esc(w.name)}${/s$/i.test(w.name) ? "\u2019" : "\u2019s"} Store <span aria-hidden="true">\u2197</span></a>` : "";
  }
  const money = n => "$" + Number(n).toFixed(2);
  function shopCard(w, p) {
    const m = w.merch;
    return `<article class="shop-card"><a class="shop-img" href="${esc(p.url)}" target="_blank" rel="noopener" aria-label="${esc((p.brand || m.brand) + " " + p.name + " for " + money(p.price) + ": buy now")}"><img src="${esc(p.image)}" alt="${esc(p.alt || ((p.brand || m.brand) + " " + p.name))}" loading="lazy" width="1000" height="1000"><span class="shop-price">${money(p.price)}</span></a>
      <div class="shop-body"><div class="shop-kind">${esc(p.brand || m.brand)}</div><h3>${esc(p.name)}</h3><p class="shop-line">${esc(p.line || "")}</p>
      <a class="btn shop-buy" href="${esc(p.url)}" target="_blank" rel="noopener">Buy now <span aria-hidden="true">&rarr;</span></a></div></article>`;
  }
  function shopSection(w, opts) {
    const m = w.merch, o = opts || {}, lo = Math.min(...m.products.map(p => p.price)), nm = m.displayName || w.name;
    let hero = [m.products.find(p => p.id === "mens-hoodie"), m.products.find(p => p.id === "mens-tshirt"), m.products.find(p => p.id === "mug") || m.products.find(p => p.id === "contrast-mug")].filter(Boolean);
    if (!hero.length) hero = m.products.slice(0, 3);
    return `<div class="shop ${o.compact ? "shop-compact" : ""}">
      <div class="shop-hero"><div class="shop-hero-copy"><div class="eyebrow">Official ${esc(nm)} Merch</div>
        <h2>${o.compact ? esc(nm) : "Official"} <span class="gold">${o.compact ? "Official Merch" : esc(nm) + " Merch"}</span></h2>
        <p>${esc(m.blurb || "")}</p>
        <p class="shop-meta"><b>${m.products.length}</b> items &middot; from <b>${money(lo)}</b> &middot; ${esc(m.metaLine || "tees, hoodies, kids, mug & cap")}</p>
        <p class="actions"><a class="btn shop-cta" href="${esc(m.shopUrl)}" target="_blank" rel="noopener">Shop ${esc(nm)} Merch <span aria-hidden="true">&rarr;</span></a>${o.compact ? `<a class="btn ghost" href="${wHref(w.slug)}">${esc(w.name)} bio</a>` : `<a class="btn ghost" href="merch.html">All KCW merch</a>`}</p></div>
        <div class="shop-hero-art" aria-hidden="true">${hero.map((p, i) => `<img class="art${i}" src="${esc(p.image)}" alt="" loading="lazy">`).join("")}</div></div>
      <div class="shop-grid">${m.products.map(p => shopCard(w, p)).join("")}</div>
      <p class="muted shop-note">Orders, sizing and shipping are handled by the shop. Prices as listed on the shop. Source: ${esc(m.source)}.</p></div>`;
  }
  function siteCta(w) {
    const st = w.site; if (!st) return "";
    return `<div class="site-cta"><a class="btn site-btn" href="${esc(st.url)}" target="_blank" rel="noopener">${esc(st.label)} <span aria-hidden="true">\u2197</span></a><span class="site-host">${esc(st.display || st.url)}</span></div>`;
  }
  function bioHtml(w, para) {
    const t = esc(para), st = w.site;
    return st && st.display ? t.split(st.display).join('<a href="' + esc(st.url) + '" target="_blank" rel="noopener">' + esc(st.display) + '</a>') : t;
  }
  function fmtNewsDate(d) { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ""); if (!m) return ""; return ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m[2] - 1] + " " + (+m[3]) + ", " + m[1]; }
  function newsSection(w) {
    const n = w.news; if (!n || !n.items || !n.items.length) return "";
    return `<section class="block news-block" id="news" style="padding-top:10px"><div class="section-head"><h2>${esc(n.heading || "Latest news")}</h2><span class="muted">${n.items.length} stories</span></div>
      <p class="muted" style="margin-top:-6px">${esc(n.intro || "")}</p>
      <div class="news-grid">${n.items.map(it => `<article class="news-card"><div class="news-date">${esc(fmtNewsDate(it.date))}</div><h3><a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.title)}</a></h3><p>${esc(it.excerpt || "")}</p><a class="news-more" href="${esc(it.url)}" target="_blank" rel="noopener">Read the story <span aria-hidden="true">&rarr;</span></a></article>`).join("")}</div>
      <p class="actions" style="margin-top:18px"><a class="btn" href="${esc(n.moreUrl)}" target="_blank" rel="noopener">${esc(n.moreLabel || "More news")} <span aria-hidden="true">\u2197</span></a></p>
      <p class="muted shop-note">Headlines and dates as posted on ${esc(n.sourceName || n.moreUrl)}. Summaries are written by KCW; the stories belong to their site.</p></section>`;
  }
  function merchCard(w) {
    const m = w.merch || {};
    if (m.type === "shop") return "";
    if (m.type === "store" && m.url) {
      return `<a class="card merch-card" href="${m.url}" target="_blank" rel="noopener">${photoHTML({ photo: m.image || w.photo, name: w.name })}<div class="body"><div class="nick">Official merch</div><h3>${esc(w.name)}</h3><div class="meta"><span class="tag kcw">${esc(m.label || "Shop")}</span><span>↗ Store</span></div></div></a>`;
    }
    if (m.type === "concept") {
      const from = m.kind === "tron" ? "Printed from the official KCW Tron logo and photo." : (m.kind === "intro-card" ? "Built from the photo in the official KCW intro graphic, with the name in gold type." : (m.kind === "match-card" ? "Built from the photo in the official KCW match graphic, with the name in gold type." : ""));
      const stNote = m.store ? ` ${esc(w.name)} also has an official store, linked below.` : "";
      return `<article class="card merch-card"><div class="photo"><img src="${m.image}" alt="${esc((m.title || (w.name + " concept tee")) + ": KCW concept tee mockup")}" loading="lazy"></div><div class="body"><div class="nick">Concept design</div><h3>${esc(w.name)}</h3><p class="muted" style="margin:6px 0 10px;font-size:.85rem">${esc(m.title || (w.name + " concept tee"))}. ${from} Not sold in the official KCW store — order by email.${stNote}</p><div class="actions" style="margin-top:4px">${storeBtn(w)}<a class="btn${m.store ? " ghost" : ""}" href="${merchMailto(w.name, m.title)}">Order by email</a><a class="btn ghost" href="${wHref(w.slug)}">Bio</a></div></div></article>`;
    }
    return "";
  }



  const ICONS = {
    youtube: '<svg viewBox="0 0 24 24"><path fill="#FF0000" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8z"/><path fill="#fff" d="M9.6 15.6V8.4l6.3 3.6z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24"><path fill="#25F4EE" d="M9.4 9.6v-1a7.5 7.5 0 0 0-1-.1 7.3 7.3 0 0 0-4.2 13.3A7.3 7.3 0 0 1 9.4 9.6z"/><path fill="#25F4EE" d="M9.6 20.6a3.3 3.3 0 0 0 3.3-3.2V1.5h2.9a5.6 5.6 0 0 1-.1-1h-4v15.9a3.3 3.3 0 0 1-3.3 3.2 3.3 3.3 0 0 1-1.5-.4 3.3 3.3 0 0 0 2.7 1.4zM21.4 6.9V6a5.5 5.5 0 0 1-3-.9 5.6 5.6 0 0 0 3 1.8z"/><path fill="#FE2C55" d="M18.4 5.1a5.5 5.5 0 0 1-1.4-3.6h-1a5.6 5.6 0 0 0 2.4 3.6zM8.4 13a3.3 3.3 0 0 0-1.5 6.2 3.3 3.3 0 0 1 3.7-5.4V9.6a7.5 7.5 0 0 0-1-.1H9.4v3.6a3.3 3.3 0 0 0-1-.1z"/><path fill="#fff" d="M21.4 6.9v3.5a9.3 9.3 0 0 1-5.5-1.8v8.1a7.3 7.3 0 0 1-11.6 5.9 7.3 7.3 0 0 0 12.6-5V9.5a9.3 9.3 0 0 0 5.5 1.8V7.7a5.6 5.6 0 0 1-1-.1z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FEDA75"/><stop offset=".4" stop-color="#FA7E1E"/><stop offset=".7" stop-color="#D62976"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs><rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig)"/><circle cx="12" cy="12" r="4.4" fill="none" stroke="#fff" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="#fff"/></svg>',
    facebook: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#1877F2"/><path fill="#fff" d="M13.4 21v-7h2.4l.4-2.8h-2.8V9.4c0-.8.2-1.4 1.4-1.4h1.5V5.5a20 20 0 0 0-2.2-.1c-2.2 0-3.6 1.3-3.6 3.7v2.1H8.1V14h2.4v7z"/></svg>',
    threads: '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#000" stroke="#555"/><path fill="#fff" d="M16.55 11.65c-.15-2.55-1.55-4.3-4.35-4.3-2.95 0-4.9 2.15-4.9 5.85 0 4.15 2.2 6.05 5.5 6.05 1.85 0 3.35-.5 4.4-1.45v-1.7c-.9.85-2.05 1.4-3.55 1.4-2.2 0-3.7-1.3-3.7-3.95 0-2.55 1.4-4.15 3.4-4.15 1.45 0 2.4.8 2.7 2.15h-2.15v1.55h3.85c.05-.45.15-.95.15-1.5 0-.15 0-.3-.05-.5z"/></svg>',
    email: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2" fill="none" stroke="#f5b800" stroke-width="2"/><path d="M3 6l9 7 9-7" fill="none" stroke="#f5b800" stroke-width="2"/></svg>',
    x: '<svg viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#000" stroke="#444"/><path fill="#fff" d="M13.6 10.8 19 4.5h-1.3l-4.7 5.5-3.8-5.5H5l5.7 8.3L5 19.5h1.3l5-5.8 4 5.8H19.6zm-1.8 2-.6-.8-4.6-6.6h2l3.7 5.3.6.8 4.8 6.9h-2z"/></svg>',
    twitch: '<svg viewBox="0 0 24 24"><path fill="#9146FF" d="M4.3 1 1.5 4.8v15.4h5.2V23h2.8l2.6-2.8h4L22.5 14V1H4.3zm16.4 12.2-3.5 3.5h-4.4l-2.6 2.8v-2.8H6.5V2.8h14.2v10.4z"/><path fill="#fff" d="M17.2 7.2h1.8v5.4h-1.8V7.2zm-4.8 0H14v5.4h-1.6V7.2z"/></svg>',
    website: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="#f5b800" stroke-width="2"/><path d="M2 12h20M12 2c3 3 3 17 0 20M12 2c-3 3-3 17 0 20" fill="none" stroke="#f5b800" stroke-width="1.5"/></svg>'
  };
  const SIL = '<svg viewBox="0 0 64 64" fill="currentColor"><circle cx="32" cy="20" r="11"/><path d="M10 60c0-14 10-24 22-24s22 10 22 24z"/></svg>';
  window.KCW_ICONS = ICONS;

  /* ---------- header / footer ---------- */
  /* Pages are pre-rendered for search engines (scripts/prerender.js). Drop the pre-rendered header, footer and script-made
     structured data so the live script rebuilds them (no duplicates). */
  const stripPre = () => document.querySelectorAll("[data-prerendered]").forEach(el => el.remove());
  stripPre(); document.addEventListener("DOMContentLoaded", stripPre); // the pre-rendered footer sits after this script, so remove it again once the page is parsed
  const page = document.body.dataset.page || "";
  const wSlug = () => new URLSearchParams(location.search).get("w") || document.body.dataset.slug || "";
  const wHref = slug => "roster/" + encodeURIComponent(slug) + ".html";
  const ROOT = document.body.dataset.root || ""; // "../" on pages in sub-folders (e.g. /app/)
  const NAV = [["home.html", "Home", "home"], ["roster.html", "Roster", "roster"], ["events.html", "Shows", "events"], ["episodes.html", "Episodes", "episodes"], ["videos.html", "Videos", "videos"], ["merch.html", "Merch", "merch"], ["about.html", "About", "about"], ["contact.html", "Follow / Contact", "contact"], ["app/", "Get the App", "app"]].map(([h, l, k]) => [ROOT + h, l, k]);
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `<div class="wrap">
    <a class="brand" href="${ROOT}home.html"><img src="${ROOT}assets/img/favicon-180.png" alt="KCW yellow jacket logo"><div><span>KCW</span><small>KRAZY CHAMPIONSHIP WRESTLING</small></div></a>
    <button class="menu-btn" aria-label="Menu">&#9776;</button>
    <nav class="nav">${NAV.map(([h, l, k]) => `<a href="${h}" class="${k === page || (page === "wrestler" && k === "roster") ? "active" : ""}${k === "app" ? " nav-app" : ""}">${l}</a>`).join("")}</nav></div>`;
  document.body.prepend(header);
  $(".menu-btn", header).onclick = () => { const n = $(".nav", header); n.classList.toggle("open"); if (n.classList.contains("open") && document.documentElement.classList.contains("kcw-tv")) { const a = $("a", n); if (a) a.focus(); } };

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `<div class="wrap">
    <div><img src="${ROOT}assets/img/kcw-logo-sm.png" alt="KCW Krazy Championship Wrestling logo" style="width:150px;margin-bottom:10px"><p class="muted" style="margin:0">${esc(S.tagline)}</p></div>
    <div><h4>Explore</h4>${NAV.map(([h, l, k]) => `<a href="${h}">${l}</a>${k === "about" ? `<a href="${ROOT}about.html#faq">KCW FAQ</a>` : ""}`).join("")}<a href="${S.merchUrl}" target="_blank" rel="noopener">Merch Store</a></div>
    <div><h4>Follow The Hive</h4>${S.socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.label} · ${esc(s.handle)}</a>`).join("")}${S.email ? `<a href="mailto:${esc(S.email)}">Email · ${esc(S.email)}</a>` : ""}</div>
    <div class="copy">© ${new Date().getFullYear()} Krazy Championship Wrestling. The official website of KCW. Please don't try this at home.</div></div>`;
  document.body.appendChild(footer);

  /* ---------- helpers ---------- */
  function socialLinks(list) {
    return `<div class="socials">${list.map(s => `<a class="soc" href="${s.url}" target="_blank" rel="noopener">${ICONS[s.type] || ICONS.website}<span>${esc(s.label || s.type.toUpperCase())}${s.handle ? " · " + esc(s.handle) : ""}</span></a>`).join("")}</div>`;
  }
  function roleWord(w) { return ({ Singles: "wrestler", "Tag Team": "tag team", Manager: "manager", "Announce Team": "announcer", Officials: "official" })[w.category] || "roster member"; }
  function photoAlt(w) { return `${w.name}${w.nickname ? ` \u201c${w.nickname}\u201d` : ""}, Krazy Championship Wrestling (KCW) ${roleWord(w)}: official roster photo`; }
  function photoHTML(w) {
    return w.photo ? `<img src="${w.photo}" alt="${esc(photoAlt(w))}" loading="lazy">`
      : `<div class="placeholder-photo">${SIL}<span>Photo coming soon</span></div>`;
  }
  function card(w) {
    const n = (w.matches || []).length;
    return `<a class="card" href="${wHref(w.slug)}" data-cat="${esc(w.category)}" data-name="${esc((w.name + " " + w.nickname).toLowerCase())}">
      <div class="ph">${photoHTML(w)}</div>
      <div class="body"><div class="nick">${esc(w.nickname)}</div><h3>${esc(w.name)}</h3>
      <div class="meta"><span class="tag">${esc(w.category)}</span><span>${n ? n + " video" + (n > 1 ? "s" : "") : "View bio"} &rarr;</span></div></div></a>`;
  }
  function ytFacade(id, title, short, thumb) {
    return `<div class="yt${short ? " short" : ""}" data-yt="${id}" role="button" tabindex="0" aria-label="Play ${esc(title)}"><img src="${thumb || ytThumb(id)}" alt="${esc(title)}" loading="lazy"><span class="play"></span></div>`;
  }
  const ENV = window.KCW_ENV || {};
  const embedSrc = id => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
  const IFRAME_ATTRS = 'allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"';
  /* In the KCW app and on TVs, videos open in a full-screen in-app player (Back closes it).
     On phones and computers they play right in the page, as before. */
  let player = null, playerReturn = null;
  function openPlayer(id, title, from) {
    if (!player) {
      player = document.createElement("div");
      player.className = "kcw-player"; player.setAttribute("role", "dialog"); player.setAttribute("aria-modal", "true");
      player.innerHTML = `<div class="kcw-player-bar"><b></b><button type="button" class="btn ghost kcw-player-close">&larr; Back</button></div><div class="kcw-player-frame"></div>`;
      document.body.appendChild(player);
      $(".kcw-player-close", player).addEventListener("click", () => window.KCW_closePlayer());
    }
    playerReturn = from || null;
    $("b", player).textContent = title || "KCW";
    $(".kcw-player-frame", player).innerHTML = `<iframe src="${embedSrc(id)}" ${IFRAME_ATTRS} title="${esc(title || "YouTube video")}"></iframe>`;
    player.classList.add("open"); document.documentElement.classList.add("kcw-player-on");
    try { window.KCWAndroid && window.KCWAndroid.videoActive(true); } catch (e) {}
    setTimeout(() => { const f = $("iframe", player); if (f) f.focus(); }, 400);
  }
  window.KCW_closePlayer = function () {
    if (!player || !player.classList.contains("open")) return false;
    player.classList.remove("open"); document.documentElement.classList.remove("kcw-player-on");
    $(".kcw-player-frame", player).innerHTML = "";
    try { window.KCWAndroid && window.KCWAndroid.videoActive(false); } catch (e) {}
    if (playerReturn) { try { playerReturn.focus({ preventScroll: true }); } catch (e) { playerReturn.focus(); } }
    return true;
  };
  function playFacade(el) {
    const id = el.dataset.yt;
    if (location.protocol === "file:") { window.open(ytUrl(id), "_blank"); return; } // YouTube blocks embeds on local files
    if (ENV.inApp || ENV.isTv) { openPlayer(id, (el.getAttribute("aria-label") || "").replace(/^Play /, ""), el); return; }
    el.innerHTML = `<iframe src="${embedSrc(id)}" ${IFRAME_ATTRS} title="YouTube video"></iframe>`;
    el.removeAttribute("data-yt"); el.removeAttribute("role"); el.removeAttribute("tabindex");
  }
  document.addEventListener("click", e => {
    const el = e.target.closest(".yt[data-yt]");
    if (el) playFacade(el);
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " " && e.keyCode !== 13) return;
    const el = e.target && e.target.closest && e.target.closest(".yt[data-yt]");
    if (el) { e.preventDefault(); playFacade(el); }
  });
  function videoTile(v) {
    return `<div>${ytFacade(v.youtube, v.title, v.kind === "Short", v.thumb)}<div class="vcap"><b>${esc(v.title)}</b><small>${esc(v.sub || v.kind || "")} · <a href="${ytUrl(v.youtube)}" target="_blank" rel="noopener">Watch on YouTube</a></small></div></div>`;
  }
  function fmtDate(iso) { const d = new Date(iso); return { m: d.toLocaleString("en-US", { month: "short", timeZone: "America/New_York" }).toUpperCase(), d: d.toLocaleString("en-US", { day: "numeric", timeZone: "America/New_York" }), w: d.toLocaleString("en-US", { weekday: "long", timeZone: "America/New_York" }), t: d.toLocaleString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/New_York" }) + " ET" }; }
  const YT_CHANNEL = "https://www.youtube.com/@KRAZYCHAMPIONSHIPWRESTLING";
  const YT_SUBSCRIBE = YT_CHANNEL + "?sub_confirmation=1";
  const SITE_URL = "https://krazychampionshipwrestling.github.io/";
  function scheduleBadge(extra) {
    return `<a class="sched-badge${extra ? " " + extra : ""}" href="${YT_CHANNEL}" target="_blank" rel="noopener"><span>Every Sunday</span><i>·</i><span>7 PM ET</span><i>·</i><span>Exclusively on the KCW YouTube channel</span></a>`;
  }
  function ytCta() {
    return `<div class="yt-cta"><div class="yt-cta-words">Like <i>·</i> Share <i>·</i> Subscribe</div>
      <p class="muted">Help the Hive grow! Like and share every episode, and subscribe to the KCW YouTube channel so you never miss Sunday Night SWARM.</p>
      <div class="yt-cta-actions"><a class="btn" href="${YT_SUBSCRIBE}" target="_blank" rel="noopener">${ICONS.youtube}<span>Subscribe on YouTube</span></a><button class="btn ghost" type="button" data-share>Share KCW</button></div>
      <div class="share-msg" role="status" aria-live="polite"></div></div>`;
  }
  function bindShare() {
    document.querySelectorAll("[data-share]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const msg = btn.closest(".yt-cta") && btn.closest(".yt-cta").querySelector(".share-msg");
        const say = t => { if (msg) { msg.textContent = t; clearTimeout(msg._t); msg._t = setTimeout(() => { msg.textContent = ""; }, 4000); } };
        if (navigator.share) {
          try { await navigator.share({ title: "KCW · Krazy Championship Wrestling", text: "Sunday Night SWARM: every Sunday at 7 PM ET, exclusively on the KCW YouTube channel.", url: SITE_URL }); return; }
          catch (e) { if (e && e.name === "AbortError") return; }
        }
        try { await navigator.clipboard.writeText(SITE_URL); say("Link copied! " + SITE_URL); }
        catch (e) {
          const ta = document.createElement("textarea"); ta.value = SITE_URL; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
          document.body.appendChild(ta); ta.select(); let ok = false; try { ok = document.execCommand("copy"); } catch (_) {}
          document.body.removeChild(ta); say(ok ? "Link copied! " + SITE_URL : SITE_URL);
        }
      });
    });
  }
  /* Upcoming weekly shows: the next Sundays at 7:00 PM Eastern, computed in ET (see data/site.js). */
  function nextSundays(n) {
    return window.KCW_SCHEDULE.nextSundays(n).map(ms => ({ title: "KCW Sunday Night SWARM", start: new Date(ms).toISOString(), where: "Streaming exclusively on YouTube", blurb: S.weekly.note, source: "KCW weekly schedule" }));
  }
  function upcoming() {
    const cutoff = Date.now() - window.KCW_SCHEDULE.liveMs;
    const extra = (S.events || []).filter(e => new Date(e.start).getTime() > cutoff);
    const seen = new Set(extra.map(e => new Date(e.start).getTime()));
    const weekly = nextSundays(4).filter(e => !seen.has(new Date(e.start).getTime()));
    return extra.concat(weekly).sort((a, b) => new Date(a.start) - new Date(b.start)).slice(0, Math.max(4, extra.length));
  }
  function eventRow(e) {
    const f = fmtDate(e.start);
    const yt = S.socials.find(s => s.type === "youtube").url;
    return `<div class="event"><div class="date"><div class="m">${f.m}</div><div class="d">${f.d}</div><div class="w">${f.w}</div></div>
      <div><h3>${esc(e.title)}</h3><div class="muted">${f.t}</div>${scheduleBadge("small")}${e.blurb && e.blurb !== S.weekly.note ? `<p style="margin:.4em 0 0">${esc(e.blurb)}</p>` : ""}</div>
      <div class="cta"><a class="btn" href="${yt}" target="_blank" rel="noopener">Watch</a></div></div>`;
  }
  function countdown(el, iso) {
    const t = new Date(iso).getTime();
    const tick = () => { let s = Math.max(0, Math.floor((t - Date.now()) / 1000)); const d = Math.floor(s / 86400); s %= 86400; const h = Math.floor(s / 3600); s %= 3600; const m = Math.floor(s / 60); s %= 60;
      el.innerHTML = [[d, "Days"], [h, "Hours"], [m, "Min"], [s, "Sec"]].map(([v, l]) => `<div><b>${String(v).padStart(2, "0")}</b><span>${l}</span></div>`).join(""); };
    tick(); setInterval(tick, 1000);
  }
  function allKcwMatches() {
    const seen = new Map();
    R.forEach(w => (w.matches || []).forEach(m => { if (m.kcw && m.youtube && !seen.has(m.youtube)) seen.set(m.youtube, { youtube: m.youtube, title: m.title, sub: (m.date ? m.date + " · " : "") + "KCW match video" }); }));
    return [...seen.values()];
  }


  /* ---------- Sunday Night SWARM episodes + KCW history (real facts only: data/episodes.js, data/yt-meta.js, data/roster.js) ---------- */
  const EPS = window.KCW_EPISODES || [], YM = window.KCW_YT_META || {};
  const bySlug = sl => R.find(x => x.slug === sl);
  const epHref = e => "swarm/" + e.slug + ".html";
  const epName = e => `KCW Sunday Night SWARM Episode ${e.n}: ${e.title}`;
  const epAir = e => new Date(e.date + "T19:00:00-05:00"); // aired 7 PM ET
  const fmtLong = d => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "America/New_York" });
  const tsSec = t => String(t).split(":").reduce((a, v) => a * 60 + Number(v), 0);
  const tsUrl = (id, t) => ytUrl(id) + "&t=" + tsSec(t) + "s";
  const tokSlugs = label => [...String(label).matchAll(/\{([a-z0-9-]+)\|/g)].map(m => m[1]);
  const rLink = (sl, text) => bySlug(sl) ? `<a href="${wHref(sl)}">${esc(text || bySlug(sl).name)}</a>` : esc(text || sl);
  function linkTokens(label, selfSlug) {
    return String(label).split(/(\{[a-z0-9-]+\|[^}]+\})/).map(part => {
      const m = /^\{([a-z0-9-]+)\|([^}]+)\}$/.exec(part); if (!m) return esc(part);
      return m[1] === selfSlug || !bySlug(m[1]) ? `<b>${esc(m[2])}</b>` : `<a href="${wHref(m[1])}">${esc(m[2])}</a>`;
    }).join("");
  }
  const epSlugs = e => { const set = []; e.segments.forEach(sg => tokSlugs(sg.label).forEach(x => { if (!set.includes(x)) set.push(x); })); return set; };
  function wrestlerHistory(w) {
    const intro = w.intro || {}, im = intro.youtube && YM[intro.youtube], nm = esc(w.name), out = [];
    const apps = []; EPS.forEach(e => e.segments.forEach(sg => { if (tokSlugs(sg.label).includes(w.slug)) apps.push({ e, sg }); }));
    const vids = (w.matches || []).filter(m => m.kcw && (m.youtube || m.url));
    if (im) out.push(`<p>${nm} was introduced on KCW&rsquo;s official YouTube channel on ${fmtLong(im.d)} with the roster intro video <a href="${ytUrl(intro.youtube)}" target="_blank" rel="noopener">${esc(im.t)}</a>. KCW&rsquo;s own description of that video: &ldquo;${esc(im.y || im.x)}&rdquo;</p>`);
    else if (intro.tiktok || intro.facebook) out.push(`<p>KCW introduced ${nm} to the Hive with an official roster intro video on ${intro.tiktok ? "KCW&rsquo;s TikTok" : "KCW&rsquo;s Facebook page"}. The link is in the KCW Intro section below.</p>`);
    if (apps.length) out.push(`<h3>Sunday Night SWARM appearances</h3><ul>${apps.map(({ e, sg }) => `<li><a href="${epHref(e)}">${esc(epName(e))}</a> (${fmtLong(epAir(e))}): ${linkTokens(sg.label, w.slug)}, at ${esc(sg.t)} in the <a href="${tsUrl(e.id, sg.t)}" target="_blank" rel="noopener">full episode on YouTube</a>.</li>`).join("")}</ul>`);
    if (vids.length) out.push(`<h3>KCW videos featuring ${nm}</h3><ul>${vids.map(m => { const v = m.youtube && YM[m.youtube]; return `<li><a href="${m.youtube ? ytUrl(m.youtube) : esc(m.url)}" target="_blank" rel="noopener">${esc(m.title)}</a>${v ? " (" + fmtLong(v.d) + ")" : m.date ? " (" + esc(m.date) + ")" : ""}</li>`; }).join("")}</ul>`);
    const withs = []; apps.forEach(({ sg }) => tokSlugs(sg.label).forEach(x => { if (x !== w.slug && !withs.includes(x)) withs.push(x); })); (w.partners || []).forEach(x => { if (!withs.includes(x)) withs.push(x); });
    if (withs.length) out.push(`<p>Seen on KCW programming with: ${withs.map(x => rLink(x)).join(", ")}.</p>`);
    if (!out.length) out.push(`<p>${nm} is on the KCW roster. KCW posts new appearances first on <a href="${YT_CHANNEL}" target="_blank" rel="noopener">the KCW YouTube channel</a> and on its other official pages.</p>`);
    out.push(`<p>Watch every episode of the weekly show on the <a href="episodes.html">Sunday Night SWARM episodes and recaps</a> page, or browse the full <a href="roster.html">KCW roster</a>.</p>`);
    return `<section class="block prose" style="padding-top:10px"><div class="section-head"><h2>${nm} <span class="gold">in KCW</span></h2></div>${out.join("")}</section>`;
  }
  function epSegments(e, selfSlug) {
    return `<ol class="seg-list">${e.segments.map(sg => `<li><a class="ts" href="${tsUrl(e.id, sg.t)}" target="_blank" rel="noopener">${esc(sg.t)}</a> ${linkTokens(sg.label, selfSlug)}</li>`).join("")}</ol>`;
  }
  function epPeople(e) {
    const names = epSlugs(e).map(x => rLink(x)), com = (e.commentary || []).map(x => rLink(x));
    return `<p>${com.length ? `Calling the action: ${com.join(", ")}. ` : ""}Featured: ${names.join(", ")}.</p>`;
  }
  const dur = e => e.runtime || "";
  const plainLabel = label => String(label).replace(/\{[a-z0-9-]+\|([^}]+)\}/g, "$1");
  /* Generated sections are marked data-gen so the pre-render can snapshot them and the live script rebuilds them. */
  function genAfter(sel, html, where) { const el0 = document.querySelector(sel), el = el0 && (el0.closest("section") || el0); if (el && html) el.insertAdjacentHTML(where || "afterend", `<section class="block prose" data-gen style="padding-top:10px"><div class="wrap">${html}</div></section>`); }
  function genBefore(sel, html) { genAfter(sel, html, "beforebegin"); }
  function eventsText() {
    const last = EPS[EPS.length - 1];
    return `<h2>About <span class="gold">Sunday Night SWARM</span></h2>
      <p>KCW Sunday Night SWARM is the weekly show from Krazy Championship Wrestling (KCW). It premiered on Black Friday, November 27, 2026 and airs every Sunday at 7 PM ET, exclusively on the KCW YouTube channel, with Tony Jones on play-by-play and Commissioner John Lowe running the show. New episodes are free to watch on YouTube.</p>
      <p>${EPS.length} episode${EPS.length === 1 ? " has" : "s have"} aired so far: ${EPS.map(e => `<a href="${epHref(e)}">Episode ${e.n}: ${esc(e.title)}</a> (${fmtLong(epAir(e))})`).join(" and ")}. Each episode page has a recap, the chapter-by-chapter match card and links to every wrestler involved. ${last ? `The most recent episode, Episode ${last.n}, was ${esc(last.runtime)} long.` : ""} See all of them on the <a href="episodes.html">Sunday Night SWARM episodes</a> page.</p>
      <p>Live event dates and venues have not been announced yet. KCW posts them here and on its <a href="contact.html">official social channels</a> first.</p>`;
  }

  /* ---------- pages ---------- */
  const P = {
    home() {
      const up = upcoming()[0];
      if (up) { $("#next-title").textContent = up.title; const f = fmtDate(up.start); $("#next-when").textContent = `${f.w}, ${f.m} ${f.d} · ${f.t}`; const nb = $("#next-blurb"); if (nb) nb.innerHTML = scheduleBadge(); countdown($("#countdown"), up.start); }
      const hc = $("#home-yt-cta"); if (hc) hc.innerHTML = ytCta();
      $("#home-roster").innerHTML = R.filter(w => w.category === "Singles" || w.category === "Tag Team").slice(0, 8).map(card).join("");
      const vids = allKcwMatches().slice(0, 3);
      $("#home-videos").innerHTML = vids.map(videoTile).join("");
      $("#home-socials").innerHTML = socialLinks(S.socials);
      const latest = EPS.slice(-2).reverse();
      genBefore(".app-promo", `<h2>Latest on <span class="gold">Sunday Night SWARM</span></h2>
        <p>Krazy Championship Wrestling (KCW) is New England pro wrestling with ${R.length} wrestlers, managers, officials and announcers on the <a href="roster.html">roster</a>. The weekly show, KCW Sunday Night SWARM, premiered on Black Friday, November 27, 2026 and airs every Sunday at 7 PM ET, only on YouTube, with Tony Jones on commentary and Commissioner John Lowe running the show.</p>
        ${latest.map(e => `<p><b><a href="${epHref(e)}">${esc(epName(e))}</a></b> (${fmtLong(epAir(e))}): On the card: ${e.segments.filter(sg => tokSlugs(sg.label).length).map(sg => linkTokens(sg.label)).join("; ")}.</p>`).join("")}
        <p>Read every recap on the <a href="episodes.html">Sunday Night SWARM episodes</a> page, check the <a href="events.html">show schedule</a>, or browse the <a href="videos.html">KCW videos</a> and <a href="merch.html">official KCW merch</a>.</p>`);
    },
    roster() {
      const cats = ["All", ...new Set(R.map(w => w.category))];
      $("#filters").innerHTML = cats.map((c, i) => `<button class="${i ? "" : "on"}" data-c="${c}">${c}</button>`).join("") + `<input class="search" id="q" placeholder="Search the roster…" aria-label="Search roster">`;
      $("#roster").innerHTML = R.map(card).join("");
      $("#count").textContent = R.length;
      const cnt = c => R.filter(w => w.category === c).length, feat = [];
      EPS.forEach(e => epSlugs(e).forEach(x => { if (!feat.includes(x)) feat.push(x); }));
      genBefore("#filters", `<h2>The KCW <span class="gold">roster</span> at a glance</h2>
        <p>The Krazy Championship Wrestling (KCW) roster has ${R.length} members: ${cnt("Singles")} singles wrestlers, ${cnt("Tag Team")} tag teams, ${cnt("Manager")} manager${cnt("Manager") === 1 ? "" : "s"}, ${cnt("Announce Team")} announcers and ${cnt("Officials")} officials. Every profile has an official KCW bio, stats where KCW has published them, the roster intro video and match videos.</p>
        <p>Wrestlers who have appeared on Sunday Night SWARM so far: ${feat.map(x => rLink(x)).join(", ")}. See each match on the <a href="episodes.html">episode recaps</a> page. Tony Jones calls the action, and ${rLink("john-lowe", "Commissioner John Lowe")} runs the show.</p>`);
      let cat = "All";
      const apply = () => { const q = $("#q").value.trim().toLowerCase();
        document.querySelectorAll("#roster .card").forEach(c => { c.style.display = (cat === "All" || c.dataset.cat === cat) && (!q || c.dataset.name.includes(q)) ? "" : "none"; }); };
      $("#filters").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; cat = b.dataset.c; document.querySelectorAll("#filters button").forEach(x => x.classList.toggle("on", x === b)); apply(); });
      $("#q").addEventListener("input", apply);
    },
    wrestler() {
      const slug = wSlug();
      const w = R.find(x => x.slug === slug);
      const root = $("#wrestler");
      if (!w) { root.innerHTML = `<div class="wrap" style="padding:80px 20px"><h1>Wrestler not found</h1><p><a class="btn" href="roster.html">Back to roster</a></p></div>`; return; }
      const stats = (w.stats || []).map(s => `<tr><th>${esc(s.label)}</th><td>${esc(s.value)}${s.source ? `<small>Source: ${esc(s.source)}</small>` : ""}</td></tr>`).join("");
      const partners = (w.partners || []).map(p => R.find(x => x.slug === p)).filter(Boolean);
      const kcwM = (w.matches || []).filter(m => m.kcw), otherM = (w.matches || []).filter(m => !m.kcw);
      const mItem = m => { const href = m.youtube ? ytUrl(m.youtube) : m.url;
        return `<li><a class="match" href="${href}" target="_blank" rel="noopener">${m.youtube ? `<img src="${ytThumb(m.youtube)}" alt="${esc(m.title)}: video thumbnail" loading="lazy">` : m.thumb ? `<img src="${m.thumb}" alt="${esc(m.title)}: video thumbnail" loading="lazy">` : `<div class="noimg">RESULT</div>`}
        <div><div class="t">${esc(m.title)}</div><div class="s"><span class="tag ${m.kcw ? "kcw" : ""}">${esc(m.promotion || "")}</span>${m.date ? `<span>${esc(m.date)}</span>` : ""}${m.note ? `<span>${esc(m.note)}</span>` : ""}<span>${m.youtube ? "▶ YouTube" : m.facebook ? "▶ Facebook" : "↗ Link"}</span></div></div></a></li>`; };
      const ownSoc = (w.socials || []).map(s => ({ ...s, label: { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube", facebook: "Facebook", threads: "Threads", x: "X", twitch: "Twitch", website: "Website" }[s.type] }));
      const intro = w.intro || {};
      root.innerHTML = `<div class="wrap"><div class="breadcrumb"><a href="roster.html">&larr; Roster</a> / ${esc(w.name)}</div>
        <div class="w-hero"><div><div class="photo">${photoHTML(w)}</div></div>
        <div><div class="nick">${esc(w.nickname)}</div><h1>${esc(w.name)}</h1><span class="tag">${esc(w.category)}</span>
          ${siteCta(w)}${w.bio ? `${w.bio.split(/\n\n+/).map(p => `<p class="bio">${bioHtml(w, p)}</p>`).join("")}<div class="bio-src">${esc(w.bioLabel || "Official bio")}: ${esc(w.bioSource)}</div>` : `<p style="margin:18px 0"><span class="coming">Bio coming soon</span></p>`}
          ${stats ? `<table class="stats">${stats}</table>` : ""}
          ${partners.length ? `<p><span class="eyebrow">Aligned with</span><br>${partners.map(p => `<a href="${wHref(p.slug)}">${esc(p.name)}</a>`).join(" · ")}</p>` : ""}
          <div style="margin-top:16px"><div class="eyebrow" style="margin-bottom:8px">${ownSoc.length ? "Follow " + esc(w.name) : "Social media"}</div>
          ${ownSoc.length ? socialLinks(ownSoc) : `<span class="muted" style="font-size:.9rem">Personal accounts coming soon. Follow KCW for updates:</span>${socialLinks(S.socials.slice(0, 3))}`}</div>
        </div></div>
        ${wrestlerHistory(w)}
        ${intro.youtube || intro.tiktok || intro.facebook ? `<section class="block" style="padding-top:10px"><div class="section-head"><h2>KCW <span class="gold">Intro</span></h2></div>
          <div class="two">${intro.youtube ? `<div>${ytFacade(intro.youtube, w.name + " KCW intro", false, w.photo)}</div>` : ""}
          <div class="panel"><p style="margin-top:0">Watch ${esc(w.name)}'s official KCW roster introduction.</p><div class="socials">
          ${intro.youtube ? `<a class="soc" href="${ytUrl(intro.youtube)}" target="_blank" rel="noopener">${ICONS.youtube}<span>Watch on YouTube</span></a>` : ""}
          ${intro.tiktok ? `<a class="soc" href="${intro.tiktok}" target="_blank" rel="noopener">${ICONS.tiktok}<span>Watch on TikTok</span></a>` : ""}
          ${intro.facebook ? `<a class="soc" href="${intro.facebook}" target="_blank" rel="noopener">${ICONS.facebook}<span>Watch on Facebook</span></a>` : ""}</div></div></div></section>` : ""}
        ${w.merch && w.merch.type === "store" && w.merch.url ? `<section class="block" style="padding-top:10px"><div class="section-head"><h2>Official <span class="gold">Merch</span></h2></div>
          <p class="actions"><a class="btn" href="${w.merch.url}" target="_blank" rel="noopener">${esc(w.merch.label || "Shop merch")}</a></p></section>` : ""}
        ${w.merch && w.merch.type === "shop" ? `<section class="block shop-block" id="merch" style="padding-top:10px">${shopSection(w)}</section>` : ""}
        ${w.merch && w.merch.type === "concept" ? `<section class="block" style="padding-top:10px"><div class="section-head"><h2>Concept <span class="gold">Merch</span></h2><span class="muted">Concept design</span></div>
          <div class="two merch-bio"><div class="photo"><img src="${w.merch.image}" alt="${esc((w.merch.title || (w.name + " concept tee")) + ": KCW concept tee mockup")}">${w.merch.design ? `<img class="merch-flat" src="${w.merch.design}" alt="${esc(w.name)} official KCW graphic printed on the concept tee">` : ""}</div>
          <div class="panel"><div class="eyebrow">Concept design</div><h3 style="margin:.2em 0 .4em">${esc(w.merch.title || (w.name + " concept tee"))}</h3>
          <p>${w.merch.kind === "tron" ? `This concept tee uses the official name logo and photo from ${esc(w.name)}'s KCW Tron video.` : w.merch.kind === "intro-card" ? `This concept tee uses the photo from ${esc(w.name)}'s official KCW intro graphic, with the name in gold type. No YouTube Tron video has been posted for this roster member.` : w.merch.kind === "match-card" ? `This concept tee uses the photo from ${esc(w.name)}'s official KCW match graphic for Sunday Night SWARM Episode 2, with the name in gold type.` : `This is a concept tee for ${esc(w.name)}.` } It is a concept design — it is not listed in the official store. Email KCW with your size and quantity to order.</p>
          ${w.merch.store ? `<p>${esc(w.name)} also has an official store: <a href="${esc(w.merch.store.url)}" target="_blank" rel="noopener">${esc(w.merch.store.label)}</a>. ${esc(w.merch.store.source)}.</p>` : ""}
          ${w.merch.source ? `<p class="muted" style="font-size:.8rem">Source: ${esc(w.merch.source)}</p>` : ""}
          <p class="actions">${storeBtn(w)} <a class="btn${w.merch.store ? " ghost" : ""}" href="${merchMailto(w.name, w.merch.title)}">Order by email</a> <a class="btn ghost" href="merch.html">All merch</a></p>
          </div></div></section>` : ""}
        ${newsSection(w)}<section class="block" style="padding-top:10px"><div class="section-head"><h2>Match <span class="gold">History</span></h2><span class="muted">${(w.matches || []).length} video${(w.matches || []).length === 1 ? "" : "s"}</span></div>
          ${kcwM.length ? `<h3 style="color:var(--gold)">In KCW</h3><ul class="match-list">${kcwM.map(mItem).join("")}</ul>` : ""}
          ${otherM.length ? `<h3 style="margin-top:28px">Around the Independents</h3><p class="muted" style="margin-top:-6px;font-size:.9rem">Matches and appearances outside KCW, found on YouTube and wrestling databases.</p><ul class="match-list">${otherM.map(mItem).join("")}</ul>` : ""}
          ${!(w.matches || []).length ? `<span class="coming">Match videos coming soon</span>` : ""}
        </section></div>`;
    },
    episodes() {
      const intro = `<p>KCW Sunday Night SWARM is the weekly show from Krazy Championship Wrestling (KCW), New England pro wrestling streaming every Sunday at 7 PM ET, only on <a href="${YT_CHANNEL}" target="_blank" rel="noopener">YouTube</a>. The series premiered on Black Friday, November 27, 2026. Tony Jones calls the action and Commissioner John Lowe runs the show. Below are the recaps for every episode so far, built from KCW&rsquo;s official episode descriptions and chapter lists, with links to every wrestler involved.</p>`;
      const list = EPS.slice().reverse().map(e => `<article class="panel" style="margin-bottom:22px"><div class="eyebrow">Episode ${e.n} &middot; ${fmtLong(epAir(e))} &middot; ${esc(dur(e))}</div><h2 style="margin:.2em 0 .4em"><a href="${epHref(e)}">${esc(e.title)}</a></h2>
        ${e.summary.map(t => `<p>${esc(t)}</p>`).join("")}<h3>Match card and chapters</h3>${epSegments(e)}${epPeople(e)}
        <p class="actions"><a class="btn" href="${epHref(e)}">Episode ${e.n} recap</a> <a class="btn ghost" href="${ytUrl(e.id)}" target="_blank" rel="noopener">Watch on YouTube</a></p></article>`).join("");
      const before = `<h2>Before the <span class="gold">premiere</span></h2><p>Before the premiere, KCW posted an official event on October 18, 2026 (The Primal Mafia vs ${rLink("jordyn-grange", "Jordyn Grange")} &amp; ${rLink("chris-black", "Chris Black")}, <a href="${ytUrl("j1RJGqU-XBg")}" target="_blank" rel="noopener">watch on YouTube</a>), a message from ${rLink("john-lowe", "Commissioner John Lowe")} telling the Hive to get ready for the weekly show, and a run of official roster intro videos on YouTube. Meet everyone on the <a href="roster.html">KCW roster</a> and see every upload on the <a href="videos.html">videos</a> page.</p>
        <h2>When does it <span class="gold">air</span>?</h2><p>New episodes of KCW Sunday Night SWARM air every Sunday at 7 PM ET, only on YouTube. <a href="events.html">See the show schedule</a>, or get the free <a href="app/">KCW app</a> for Android, Fire TV, Google TV and iPhone to watch on your TV.</p>`;
      $("#episodes-intro").innerHTML = intro; $("#episodes-list").innerHTML = list; $("#episodes-more").innerHTML = before;
    },
    episode() {
      const q = new URLSearchParams(location.search).get("ep"), slug = document.body.dataset.ep || (q ? "episode-" + q : "");
      const e = EPS.find(x => x.slug === slug), root = $("#episode");
      if (!e) { root.innerHTML = `<div class="wrap" style="padding:80px 20px"><h1>Episode not found</h1><p><a class="btn" href="episodes.html">All episodes</a></p></div>`; return; }
      const i = EPS.indexOf(e), prev = EPS[i - 1], next = EPS[i + 1], people = epSlugs(e).map(bySlug).filter(Boolean).concat((e.commentary || []).map(bySlug).filter(Boolean));
      const clips = (e.clips || []).map(id => YM[id] ? { youtube: id, title: YM[id].t, kind: "Short", sub: "YouTube Short \u00b7 " + fmtLong(YM[id].d) } : null).filter(Boolean);
      root.innerHTML = `<div class="wrap"><div class="breadcrumb"><a href="episodes.html">&larr; Episodes</a> / Episode ${e.n}</div>
        <div class="eyebrow" style="margin-top:14px">KCW Sunday Night SWARM &middot; Aired ${fmtLong(epAir(e))} at 7 PM ET &middot; ${esc(dur(e))}</div>
        <h1 style="margin:.15em 0 .3em">Episode ${e.n}: <span class="gold">${esc(e.title)}</span></h1>
        <div class="two" style="align-items:start"><div>${ytFacade(e.id, epName(e), false)}<p class="muted" style="font-size:.85rem;margin-top:8px">Full episode on the official KCW YouTube channel. <a href="${ytUrl(e.id)}" target="_blank" rel="noopener">Watch on YouTube</a></p></div>
        <div class="prose"><h2 style="font-size:1.6rem">Episode recap</h2>${e.summary.map(t => `<p>${esc(t)}</p>`).join("")}${epPeople(e)}</div></div>
        <section class="block prose" style="padding-top:20px"><h2>Match card and <span class="gold">chapters</span></h2><p>Chapter times link straight to that moment in the episode on YouTube.</p>${epSegments(e)}</section>
        <section class="block" style="padding-top:0"><div class="section-head"><h2>Wrestlers and personalities <span class="gold">featured</span></h2></div><div class="grid roster-grid">${people.map(card).join("")}</div></section>
        ${clips.length ? `<section class="block" style="padding-top:0"><div class="section-head"><h2>Clips from <span class="gold">Episode ${e.n}</span></h2></div><div class="grid video-grid">${clips.map(videoTile).join("")}</div></section>` : ""}
        <section class="block prose" style="padding-top:0"><h2>More from <span class="gold">Sunday Night SWARM</span></h2>
          <p>${prev ? `Previous: <a href="${epHref(prev)}">${esc(epName(prev))}</a>. ` : ""}${next ? `Next: <a href="${epHref(next)}">${esc(epName(next))}</a>. ` : ""}See <a href="episodes.html">all Sunday Night SWARM episodes</a>, the <a href="events.html">show schedule</a> (every Sunday at 7 PM ET, only on YouTube) and the <a href="roster.html">KCW roster</a>.</p>
          ${e.credit ? `<p class="muted">${esc(e.credit)}</p>` : ""}</section></div>`;
    },
    events() {
      $("#upcoming").innerHTML = upcoming().map(eventRow).join("");
      const eh = $("#events-sched"); if (eh) eh.innerHTML = scheduleBadge("lg");
      const ec = $("#events-yt-cta"); if (ec) ec.innerHTML = ytCta();
      $("#past").innerHTML = S.pastEvents.map(p => `<div class="event"><div class="date"><div class="m">${fmtDate(p.date + "T12:00:00-05:00").m}</div><div class="d">${fmtDate(p.date + "T12:00:00-05:00").d}</div><div class="w">2026</div></div><div><h3>${esc(p.title)}</h3><p style="margin:0">${esc(p.note)}</p></div><div class="cta">${(EPS.find(x => x.id === p.youtube) ? `<a class="btn ghost" href="${epHref(EPS.find(x => x.id === p.youtube))}">Recap</a> ` : "")}${p.youtube ? `<a class="btn ghost" href="${ytUrl(p.youtube)}" target="_blank" rel="noopener">Watch</a>` : ""}</div></div>`).join("");
      genAfter("#events-yt-cta", eventsText());
    },
    videos() {
      $("#v-official").innerHTML = S.featured.map(videoTile).join("");
      $("#v-matches").innerHTML = allKcwMatches().map(videoTile).join("");
      $("#v-intros").innerHTML = R.filter(w => w.intro && w.intro.youtube).map(w => videoTile({ youtube: w.intro.youtube, title: w.name + " — " + (w.intro.label || "KCW Tron"), sub: w.category, thumb: w.photo })).join("");
      const vf = $("#v-facebook"); if (vf) vf.innerHTML = R.filter(w => w.intro && w.intro.facebook && !w.intro.youtube && !w.intro.tiktok).map(w => `<a class="card" href="${w.intro.facebook}" target="_blank" rel="noopener"><div class="ph">${photoHTML(w)}</div><div class="body"><div class="nick">Facebook</div><h3>${esc(w.name)}</h3><div class="meta"><span>Introducing the KCW Roster</span><span>Watch &rarr;</span></div></div></a>`).join("");
      if (vf && S.facebookClips) vf.insertAdjacentHTML("beforeend", S.facebookClips.map(c => `<a class="card" href="${c.url}" target="_blank" rel="noopener"><div class="ph"><img src="${c.img}" alt="${esc(c.title)}: KCW Facebook video thumbnail" loading="lazy"></div><div class="body"><div class="nick">Facebook</div><h3>${esc(c.title)}</h3><div class="meta"><span>${esc(c.sub || "KCW")}</span><span>Watch &rarr;</span></div></div></a>`).join(""));
      $("#v-tiktok").innerHTML = R.filter(w => w.intro && w.intro.tiktok && !w.intro.youtube).map(w => `<a class="card" href="${w.intro.tiktok}" target="_blank" rel="noopener"><div class="ph">${photoHTML(w)}</div><div class="body"><div class="nick">TikTok</div><h3>${esc(w.name)}</h3><div class="meta"><span>Introducing the KCW Roster</span><span>Watch &rarr;</span></div></div></a>`).join("")
        + S.tiktokHighlights.map(t => `<a class="card" href="${t.url}" target="_blank" rel="noopener"><div class="ph"><img src="${t.img}" alt="${esc(t.title)}: KCW TikTok video thumbnail" loading="lazy"></div><div class="body"><div class="nick">TikTok</div><h3>${esc(t.title)}</h3><div class="meta"><span>KCW</span><span>Watch &rarr;</span></div></div></a>`).join("");
    },
    about() {
      $("#about-sponsors").innerHTML = S.sponsors.map(s => `<a class="soc" href="${s.url}" target="_blank" rel="noopener sponsored"><span><b>${esc(s.name)}</b> · ${esc(s.note)}</span></a>`).join("");
      $("#about-staff").innerHTML = R.filter(w => ["Officials", "Announce Team", "Manager"].includes(w.category)).map(card).join("");
      const tl = (window.KCW_TIMELINE || []).map(t => { const m = t.id && YM[t.id], d = t.date ? new Date(t.date + "T12:00:00-05:00") : m ? new Date(m.d) : null; return d ? { d, t } : null; }).filter(Boolean).sort((a, b) => a.d - b.d);
      genAfter("#about-staff", `<h2>KCW <span class="gold">so far</span></h2>
        <p>Krazy Championship Wrestling (KCW) is a New England pro wrestling promotion with ${R.length} wrestlers, managers, officials and announcers on its <a href="roster.html">roster</a>. Its weekly show, <a href="episodes.html">KCW Sunday Night SWARM</a>, streams every Sunday at 7 PM ET, only on <a href="${YT_CHANNEL}" target="_blank" rel="noopener">YouTube</a>. Here is the official KCW timeline so far, with dates taken from KCW&rsquo;s own uploads:</p>
        <ol class="seg-list">${tl.map(({ d, t }) => { const ep = t.ep && EPS.find(e => e.n === t.ep), href = ep ? epHref(ep) : ytUrl(t.yt || t.id); return `<li><b>${fmtLong(d)}</b> &mdash; ${linkTokens(t.text)} <a href="${href}"${ep ? "" : ' target="_blank" rel="noopener"'}>${ep ? "Episode recap" : "Watch on YouTube"}</a></li>`; }).join("")}</ol>`);
    },
    merch() {
      const shopsW = R.filter(w => w.merch && w.merch.type === "shop");
      genAfter(".page-hero", `<h2>KCW merch and the <span class="gold">wrestlers behind it</span></h2>
        <p>Official KCW gear ships from the <a href="${S.merchUrl}" target="_blank" rel="noopener">official KCW Spreadshop</a>. ${shopsW.map(w => { const lo = Math.min(...w.merch.products.map(x => x.price)); return `${rLink(w.slug, w.name)} has an official ${esc(w.merch.brand)} shop with ${w.merch.products.length} items from ${money(lo)}.`; }).join(" ")} ${R.filter(w => w.merch && w.merch.store).map(w => `${rLink(w.slug, w.name)} also has an official store, linked on the concept tee card below.`).join(" ")} Every other roster member has a concept tee on their profile. To order a concept tee or ask about merch, email <a href="mailto:${esc(S.email)}">${esc(S.email)}</a>. See the wrestlers in action on <a href="episodes.html">Sunday Night SWARM</a> (every Sunday at 7 PM ET, only on YouTube) and browse the full <a href="roster.html">KCW roster</a>.</p>`);
      const box = $("#official-merch");
      if (box) {
        const img = S.merchImage ? `<img src="${S.merchImage}" alt="Official Krazy Championship Wrestling merch from the KCW Spreadshop">` : "";
        box.innerHTML = `<div class="photo">${img}</div><div>
          <div class="eyebrow">Official store</div>
          <h2>${esc(S.merchName || "Official KCW Merch")}</h2>
          <p>${esc(S.merchBlurb || "")}</p>
          ${S.merchSource ? `<p class="muted" style="font-size:.8rem">Source: ${esc(S.merchSource)}</p>` : ""}
          <p class="actions"><a class="btn" href="${S.merchUrl}" target="_blank" rel="noopener">Shop official merch</a></p>
        </div>`;
      }
      const shops = R.filter(w => w.merch && w.merch.type === "shop"), sbox = $("#merch-shops");
      if (sbox) { sbox.innerHTML = shops.map(w => shopSection(w, { compact: true })).join(""); shops.forEach(w => seoShopLD(w, "merch.html")); }
      const grid = $("#merch-grid");
      if (grid) grid.innerHTML = R.map(merchCard).join("");
    },
    contact() {
      $("#big-socials").innerHTML = S.socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${ICONS[s.type] || ICONS.website}<b>${s.label}</b><span class="muted">${esc(s.handle)}</span></a>`).join("");
      const box = $("#contact-email");
      if (box && S.email) {
        box.innerHTML = `<div class="eyebrow">Email</div><h2 style="margin:.2em 0 .4em"><a href="mailto:${esc(S.email)}">${esc(S.email)}</a></h2><p class="muted" style="margin:0">For bookings, sponsorships and talent inquiries. This is the official KCW email.</p>`;
      }
      const sl = $("#contact-slogan");
      if (sl && S.slogan) sl.textContent = S.slogan;
    }
  };
  /* ---------- SEO: dynamic meta tags + structured data (JSON-LD) ---------- */
  const SEO_BASE = SITE_URL, SEO_ORG = { "@id": SEO_BASE + "#org" };
  const seoAbs = u => !u ? "" : /^https?:/.test(u) ? u : SEO_BASE + String(u).replace(/^\.?\//, "");
  const seoClip = (s, n) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, "") + "\u2026"; };
  function seoMeta(attr, key, val) { let el = document.head.querySelector(`meta[${attr}="${key}"]`); if (!el) { el = document.createElement("meta"); el.setAttribute(attr, key); document.head.appendChild(el); } el.setAttribute("content", val); }
  function seoCanonical(href) { let el = document.head.querySelector('link[rel="canonical"]'); if (!el) { el = document.createElement("link"); el.rel = "canonical"; document.head.appendChild(el); } el.href = href; }
  function seoLD(obj) { const s = document.createElement("script"); s.type = "application/ld+json"; s.textContent = JSON.stringify(obj); document.head.appendChild(s); }
  function seoPage({ title, desc, url, image, alt }) {
    document.title = title; seoMeta("name", "description", desc); seoCanonical(url);
    seoMeta("property", "og:title", title); seoMeta("property", "og:description", desc); seoMeta("property", "og:url", url);
    seoMeta("name", "twitter:title", title); seoMeta("name", "twitter:description", desc);
    if (image) { seoMeta("property", "og:image", image); seoMeta("name", "twitter:image", image);
      if (!/og-image\.jpg$/.test(image)) { document.querySelectorAll('meta[property="og:image:width"],meta[property="og:image:height"]').forEach(m => m.remove()); seoMeta("name", "twitter:card", "summary"); } if (alt) { seoMeta("property", "og:image:alt", alt); seoMeta("name", "twitter:image:alt", alt); } }
  }
  function seoEpisodes() {
    return (S.pastEvents || []).filter(e => e.youtube && /episode\s*\d+/i.test(e.title)).map(e => {
      const n = +(/episode\s*(\d+)/i.exec(e.title) || [])[1];
      return { n, name: e.title.replace(/^KCW Sunday Night SWARM\s*[\u2014-]\s*/i, ""), date: e.date, note: e.note, id: e.youtube };
    }).sort((a, b) => a.n - b.n);
  }
  function seoSeries() {
    const eps = seoEpisodes(), yt = (S.socials.find(s => s.type === "youtube") || {}).url;
    seoLD({ "@context": "https://schema.org", "@type": "TVSeries", "@id": SEO_BASE + "#sunday-night-swarm", name: "KCW Sunday Night SWARM", url: yt, image: SEO_BASE + "assets/img/sunday-night-swarm.jpg", genre: "Professional wrestling", inLanguage: "en-US",
      description: "KCW Sunday Night SWARM is the weekly show from Krazy Championship Wrestling (KCW). New episodes air every Sunday at 7 PM ET, exclusively on YouTube.", productionCompany: SEO_ORG, numberOfEpisodes: eps.length,
      episode: eps.map(e => ({ "@type": "TVEpisode", episodeNumber: e.n, name: e.name, datePublished: e.date, url: ytUrl(e.id) })) });
    eps.filter(e => !(window.KCW_YT_META || {})[e.id]).forEach(e => seoLD({ "@context": "https://schema.org", "@type": "VideoObject", name: "KCW Sunday Night SWARM | " + e.name, description: e.note, thumbnailUrl: ytThumb(e.id), uploadDate: e.date, embedUrl: "https://www.youtube.com/embed/" + e.id, url: ytUrl(e.id), isFamilyFriendly: true, publisher: SEO_ORG }));
  }
  function seoEvent() {
    const yt = (S.socials.find(s => s.type === "youtube") || {}).url, start = new Date(window.KCW_SCHEDULE.nextSundays(1)[0]).toISOString();
    seoLD({ "@context": "https://schema.org", "@type": "Event", name: "KCW Sunday Night SWARM", description: "Weekly Krazy Championship Wrestling (KCW) show. New episodes every Sunday at 7 PM ET, exclusively on YouTube.",
      startDate: start, eventSchedule: { "@type": "Schedule", repeatFrequency: "P1W", byDay: "https://schema.org/Sunday", startTime: "19:00:00", scheduleTimezone: "America/New_York" },
      eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode", location: { "@type": "VirtualLocation", url: yt }, image: [SEO_BASE + "assets/img/sunday-night-swarm.jpg"], organizer: SEO_ORG,
      isAccessibleForFree: true, offers: { "@type": "Offer", url: yt, price: 0, priceCurrency: "USD", availability: "https://schema.org/InStock", validFrom: "2026-11-27T00:00:00-05:00" } });
  }
  function seoShopLD(w, pageUrl) {
    const m = w.merch;
    seoLD({ "@context": "https://schema.org", "@type": "ItemList", name: `${w.name} official merch (${m.brand})`, url: SEO_BASE + (pageUrl || wHref(w.slug)), numberOfItems: m.products.length,
      itemListElement: m.products.map((p, i) => ({ "@type": "ListItem", position: i + 1, item: { "@type": "Product", name: `${p.brand || m.brand} ${p.name}`, description: `${p.brand || m.brand} ${p.name}, official merch from ${w.name} (${w.nickname}). ${p.line}`, image: seoAbs(p.image), sku: p.url.split("sellable=")[1].split("&")[0], brand: { "@type": "Brand", name: p.brand || m.brand }, offers: { "@type": "Offer", url: p.url, price: Number(p.price).toFixed(2), priceCurrency: "USD", itemCondition: "https://schema.org/NewCondition", seller: { "@type": "Organization", name: (m.seller && m.seller.name) || "Pro Wrestling Merch (Spreadshop)", url: m.shopUrl } } } })) });
  }
  function seoWrestler() {
    const w = R.find(x => x.slug === wSlug()); if (!w) { seoMeta("name", "robots", "noindex"); return; }
    const url = SEO_BASE + wHref(w.slug), img = seoAbs(w.photo) || SEO_BASE + "assets/img/og-image.jpg";
    const role = ((w.stats || []).find(s => /^role$/i.test(s.label)) || {}).value;
    const jobs = { Singles: "Professional wrestler", "Tag Team": "Professional wrestling tag team", Manager: "Wrestling manager", "Announce Team": "Wrestling announcer", Officials: "Wrestling official" };
    const lead = `${w.name}${w.nickname ? " \u201c" + w.nickname + "\u201d" : ""} on the Krazy Championship Wrestling (KCW) roster.`;
    seoPage({ title: `${w.name} | KCW Roster | KCW Official Website`, desc: seoClip(`${lead} ${w.bio || "Official bio, KCW intro and match videos."}`, 158), url, image: img, alt: `${w.name}, Krazy Championship Wrestling (KCW) ${roleWord(w)}` });
    const isTeam = w.category === "Tag Team";
    seoLD({ "@context": "https://schema.org", "@type": isTeam ? "SportsTeam" : "Person", "@id": url + "#" + (isTeam ? "team" : "person"), name: w.name, alternateName: w.nickname || undefined, url, image: img,
      description: seoClip(w.bio || lead, 300), ...(isTeam ? { sport: "Professional wrestling" } : { jobTitle: role || jobs[w.category] || "Professional wrestler", knowsAbout: "Professional wrestling" }),
      ...(isTeam ? { memberOf: SEO_ORG } : { worksFor: SEO_ORG, memberOf: SEO_ORG }), sameAs: (w.socials || []).map(s => s.url).filter(Boolean) });
    if (w.merch && w.merch.type === "shop") seoShopLD(w);
    if (w.news && w.news.items && w.news.items.length) seoLD({ "@context": "https://schema.org", "@type": "ItemList", name: w.news.heading, url: url + "#news", numberOfItems: w.news.items.length,
      itemListElement: w.news.items.map((it, i) => ({ "@type": "ListItem", position: i + 1, url: it.url, name: it.title })) });
    seoLD({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", SEO_BASE + "home.html"], ["Roster", SEO_BASE + "roster.html"], [w.name, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });
  }
  function seoRoster() {
    seoMeta("name", "description", seoClip(`Meet all ${R.length} members of the Krazy Championship Wrestling (KCW) roster: wrestlers, managers, officials and announcers with official bios, roster intros and match videos.`, 158));
    seoLD({ "@context": "https://schema.org", "@type": "CollectionPage", name: "KCW Roster", url: SEO_BASE + "roster.html", isPartOf: { "@id": SEO_BASE + "#website" }, about: SEO_ORG,
      mainEntity: { "@type": "ItemList", numberOfItems: R.length, itemListElement: R.map((w, i) => ({ "@type": "ListItem", position: i + 1, name: w.name, url: SEO_BASE + wHref(w.slug) })) } });
  }
  const PAGE_NAMES = { roster: "Roster", videos: "Videos", events: "Shows", episodes: "Episodes", merch: "Merch", about: "About", contact: "Contact" };
  const PAGE_TYPES = { home: "WebPage", events: "WebPage", episodes: "CollectionPage", merch: "CollectionPage", videos: "CollectionPage", about: "AboutPage", contact: "ContactPage" };
  function seoWebPage() {
    const url = SEO_BASE + page + ".html", name = PAGE_NAMES[page], d = document.head.querySelector('meta[name="description"]');
    const have = [...document.head.querySelectorAll('script[type="application/ld+json"]')].map(x => { try { const t = JSON.parse(x.textContent)["@type"]; return Array.isArray(t) ? t.join() : t; } catch (e) { return ""; } }); // already in the page source
    if (PAGE_TYPES[page] && !have.includes(PAGE_TYPES[page])) seoLD({ "@context": "https://schema.org", "@type": PAGE_TYPES[page], "@id": url + "#webpage", url, name: document.title, description: d ? d.content : undefined, inLanguage: "en-US",
      isPartOf: { "@id": SEO_BASE + "#website" }, about: SEO_ORG, primaryImageOfPage: { "@type": "ImageObject", url: SEO_BASE + "assets/img/og-image.jpg", width: 1200, height: 630 } });
    if (name && !have.includes("BreadcrumbList")) seoLD({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", SEO_BASE + "home.html"]].concat(name ? [[name, url]] : []).map(([n, item], i) => ({ "@type": "ListItem", position: i + 1, name: n, item })) });
  }
  /* VideoObject for each YouTube video actually shown on the page, using the real title, date and description (data/yt-meta.js). */
  function seoVideos() {
    const META = window.KCW_YT_META || {}, seen = new Set();
    document.querySelectorAll("[data-yt]").forEach(el => {
      const id = el.dataset.yt, m = META[id]; if (!m || seen.has(id)) return; seen.add(id);
      const sec = m.s | 0, dur = sec ? "PT" + (sec >= 3600 ? Math.floor(sec / 3600) + "H" : "") + (Math.floor(sec % 3600 / 60) ? Math.floor(sec % 3600 / 60) + "M" : "") + (sec % 60 ? sec % 60 + "S" : "") : undefined;
      seoLD({ "@context": "https://schema.org", "@type": "VideoObject", "@id": ytUrl(id) + "#video", name: m.t, description: m.x, thumbnailUrl: [ytThumb(id)], uploadDate: m.d, duration: dur,
        embedUrl: "https://www.youtube.com/embed/" + id, url: ytUrl(id), publisher: SEO_ORG });
    });
  }
  function seoEpisode() {
    const e = EPS.find(x => x.slug === (document.body.dataset.ep || "episode-" + new URLSearchParams(location.search).get("ep"))); if (!e) { seoMeta("name", "robots", "noindex"); return; }
    const url = SEO_BASE + "swarm/" + e.slug + ".html", card = e.segments.filter(sg => tokSlugs(sg.label).length).map(sg => plainLabel(sg.label)).join("; "), ym = YM[e.id] || {};
    seoPage({ title: `${epName(e)} | Recap & Match Card | KCW`, desc: seoClip(`${epName(e)} aired ${fmtLong(epAir(e))} at 7 PM ET on YouTube. On the card: ${card}. Recap, chapter timestamps and links to every wrestler.`, 158), url, image: SEO_BASE + "assets/img/sunday-night-swarm.jpg", alt: epName(e) });
    const sec = ym.s | 0;
    seoLD({ "@context": "https://schema.org", "@type": "TVEpisode", "@id": url + "#episode", name: epName(e), episodeNumber: e.n, datePublished: e.date, url, description: seoClip(e.summary.join(" "), 300), inLanguage: "en-US",
      partOfSeries: { "@id": SEO_BASE + "#sunday-night-swarm" }, image: SEO_BASE + "assets/img/sunday-night-swarm.jpg", duration: sec ? `PT${Math.floor(sec / 60)}M${sec % 60}S` : undefined, publisher: SEO_ORG,
      actor: epSlugs(e).map(bySlug).filter(w => w && w.category !== "Tag Team").map(w => ({ "@type": "Person", name: w.name, url: SEO_BASE + wHref(w.slug) })) });
    seoLD({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", SEO_BASE + "home.html"], ["Episodes", SEO_BASE + "episodes.html"], [`Episode ${e.n}`, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });
  }
  try {
    if (page === "episode") seoEpisode();
    else if (page === "episodes") seoSeries();
    if (PAGE_NAMES[page] || page === "home") seoWebPage();
    if (page === "wrestler") seoWrestler();
    else if (page === "roster") seoRoster();
    else if (page === "home") seoSeries();
    else if (page === "videos") seoSeries();
    else if (page === "events") { seoSeries(); seoEvent(); }
  } catch (e) { /* SEO is progressive enhancement; never break the page */ }
  const vc = $("#videos-yt-cta"); if (vc) vc.innerHTML = ytCta();
  bindShare();
  if (P[page]) P[page]();
  try { seoVideos(); } catch (e) {}
})();
