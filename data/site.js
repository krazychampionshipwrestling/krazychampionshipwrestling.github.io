/* =====================================================================
   KCW SITE SETTINGS — socials, shows, videos, sponsors.
   Edit freely; every page reads from here.
   ===================================================================== */
window.KCW_SITE = {
  name: "Krazy Championship Wrestling",
  short: "KCW",
  tagline: "Our roster and fans are one colony. Together, we are The Hive.",
  slogan: "One Team. One Colony. Total Domination!",
  instagramBio: "Official Instagram of KCW · Krazy Championship Wrestling · Our roster and fans are one colony. Together, we are The Hive. Feel the sting!",
  facebookIntro: "Welcome to Krazy Championship Wrestling—where the roster and the fans are one family. Together, we are the Hive! Follow for events, matches and KCW action. One Team. One Colony. Total Domination!",
  email: "krazycwrestling@gmail.com",
  region: "New England",
  merchUrl: "https://krazy-championship-wrestling.myspreadshop.com",
  merchName: "Official KCW Spreadshop",
  merchImage: "assets/img/official-merch.jpg",
  merchSource: "Official KCW Instagram post, Nov 19, 2026",
  merchBlurb: "REP THE HIVE! Official KCW merch is here. Our new AWA-inspired shield pays tribute to old-school pro wrestling with five stars, taped fists, and one fired-up KCW Yellow Jacket. Grab a tee, hoodie, mug, or sticker and show your support for Krazy Championship Wrestling. The Hive is Family.",


  socials: [
    { type: "youtube",   label: "YouTube",   handle: "@krazychampionshipwrestling", url: "https://www.youtube.com/@KRAZYCHAMPIONSHIPWRESTLING" },
    { type: "tiktok",    label: "TikTok",    handle: "@krazycwrestling",            url: "https://www.tiktok.com/@krazycwrestling" },
    { type: "instagram", label: "Instagram", handle: "@krazychampionshipwrestling", url: "https://www.instagram.com/krazychampionshipwrestling/" },
    { type: "facebook",  label: "Facebook",  handle: "Krazy Championship Wrestling", url: "https://www.facebook.com/p/Krazy-Championship-Wrestling-61593201761055/" },
    { type: "x",         label: "X",         handle: "@KrazyCWrestling",            url: "https://x.com/KrazyCWrestling" },
    { type: "threads",   label: "Threads",   handle: "@krazychampionshipwrestling", url: "https://www.threads.com/@krazychampionshipwrestling" }
  ],

  /* Shows. Dates use ISO format with Eastern Time offset (-05:00 in winter). */
  events: [
    /* Scheduled YouTube premiere (video S-hIqxiGPZQ, premieres Sun Dec 20, 2026 7 PM ET). Remove once Episode 4 is in pastEvents. */
    { title: "KCW Sunday Night SWARM \u2014 Episode 4: Whatever It Takes!", start: "2026-12-20T19:00:00-05:00",
      where: "Streaming exclusively on YouTube",
      blurb: "Episode 4 of KCW Sunday Night SWARM premieres Sunday, December 20 at 7 PM ET, exclusively on the KCW YouTube channel.",
      source: "KCW YouTube" }
  ],
  weekly: { title: "Sunday Night SWARM", day: 0, time: "7:00 PM ET", note: "New episode every Sunday at 7 PM ET, exclusively on YouTube." },
  pastEvents: [
    { title: "KCW Sunday Night SWARM \u2014 Episode 3: The Hive Is Buzzing!", date: "2026-12-13", note: "KCW returns with Episode 3 of Sunday Night SWARM, packed with hard-hitting action, high-flying speed and a fired-up promo that puts the whole locker room on notice.", youtube: "ZaGgHKDx-DI" },
    { title: "KCW Sunday Night SWARM — Episode 2: The Swarm Continues!", date: "2026-12-06", note: "KCW returns with Episode 2 of Sunday Night SWARM as the journey continues inside the Hive.", youtube: "XlepjlHEW00" },
    { title: "KCW Sunday Night SWARM — Episode 1: Enter the Hive!", date: "2026-11-27", note: "Series premiere. Meet the competitors stepping into the spotlight as KCW begins its journey inside the squared circle.", youtube: "ZvF_7K061oA" },
    { title: "KCW event (10/18/2026)", date: "2026-10-18", note: "The Primal Mafia vs Jordyn Grange & Chris Black", youtube: "j1RJGqU-XBg" }
  ],

  /* Official KCW YouTube uploads */
  featured: [
    { youtube: "ZaGgHKDx-DI", title: "KCW Sunday Night SWARM | Episode 3: The Hive Is Buzzing!", kind: "Episode" },
    { youtube: "XlepjlHEW00", title: "KCW Sunday Night SWARM | Episode 2: The Swarm Continues!", kind: "Episode" },
    { youtube: "ZvF_7K061oA", title: "KCW Sunday Night SWARM | Episode 1: Enter the Hive!", kind: "Episode" },
    { youtube: "KT9KGbNmlcU", title: "Watch Out for the TRIPWIRE! | Sgt. Stryker vs. Chris Black", kind: "Short" },
    { youtube: "C4KvY5hCB_0", title: "HOW DID HE LAND THAT?!", kind: "Short" },
    { youtube: "JSQBlBtw4SU", title: "Commissioner John Lowe: Get Ready for the Swarm!", kind: "Short" },
    { youtube: "cr0mFN021Lc", title: "KRAZY CHAMPIONSHIP WRESTLING", kind: "Short" },
    { youtube: "utENrM_GiTQ", title: "The KCW Theme Song", kind: "Short" },
    { youtube: "1FEtsYCvEhE", title: "KCW Breaks Its Silence: Abuse & Bullying Have NO Place in Wrestling!", kind: "Statement" }
  ],
  /* Official KCW Facebook clips */
  facebookClips: [
    { url: "https://www.facebook.com/61593201761055/videos/3071223626572377/", title: "\"HOLY SHIT!!\" — Chris Black hits a suicide dive through the middle ropes onto Jordyn Grange", sub: "Dec 7, 2026 · KCW", img: "assets/video/fb-holy-shit-chris-black-jordyn-grange.jpg" },
    { url: "https://www.facebook.com/61593201761055/videos/2357556348356763/", title: "\"BULLDOZER!\" — Kainan Bek hits a giant splash in the corner on Lightning 23", sub: "Dec 7, 2026 · KCW", img: "assets/video/fb-bulldozer-kainan-bek.jpg" }
  ],
  tiktokHighlights: [
    { url: "https://www.tiktok.com/@krazycwrestling/video/7713785065183972639", title: "Watch out for the Tripwire! Sgt. Stryker vs Bajan Ras Chris Black", img: "https://i.ytimg.com/vi/KT9KGbNmlcU/hq2.jpg" },
    { url: "https://www.tiktok.com/@krazycwrestling/video/7713688999117786398", title: "Vertabreaker vs The Fly Guy — that finish", img: "https://i.ytimg.com/vi/WWOweQHSyGg/hqdefault.jpg" },
    { url: "https://www.tiktok.com/@krazycwrestling/video/7704129530713181470", title: "The Swarm is Coming! — Sunday Night SWARM teaser", img: "assets/img/sunday-night-swarm.jpg" },
    { url: "https://www.tiktok.com/@krazycwrestling/video/7702986834443259167", title: "Happy Halloween from the Hive! Commissioner John Lowe's Halloween message", img: "assets/roster/john-lowe.jpg" }
  ],

  sponsors: [
    { name: "Dubby", url: "https://dubby.gg", note: "Code KCW4LIFE for 10% off" },
    { name: "Rogue Energy", url: "https://rogueenergy.com", note: "Code KCW4LIFE for 10% off" },
    { name: "Poggers", url: "https://poggers.shop", note: "Code KCW4LIFE for 10% off" }
  ]
};

/* Sunday Night SWARM schedule: every Sunday at 7:00 PM Eastern (America/New_York),
   exclusively on the KCW YouTube channel. All math is done in Eastern Time, so the
   result is the same whatever timezone the visitor's device is set to. */
window.KCW_SCHEDULE = (function () {
  var TZ = "America/New_York", HOUR = 19, MINUTE = 0;
  var LIVE_MS = 3 * 3600e3; // the show stays "current" for 3 hours after it starts
  var fmt = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", hourCycle: "h23" });
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  function wall(ms) {
    var o = {}; fmt.formatToParts(new Date(ms)).forEach(function (p) { o[p.type] = p.value; });
    return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour, mi: +o.minute, s: +o.second, wd: DAYS.indexOf(o.weekday) };
  }
  // Convert an Eastern wall-clock time to a UTC timestamp (handles EST/EDT).
  function etToUtc(y, m, d, h, mi) {
    var want = Date.UTC(y, m - 1, d, h, mi), g = want;
    for (var i = 0; i < 3; i++) {
      var p = wall(g), diff = Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi, p.s) - want;
      if (!diff) break;
      g -= diff;
    }
    return g;
  }
  function addDays(y, m, d, n) { var t = new Date(Date.UTC(y, m - 1, d + n)); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }
  // The next n Sunday 7 PM ET show start times (ms). A show stays listed until 3 hours after it starts.
  function nextSundays(n, now) {
    now = now == null ? Date.now() : now;
    var p = wall(now), c = addDays(p.y, p.m, p.d, (7 - p.wd) % 7);
    if (now >= etToUtc(c.y, c.m, c.d, HOUR, MINUTE) + LIVE_MS) c = addDays(c.y, c.m, c.d, 7);
    var out = [];
    for (var i = 0; i < n; i++) { var dd = addDays(c.y, c.m, c.d, 7 * i); out.push(etToUtc(dd.y, dd.m, dd.d, HOUR, MINUTE)); }
    return out;
  }
  return { nextSundays: nextSundays, liveMs: LIVE_MS, timeZone: TZ };
})();
