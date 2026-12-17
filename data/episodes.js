/* =====================================================================
   KCW SUNDAY NIGHT SWARM EPISODES — real facts only, taken from each episode's official YouTube
   title, description and chapter list. Add a new episode block when a new episode is posted
   (also run: node scripts/sync-yt-meta.js, node scripts/prerender.js, node scripts/gen-sitemap.js).

   label tokens:  {roster-slug|Text shown}  becomes a link to that wrestler's page.
   t = chapter start as shown on YouTube (m:ss).  Do not add results that KCW has not published.
   ===================================================================== */
window.KCW_EPISODES = [
  {
    n: 1, slug: "episode-1", id: "ZvF_7K061oA", date: "2026-11-27", title: "Enter the Hive!", runtime: "17:03",
    summary: [
      "KCW Sunday Night SWARM Episode 1: Enter the Hive! is the series premiere. It aired on Black Friday, November 27, 2026 at 7 PM ET, only on KCW's YouTube channel, with Tony Jones calling the action. The doors to the Hive swing open for the very first time.",
      "The tournament kicks off as \u201cThe One Man Riot\u201d Vertabreaker makes his KCW debut against The Fly Guy, with a spot in the next round on the line. El Loko collides with Cletus, Sgt. Stryker marches in for his first KCW match, and The Twizsted Jester goes to war with Mighty Mac to close the show. KCW bills it as four matches and three debuts."
    ],
    commentary: ["tony-jones"],
    segments: [
      { t: "0:00", label: "Welcome to the Hive" },
      { t: "0:40", label: "Tournament: {vertabreaker|Vertabreaker} vs {fly-guy|The Fly Guy}" },
      { t: "6:23", label: "{dos-locos|El Loko} vs {cletus|Cletus}" },
      { t: "8:59", label: "{sgt-stryker|Sgt. Stryker}\u2019s KCW debut" },
      { t: "11:39", label: "{twisted-jester|The Twizsted Jester} vs {mighty-mac|Mighty Mac}" }
    ],
    clips: ["C4KvY5hCB_0"],
    credit: "Special thanks to Marco DiBenedetto and M-Tron Productions. Footage courtesy of M-Tron Productions, used with permission."
  },
  {
    n: 2, slug: "episode-2", id: "XlepjlHEW00", date: "2026-12-06", title: "The Swarm Continues!", runtime: "18:53",
    summary: [
      "KCW Sunday Night SWARM Episode 2: The Swarm Continues! aired Sunday, December 6, 2026 at 7 PM ET on KCW's YouTube channel. Tony Jones is back on the call, and \u201cThe Secret Sauce\u201d Brian Cross has a warning for everyone: he is building a stable of killers, and he promises a big surprise before the night is over.",
      "Original Thug Havoc and Fall River\u2019s own Tuff Daddy tear it up inside and outside the ring. Bajan Ras Chris Black of Barbados battles Massachusetts\u2019 Jordyn Grange in a hard-hitting showdown. Then Brian Cross stands before the Woonsocket crowd and unleashes his human weapon, Kainan Bek, on Lightning 23. Kainan Bek won that match by pinfall, per KCW\u2019s official Lightning 23 profile."
    ],
    commentary: ["tony-jones"],
    segments: [
      { t: "0:00", label: "Sunday Night SWARM opens" },
      { t: "0:28", label: "{brian-cross|Brian Cross} issues a warning" },
      { t: "1:26", label: "Original Thug {havoc|Havoc} vs {tuff-daddy|Tuff Daddy}" },
      { t: "7:30", label: "Bajan Ras {chris-black|Chris Black} vs {jordyn-grange|Jordyn Grange}" },
      { t: "14:20", label: "{brian-cross|Brian Cross} unveils {kainan-bek|Kainan Bek} vs {lightning-23|Lightning 23}" }
    ],
    clips: ["UACU6sMF8Ck", "kwFCugW2A4E"],
    credit: "Special thanks to Marco DiBenedetto and M-Tron Productions. Footage courtesy of M-Tron Productions, used with permission."
  },
  {
    n: 3, slug: "episode-3", id: "ZaGgHKDx-DI", date: "2026-12-13", title: "The Hive Is Buzzing!", runtime: "12:43",
    summary: [
      "KCW Sunday Night SWARM Episode 3: The Hive Is Buzzing! aired Sunday, December 13, 2026 at 7 PM ET on KCW's YouTube channel. Another full episode of New England indie pro wrestling from Krazy Championship Wrestling (KCW), packed with hard-hitting action, high-flying speed and a fired-up promo that puts the whole locker room on notice.",
      "Cody Grange kicks off the night, and he came to show off. Oro of Dos Locos steps in with Mighty Mac, and Mac brings his boxing background into the ring: lucha flair meets heavy hands. Fly Guy goes up against the returning Havoc, speed versus size. Then Cody Grange grabs the mic: \u201cThe prodigal son has arrived.\u201d He has a message for the whole KCW roster, and he names names."
    ],
    segments: [
      { t: "0:00", label: "Intro" },
      { t: "0:36", label: "{cody-grange|Cody Grange} in action" },
      { t: "2:41", label: "Oro ({dos-locos|Dos Locos}) vs {mighty-mac|Mighty Mac}" },
      { t: "8:12", label: "{fly-guy|Fly Guy} vs {havoc|Havoc}" },
      { t: "11:02", label: "{cody-grange|Cody Grange}: \u201cThe prodigal son has arrived\u201d" }
    ],
    clips: [],
    credit: "Special thanks to Marco DiBenedetto and M-Tron Productions. Footage courtesy of M-Tron Productions, used with permission."
  }
];

/* Dated milestones for the About page. ids are looked up in data/yt-meta.js for the real upload dates. */
window.KCW_TIMELINE = [
  { id: "1FEtsYCvEhE", text: "KCW publishes its official statement that abuse, violence and bullying have no place in professional wrestling." },
  { id: "gcMrXoAlM04", text: "KCW begins releasing its official roster intro videos on YouTube, starting with {vertabreaker|Vertabreaker}. By October 16 there were 19 roster intros on the channel." },
  { id: "utENrM_GiTQ", text: "The official KCW theme song, the sound of Sunday Night SWARM, is posted." },
  { id: "cr0mFN021Lc", text: "KCW posts its \u201cJoin the Colony\u201d call to follow the promotion everywhere." },
  { date: "2026-10-18", text: "KCW event: The Primal Mafia vs {jordyn-grange|Jordyn Grange} & {chris-black|Chris Black}.", yt: "j1RJGqU-XBg" },
  { id: "JSQBlBtw4SU", text: "{john-lowe|Commissioner John Lowe} tells the Hive to get ready for Sunday Night SWARM." },
  { id: "ZvF_7K061oA", text: "Sunday Night SWARM premieres with Episode 1: Enter the Hive!", ep: 1 },
  { id: "XlepjlHEW00", text: "Sunday Night SWARM Episode 2: The Swarm Continues! closes with Kainan Bek vs Lightning 23.", ep: 2 },
  { id: "ZaGgHKDx-DI", text: "Sunday Night SWARM Episode 3: The Hive Is Buzzing! features {cody-grange|Cody Grange}, Oro of {dos-locos|Dos Locos} vs {mighty-mac|Mighty Mac}, and {fly-guy|Fly Guy} vs {havoc|Havoc}.", ep: 3 }
];
