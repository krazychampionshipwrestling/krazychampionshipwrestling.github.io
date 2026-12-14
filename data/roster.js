/* =====================================================================
   KCW ROSTER DATA  —  edit this file to add / change wrestlers.
   Every page on the site reads from here. See README.md for a walkthrough.

   Each wrestler is one { ... } block inside KCW_ROSTER. Fields:
     slug        unique id used in the URL (lowercase-with-dashes)  REQUIRED
     name        ring name                                            REQUIRED
     nickname    e.g. "The Wildhound" (leave "" if none)
     category    "Singles" | "Tag Team" | "Manager" | "Announce Team" | "Officials"
     photo       path to image, e.g. "assets/roster/my-wrestler.jpg"  ("" = 'Photo coming soon')
     bio         official KCW bio text ("" = 'Bio coming soon')
     bioSource   where the bio came from (shown under the bio)
     stats       list of { label, value, source }  e.g. Hometown, Height, Finisher
     socials     list of { type, url }  type = instagram|tiktok|youtube|facebook|x|website
     intro       { youtube: "VIDEO_ID", tiktok: "https://...", facebook: "https://..." }  KCW intro / Tron video
     matches     list of { title, youtube:"VIDEO_ID" or url:"https://...", promotion, date, kcw:true/false, note }
     partners    list of slugs this person is aligned with (tag partner, manager...)
   ===================================================================== */

const KCW_TT = "https://www.tiktok.com/@krazycwrestling/video/";
const KCW_CAGEMATCH = "Cagematch.net";

window.KCW_ROSTER = [
  {
    slug: "tuff-daddy", name: "Tuff Daddy", nickname: "Hardcore Never Dies", category: "Singles",
    photo: "assets/roster/tuff-daddy.jpg",
    bio: "He is hardcore bad ass. He’s also out to show everyone he is more than just a brawler. A hardcore brawler who lives by the motto “Hardcore Never Dies,” Tuff Daddy made his name in hardcore matches across the independents, including the “Tuff Rules” match and an RW Championship Hardcore Match. And he has one question for everyone who steps up to him: “Who’s your Daddy?”",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Oct 27, 2026); catchphrase from Tuff Daddy's Facebook cover",
    stats: [
      { label: "Role", value: "Professional wrestler", source: "Tuff Daddy Facebook: \"Indy Pro Wrestler/Hardcore Wrestler\"" }
    ],
    socials: [
      { type: "facebook", url: "https://www.facebook.com/tuffda.ddy.9/", handle: "Tuf FD Addy" },
      { type: "instagram", url: "https://www.instagram.com/the_real_tuff_daddy/", handle: "@the_real_tuff_daddy" },
      { type: "threads", url: "https://www.threads.com/@the_real_tuff_daddy", handle: "@the_real_tuff_daddy" }
    ],
    merch: {
      type: "shop", brand: "TUFF INC",
      shopName: "Tuff Daddy Merch on the Pro Wrestling Merch Spreadshop",
      shopUrl: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy-A60f8b2b82a33e2124c60eb41",
      source: "Tuff Daddy's official shop, prowrestlingmerch.myspreadshop.com (product names, prices and photos)",
      blurb: "Gear up with the official TUFF INC collection. The yellow caution-tape TUFF INC logo hits black tees, hoodies, sweatshirts, a cap and a mug, with sizes for the whole family. Plus the Tuff Daddy designs.",
      products: [
        { id: "mens-tshirt", name: "Men's T-Shirt", price: 23.49, url: "https://prowrestlingmerch.myspreadshop.com/tuff+inc-A63627292542dda475e94b0d8?productType=210&sellable=rAbz3mXL1lsJa13Vj8Ev-210-7&appearance=2", image: "assets/merch/tuff-daddy/tuff-inc-mens-tshirt.webp", alt: "TUFF INC Men's T-Shirt, official Tuff Daddy merch: yellow caution-tape TUFF INC logo on black", line: "Hardcore Never Dies. Wear it loud." },
        { id: "womens-tshirt", name: "Women's T-Shirt", price: 23.49, url: "https://prowrestlingmerch.myspreadshop.com/tuff+inc-A63627292542dda475e94b0d8?productType=347&sellable=rAbz3mXL1lsJa13Vj8Ev-347-8&appearance=2", image: "assets/merch/tuff-daddy/tuff-inc-womens-tshirt.webp", alt: "TUFF INC Women's T-Shirt, official Tuff Daddy merch: yellow caution-tape TUFF INC logo on black", line: "Caution-tape bold. Zero apologies." },
        { id: "mens-hoodie", name: "Men's Hoodie", price: 41.49, url: "https://prowrestlingmerch.myspreadshop.com/tuff+inc-A63627292542dda475e94b0d8?productType=111&sellable=rAbz3mXL1lsJa13Vj8Ev-111-22&appearance=2", image: "assets/merch/tuff-daddy/tuff-inc-mens-hoodie.webp", alt: "TUFF INC Men's Hoodie, official Tuff Daddy merch: yellow caution-tape TUFF INC logo on black", line: "Hood up. Who's your Daddy?" },
        { id: "womens-hoodie", name: "Women's Hoodie", price: 41.49, url: "https://prowrestlingmerch.myspreadshop.com/tuff+inc-A63627292542dda475e94b0d8?productType=405&sellable=rAbz3mXL1lsJa13Vj8Ev-405-23&appearance=2", image: "assets/merch/tuff-daddy/tuff-inc-womens-hoodie.webp", alt: "TUFF INC Women's Hoodie, official Tuff Daddy merch: yellow caution-tape TUFF INC logo on black", line: "Hood up. Hardcore on." },
        { id: "mens-sweatshirt", name: "Men's Sweatshirt", price: 37.99, url: "https://prowrestlingmerch.myspreadshop.com/tuff+inc-A63627292542dda475e94b0d8?productType=512&sellable=rAbz3mXL1lsJa13Vj8Ev-512-26&appearance=2", image: "assets/merch/tuff-daddy/tuff-inc-mens-sweatshirt.webp", alt: "TUFF INC Men's Sweatshirt, official Tuff Daddy merch: yellow caution-tape TUFF INC logo on black", line: "Crew-neck comfort, full TUFF INC energy." },
        { id: "kids-tshirt", name: "Kids' T-Shirt", price: 20.49, url: "https://prowrestlingmerch.myspreadshop.com/tuff+inc-A63627292542dda475e94b0d8?productType=48&sellable=rAbz3mXL1lsJa13Vj8Ev-48-9&appearance=2", image: "assets/merch/tuff-daddy/tuff-inc-kids-tshirt.webp", alt: "TUFF INC Kids' T-Shirt, official Tuff Daddy merch: yellow caution-tape TUFF INC logo on black", line: "Raise 'em hardcore." },
        { id: "kids-long-sleeve", name: "Kids' Long Sleeve Shirt", price: 24.49, url: "https://prowrestlingmerch.myspreadshop.com/tuff+inc-A63627292542dda475e94b0d8?productType=878&sellable=rAbz3mXL1lsJa13Vj8Ev-878-20&appearance=2", image: "assets/merch/tuff-daddy/tuff-inc-kids-long-sleeve.webp", alt: "TUFF INC Kids' Long Sleeve Shirt, official Tuff Daddy merch: yellow caution-tape TUFF INC logo on black", line: "Little Tuffs, full sleeves." },
        { id: "kids-hoodie", name: "Kids' Hoodie", price: 38.99, url: "https://prowrestlingmerch.myspreadshop.com/tuff+inc-A63627292542dda475e94b0d8?productType=499&sellable=rAbz3mXL1lsJa13Vj8Ev-499-24&appearance=2", image: "assets/merch/tuff-daddy/tuff-inc-kids-hoodie.webp", alt: "TUFF INC Kids' Hoodie, official Tuff Daddy merch: yellow caution-tape TUFF INC logo on black", line: "Junior Tuff. Hood up." },
        { id: "kids-sweatshirt", name: "Kids' Sweatshirt", price: 35.99, url: "https://prowrestlingmerch.myspreadshop.com/tuff+inc-A63627292542dda475e94b0d8?productType=1354&sellable=rAbz3mXL1lsJa13Vj8Ev-1354-20&appearance=2", image: "assets/merch/tuff-daddy/tuff-inc-kids-sweatshirt.webp", alt: "TUFF INC Kids' Sweatshirt, official Tuff Daddy merch: yellow caution-tape TUFF INC logo on black", line: "Mini TUFF INC. Maximum attitude." },
        { id: "mug", name: "Black Mug", price: 17.99, url: "https://prowrestlingmerch.myspreadshop.com/tuff+inc-A63627292542dda475e94b0d8?productType=949&sellable=rAbz3mXL1lsJa13Vj8Ev-949-32&appearance=2", image: "assets/merch/tuff-daddy/tuff-inc-mug.webp", alt: "TUFF INC Black Mug, official Tuff Daddy merch: yellow caution-tape TUFF INC logo on black", line: "Hardcore mornings start here." },
        { id: "cap", name: "Flat-Bill Trucker Cap", price: 19.99, url: "https://prowrestlingmerch.myspreadshop.com/tuff+inc-A63627292542dda475e94b0d8?productType=1040&sellable=rAbz3mXL1lsJa13Vj8Ev-1040-34&appearance=14", image: "assets/merch/tuff-daddy/tuff-inc-cap.webp", alt: "TUFF INC Flat-Bill Trucker Cap, official Tuff Daddy merch: yellow caution-tape TUFF INC logo on black", line: "Flat brim. Full Tuff." },
        { id: "tuff-daddy-mens-tshirt", name: "Men's T-Shirt", price: 23.49, brand: "Tuff Daddy", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy-A60f8b2b82a33e2124c60eb41?productType=210&sellable=qrrq8n0A0Ytqop40Expp-210-7&appearance=351", image: "assets/merch/tuff-daddy/tuff-daddy-mens-tshirt.webp", alt: "Tuff Daddy Men's T-Shirt, official Tuff Daddy merch", line: "Tuff Daddy design." },
        { id: "tuff-daddy-mens-hoodie", name: "Men's Hoodie", price: 41.49, brand: "Tuff Daddy", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy-A60f8b2b82a33e2124c60eb41?productType=111&sellable=qrrq8n0A0Ytqop40Expp-111-22&appearance=1", image: "assets/merch/tuff-daddy/tuff-daddy-mens-hoodie.webp", alt: "Tuff Daddy Men's Hoodie, official Tuff Daddy merch", line: "Tuff Daddy design." },
        { id: "tuff-daddy-mug", name: "Black Mug", price: 17.99, brand: "Tuff Daddy", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy-A60f8b2b82a33e2124c60eb41?productType=949&sellable=qrrq8n0A0Ytqop40Expp-949-32&appearance=2", image: "assets/merch/tuff-daddy/tuff-daddy-mug.webp", alt: "Tuff Daddy Black Mug, official Tuff Daddy merch", line: "Tuff Daddy design." },
        { id: "tuff-daddy-bring-it-mens-tshirt", name: "Men's T-Shirt", price: 23.49, brand: "Tuff Daddy Bring It!", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+bring+it-A626c79e3c334bf3a624d6c49?productType=210&sellable=yrNkMr8wR2UAM88gqQr9-210-7&appearance=2", image: "assets/merch/tuff-daddy/tuff-daddy-bring-it-mens-tshirt.webp", alt: "Tuff Daddy Bring It! Men's T-Shirt, official Tuff Daddy merch", line: "Tuff Daddy Bring It! design." },
        { id: "tuff-daddy-bring-it-mens-hoodie", name: "Men's Hoodie", price: 41.49, brand: "Tuff Daddy Bring It!", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+bring+it-A626c79e3c334bf3a624d6c49?productType=111&sellable=yrNkMr8wR2UAM88gqQr9-111-22&appearance=4", image: "assets/merch/tuff-daddy/tuff-daddy-bring-it-mens-hoodie.webp", alt: "Tuff Daddy Bring It! Men's Hoodie, official Tuff Daddy merch", line: "Tuff Daddy Bring It! design." },
        { id: "tuff-daddy-bring-it-mug", name: "Black Mug", price: 17.99, brand: "Tuff Daddy Bring It!", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+bring+it-A626c79e3c334bf3a624d6c49?productType=949&sellable=yrNkMr8wR2UAM88gqQr9-949-32&appearance=2", image: "assets/merch/tuff-daddy/tuff-daddy-bring-it-mug.webp", alt: "Tuff Daddy Bring It! Black Mug, official Tuff Daddy merch", line: "Tuff Daddy Bring It! design." },
        { id: "tuff-daddy-who-s-your-daddy-multi-colors-mens-tshirt", name: "Men's T-Shirt", price: 23.49, brand: "Tuff Daddy \"Who's Your Daddy\"Multi Colors", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+who+s+your+daddy+multi+colors-A62689893ca42f714bdf84cda?productType=210&sellable=Zb3G4L597qfrm1A7Rx40-210-7&appearance=2", image: "assets/merch/tuff-daddy/tuff-daddy-who-s-your-daddy-multi-colors-mens-tshirt.webp", alt: "Tuff Daddy \"Who's Your Daddy\"Multi Colors Men's T-Shirt, official Tuff Daddy merch", line: "Tuff Daddy \"Who's Your Daddy\"Multi Colors design." },
        { id: "tuff-daddy-who-s-your-daddy-multi-colors-mens-hoodie", name: "Men's Hoodie", price: 41.49, brand: "Tuff Daddy \"Who's Your Daddy\"Multi Colors", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+who+s+your+daddy+multi+colors-A62689893ca42f714bdf84cda?productType=111&sellable=Zb3G4L597qfrm1A7Rx40-111-22&appearance=8", image: "assets/merch/tuff-daddy/tuff-daddy-who-s-your-daddy-multi-colors-mens-hoodie.webp", alt: "Tuff Daddy \"Who's Your Daddy\"Multi Colors Men's Hoodie, official Tuff Daddy merch", line: "Tuff Daddy \"Who's Your Daddy\"Multi Colors design." },
        { id: "tuff-daddy-who-s-your-daddy-multi-colors-mug", name: "Black Mug", price: 17.99, brand: "Tuff Daddy \"Who's Your Daddy\"Multi Colors", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+who+s+your+daddy+multi+colors-A62689893ca42f714bdf84cda?productType=949&sellable=Zb3G4L597qfrm1A7Rx40-949-32&appearance=2", image: "assets/merch/tuff-daddy/tuff-daddy-who-s-your-daddy-multi-colors-mug.webp", alt: "Tuff Daddy \"Who's Your Daddy\"Multi Colors Black Mug, official Tuff Daddy merch", line: "Tuff Daddy \"Who's Your Daddy\"Multi Colors design." },
        { id: "tuff-daddy-comic-book-inspired-mens-tshirt", name: "Men's T-Shirt", price: 23.49, brand: "Tuff Daddy Comic Book inspired", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+comic+book+inspired-A62687ececa42f714bdeb9c62?productType=210&sellable=E7yV7GGbw1TY0GQmELVg-210-7&appearance=1", image: "assets/merch/tuff-daddy/tuff-daddy-comic-book-inspired-mens-tshirt.webp", alt: "Tuff Daddy Comic Book inspired Men's T-Shirt, official Tuff Daddy merch", line: "Tuff Daddy Comic Book inspired design." },
        { id: "tuff-daddy-comic-book-inspired-mens-hoodie", name: "Men's Hoodie", price: 41.49, brand: "Tuff Daddy Comic Book inspired", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+comic+book+inspired-A62687ececa42f714bdeb9c62?productType=111&sellable=E7yV7GGbw1TY0GQmELVg-111-22&appearance=22", image: "assets/merch/tuff-daddy/tuff-daddy-comic-book-inspired-mens-hoodie.webp", alt: "Tuff Daddy Comic Book inspired Men's Hoodie, official Tuff Daddy merch", line: "Tuff Daddy Comic Book inspired design." },
        { id: "tuff-daddy-comic-book-inspired-mug", name: "Black Mug", price: 17.99, brand: "Tuff Daddy Comic Book inspired", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+comic+book+inspired-A62687ececa42f714bdeb9c62?productType=949&sellable=E7yV7GGbw1TY0GQmELVg-949-32&appearance=2", image: "assets/merch/tuff-daddy/tuff-daddy-comic-book-inspired-mug.webp", alt: "Tuff Daddy Comic Book inspired Black Mug, official Tuff Daddy merch", line: "Tuff Daddy Comic Book inspired design." },
        { id: "tuff-daddy-wrestling-hardcore-badass-mens-tshirt", name: "Men's T-Shirt", price: 23.49, brand: "Tuff Daddy Wrestling Hardcore Badass", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+wrestling+hardcore+badass-A60fb371d28a19620311adc72?productType=210&sellable=Allog7Z1YjId3oNdM0ZX-210-7&appearance=2", image: "assets/merch/tuff-daddy/tuff-daddy-wrestling-hardcore-badass-mens-tshirt.webp", alt: "Tuff Daddy Wrestling Hardcore Badass Men's T-Shirt, official Tuff Daddy merch", line: "Tuff Daddy Wrestling Hardcore Badass design." },
        { id: "tuff-daddy-wrestling-hardcore-badass-mens-hoodie", name: "Men's Hoodie", price: 41.49, brand: "Tuff Daddy Wrestling Hardcore Badass", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+wrestling+hardcore+badass-A60fb371d28a19620311adc72?productType=111&sellable=Allog7Z1YjId3oNdM0ZX-111-22&appearance=2", image: "assets/merch/tuff-daddy/tuff-daddy-wrestling-hardcore-badass-mens-hoodie.webp", alt: "Tuff Daddy Wrestling Hardcore Badass Men's Hoodie, official Tuff Daddy merch", line: "Tuff Daddy Wrestling Hardcore Badass design." },
        { id: "tuff-daddy-wrestling-hardcore-badass-mug", name: "Black Mug", price: 17.99, brand: "Tuff Daddy Wrestling Hardcore Badass", url: "https://prowrestlingmerch.myspreadshop.com/tuff+daddy+wrestling+hardcore+badass-A60fb371d28a19620311adc72?productType=949&sellable=Allog7Z1YjId3oNdM0ZX-949-32&appearance=2", image: "assets/merch/tuff-daddy/tuff-daddy-wrestling-hardcore-badass-mug.webp", alt: "Tuff Daddy Wrestling Hardcore Badass Black Mug, official Tuff Daddy merch", line: "Tuff Daddy Wrestling Hardcore Badass design." }
      ]
    },
    intro: { facebook: "https://www.facebook.com/reel/4186798578121966/" },
    matches: [
      { title: "RW5 Ep6: Tuff Daddy vs Havoc — HARDCORE Tuff Rules Match (special referee Ray Rancin)", youtube: "EhGogV3bWkY", promotion: "Reunion Wrestling", date: "Nov 27, 2023" },
      { title: "RW4 Ep6: Tuff Daddy (c) vs Ray Rancin — RW Championship Hardcore Match", youtube: "C4Elq6fyyKM", promotion: "Reunion Wrestling", date: "Jun 10, 2022" },
      { title: "RW3 Ep6: Tuff Daddy vs Eric Dylan", youtube: "R0dIG2xQLjs", promotion: "Reunion Wrestling", date: "May 13, 2021" },
      { title: "RW2 Ep6: Tuff Daddy vs Scott Levesque", youtube: "tBnD3ElWEsc", promotion: "Reunion Wrestling", date: "Feb 11, 2021" },
      { title: "Reunion Wrestling Episode 3 — Tuff Daddy issues an open challenge", youtube: "hYIRMUao-8M", promotion: "Reunion Wrestling", date: "Jun 24, 2020" },
      { title: "Reunion Rewind: Tuff Daddy (career look-back)", youtube: "qQK07C1QS2c", promotion: "Reunion Wrestling", date: "Aug 16, 2020" },
      { title: "ACW Watchalong Ep. 4 — Omega vs Tuff Daddy vs Diablo (Fall River, MA, May 24, 2002)", youtube: "sWoB3oeaiZU", promotion: "ACW (watchalong)", date: "Jan 30, 2026" }
    ]
  },
  {
    slug: "vertabreaker", name: "Vertabreaker", nickname: "Local Hardcore Legend", category: "Singles",
    photo: "assets/roster/vertabreaker.jpg",
    bio: "This local hardcore legend has recently made his return and is picking up right where he left off. He has shown already that nobody is safe. He has vowed to get Primal and solve any Conflict in KCW. Follow his official site, verte840.com, for his news, history, bookings and merch.",
    bioSource: "KCW TikTok/Instagram 'Introducing the KCW Roster' (Sept 27, 2026)",
    stats: [
      { label: "Hometown", value: "Providence, Rhode Island", source: KCW_CAGEMATCH },
      { label: "Height / Weight", value: "6'1\" / 220 lbs", source: KCW_CAGEMATCH },
      { label: "Pro debut", value: "March 3, 1996", source: KCW_CAGEMATCH },
      { label: "Trained by", value: "Bobby Moran, Jak Savage, Sandy Starr, Killer Kowalski, Rocco Rock, Jimmy Snuka", source: KCW_CAGEMATCH },
      { label: "Signature moves", value: "Bicycle Dropkick, Cottonmouth Killer, The Spinal Tap", source: KCW_CAGEMATCH },
      { label: "Nicknames", value: "The One Man Riot, Verte 840, The 4-Dimension Wrestler", source: KCW_CAGEMATCH }
    ],
    socials: [
      {
        "type": "website",
        "url": "https://verte840.com",
        "handle": "verte840.com"
      },
      {
        "type": "facebook",
        "url": "https://www.facebook.com/verte.840",
        "handle": "verte.840"
      },
      {
        "type": "instagram",
        "url": "https://www.instagram.com/verte.840",
        "handle": "@verte.840"
      },
      {
        "type": "tiktok",
        "url": "https://www.tiktok.com/@verte.840",
        "handle": "@verte.840"
      },
      {
        "type": "youtube",
        "url": "https://www.youtube.com/@egotv-presents",
        "handle": "EGOtv"
      }
    ],
    site: {
      "url": "https://verte840.com",
      "display": "verte840.com",
      "label": "Visit the Official Vertabreaker Site"
    },
    merch: {
      "type": "shop",
      "brand": "Verte 840",
      "displayName": "Vertabreaker",
      "seller": {
        "name": "CottonMouth Club eShop (Spreadshop)",
        "url": "https://cottonmouth-club.myspreadshop.com/"
      },
      "shopName": "CottonMouth Club eShop",
      "shopUrl": "https://cottonmouth-club.myspreadshop.com/",
      "source": "the official CottonMouth Club eShop, linked from verte840.com (product names, prices and photos)",
      "blurb": "Official Vertabreaker gear from the CottonMouth Club eShop, the store linked on verte840.com. The \"I Smoke Twice as Much\" catchphrase is back on a tee and a sticker.",
      "metaLine": "tee & sticker",
      "products": [
        {
          "id": "polycotton-tshirt",
          "name": "Unisex Poly/Cotton T-Shirt",
          "price": 25.49,
          "url": "https://cottonmouth-club.myspreadshop.com/verte+840+i+smoke+twice+as+much-A6a3b8e354d82e57bc304dc02?productType=1130&sellable=ZNJrvmr30xSQpMN5ZrMD-1130-7&appearance=2",
          "image": "assets/merch/vertabreaker/verte-840-polycotton-tshirt.webp",
          "alt": "Verte 840: I Smoke Twice as Much Unisex Poly/Cotton T-Shirt, official Vertabreaker merch: white Verte 840 logo on black",
          "line": "Vertabreaker's catchphrase, back for the 2020s.",
          "brand": "Verte 840: I Smoke Twice as Much"
        },
        {
          "id": "sticker",
          "name": "Sticker Size S (4\" x 4\")",
          "price": 2.49,
          "url": "https://cottonmouth-club.myspreadshop.com/verte+840+i+smoke+twice+as+much-A6a3b8e354d82e57bc304dc02?productType=1459&sellable=ZNJrvmr30xSQpMN5ZrMD-1459-215&appearance=842",
          "image": "assets/merch/vertabreaker/verte-840-sticker.webp",
          "alt": "Verte 840: I Smoke Twice as Much glossy transparent sticker, official Vertabreaker merch",
          "line": "Waterproof vinyl for your laptop, bumper or wall.",
          "brand": "Verte 840: I Smoke Twice as Much"
        }
      ]
    },
    news: {
      "heading": "Latest from verte840.com",
      "sourceName": "verte840.com",
      "moreUrl": "https://verte840.com/news/",
      "moreLabel": "Read all the news on verte840.com",
      "intro": "News, announcements and new videos from his official website, verte840.com.",
      "items": [
        {
          "title": "Vertabreaker is BACK!!!!!",
          "date": "2026-06-29",
          "url": "https://cmcverte.wordpress.com/2026/06/29/vertabreaker-is-back/",
          "excerpt": "Vertabreaker returns to the ring after 22 years away, and his site has the full story of the comeback."
        },
        {
          "title": "One Man Riot CAWs",
          "date": "2026-06-27",
          "url": "https://cmcverte.wordpress.com/2026/06/27/one-man-riot-caws/",
          "excerpt": "Screen grabs of the upcoming One Man Riot create-a-wrestler for WWE 2K25, with face and heel versions and alternate gear for each."
        },
        {
          "title": "LE O.M.R. Shirt",
          "date": "2026-06-24",
          "url": "https://cmcverte.wordpress.com/2026/06/24/le-o-m-r-shirt/",
          "excerpt": "A Limited Edition One Man Riot shirt with the original badge logo, sold online only and not planned for a reprint."
        },
        {
          "title": "eShop is Open and Live",
          "date": "2026-06-24",
          "url": "https://cmcverte.wordpress.com/2026/06/24/eshop-is-open-and-live/",
          "excerpt": "The official eShop is open, starting with a Verte 840 shirt and the Limited Edition O.M.R. shirt."
        },
        {
          "title": "EGOtv Channel is getting a redesign",
          "date": "2026-06-22",
          "url": "https://cmcverte.wordpress.com/2026/06/22/egotv-channel-is-getting-a-redesign/",
          "excerpt": "The EGOtv YouTube channel, the video home for his sites, is getting a fresh look and better-organized playlists."
        },
        {
          "title": "New video posted",
          "date": "2025-10-11",
          "url": "https://cmcverte.wordpress.com/2025/10/11/new-video-posted/",
          "excerpt": "EGOtv shares The Hardcore War, covering Vertabreaker’s three-match battle with LiveWire Dave Padula, ending in a barbed-wire match."
        },
        {
          "title": "EGOtv Releases New Vertabreaker Video",
          "date": "2025-10-05",
          "url": "https://cmcverte.wordpress.com/2025/10/05/egotv-releases-new-vertabreaker-video/",
          "excerpt": "A new EGOtv video looks back at the Combat Zone Wrestling invasion of Primal Conflict and the fight over Vertabreaker’s title."
        },
        {
          "title": "Watch Vertabreaker’s Top Wrestling and Hardcore Moments",
          "date": "2025-09-17",
          "url": "https://cmcverte.wordpress.com/2025/09/17/two-highlight-videos-are-now-uploaded/",
          "excerpt": "Two highlight videos are up: one of his best in-ring wrestling and one of his hardest-hitting hardcore brawling."
        },
        {
          "title": "First News & Info Drop",
          "date": "2025-09-02",
          "url": "https://cmcverte.wordpress.com/2025/09/02/first-news-info-drop/",
          "excerpt": "The CMC Camp adds new Vertabreaker models, variants and CAWs to WWE 2K25 Community Creations."
        }
      ]
    },
    intro: { youtube: "gcMrXoAlM04", tiktok: KCW_TT + "7690353191942196511" },
    matches: [
      { title: "HOW DID HE LAND THAT?! (KCW short)", youtube: "C4KvY5hCB_0", promotion: "KCW", kcw: true },
      { title: "Vertabreaker vs Johnny Hellhound (Primal Conflict Championship)", youtube: "YXmO4RCDfRE", promotion: "KCW", kcw: true },
      { title: "Vertabreaker vs The Fly Guy (TV Edit)", youtube: "WWOweQHSyGg", promotion: "KCW", kcw: true },
      { title: "Vertabreaker & Havok vs Dom Paretti & Jordyn Grange (TV Edit)", youtube: "JslPWMec9p4", promotion: "KCW", kcw: true },
      { title: "Vertabreaker & Havok vs Jordyn Grange & Dom Paretti (GoPro cam)", youtube: "xuthcVpsKuo", promotion: "KCW", kcw: true },
      { title: "Vertabreaker vs Jordyn Grange (Street Fight) — Ocean State Showdown", youtube: "LN9qw2mBeHc", promotion: "AWL", date: "Aug 16, 2026" },
      { title: "Vertabreaker vs Thrash — The Primal Thumbtack Match", youtube: "d23q0HGXOIQ", promotion: "EGOtv" },
      { title: "The Vertabreaker vs Suicidal Silva (Hardcore Match)", youtube: "-KIegjFhYGw", promotion: "All Axxess" },
      { title: "PrimalMania — Vertabreaker vs Tiger Khan vs Kevin Karizma vs PR Kid", youtube: "QKxCE1Jn5bA", promotion: "PCW", date: "Dec 1, 2001" },
      { title: "Vertabreaker vs Rob Roberts", youtube: "sucJ0kBxitk", promotion: "YPW", date: "Dec 19, 1999" }
    ]
  },
  {
    slug: "johnny-rivera", name: "Johnny Rivera", nickname: "The Wildhound", category: "Singles",
    photo: "assets/roster/johnny-rivera.jpg",
    bio: "Making a name for himself by working all over New England, The Wildhound wants to show he is the leader of the pack. All that oppose him need to be careful or they might get bit.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 16, 2026)",
    stats: [], socials: [],
    merch: { type: "concept", image: "assets/merch/johnny-rivera-tee.jpg", design: "assets/merch/johnny-rivera-design.jpg", title: "Johnny Rivera Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: “THE WILDHOUND” JOHNNY RIVERA KCW Tron)" },
    intro: { youtube: "eVNoRMPwnX0", tiktok: KCW_TT + "7697321504459066655" },
    matches: [
      { title: "\"The Wild Hound\" Johnny Rivera vs Rock Paint", youtube: "Eo-EttpYnvs", promotion: "XUC Pro Wrestling" },
      { title: "\"The Wild Hound\" Johnny Rivera vs Jora Johl — Born Again '24", youtube: "oAi1dilqlXg", promotion: "Indie" },
      { title: "The Last Sheikh Ahmed Jordan vs Johnny Rivera (Chad Brown Block Party, Providence RI)", youtube: "MEWr80EvsoE", promotion: "Indie" },
      { title: "The Last Sheikh Ahmed Jordan vs Johnny Rivera (VFW Post 4651, Cranston RI)", youtube: "yvNg-LsHI-E", promotion: "Indie" },
      { title: "Ahmed Jordan vs Johnny Rivera (Seekonk, MA)", youtube: "eY5RpWRdfQg", promotion: "Indie" },
      { title: "The Wild Hound Johnny Rivera vs 5 Star Jase", youtube: "FKW8qXVPMa4", promotion: "Indie" }
    ]
  },
  {
    slug: "steve-stallion", name: "Steve Stallion", nickname: "Studdly", category: "Singles",
    photo: "assets/roster/steve-stallion.jpg",
    bio: "Everyone knows Stud. Not only is he a 30 plus year vet but he himself was the CEO of the most extreme, hardcore and memorable promotion in New England. Just what are his plans in KCW? Things might get a little primal.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 15, 2026)",
    stats: [ { label: "Experience", value: "30+ years", source: "KCW official bio" } ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/steve-stallion-tee.jpg", design: "assets/merch/steve-stallion-design.jpg", title: "Steve Stallion Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: “STUDDLY” STEVE STALLION KCW Tron)" },
    intro: { youtube: "M_5V6V4TDcY", tiktok: KCW_TT + "7697027654116986142" },
    matches: [
      { title: "Steve Stallion (Champ) vs Dambula — NEWA Title, Cranston RI", youtube: "Pa6SKOdDDgc", promotion: "NEWA" },
      { title: "Steve Stallion & Dave Donovan vs Robby Cage & Greg Drago", youtube: "vv4zY-MIa38", promotion: "NEWA", date: "May 12, 2001" },
      { title: "Studly Steve Stallion at AWL Ocean State Showdown", youtube: "kQXh-_UIdPs", promotion: "AWL", date: "Aug 16, 2026" },
      { title: "\"Studly\" Steve Stallion promo", youtube: "xT6XxU8QFOE", promotion: "APCW/NGW", date: "Jul 26, 2003" }
    ]
  },
  {
    slug: "thrash", name: "Thrash", nickname: "", category: "Singles",
    photo: "assets/roster/thrash.jpg",
    bio: "With over 30 years in the business Thrash is still a threat to anyone who opposes him. Having held multiple titles from multiple promotions in the area maybe before he calls it a day he has another title to add to his list. Nobody is too far away from a punch to the throat.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 14, 2026)",
    stats: [ { label: "Experience", value: "30+ years", source: "KCW official bio" } ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/thrash-tee.jpg", design: "assets/merch/thrash-design.jpg", title: "Thrash Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: THRASH KCW Tron)" },
    intro: { youtube: "iqujokxAqSI", tiktok: KCW_TT + "7696567387209977118" },
    matches: [
      { title: "Vertabreaker vs Thrash — The Primal Thumbtack Match", youtube: "d23q0HGXOIQ", promotion: "EGOtv" },
      { title: "RWA April Reign 2023 — The Mighty Bosch vs Thrash", youtube: "ElPLruyJJAU", promotion: "RWA", date: "2023" },
      { title: "RWA Luck is for Losers — The Uncut Gems vs The Mighty Bosch & Thrash", youtube: "sMRp5LPvwsA", promotion: "RWA" },
      { title: "RWA Wrestle Prom — T Phoenix & Cipriano Abruzzi vs The Mighty Bosch & Thrash", youtube: "potYDcIJGJY", promotion: "RWA" }
    ]
  },
  {
    slug: "havoc", name: "Havoc", nickname: "The Original Thug", category: "Singles",
    photo: "assets/roster/havoc.jpg",
    bio: "He is coming to bring the pain, hardcore to your brain. No one is safe around this hired thug. All eyes are on him and his fellow Convicted Psycho Manny Nix. Will they take the tag team division over or will they take over the singles ranks? He said his pain runs deep and he is gonna share it with everyone.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 3, 2026)",
    stats: [ { label: "Tag team", value: "The Convicted Psychos (with Manny Nix)", source: "KCW official bio" } ],
    socials: [], partners: ["manny-nix"],
    merch: { type: "concept", image: "assets/merch/havoc-tee.jpg", design: "assets/merch/havoc-design.jpg", title: "Havoc Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: Original Thug Havoc KCW Tron)" },
    intro: { youtube: "heX8-bNNW_g", tiktok: KCW_TT + "7692486445906283807" },
    matches: [
      { title: "Vertabreaker & Havok vs Dom Paretti & Jordyn Grange (TV Edit)", youtube: "JslPWMec9p4", promotion: "KCW", kcw: true },
      { title: "\"Franchise\" Brian Sire vs \"The Original Thug\" Havoc", youtube: "0PvW2D3rkcY", promotion: "AWL" },
      { title: "NQW Freakin Frenzy — Havoc vs Sheik Ahmed Jordan", youtube: "GjfRE63RnSE", promotion: "NQW", date: "Apr 26, 2026" },
      { title: "NQW War Of Survival — Team Havoc vs Team Nix", youtube: "y7QWjMyPzM0", promotion: "NQW", date: "Nov 24, 2024" },
      { title: "6-Man Tag: Mr. X Jr, Sgt. Stryker & Blaze Brown vs Low Life, Havoc & Sycho Nix", youtube: "ndtL9BYwaPM", promotion: "Indie" }
    ]
  },
  {
    slug: "manny-nix", name: "Manny Nix", nickname: "Sycho", category: "Singles",
    photo: "assets/roster/manny-nix.jpg",
    bio: "From the 5150, he lives up to his name. Making up one half of the Convicted Psychos with Havoc, Nix is not only a threat to the tag division but is a credible challenger to any singles title as well.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 5, 2026)",
    stats: [ { label: "Tag team", value: "The Convicted Psychos (with Havoc)", source: "KCW official bio" } ],
    socials: [], partners: ["havoc"],
    merch: { type: "concept", image: "assets/merch/manny-nix-tee.jpg", design: "assets/merch/manny-nix-design.jpg", title: "Manny Nix Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: “SYCHO” MANNY NIX KCW Tron)" },
    intro: { youtube: "t1lShbKGjIY", tiktok: KCW_TT + "7693281539060272415" },
    matches: [
      { title: "NQW WrestleversarY IV — Manny Nix vs Outlander 1", youtube: "BjW_O1rxY38", promotion: "NQW", date: "Sep 5, 2026" },
      { title: "NQW Freakin Frenzy — Tonto vs Manny Nix", youtube: "R7JilGxNUQA", promotion: "NQW", date: "Apr 26, 2026" },
      { title: "NQW WrestleversarY III — Manny Nix vs Corey Briggs", youtube: "xskZ91iKUL4", promotion: "NQW", date: "Aug 23, 2025" },
      { title: "NQW Madness — BadPsycho vs Manny Nix", youtube: "oXAo684ovPM", promotion: "NQW", date: "May 25, 2025" },
      { title: "NQW WrestleversarY II — Brutus Sane vs Manny Nix", youtube: "Bi8dx0E5KoI", promotion: "NQW", date: "Aug 25, 2024" },
      { title: "NQW War Of Survival — Team Havoc vs Team Nix", youtube: "y7QWjMyPzM0", promotion: "NQW", date: "Nov 24, 2024" }
    ]
  },
  {
    slug: "kainan-bek", name: "Kainan Bek", nickname: "", category: "Singles",
    photo: "assets/roster/kainan-bek.jpg",
    bio: "Standing at 6'6\" and weighing in at 450 lbs. this mammoth monster is a force to be reckoned with. 2 things are always around Kainan, bodies laid out in his wake and Brian Cross.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 2, 2026)",
    stats: [
      { label: "Height", value: "6'6\"", source: "KCW official bio" },
      { label: "Weight", value: "450 lbs", source: "KCW official bio" },
      { label: "Manager", value: "\"The Secret Sauce\" Brian Cross", source: "KCW official bio" }
    ],
    socials: [], partners: ["brian-cross"],
    merch: { type: "concept", image: "assets/merch/kainan-bek-tee.jpg", design: "assets/merch/kainan-bek-design.jpg", title: "Kainan Bek Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: Kainan Bek KCW Tron)" },
    intro: { youtube: "p6ovhR8_eZU", tiktok: KCW_TT + "7691993396876971294" },
    matches: [
      { title: "\"BULLDOZER!\" — Kainan Bek hits a giant splash in the corner on Lightning 23", url: "https://www.facebook.com/61593201761055/videos/2357556348356763/", facebook: true, thumb: "assets/video/fb-bulldozer-kainan-bek.jpg", promotion: "KCW", date: "Dec 7, 2026", kcw: true },
      { title: "Kainan Bek vs Lightning 23", youtube: "h6BiPCc40-c", promotion: "KCW", kcw: true },
      { title: "Kainan Bek vs Dos Locos", youtube: "BKqkhJxAtRU", promotion: "KCW", kcw: true },
      { title: "Kainan Bek vs 3", youtube: "GKK3-R5gJBQ", promotion: "KCW", kcw: true },
      { title: "5-Way Elimination Match (SNW World Openweight Championship)", youtube: "4HpJfuRJDCA", promotion: "SNW", date: "2026" },
      { title: "Derrick Conway & Morgan Kennedy Kilmarnock (c) vs Kainan Bek & Alessandro Russo — OCW Tag Team Title, Cage Match", url: "https://brainbustr.com/en/fights/144813", promotion: "OCW", date: "Feb 28, 2026", note: "Match record (Brainbustr)" }
    ]
  },
  {
    slug: "brian-cross", name: "Brian Cross", nickname: "The Secret Sauce", category: "Manager",
    photo: "assets/roster/brian-cross.jpg",
    bio: "He refuses to follow any scripts and he is a legal team's worst nightmare. He has one of the strongest minds and the brawn to back it up (in the form of one Kainan Bek). What does he have in his bag of tricks? Soon everyone will find out.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 2, 2026).",
    stats: [
      { label: "Role", value: "Manager of Kainan Bek", source: "KCW official bio" },
      { label: "Also known as", value: "@VoiceOfHulk", source: "Confirmed by Brian Cross" }
    ],
    socials: [
      { type: "instagram", url: "https://www.instagram.com/voiceofhulk/", handle: "@voiceofhulk" },
      { type: "tiktok", url: "https://www.tiktok.com/@voiceofhulk", handle: "@voiceofhulk" },
      { type: "youtube", url: "https://www.youtube.com/@VoiceOfHulk", handle: "@VoiceOfHulk" },
      { type: "youtube", url: "https://www.youtube.com/user/juicedagod", handle: "From The Bottom Of The Rabbit Hole" },
      { type: "x", url: "https://x.com/VoiceOfHulk", handle: "@VoiceOfHulk" },
      { type: "facebook", url: "https://www.facebook.com/FromTheBottomOfTheRabbitHole/", handle: "From The Bottom Of The Rabbit Hole" },
      { type: "threads", url: "https://www.threads.net/@voiceofhulk", handle: "@voiceofhulk" },
      { type: "twitch", url: "https://www.twitch.tv/bottomoftherabbithole", handle: "BottomOfTheRabbitHole" }
    ],
    partners: ["kainan-bek"],
    merch: { type: "concept", image: "assets/merch/brian-cross-tee.jpg", design: "assets/merch/brian-cross-design.jpg", title: "Brian Cross Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: The Secret Sauce Brian Cross KCW Tron)" },
    intro: { youtube: "VzPsP2-eRgE", tiktok: KCW_TT + "7692230637360532767" },
    matches: [
      { title: "Hulk Hogan hears the greatest Hulk Hogan impression of all time.", youtube: "olOSega1t-k", promotion: "VoiceOfHulk", note: "YouTube appearance" }
    ]
  },
  {
    slug: "blaze-brown", name: "Blaze Brown", nickname: "Fear the Flame", category: "Singles",
    photo: "assets/roster/blaze-brown.jpg",
    bio: "From the depths of hell comes the devil's henchman. If you aren't intrigued when he comes to the ring you will be trying to figure out what is the connection between him, his skull and his Druid that accompany him.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 2, 2026)",
    stats: [], socials: [],
    merch: { type: "concept", image: "assets/merch/blaze-brown-tee.jpg", design: "assets/merch/blaze-brown-design.jpg", title: "Blaze Brown Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: Blaze Brown KCW Tron)" },
    intro: { youtube: "QkNiY2OdNRo", tiktok: KCW_TT + "7692229309993422111" },
    matches: [
      { title: "Angel The Icon (c) vs Blaze Brown — XUC TV Championship (Resurgence)", youtube: "0tTMHRD0L3g", promotion: "XUC Pro Wrestling" },
      { title: "Blaze Brown vs Orange Rush (West Warwick, RI)", youtube: "kQkm09ovvmY", promotion: "Indie" },
      { title: "Blaze Brown vs Oro", youtube: "G6UO0EMB09k", promotion: "Indie" },
      { title: "6-Man Tag: Mr. X Jr, Sgt. Stryker & Blaze Brown vs Low Life, Havoc & Sycho Nix", youtube: "ndtL9BYwaPM", promotion: "Indie" }
    ]
  },
  {
    slug: "twisted-jester", name: "The Twizsted Jester", nickname: "", category: "Singles",
    photo: "assets/roster/twisted-jester.jpg",
    bio: "He has brought a literal reign of terror all over the area. Nothing is certain around this crazy individual other than whoever he invites into his dark carnival isn't safe.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 1, 2026)",
    stats: [], socials: [],
    merch: { type: "concept", image: "assets/merch/twisted-jester-tee.jpg", design: "assets/merch/twisted-jester-design.jpg", title: "The Twizsted Jester Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: Twisted Jester KCW Tron)" },
    intro: { youtube: "OCi3BR3D2gE", tiktok: KCW_TT + "7691704469452639518" },
    matches: [
      { title: "\"Notorious\" Rambo Godfrey (c) vs Twisted Jester — SPW Heavyweight Championship Open Challenge", youtube: "FHegOujagds", promotion: "Showcase Pro Wrestling" },
      { title: "G.A. West \"Osirus\" vs Twisted Jester", youtube: "X1vn1aS6CqI", promotion: "Showcase Pro Wrestling", date: "May 6, 2026" },
      { title: "\"Journeyman\" Logan Machina vs Twisted Jester", youtube: "VjI3b6uDgoU", promotion: "Showcase Pro Wrestling", date: "May 2, 2026" },
      { title: "Jay Evans w/ Annabelle vs Twisted Jester", youtube: "SJzAstVknXE", promotion: "Showcase Pro Wrestling" }
    ]
  },
  {
    slug: "cletus", name: "Cletus", nickname: "The Bayou's Favorite Son", category: "Singles",
    photo: "assets/roster/cletus.jpg",
    bio: "This lovable hillbilly is making a name for himself all over the area. Drinking beer, fighting and getting paid sounds like a party to him. There's only one way to make the party even better: if his buddy Gunner joins up with him and we go to CAMO COUNTRY. And if you go get a delicious sandwich from D'Angelo's, be sure to tell them Cletus sent you.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Sept 30, 2026)",
    stats: [
      { label: "Hometown", value: "Warwick, Rhode Island", source: KCW_CAGEMATCH },
      { label: "Height / Weight", value: "6'2\" / 350 lbs", source: KCW_CAGEMATCH },
      { label: "Pro debut", value: "April 22, 2023", source: KCW_CAGEMATCH },
      { label: "Style", value: "Brawler, Powerhouse", source: KCW_CAGEMATCH },
      { label: "Signature moves", value: "The Everglades, Hook Line And Sinker", source: KCW_CAGEMATCH },
      { label: "Tag team", value: "Camo Country (with Gunner)", source: "KCW official bio" }
    ],
    socials: [
      { type: "instagram", url: "https://www.instagram.com/cletus_the_wrestler" },
      { type: "tiktok", url: "https://www.tiktok.com/@cletusthewrestler" },
      { type: "youtube", url: "https://www.youtube.com/@CletusTheWrestler" },
      { type: "x", url: "https://x.com/CletusWrestles" }
    ],
    merch: { type: "concept", image: "assets/merch/cletus-tee.jpg", design: "assets/merch/cletus-design.jpg", title: "Cletus Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: Cletus KCW Tron)" },
    intro: { youtube: "_n4nBcB9FWo", tiktok: KCW_TT + "7691430710262959391" },
    matches: [
      { title: "C.I.A vs Camo Country (#1 Contenders Match)", youtube: "JvaWkFFsNr4", promotion: "SNW" },
      { title: "Camo Country vs The Ultimate Powers (Jobz & Mullet Man)", youtube: "aoqKTpCErLE", promotion: "GMW", date: "May 19, 2024" },
      { title: "Cletus vs Elia Markopoulos", youtube: "e351JrXXI8E", promotion: "Top Rope Promotions", date: "Sep 8, 2023" },
      { title: "Cletus & Koosh Bandicoot vs The Neighborhood (Kid V & Mani Aries)", youtube: "yk8uoGh6AiU", promotion: "Top Rope Promotions", date: "Jun 2, 2023" }
    ]
  },
  {
    slug: "jordyn-grange", name: "Jordyn Grange", nickname: "Fight Mode", category: "Singles",
    photo: "assets/roster/jordyn-grange.jpg",
    bio: "This 2nd generation talent might have started his career in not the best way calling out Vertabreaker. What can be said about Jordyn is he's always up for a challenge and he doesn't give up.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Sept 30, 2026)",
    stats: [ { label: "Family", value: "2nd generation; brother of Cody Grange", source: "KCW official bios" } ],
    socials: [], partners: ["cody-grange"],
    merch: { type: "concept", image: "assets/merch/jordyn-grange-tee.jpg", design: "assets/merch/jordyn-grange-design.jpg", title: "Jordyn Grange Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: Jordyn Grange KCW Tron)" },
    intro: { youtube: "RjA4ANQq0Fc", tiktok: KCW_TT + "7691426158264454431" },
    matches: [
      { title: "\"HOLY SHIT!!\" — Chris Black hits a suicide dive through the middle ropes onto Jordyn Grange", url: "https://www.facebook.com/61593201761055/videos/3071223626572377/", facebook: true, thumb: "assets/video/fb-holy-shit-chris-black-jordyn-grange.jpg", promotion: "KCW", date: "Dec 7, 2026", kcw: true },
      { title: "KCW (10/18/2026) — The Primal Mafia vs Jordyn Grange & Chris Black", youtube: "j1RJGqU-XBg", promotion: "KCW", date: "Oct 18, 2026", kcw: true },
      { title: "The Rebellious Bajan Chris Black vs Jordyn Grange", youtube: "hu7It_XEh0w", promotion: "KCW", kcw: true },
      { title: "The Primal Conflict Mafia vs Bajan Ras & Jordyn Grange", youtube: "B-Uc7Sx2YDM", promotion: "KCW", kcw: true },
      { title: "Vertabreaker & Havok vs Dom Paretti & Jordyn Grange (TV Edit)", youtube: "JslPWMec9p4", promotion: "KCW", kcw: true },
      { title: "Jordyn Grange KCW Promo (TV Edit)", youtube: "UnA-4WjStPw", promotion: "KCW", kcw: true, note: "Promo" },
      { title: "Vertabreaker vs Jordyn Grange (Street Fight) — Ocean State Showdown", youtube: "LN9qw2mBeHc", promotion: "AWL", date: "Aug 16, 2026" },
      { title: "2 Out Of 3 Falls: Louis Cifero vs Jordyn Grange", youtube: "tNnw-r8o3aM", promotion: "Indie" },
      { title: "Cody Grange vs Jordyn Grange", youtube: "4B2qKVbfrBw", promotion: "Indie" }
    ]
  },
  {
    slug: "cody-grange", name: "Cody Grange", nickname: "", category: "Singles",
    photo: "assets/roster/cody-grange.jpg",
    bio: "This second generation wrestler wants to blaze his own trail and not make it on just his family name. That means doing it on his own without his brother by his side.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 5, 2026)",
    stats: [ { label: "Family", value: "2nd generation; brother of Jordyn Grange", source: "KCW official bios" } ],
    socials: [], partners: ["jordyn-grange"],
    merch: { type: "concept", image: "assets/merch/cody-grange-tee.jpg", design: "assets/merch/cody-grange-design.jpg", title: "Cody Grange Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: CODY GRANGE KCW Tron)" },
    intro: { youtube: "WeSbEvS57ic", tiktok: KCW_TT + "7693285737889893663" },
    matches: [
      { title: "Lumen vs Cody Grange", youtube: "UN7MzYo-LWc", promotion: "KCW", kcw: true },
      { title: "Knuckleheads vs Kevin Chase & Cody Grange", youtube: "P89erYRL6v0", promotion: "AWL" },
      { title: "Cody Grange vs Jordyn Grange", youtube: "4B2qKVbfrBw", promotion: "Indie" },
      { title: "The Grange Brothers Match", youtube: "kymxDeWwcjA", promotion: "Indie" },
      { title: "AWL Uncensored message from Tag Team Champion Cody Grange", youtube: "78IgpxblJRc", promotion: "AWL", note: "Promo" }
    ]
  },
  {
    slug: "chris-black", name: "Chris Black", nickname: "The Rebellious Bajan Ras", category: "Singles",
    photo: "assets/roster/chris-black.jpg",
    bio: "This youngster is going places and we are glad KCW is one of them. High flying and action packed is the best way to describe Chris Black. Be on the edge of your seat for his matches… 'cause he might end up in it from one of his dives.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Sept 28, 2026)",
    stats: [ { label: "Style", value: "High flyer", source: "KCW official bio" } ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/chris-black-tee.jpg", design: "assets/merch/chris-black-design.jpg", title: "Chris Black Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: Bajan Ras Chris Black KCW Tron)" },
    intro: { youtube: "Y8nlUjScX6w", tiktok: KCW_TT + "7690646385418407198" },
    matches: [
      { title: "\"HOLY SHIT!!\" — Chris Black hits a suicide dive through the middle ropes onto Jordyn Grange", url: "https://www.facebook.com/61593201761055/videos/3071223626572377/", facebook: true, thumb: "assets/video/fb-holy-shit-chris-black-jordyn-grange.jpg", promotion: "KCW", date: "Dec 7, 2026", kcw: true },
      { title: "Watch Out for the TRIPWIRE! | Sgt. Stryker vs. Chris Black (KCW short)", youtube: "KT9KGbNmlcU", promotion: "KCW", kcw: true },
      { title: "KCW (10/18/2026) — The Primal Mafia vs Jordyn Grange & Chris Black", youtube: "j1RJGqU-XBg", promotion: "KCW", date: "Oct 18, 2026", kcw: true },
      { title: "The Rebellious Bajan Chris Black vs Jordyn Grange", youtube: "hu7It_XEh0w", promotion: "KCW", kcw: true },
      { title: "The Primal Conflict Mafia vs Bajan Ras & Jordyn Grange", youtube: "B-Uc7Sx2YDM", promotion: "KCW", kcw: true },
      { title: "NQW WrestleversarY IV — Gree-D Bones vs Chris Black", youtube: "sWPsykVm1vk", promotion: "NQW", date: "Sep 5, 2026" },
      { title: "Chris Black vs C.I.A's Corey Briggs (SNW Vortex)", youtube: "o5PceD2Fjtw", promotion: "SNW" },
      { title: "Chris Black vs \"Dezirable\" Dez Marciano (SNW Vortex Ep. 5)", youtube: "sTf78t4aKAs", promotion: "SNW" },
      { title: "Ken Powers vs Chris Black (Ironcrown Rules Match)", youtube: "Svpdma_wbdA", promotion: "SNW" }
    ]
  },
  {
    slug: "sgt-stryker", name: "Sgt. Stryker", nickname: "It Has Begun", category: "Singles",
    photo: "assets/roster/sgt-stryker.jpg",
    bio: "Sgt. Stryker has been enlisted for almost 30 years in professional wrestling. He has spent most of his service in the hall of fame tag team Govament Issued with partner Low Life. He's on his own here in KCW but is a soldier ever really alone?",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Sept 28, 2026)",
    stats: [
      { label: "Experience", value: "Almost 30 years", source: "KCW official bio" },
      { label: "Hall of Fame", value: "Govament Issued (with Low Life)", source: "KCW official bio" },
      { label: "Military", value: "30+ years of service, U.S. Army", source: "KCW Instagram" }
    ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/sgt-stryker-tee.jpg", design: "assets/merch/sgt-stryker-design.jpg", title: "Sgt. Stryker Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: Sgt. Stryker KCW Tron)" },
    intro: { youtube: "8LRP6XyF_HY", tiktok: KCW_TT + "7690640811616259359" },
    matches: [
      { title: "Watch Out for the TRIPWIRE! | Sgt. Stryker vs. Chris Black (KCW short)", youtube: "KT9KGbNmlcU", promotion: "KCW", kcw: true },
      { title: "Danger Boy Alfredo & Wolverine vs Low Life & Sgt Stryker", youtube: "8xJG25ikYRo", promotion: "AWL" },
      { title: "6-Man Tag: Mr. X Jr, Sgt. Stryker & Blaze Brown vs Low Life, Havoc & Sycho Nix", youtube: "ndtL9BYwaPM", promotion: "Indie" },
      { title: "Low Life & Sgt. Stryker inducted into the Hall of Fame", youtube: "jB8EQkoHKic", promotion: "Hall of Fame", note: "Ceremony" }
    ]
  },
  {
    slug: "mighty-mac", name: "Mighty Mac", nickname: "TKO", category: "Singles",
    photo: "assets/roster/mighty-mac.jpg",
    bio: "After taking over the local boxing scene, what’s left for Mighty Mac?  Well he wants to dominate another ring. The wrestling ring. Wrestlers are inside how to combat his unique blend of hand to hand combat mixed with some grappling.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Oct 4, 2026)",
    stats: [ { label: "Billed from", value: "Knockout City Wrestling (per KCW Tron graphic)", source: "KCW YouTube" } ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/mighty-mac-tee.jpg", design: "assets/merch/mighty-mac-design.jpg", title: "Mighty Mac Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: Mighty Mac KCW Tron)" },
    intro: { youtube: "dtjJN62t6OQ", facebook: "https://www.facebook.com/reel/29072368455737398/" },
    matches: [
      { title: "The Last Sheikh Ahmed Jordan vs Mighty Mac (West Warwick, RI)", youtube: "b-Dl1YO9Pbc", promotion: "Indie" },
      { title: "MG Biah aka The Orange Rush vs Mighty Mac (VFW Post 4651, Cranston RI)", youtube: "Mv1Ye-_m9z4", promotion: "Indie" },
      { title: "The Ninja vs Mighty Mac — Nathanael's Birthday Bash", youtube: "JFwgt6p2eWw", promotion: "Indie", date: "May 25, 2025" }
    ]
  },
  {
    slug: "knuckle-heads", name: "The Knuckle Heads", nickname: "", category: "Tag Team",
    photo: "assets/roster/knuckle-heads.jpg",
    bio: "What do you get when you cross comedic hijinks with over 40 years of combined in ring action? A hall of fame tag team who if you fall for their antics you are going to be looking up at the lights as they get the 1,2,3…..pun intended.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Oct 4, 2026)",
    stats: [], socials: [],
    merch: { type: "concept", image: "assets/merch/knuckle-heads-tee.jpg", design: "assets/merch/knuckle-heads-design.jpg", title: "The Knuckle Heads Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: The Knuckle Heads KCW Tron)" },
    intro: { youtube: "zVLMXmvqG4c", facebook: "https://www.facebook.com/reel/1683089729902433/" },
    matches: [
      { title: "Knuckleheads vs Kevin Chase & Cody Grange", youtube: "P89erYRL6v0", promotion: "AWL" },
      { title: "The Knuckleheads vs The Ninja & Dragonfly", youtube: "LBWdaaqkkT8", promotion: "Official Wrestling Museum" }
    ]
  },
  {
    slug: "lumen", name: "Lumen", nickname: "", category: "Singles",
    photo: "assets/roster/lumen.jpg",
    bio: "He stands up for what is right. He's witty and grounded. Don't let that fool you. Don't take his kindness for weakness.",
    bioSource: "KCW TikTok/Instagram 'Introducing the KCW Roster' (Nov 16, 2026)",
    stats: [],
    socials: [
      { type: "instagram", url: "https://www.instagram.com/lumenofprowrestling/" }
    ],
    merch: { type: "concept", image: "assets/merch/lumen-concept.webp", design: "assets/merch/lumen-design.jpg", title: "Lumen concept tee", kind: "intro-card", source: "Official KCW intro title card (TikTok: Introducing the KCW Roster — Lumen). No YouTube Tron upload found." },
    intro: { tiktok: KCW_TT + "7708953093622254878" },
    matches: [
      { title: "Lumen vs Cody Grange", youtube: "UN7MzYo-LWc", promotion: "KCW", kcw: true },
      { title: "Lumen vs Jekyll Sky", youtube: "q8hdTKAKos4", promotion: "AWL" },
      { title: "Lumen vs \"Bionic\" Dan Bidondi — Saturday Night Showcase", youtube: "pg5Y5FPHqII", promotion: "Showcase Pro Wrestling", date: "Sep 7, 2024" },
      { title: "Buck Nasty vs Lumen", youtube: "cPTMlT9bRUE", promotion: "Showcase Pro Wrestling", date: "Jul 20, 2024" }
    ]
  },
  {
    slug: "jason-chaos", name: "Jason Chaos", nickname: "", category: "Singles",
    photo: "assets/roster/jason-chaos.jpg",
    bio: "He is a triple crown champion. One of the unsung legends of the area. He's silent but violent. If you are in the ring with him beware… he may kick your head off.",
    bioSource: "KCW TikTok/Instagram 'Introducing the KCW Roster' (Oct 27, 2026)",
    stats: [ { label: "Accolades", value: "Triple Crown Champion", source: "KCW official bio" } ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/jason-chaos-concept.webp", design: "assets/merch/jason-chaos-design.jpg", title: "Jason Chaos concept tee", kind: "intro-card", source: "Official KCW intro title card (TikTok: Introducing the KCW Roster — Jason Chaos). No YouTube Tron upload found." },
    intro: { tiktok: KCW_TT + "7701456278505278751" },
    matches: []
  },
  {
    slug: "ahmed-jordan", name: "Ahmed Jordan", nickname: "The Last Sheikh", category: "Singles",
    photo: "assets/roster/ahmed-jordan.jpg",
    bio: "He is a former heavyweight champion and a hall of famer. He is the last sheikh of professional wrestling. He still wants to show he has a lot left in the tank and is looking for a fresh start.",
    bioSource: "KCW TikTok/Instagram 'Introducing the KCW Roster' (Oct 22, 2026)",
    stats: [ { label: "Accolades", value: "Former Heavyweight Champion, Hall of Famer", source: "KCW official bio" } ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/ahmed-jordan-concept.webp", design: "assets/merch/ahmed-jordan-design.jpg", title: "Ahmed Jordan concept tee", kind: "intro-card", source: "Official KCW intro title card (TikTok: Introducing the KCW Roster — Ahmed Jordan). No YouTube Tron upload found." },
    intro: { tiktok: KCW_TT + "7699610574841253151" },
    matches: [
      { title: "NQW Freakin Frenzy — Havoc vs Sheik Ahmed Jordan", youtube: "GjfRE63RnSE", promotion: "NQW", date: "Apr 26, 2026" },
      { title: "The Last Sheikh Ahmed Jordan vs Mighty Mac (West Warwick, RI)", youtube: "b-Dl1YO9Pbc", promotion: "Indie" },
      { title: "The Last Sheikh Ahmed Jordan vs Johnny Rivera (Chad Brown Block Party, Providence RI)", youtube: "MEWr80EvsoE", promotion: "Indie" },
      { title: "The Last Sheikh Ahmed Jordan vs Johnny Rivera (VFW Post 4651, Cranston RI)", youtube: "yvNg-LsHI-E", promotion: "Indie" },
      { title: "Ahmed Jordan vs Johnny Rivera (Seekonk, MA)", youtube: "eY5RpWRdfQg", promotion: "Indie" }
    ]
  },
  {
    slug: "rob-roberts", name: "Rob Roberts", nickname: "", category: "Singles",
    photo: "assets/roster/rob-roberts.jpg",
    bio: "Unhinged is a polite way to describe Rob. He has been away for a stretch of time and now he is back. He has given Commissioner Lowe his promise that he will be on his \"best behavior\".",
    bioSource: "KCW TikTok/Instagram 'Introducing the KCW Roster' (Oct 22, 2026)",
    stats: [], socials: [],
    merch: { type: "concept", image: "assets/merch/rob-roberts-concept.webp", design: "assets/merch/rob-roberts-design.jpg", title: "Rob Roberts concept tee", kind: "intro-card", source: "Official KCW intro title card (TikTok: Introducing the KCW Roster — Rob Roberts). No YouTube Tron upload found." },
    intro: { tiktok: KCW_TT + "7699610030319865118" },
    matches: [
      { title: "NQW Trail To The Title Finals — Rob Roberts vs Brian Sire", youtube: "jOAIbtf0YlM", promotion: "NQW", date: "Aug 28, 2022" },
      { title: "Versace Stoner vs Rob Roberts (New Year's Eve special)", youtube: "zYdCCrjiWdg", promotion: "XUC" },
      { title: "Rob Roberts vs Vertebreaker", youtube: "sAPs0AkQP-I", promotion: "TRP Pro Wrestling" },
      { title: "Vertabreaker vs Rob Roberts", youtube: "sucJ0kBxitk", promotion: "YPW", date: "Dec 19, 1999" },
      { title: "Vertabreaker vs Tommy Morton vs Rob Roberts", youtube: "boW1JHwCaqk", promotion: "YPW", date: "Dec 31, 1999" }
    ]
  },
  {
    slug: "dom-paretti", name: "Dom Paretti", nickname: "The Pariah", category: "Singles",
    photo: "assets/roster/dom-paretti.jpg",
    bio: "Everyone needs to watch out or be choked out. Dom Paretti is a maniac, a loose cannon and nobody can predict what he is going to do. Hence \"The Pariah\" tag.",
    bioSource: "KCW TikTok/Instagram 'Introducing the KCW Roster' (Oct 21, 2026)",
    stats: [], socials: [],
    merch: { type: "concept", image: "assets/merch/dom-paretti-concept.webp", design: "assets/merch/dom-paretti-design.jpg", title: "Dom Paretti concept tee", kind: "intro-card", source: "Official KCW intro title card (TikTok: Introducing the KCW Roster — Dom Paretti). No YouTube Tron upload found." },
    intro: { tiktok: KCW_TT + "7699233981476228382" },
    matches: [
      { title: "Vertabreaker & Havok vs Dom Paretti & Jordyn Grange (TV Edit)", youtube: "JslPWMec9p4", promotion: "KCW", kcw: true },
      { title: "One Man Riot vs Dom Paretti", youtube: "oTXqYyy9KB0", promotion: "AWL", date: "Jun 28, 2026" },
      { title: "NQW Fall River Rumble — Brian Sire vs Dom Paretti", youtube: "YI4jfu8Iymc", promotion: "NQW", date: "Jan 31, 2026" },
      { title: "NQW WrestleversarY — N.E. OpenWeight Championship: GC Knight vs Dom Paretti", youtube: "C_m-a91FRP8", promotion: "NQW", date: "Aug 27, 2023" },
      { title: "NQW Destined 4 Greatness — N.E. OpenWeight Finals: Dom Paretti vs Yoo.S.A.F.13", youtube: "h2Rc75ddRNo", promotion: "NQW", date: "Mar 18, 2023" },
      { title: "Chaska Nayati vs \"The Pariah\" Dom Paretti", youtube: "dj57SA6bFqc", promotion: "XUC" }
    ]
  },
  {
    slug: "alfredo", name: "Alfredo", nickname: "Dangerboy", category: "Singles",
    photo: "assets/roster/alfredo.jpg",
    bio: "When you think of New England wrestling, few names immediately come to mind. Alfredo is on that Mount Rushmore of New England wrestling royalty. KCW is honored to have this local legend be a part of the colony.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 19, 2026)",
    stats: [], socials: [], partners: ["wolverine"],
    merch: { type: "concept", image: "assets/merch/alfredo-concept.webp", design: "assets/merch/alfredo-design.jpg", title: "Alfredo concept tee", kind: "intro-card", source: "Official KCW intro title card (TikTok: Introducing the KCW Roster — Alfredo). No YouTube Tron upload found." },
    intro: { tiktok: KCW_TT + "7698529598920756511" },
    matches: [
      { title: "Danger Boy Alfredo & Wolverine vs Low Life & Sgt Stryker", youtube: "8xJG25ikYRo", promotion: "AWL" },
      { title: "RWA Consequences of Greatness — Wolverine & \"Danger Boy\" Alfredo vs Dante & \"Iceberg\" Sonny D", youtube: "BXcmfvRd3Ek", promotion: "RWA" },
      { title: "OFF THE ROPES #28 (\"Danger Boy\" Alfredo)", youtube: "aK7MhaEoPA4", promotion: "The Official Wrestling Museum", note: "Interview" },
      { title: "\"Danger Boy\" Alfredo — All Axxess Podcast #33", youtube: "2axFTSrp7SU", promotion: "All Axxess", note: "Interview" }
    ]
  },
  {
    slug: "steve-michaels", name: "Steve Michaels", nickname: "The Brutal Bear", category: "Singles",
    photo: "assets/roster/steve-michaels.jpg",
    bio: "You may have seen him on POWERSLAP. You may have seen him in Chicago or Hawaii. KCW is happy to announce that you will see Steve Michaels, the giant of a man with hands like bear paws, for special limited dates.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 13, 2026)",
    stats: [
      { label: "Hometown", value: "Chicago, Illinois", source: KCW_CAGEMATCH },
      { label: "Height / Weight", value: "6'6\" / 374 lbs", source: KCW_CAGEMATCH },
      { label: "Finisher", value: "The Chicago Bear Hug", source: KCW_CAGEMATCH },
      { label: "Trained at", value: "Team 3D Academy (Bubba Ray & D-Von Dudley)", source: KCW_CAGEMATCH },
      { label: "KCW status", value: "Special limited dates", source: "KCW official bio" }
    ],
    socials: [
      { type: "instagram", url: "https://instagram.com/ChicagoBearHug" },
      { type: "facebook", url: "https://www.facebook.com/ChicagoBearHug" },
      { type: "x", url: "https://x.com/ChicagoBearHug" }
    ],
    merch: { type: "concept", image: "assets/merch/steve-michaels-concept.webp", design: "assets/merch/steve-michaels-design.jpg", title: "Steve Michaels concept tee", kind: "intro-card", store: { label: "Steve Michaels on Pro Wrestling Tees", url: "https://www.prowrestlingtees.com/wrestler-t-shirts/chicagobearhug.html", source: "His official merchandise page on Pro Wrestling Tees, which he lists in his X bio" }, source: "Official KCW intro title card (TikTok: Introducing the KCW Roster — Steve Michaels). No YouTube Tron upload found." },
    intro: { tiktok: KCW_TT + "7696081843883379998" },
    matches: [
      { title: "Steve Michaels vs Chris L.O.G.A.N. — BCW Heavyweight Championship", youtube: "F6AZ9D-Nii0", promotion: "BCW" },
      { title: "RPW Spring Break 2026 — FANTASIA vs Steve Michaels (w/ Damien Saint)", youtube: "N9UIvOVBg2E", promotion: "Rocket Pro Wrestling", date: "2026" },
      { title: "\"Chicago Bearhug\" Steve Michaels vs \"Wild Heart\" Auron West", youtube: "s1F9CEmv1vM", promotion: "907 Pro Wrestling", date: "Sep 9, 2023" },
      { title: "Chicago Bear Hug Steve Michaels vs Kory Oliver", youtube: "Dje-srR6Zxg", promotion: "UCE Wrestling" }
    ]
  },
  {
    slug: "john-lowe", name: "John Lowe", nickname: "The Commissioner", category: "Officials",
    photo: "assets/roster/john-lowe.jpg",
    bio: "He’s the commissioner and he has vowed to be fair and just. He won’t let shenanigans rule. He wants to make sure everyone feels the buzz!!!",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 4, 2026)",
    stats: [ { label: "Role", value: "KCW Commissioner", source: "KCW socials" } ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/john-lowe-concept.webp", design: "assets/merch/john-lowe-design.jpg", title: "John Lowe concept tee", kind: "intro-card", source: "Official KCW intro graphic (The Commissioner John Lowe — Get Ready for the Swarm). No YouTube Tron upload found." },
    intro: { youtube: "JSQBlBtw4SU", tiktok: KCW_TT + "7702264786632887582", facebook: "https://www.facebook.com/reel/1890208655478455/", label: "Get Ready for the Swarm!" },
    matches: [
      { title: "Happy Halloween from the Hive! Commissioner John Lowe's Halloween message", url: KCW_TT + "7702986834443259167", promotion: "KCW", date: "Oct 31, 2026", note: "TikTok", kcw: true }
    ]
  },
  {
    slug: "tony-jones", name: "Tony Jones", nickname: "KCW Commentator", category: "Announce Team",
    photo: "assets/roster/tony-jones.jpg",
    bio: "It's the big man himself. The voice of New England independent wrestling and local radio. Always wanting to help promote local and small business. You will hear his voice calling the action on every episode of Sunday Night SWARM.",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 8, 2026)",
    stats: [ { label: "Role", value: "Play-by-play, Sunday Night SWARM", source: "KCW official bio" } ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/tony-jones-tee.jpg", design: "assets/merch/tony-jones-design.jpg", title: "Tony Jones Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: Tony Jones KCW Tron)" },
    intro: { youtube: "tCguysuN6EU", tiktok: KCW_TT + "7694320693890108702" },
    matches: []
  },
  {
    slug: "jay-roch", name: "Jay Roch", nickname: "KCW Announcer", category: "Announce Team",
    photo: "assets/roster/jay-roch.jpg",
    bio: "A new voice has emerged on the scene. He's a second generation talent born into a wrestling family and has decided to cut his teeth announcing for KCW. He is sure to make sure you feel the buzz!",
    bioSource: "KCW TikTok 'Introducing the KCW Roster' (Oct 13, 2026)",
    stats: [ { label: "Role", value: "Ring announcer", source: "KCW official bio" } ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/jay-roch-tee.jpg", design: "assets/merch/jay-roch-design.jpg", title: "Jay Roch Tron concept tee", kind: "tron", source: "Official KCW Tron title card (YouTube: JAY ROCH KCW Torn)" },
    intro: { youtube: "DojPiK33C1s", tiktok: KCW_TT + "7696319449346903326" },
    matches: []
  },
  {
    slug: "zhukov", name: "Zhukov", nickname: "The Russian Minimal", category: "Singles",
    photo: "assets/roster/zhukov.jpg",
    bio: "He hails from mother Russia. He will break you. He might be a bad guy but that doesn’t mean he is a…bad   guy.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Oct 28, 2026)",
    stats: [
      { label: "Hails from", value: "Mother Russia", source: "KCW official bio" }
    ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/zhukov-concept.webp", design: "assets/roster/zhukov.jpg", title: "Zhukov concept tee", kind: "intro-card", source: "Official KCW intro title card (Facebook reel: Introducing the KCW Roster — Zhukov). No YouTube Tron upload found." },
    intro: { facebook: "https://www.facebook.com/reel/1016706571447138/" },
    matches: []
  },
  {
    slug: "dos-locos", name: "Dos Locos", nickname: "Oro & El Loko", category: "Tag Team",
    photo: "assets/roster/dos-locos.jpg",
    bio: "They are from south of the border. How did they get here…who knows. What are they doing here…nobody knows. Are they even supposed to be here…they don’t know. Regardless they are here and they are a thorn in anyone and everyone’s side.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Oct 29, 2026)",
    stats: [
      { label: "Team", value: "Oro & El Loko", source: "KCW official intro graphic" },
      { label: "Hails from", value: "South of the border", source: "KCW official bio" }
    ],
    socials: [],
    merch: {
      type: "shop", brand: "DOS LOCOS",
      shopName: "Dos Locos Merch on the Pro Wrestling Merch Spreadshop",
      shopUrl: "https://prowrestlingmerch.myspreadshop.com/dos+locos-A633700dda89eef3ce3a83deb",
      source: "Official Dos Locos merch on the Pro Wrestling Merch Spreadshop, prowrestlingmerch.myspreadshop.com (product names, prices and photos)",
      blurb: "Gear up with the official Dos Locos collection: tees, hoodies, sweatshirts, kids' sizes, a cap and a mug, plus the EL LOKO designs.",
      products: [
        { id: "mens-tshirt", name: "Men's T-Shirt", price: 23.49, url: "https://prowrestlingmerch.myspreadshop.com/dos+locos-A633700dda89eef3ce3a83deb?productType=210&sellable=rAb2rLjoVaU97yx49zxr-210-7&appearance=259", image: "assets/merch/dos-locos/dos-locos-mens-tshirt.webp", alt: "DOS LOCOS Men's T-Shirt, official Dos Locos merch", line: "DOS LOCOS design." },
        { id: "womens-tshirt", name: "Women's T-Shirt", price: 23.49, url: "https://prowrestlingmerch.myspreadshop.com/dos+locos-A633700dda89eef3ce3a83deb?productType=347&sellable=rAb2rLjoVaU97yx49zxr-347-8&appearance=1", image: "assets/merch/dos-locos/dos-locos-womens-tshirt.webp", alt: "DOS LOCOS Women's T-Shirt, official Dos Locos merch", line: "DOS LOCOS design." },
        { id: "mens-hoodie", name: "Men's Hoodie", price: 41.49, url: "https://prowrestlingmerch.myspreadshop.com/dos+locos-A633700dda89eef3ce3a83deb?productType=111&sellable=rAb2rLjoVaU97yx49zxr-111-22&appearance=22", image: "assets/merch/dos-locos/dos-locos-mens-hoodie.webp", alt: "DOS LOCOS Men's Hoodie, official Dos Locos merch", line: "DOS LOCOS design." },
        { id: "womens-hoodie", name: "Women's Hoodie", price: 41.49, url: "https://prowrestlingmerch.myspreadshop.com/dos+locos-A633700dda89eef3ce3a83deb?productType=405&sellable=rAb2rLjoVaU97yx49zxr-405-23&appearance=129", image: "assets/merch/dos-locos/dos-locos-womens-hoodie.webp", alt: "DOS LOCOS Women's Hoodie, official Dos Locos merch", line: "DOS LOCOS design." },
        { id: "mens-sweatshirt", name: "Men's Sweatshirt", price: 37.99, url: "https://prowrestlingmerch.myspreadshop.com/dos+locos-A633700dda89eef3ce3a83deb?productType=512&sellable=rAb2rLjoVaU97yx49zxr-512-27&appearance=1", image: "assets/merch/dos-locos/dos-locos-mens-sweatshirt.webp", alt: "DOS LOCOS Men's Sweatshirt, official Dos Locos merch", line: "DOS LOCOS design." },
        { id: "kids-tshirt", name: "Kids' T-Shirt", price: 20.49, url: "https://prowrestlingmerch.myspreadshop.com/dos+locos-A633700dda89eef3ce3a83deb?productType=48&sellable=rAb2rLjoVaU97yx49zxr-48-9&appearance=1", image: "assets/merch/dos-locos/dos-locos-kids-tshirt.webp", alt: "DOS LOCOS Kids' T-Shirt, official Dos Locos merch", line: "DOS LOCOS design." },
        { id: "cap", name: "Flat-Bill Trucker Cap", price: 19.99, url: "https://prowrestlingmerch.myspreadshop.com/dos+locos-A633700dda89eef3ce3a83deb?productType=1040&sellable=rAb2rLjoVaU97yx49zxr-1040-34&appearance=70", image: "assets/merch/dos-locos/dos-locos-cap.webp", alt: "DOS LOCOS Flat-Bill Trucker Cap, official Dos Locos merch", line: "DOS LOCOS design." },
        { id: "contrast-mug", name: "Contrast Coffee Mug", price: 17.49, url: "https://prowrestlingmerch.myspreadshop.com/dos+locos-A633700dda89eef3ce3a83deb?productType=268&sellable=rAb2rLjoVaU97yx49zxr-268-32&appearance=544", image: "assets/merch/dos-locos/dos-locos-contrast-mug.webp", alt: "DOS LOCOS Contrast Coffee Mug, official Dos Locos merch", line: "DOS LOCOS design." },
        { id: "el-loko-mens-tshirt", name: "Men's T-Shirt", price: 23.49, brand: "EL LOKO", url: "https://prowrestlingmerch.myspreadshop.com/el+loko-A6272aca4793d9840891cb95e?productType=210&sellable=vrOrR1AN7XhbMOjwZVdG-210-7&appearance=2", image: "assets/merch/dos-locos/el-loko-mens-tshirt.webp", alt: "EL LOKO Men's T-Shirt, official Dos Locos merch", line: "EL LOKO design." },
        { id: "el-loko-womens-tshirt", name: "Women's T-Shirt", price: 23.49, brand: "EL LOKO", url: "https://prowrestlingmerch.myspreadshop.com/el+loko-A6272aca4793d9840891cb95e?productType=347&sellable=vrOrR1AN7XhbMOjwZVdG-347-8&appearance=2", image: "assets/merch/dos-locos/el-loko-womens-tshirt.webp", alt: "EL LOKO Women's T-Shirt, official Dos Locos merch", line: "EL LOKO design." },
        { id: "el-loko-mens-hoodie", name: "Men's Hoodie", price: 41.49, brand: "EL LOKO", url: "https://prowrestlingmerch.myspreadshop.com/el+loko-A6272aca4793d9840891cb95e?productType=111&sellable=vrOrR1AN7XhbMOjwZVdG-111-22&appearance=2", image: "assets/merch/dos-locos/el-loko-mens-hoodie.webp", alt: "EL LOKO Men's Hoodie, official Dos Locos merch", line: "EL LOKO design." },
        { id: "el-loko-womens-hoodie", name: "Women's Hoodie", price: 41.49, brand: "EL LOKO", url: "https://prowrestlingmerch.myspreadshop.com/el+loko-A6272aca4793d9840891cb95e?productType=405&sellable=vrOrR1AN7XhbMOjwZVdG-405-23&appearance=2", image: "assets/merch/dos-locos/el-loko-womens-hoodie.webp", alt: "EL LOKO Women's Hoodie, official Dos Locos merch", line: "EL LOKO design." },
        { id: "el-loko-mens-sweatshirt", name: "Men's Sweatshirt", price: 37.99, brand: "EL LOKO", url: "https://prowrestlingmerch.myspreadshop.com/el+loko-A6272aca4793d9840891cb95e?productType=512&sellable=vrOrR1AN7XhbMOjwZVdG-512-26&appearance=2", image: "assets/merch/dos-locos/el-loko-mens-sweatshirt.webp", alt: "EL LOKO Men's Sweatshirt, official Dos Locos merch", line: "EL LOKO design." },
        { id: "el-loko-kids-tshirt", name: "Kids' T-Shirt", price: 20.49, brand: "EL LOKO", url: "https://prowrestlingmerch.myspreadshop.com/el+loko-A6272aca4793d9840891cb95e?productType=48&sellable=vrOrR1AN7XhbMOjwZVdG-48-9&appearance=2", image: "assets/merch/dos-locos/el-loko-kids-tshirt.webp", alt: "EL LOKO Kids' T-Shirt, official Dos Locos merch", line: "EL LOKO design." },
        { id: "el-loko-kids-hoodie", name: "Kids' Hoodie", price: 38.99, brand: "EL LOKO", url: "https://prowrestlingmerch.myspreadshop.com/el+loko-A6272aca4793d9840891cb95e?productType=499&sellable=vrOrR1AN7XhbMOjwZVdG-499-24&appearance=2", image: "assets/merch/dos-locos/el-loko-kids-hoodie.webp", alt: "EL LOKO Kids' Hoodie, official Dos Locos merch", line: "EL LOKO design." },
        { id: "el-loko-kids-sweatshirt", name: "Kids' Sweatshirt", price: 35.99, brand: "EL LOKO", url: "https://prowrestlingmerch.myspreadshop.com/el+loko-A6272aca4793d9840891cb95e?productType=1354&sellable=vrOrR1AN7XhbMOjwZVdG-1354-20&appearance=2", image: "assets/merch/dos-locos/el-loko-kids-sweatshirt.webp", alt: "EL LOKO Kids' Sweatshirt, official Dos Locos merch", line: "EL LOKO design." },
        { id: "el-loko-mug", name: "Black Mug", price: 17.99, brand: "EL LOKO", url: "https://prowrestlingmerch.myspreadshop.com/el+loko-A6272aca4793d9840891cb95e?productType=949&sellable=vrOrR1AN7XhbMOjwZVdG-949-32&appearance=2", image: "assets/merch/dos-locos/el-loko-mug.webp", alt: "EL LOKO Black Mug, official Dos Locos merch", line: "EL LOKO design." },
        { id: "el-loko-cap", name: "Flat-Bill Trucker Cap", price: 19.99, brand: "EL LOKO", url: "https://prowrestlingmerch.myspreadshop.com/el+loko-A6272aca4793d9840891cb95e?productType=1040&sellable=vrOrR1AN7XhbMOjwZVdG-1040-34&appearance=14", image: "assets/merch/dos-locos/el-loko-cap.webp", alt: "EL LOKO Flat-Bill Trucker Cap, official Dos Locos merch", line: "EL LOKO design." }
      ]
    },
    intro: { facebook: "https://www.facebook.com/reel/940854838888124/" },
    matches: []
  },
  {
    slug: "mr-x-jr", name: "Mr. X Jr.", nickname: "The Legacy Lives On", category: "Singles",
    photo: "assets/roster/mr-x-jr.jpg",
    bio: "The son in law of the original Mr. X. He has vowed to honor the legacy of his father in law. He wrestles with great pride and honor and will sunset flip his way into your heart.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Oct 30, 2026)",
    stats: [
      { label: "Family", value: "Son-in-law of the original Mr. X", source: "KCW official bio" }
    ],
    socials: [],
    merch: {
      type: "shop", brand: "MR. X JR",
      shopName: "Mr. X Jr. Merch on the Pro Wrestling Merch Spreadshop",
      shopUrl: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+new+design-A62764a96793d9840898cc6e3",
      source: "Official Mr. X Jr. merch on the Pro Wrestling Merch Spreadshop, prowrestlingmerch.myspreadshop.com (product names, prices and photos)",
      blurb: "Gear up with the official Mr. X Jr. collection: tees, hoodies, sweatshirts, kids' sizes, a cap and a mug. The legacy lives on.",
      products: [
        { id: "mens-tshirt", name: "Men's T-Shirt", price: 23.49, url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+new+design-A62764a96793d9840898cc6e3?productType=210&sellable=8yEMXeZb9pU7MelLVqa7-210-7&appearance=2", image: "assets/merch/mr-x-jr/mr-x-jr-new-design-mens-tshirt.webp", alt: "MR. X JR New Design Men's T-Shirt, official Mr. X Jr. merch", line: "MR. X JR New Design design." },
        { id: "womens-tshirt", name: "Women's T-Shirt", price: 23.49, url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+new+design-A62764a96793d9840898cc6e3?productType=347&sellable=8yEMXeZb9pU7MelLVqa7-347-8&appearance=2", image: "assets/merch/mr-x-jr/mr-x-jr-new-design-womens-tshirt.webp", alt: "MR. X JR New Design Women's T-Shirt, official Mr. X Jr. merch", line: "MR. X JR New Design design." },
        { id: "mens-hoodie", name: "Men's Hoodie", price: 41.49, url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+new+design-A62764a96793d9840898cc6e3?productType=111&sellable=8yEMXeZb9pU7MelLVqa7-111-22&appearance=2", image: "assets/merch/mr-x-jr/mr-x-jr-new-design-mens-hoodie.webp", alt: "MR. X JR New Design Men's Hoodie, official Mr. X Jr. merch", line: "MR. X JR New Design design." },
        { id: "womens-hoodie", name: "Women's Hoodie", price: 41.49, url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+new+design-A62764a96793d9840898cc6e3?productType=405&sellable=8yEMXeZb9pU7MelLVqa7-405-23&appearance=2", image: "assets/merch/mr-x-jr/mr-x-jr-new-design-womens-hoodie.webp", alt: "MR. X JR New Design Women's Hoodie, official Mr. X Jr. merch", line: "MR. X JR New Design design." },
        { id: "mens-sweatshirt", name: "Men's Sweatshirt", price: 37.99, url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+new+design-A62764a96793d9840898cc6e3?productType=512&sellable=8yEMXeZb9pU7MelLVqa7-512-26&appearance=2", image: "assets/merch/mr-x-jr/mr-x-jr-new-design-mens-sweatshirt.webp", alt: "MR. X JR New Design Men's Sweatshirt, official Mr. X Jr. merch", line: "MR. X JR New Design design." },
        { id: "kids-tshirt", name: "Kids' T-Shirt", price: 20.49, url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+new+design-A62764a96793d9840898cc6e3?productType=48&sellable=8yEMXeZb9pU7MelLVqa7-48-9&appearance=2", image: "assets/merch/mr-x-jr/mr-x-jr-new-design-kids-tshirt.webp", alt: "MR. X JR New Design Kids' T-Shirt, official Mr. X Jr. merch", line: "MR. X JR New Design design." },
        { id: "kids-hoodie", name: "Kids' Hoodie", price: 38.99, url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+new+design-A62764a96793d9840898cc6e3?productType=499&sellable=8yEMXeZb9pU7MelLVqa7-499-24&appearance=2", image: "assets/merch/mr-x-jr/mr-x-jr-new-design-kids-hoodie.webp", alt: "MR. X JR New Design Kids' Hoodie, official Mr. X Jr. merch", line: "MR. X JR New Design design." },
        { id: "kids-sweatshirt", name: "Kids' Sweatshirt", price: 35.99, url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+new+design-A62764a96793d9840898cc6e3?productType=1354&sellable=8yEMXeZb9pU7MelLVqa7-1354-20&appearance=2", image: "assets/merch/mr-x-jr/mr-x-jr-new-design-kids-sweatshirt.webp", alt: "MR. X JR New Design Kids' Sweatshirt, official Mr. X Jr. merch", line: "MR. X JR New Design design." },
        { id: "mug", name: "Black Mug", price: 17.99, url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+new+design-A62764a96793d9840898cc6e3?productType=949&sellable=8yEMXeZb9pU7MelLVqa7-949-32&appearance=2", image: "assets/merch/mr-x-jr/mr-x-jr-new-design-mug.webp", alt: "MR. X JR New Design Black Mug, official Mr. X Jr. merch", line: "MR. X JR New Design design." },
        { id: "cap", name: "Flat-Bill Trucker Cap", price: 19.99, url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+new+design-A62764a96793d9840898cc6e3?productType=1040&sellable=8yEMXeZb9pU7MelLVqa7-1040-34&appearance=14", image: "assets/merch/mr-x-jr/mr-x-jr-new-design-cap.webp", alt: "MR. X JR New Design Flat-Bill Trucker Cap, official Mr. X Jr. merch", line: "MR. X JR New Design design." },
        { id: "mr-x-jr-design-mens-tshirt", name: "Men's T-Shirt", price: 23.49, brand: "MR. X JR Design", url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+design-A627287eae17d996c481c6c10?productType=210&sellable=5aEar745E7s49Z43pjLV-210-7&appearance=1", image: "assets/merch/mr-x-jr/mr-x-jr-design-mens-tshirt.webp", alt: "MR. X JR Design Men's T-Shirt, official Mr. X Jr. merch", line: "MR. X JR Design design." },
        { id: "mr-x-jr-design-mens-hoodie", name: "Men's Hoodie", price: 41.49, brand: "MR. X JR Design", url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+design-A627287eae17d996c481c6c10?productType=111&sellable=5aEar745E7s49Z43pjLV-111-22&appearance=697", image: "assets/merch/mr-x-jr/mr-x-jr-design-mens-hoodie.webp", alt: "MR. X JR Design Men's Hoodie, official Mr. X Jr. merch", line: "MR. X JR Design design." },
        { id: "mr-x-jr-keeping-family-tradition-mens-tshirt", name: "Men's T-Shirt", price: 28.99, brand: "MR. X JR Keeping Family Tradition", url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+design+keeping+family+tradition-A628cb5869a9cc808d81270e9?productType=210&sellable=5aELqqgL5DI5d0EMLjdG-210-7&appearance=95", image: "assets/merch/mr-x-jr/mr-x-jr-keeping-family-tradition-mens-tshirt.webp", alt: "MR. X JR Keeping Family Tradition Men's T-Shirt, official Mr. X Jr. merch", line: "MR. X JR Keeping Family Tradition design." },
        { id: "mr-x-jr-keeping-family-tradition-mens-hoodie", name: "Men's Hoodie", price: 46.99, brand: "MR. X JR Keeping Family Tradition", url: "https://prowrestlingmerch.myspreadshop.com/mr+x+jr+design+keeping+family+tradition-A628cb5869a9cc808d81270e9?productType=111&sellable=5aELqqgL5DI5d0EMLjdG-111-22&appearance=17", image: "assets/merch/mr-x-jr/mr-x-jr-keeping-family-tradition-mens-hoodie.webp", alt: "MR. X JR Keeping Family Tradition Men's Hoodie, official Mr. X Jr. merch", line: "MR. X JR Keeping Family Tradition design." }
      ]
    },
    intro: { facebook: "https://www.facebook.com/reel/1177445448545138/" },
    matches: [
      { title: "6-Man Tag: Mr. X Jr, Sgt. Stryker & Blaze Brown vs Low Life, Havoc & Sycho Nix", youtube: "ndtL9BYwaPM", promotion: "Indie" }
    ]
  },
  {
    slug: "mr-pickles", name: "Mr. Pickles", nickname: "", category: "Singles",
    photo: "assets/roster/mr-pickles.jpg",
    bio: "THIS CLOWN IS NOT HERE FOR YOUR ENTERTAINMENT. HE IS HERE FOR HIS. WHAT DOES HE FIND FUNNY…TERROR, FEAR, CHAOS, SENDING SHIVERS DOWN YOUR SPINE AS WELL AS A CRACK FROM A BASEBALL BAT. BEWARE THE DARK LOTUS.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 16, 2026)",
    stats: [],
    socials: [],
    merch: { type: "concept", image: "assets/merch/mr-pickles-concept.webp", design: "assets/roster/mr-pickles.jpg", title: "Mr. Pickles concept tee", kind: "intro-card", source: "Official KCW intro title card (Facebook reel: Introducing the KCW Roster — Mr. Pickles). No YouTube Tron upload found." },
    intro: { facebook: "https://www.facebook.com/reel/2079226496070900/" },
    matches: []
  },
  {
    slug: "fly-guy", name: "Fly Guy", nickname: "", category: "Singles",
    photo: "assets/roster/fly-guy.jpg",
    bio: "He’s athletic and fun to watch. He may just be starting out but has given others a run for their money…that he plans to make and take from them.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 10, 2026)",
    stats: [],
    socials: [],
    merch: { type: "concept", image: "assets/merch/fly-guy-concept.webp", design: "assets/roster/fly-guy.jpg", title: "Fly Guy concept tee", kind: "intro-card", source: "Official KCW intro title card (Facebook reel: Introducing the KCW Roster — Fly Guy). No YouTube Tron upload found." },
    intro: { facebook: "https://www.facebook.com/reel/1369513178422964/" },
    matches: [
      { title: "Vertabreaker vs The Fly Guy (TV Edit)", youtube: "WWOweQHSyGg", promotion: "KCW", kcw: true }
    ]
  },
  {
    slug: "barry-ace", name: "Barry Ace", nickname: "The Premier Player", category: "Officials",
    photo: "assets/roster/barry-ace.jpg",
    bio: "Wait a minute the commissioner has already been announced?? How is there 2 commissioners? Tune into SUNDAY NIGHT SWARM to find out. So sayeth the Premier Player. Is he making himself clear??.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 9, 2026)",
    stats: [
      { label: "Role", value: "KCW Commissioner", source: "KCW official intro graphic" }
    ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/barry-ace-concept.webp", design: "assets/roster/barry-ace.jpg", title: "Barry Ace concept tee", kind: "intro-card", source: "Official KCW intro title card (Facebook reel: Introducing the KCW Roster — Barry Ace). No YouTube Tron upload found." },
    intro: { facebook: "https://www.facebook.com/reel/1180952050951426/" },
    matches: []
  },
  {
    slug: "big-daddy-bobby", name: "Big Daddy Bobby", nickname: "The Icon", category: "Officials",
    photo: "assets/roster/big-daddy-bobby.jpg",
    bio: "Chances are you have seen him on the midget circuit. Possibly at a karaoke bar. He has a big heart and charisma to go along with it. Now you will see him wearing the black and gold as a referee.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 12, 2026)",
    stats: [
      { label: "Role", value: "Referee", source: "KCW official bio" }
    ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/big-daddy-bobby-concept.webp", design: "assets/roster/big-daddy-bobby.jpg", title: "Big Daddy Bobby concept tee", kind: "intro-card", source: "Official KCW intro title card (Facebook reel: Introducing the KCW Roster — Big Daddy Bobby). No YouTube Tron upload found." },
    intro: { facebook: "https://www.facebook.com/reel/1858777588474444/" },
    matches: []
  },
  {
    slug: "one-man-riot", name: "The One Man Riot", nickname: "", category: "Singles",
    photo: "assets/roster/one-man-riot.jpg",
    bio: "Not much is known about this man. He is there when the heat is turned up. He is there to cause chaos. He is there to hurt people. Is he…maybe he is. Find the latest news and official merch at verte840.com.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 13, 2026)",
    stats: [],
    socials: [
      {
        "type": "website",
        "url": "https://verte840.com",
        "handle": "verte840.com"
      },
      {
        "type": "facebook",
        "url": "https://www.facebook.com/verte.840",
        "handle": "verte.840"
      },
      {
        "type": "instagram",
        "url": "https://www.instagram.com/verte.840",
        "handle": "@verte.840"
      },
      {
        "type": "tiktok",
        "url": "https://www.tiktok.com/@verte.840",
        "handle": "@verte.840"
      },
      {
        "type": "youtube",
        "url": "https://www.youtube.com/@egotv-presents",
        "handle": "EGOtv"
      }
    ],
    site: {
      "url": "https://verte840.com",
      "display": "verte840.com",
      "label": "Visit the Official One Man Riot Site"
    },
    merch: {
      "type": "shop",
      "brand": "One Man Riot",
      "displayName": "One Man Riot",
      "seller": {
        "name": "CottonMouth Club eShop (Spreadshop)",
        "url": "https://cottonmouth-club.myspreadshop.com/"
      },
      "shopName": "CottonMouth Club eShop",
      "shopUrl": "https://cottonmouth-club.myspreadshop.com/",
      "source": "the official CottonMouth Club eShop, linked from verte840.com (product names, prices and photos)",
      "blurb": "Official One Man Riot gear from the CottonMouth Club eShop, the store linked on verte840.com. The Limited Edition badge print comes as a hoodie, a tee and a baseball tee, and verte840.com says the design will not be reprinted once this run is gone.",
      "metaLine": "hoodie, tee & baseball tee",
      "products": [
        {
          "id": "mens-hoodie",
          "name": "Men's Hoodie",
          "price": 41.49,
          "url": "https://cottonmouth-club.myspreadshop.com/le+one+man+riot+badge-A6a3b744a64a4496c98816835?productType=111&sellable=nAdZqgZ4A9h1x8E8Q4wX-111-22&appearance=2",
          "image": "assets/merch/one-man-riot/le-omr-badge-mens-hoodie.webp",
          "alt": "LE One Man Riot Badge Men's Hoodie, official One Man Riot merch: round O.M.R. badge on black",
          "line": "The Limited Edition badge on a black hoodie.",
          "brand": "LE One Man Riot Badge"
        },
        {
          "id": "polycotton-tshirt",
          "name": "Unisex Poly/Cotton T-Shirt",
          "price": 25.49,
          "url": "https://cottonmouth-club.myspreadshop.com/le+one+man+riot+badge-A6a3b744a64a4496c98816835?productType=1130&sellable=nAdZqgZ4A9h1x8E8Q4wX-1130-7&appearance=2",
          "image": "assets/merch/one-man-riot/le-omr-badge-polycotton-tshirt.webp",
          "alt": "LE One Man Riot Badge Unisex Poly/Cotton T-Shirt, official One Man Riot merch: round O.M.R. badge on black",
          "line": "The original O.M.R. badge, printed on a black tee.",
          "brand": "LE One Man Riot Badge"
        },
        {
          "id": "baseball-tshirt",
          "name": "Unisex Baseball T-Shirt",
          "price": 29.99,
          "url": "https://cottonmouth-club.myspreadshop.com/le+one+man+riot+badge-A6a3b744a64a4496c98816835?productType=951&sellable=nAdZqgZ4A9h1x8E8Q4wX-951-19&appearance=54",
          "image": "assets/merch/one-man-riot/le-omr-badge-baseball-tshirt.webp",
          "alt": "LE One Man Riot Badge Unisex Baseball T-Shirt, official One Man Riot merch: round O.M.R. badge on a black and white raglan",
          "line": "Raglan sleeves, with the Limited Edition badge up front.",
          "brand": "LE One Man Riot Badge"
        }
      ]
    },
    news: {
      "heading": "Latest from verte840.com",
      "sourceName": "verte840.com",
      "moreUrl": "https://verte840.com/news/",
      "moreLabel": "Read all the news on verte840.com",
      "intro": "News, announcements and new videos from his official website, verte840.com.",
      "items": [
        {
          "title": "Vertabreaker is BACK!!!!!",
          "date": "2026-06-29",
          "url": "https://cmcverte.wordpress.com/2026/06/29/vertabreaker-is-back/",
          "excerpt": "Vertabreaker returns to the ring after 22 years away, and his site has the full story of the comeback."
        },
        {
          "title": "One Man Riot CAWs",
          "date": "2026-06-27",
          "url": "https://cmcverte.wordpress.com/2026/06/27/one-man-riot-caws/",
          "excerpt": "Screen grabs of the upcoming One Man Riot create-a-wrestler for WWE 2K25, with face and heel versions and alternate gear for each."
        },
        {
          "title": "LE O.M.R. Shirt",
          "date": "2026-06-24",
          "url": "https://cmcverte.wordpress.com/2026/06/24/le-o-m-r-shirt/",
          "excerpt": "A Limited Edition One Man Riot shirt with the original badge logo, sold online only and not planned for a reprint."
        },
        {
          "title": "eShop is Open and Live",
          "date": "2026-06-24",
          "url": "https://cmcverte.wordpress.com/2026/06/24/eshop-is-open-and-live/",
          "excerpt": "The official eShop is open, starting with a Verte 840 shirt and the Limited Edition O.M.R. shirt."
        },
        {
          "title": "EGOtv Channel is getting a redesign",
          "date": "2026-06-22",
          "url": "https://cmcverte.wordpress.com/2026/06/22/egotv-channel-is-getting-a-redesign/",
          "excerpt": "The EGOtv YouTube channel, the video home for his sites, is getting a fresh look and better-organized playlists."
        },
        {
          "title": "New video posted",
          "date": "2025-10-11",
          "url": "https://cmcverte.wordpress.com/2025/10/11/new-video-posted/",
          "excerpt": "EGOtv shares The Hardcore War, covering Vertabreaker’s three-match battle with LiveWire Dave Padula, ending in a barbed-wire match."
        },
        {
          "title": "EGOtv Releases New Vertabreaker Video",
          "date": "2025-10-05",
          "url": "https://cmcverte.wordpress.com/2025/10/05/egotv-releases-new-vertabreaker-video/",
          "excerpt": "A new EGOtv video looks back at the Combat Zone Wrestling invasion of Primal Conflict and the fight over Vertabreaker’s title."
        },
        {
          "title": "Watch Vertabreaker’s Top Wrestling and Hardcore Moments",
          "date": "2025-09-17",
          "url": "https://cmcverte.wordpress.com/2025/09/17/two-highlight-videos-are-now-uploaded/",
          "excerpt": "Two highlight videos are up: one of his best in-ring wrestling and one of his hardest-hitting hardcore brawling."
        },
        {
          "title": "First News & Info Drop",
          "date": "2025-09-02",
          "url": "https://cmcverte.wordpress.com/2025/09/02/first-news-info-drop/",
          "excerpt": "The CMC Camp adds new Vertabreaker models, variants and CAWs to WWE 2K25 Community Creations."
        }
      ]
    },
    intro: { facebook: "https://www.facebook.com/reel/1156295647258858/" },
    matches: []
  },
  {
    slug: "cowboy-willy", name: "Cowboy Willy", nickname: "", category: "Singles",
    photo: "assets/roster/cowboy-willy.jpg",
    bio: "He’s no stranger to hard work. He’s out to prove that size doesn’t matter and he can hang with the boys.  Currently hanging his hat at the Oxmall Ranch, he is at KCW to go straight to the pay window.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 15, 2026)",
    stats: [
      { label: "Currently at", value: "The Oxmall Ranch", source: "KCW official bio" }
    ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/cowboy-willy-concept.webp", design: "assets/roster/cowboy-willy.jpg", title: "Cowboy Willy concept tee", kind: "intro-card", source: "Official KCW intro title card (Facebook reel: Introducing the KCW Roster — Cowboy Willy). No YouTube Tron upload found." },
    intro: { facebook: "https://www.facebook.com/reel/1600271901854115/" },
    matches: []
  },
  {
    slug: "kevin-karizma", name: "Kevin Karizma", nickname: "", category: "Singles",
    photo: "assets/roster/kevin-karizma.jpg",
    bio: "In early 2000’s there were a few names that when you saw advertise…you knew you were going to get your money’s worth. Kevin Karizma was one of those names. KCW is honored to have Kevin Karizma on the roster and you will see he hasn’t lost a step.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 17, 2026)",
    stats: [],
    socials: [],
    merch: { type: "concept", image: "assets/merch/kevin-karizma-concept.webp", design: "assets/roster/kevin-karizma.jpg", title: "Kevin Karizma concept tee", kind: "intro-card", source: "Official KCW intro title card (Facebook reel: Introducing the KCW Roster — Kevin Karizma). No YouTube Tron upload found." },
    intro: { facebook: "https://www.facebook.com/reel/1655279466400198/" },
    matches: [
      { title: "PrimalMania — Vertabreaker vs Tiger Khan vs Kevin Karizma vs PR Kid", youtube: "QKxCE1Jn5bA", promotion: "PCW", date: "Dec 1, 2001" }
    ]
  },
  {
    slug: "wolverine", name: "Wolverine", nickname: "", category: "Singles",
    photo: "assets/roster/wolverine.jpg",
    bio: "He is one half of the legendary tag team…The Locals with Dangerboy Alfredo. He is a veteran of over 30 years. He may be up there in age but he has forgotten more about wrestling that some will ever know.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 22, 2026)",
    stats: [
      { label: "Experience", value: "Over 30 years", source: "KCW official bio" },
      { label: "Tag team", value: "The Locals (with Dangerboy Alfredo)", source: "KCW official bio" }
    ],
    socials: [], partners: ["alfredo"],
    merch: { type: "concept", image: "assets/merch/wolverine-concept.webp", design: "assets/roster/wolverine.jpg", title: "Wolverine concept tee", kind: "intro-card", source: "Official KCW intro title card (Facebook reel: Introducing the KCW Roster — Wolverine). No YouTube Tron upload found." },
    intro: { facebook: "https://www.facebook.com/reel/1238680405208862/" },
    matches: [
      { title: "Danger Boy Alfredo & Wolverine vs Low Life & Sgt Stryker", youtube: "8xJG25ikYRo", promotion: "AWL" },
      { title: "RWA Consequences of Greatness — Wolverine & \"Danger Boy\" Alfredo vs Dante & \"Iceberg\" Sonny D", youtube: "BXcmfvRd3Ek", promotion: "RWA" }
    ]
  },
  {
    slug: "dante", name: "Dante", nickname: "Your Canadian Hero", category: "Singles",
    photo: "assets/roster/dante.jpg",
    bio: "Another veteran of almost 30 years. He has a love of taking out aggression and frustration on the younger generation and he is looking for gold.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 24, 2026)",
    stats: [
      { label: "Experience", value: "Almost 30 years", source: "KCW official bio" }
    ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/dante-concept.webp", design: "assets/roster/dante.jpg", title: "Dante concept tee", kind: "intro-card", source: "Official KCW intro title card (Facebook reel: Introducing the KCW Roster — Dante). No YouTube Tron upload found." },
    intro: { facebook: "https://www.facebook.com/reel/994732596565414/" },
    matches: [
      { title: "RWA Consequences of Greatness — Wolverine & \"Danger Boy\" Alfredo vs Dante & \"Iceberg\" Sonny D", youtube: "BXcmfvRd3Ek", promotion: "RWA" }
    ]
  },
  {
    slug: "the-ninja", name: "The Ninja", nickname: "", category: "Singles",
    photo: "assets/roster/the-ninja.jpg",
    bio: "All the way from the Orient comes the ninja…and he’s gonna get ya. Watch out for his surprise attack. You dont wanna be Pearl Harbored.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 19, 2026)",
    stats: [],
    socials: [],
    merch: { type: "concept", image: "assets/merch/the-ninja-concept.webp", design: "assets/roster/the-ninja.jpg", title: "The Ninja concept tee", kind: "intro-card", source: "Official KCW intro title card (Facebook reel: Introducing the KCW Roster — The Ninja). No YouTube Tron upload found." },
    intro: { facebook: "https://www.facebook.com/reel/1536065758369839/" },
    matches: [
      { title: "The Ninja vs Mighty Mac — Nathanael's Birthday Bash", youtube: "JFwgt6p2eWw", promotion: "Indie", date: "May 25, 2025" },
      { title: "The Knuckleheads vs The Ninja & Dragonfly", youtube: "LBWdaaqkkT8", promotion: "Official Wrestling Museum" }
    ]
  },
  {
    slug: "steve-savage", name: "Steve Savage", nickname: "The Magician of Brawling", category: "Singles",
    photo: "assets/roster/steve-savage.jpg",
    bio: "The hardcore division just got Savage. The magician of brawling has thrown his hat into the ring for KCW.",
    bioSource: "KCW Facebook reel 'Introducing the KCW Roster' (Nov 25, 2026)",
    stats: [],
    socials: [],
    merch: { type: "concept", image: "assets/merch/steve-savage-concept.webp", design: "assets/roster/steve-savage.jpg", title: "Steve Savage concept tee", kind: "intro-card", source: "Official KCW intro title card (Facebook reel: Introducing the KCW Roster — Steve Savage). No YouTube Tron upload found." },
    intro: { facebook: "https://www.facebook.com/reel/1499342508754374/" },
    matches: []
  },
  {
    slug: "lightning-23", name: "Lightning 23", nickname: "", category: "Singles",
    photo: "assets/roster/lightning-23.jpg",
    bio: "Masked wrestler Lightning 23 was introduced to the KCW audience on Sunday Night SWARM Episode 2 with his own official KCW match graphic, \u201cKainan Bek vs Lightning 23.\u201d Wearing a blue and white mask and a red shirt marked 23, he drew Kainan Bek, with \u201cThe Secret Sauce\u201d Brian Cross in the ring, and Kainan Bek won by pinfall. A clip from the match (\u201cBULLDOZER!\u201d) was posted on KCW\u2019s Facebook page on Dec 7, 2026.",
    bioLabel: "Match summary",
    bioSource: "KCW Sunday Night SWARM Episode 2 and the KCW Facebook page. KCW has not published an official intro bio for Lightning 23 yet.",
    stats: [
      { label: "Ring name", value: "Lightning 23", source: "KCW official match graphic, Sunday Night SWARM Episode 2" },
      { label: "KCW debut", value: "Sunday Night SWARM Episode 2 vs Kainan Bek", source: "KCW Sunday Night SWARM Episode 2" },
      { label: "Gear", value: "Blue and white mask, red shirt marked 23", source: "KCW official match graphic" },
      { label: "KCW result", value: "Lost to Kainan Bek by pinfall", source: "KCW Sunday Night SWARM Episode 2" }
    ],
    socials: [],
    merch: { type: "concept", image: "assets/merch/lightning-23-concept.webp", design: "assets/roster/lightning-23.jpg", title: "Lightning 23 concept tee", kind: "match-card", source: "Official KCW match graphic (Kainan Bek vs Lightning 23, Sunday Night SWARM Episode 2)" },
    matches: [
      { title: "\"BULLDOZER!\" \u2014 Kainan Bek hits a giant splash in the corner on Lightning 23", url: "https://www.facebook.com/61593201761055/videos/2357556348356763/", facebook: true, thumb: "assets/video/fb-bulldozer-kainan-bek.jpg", promotion: "KCW", date: "Dec 7, 2026", kcw: true },
      { title: "Kainan Bek vs Lightning 23", youtube: "h6BiPCc40-c", promotion: "KCW", kcw: true },
      { title: "Kainan Bek vs Lightning 23 \u2014 Sunday Night SWARM Episode 2 (segment starts at 16:08)", url: "https://www.youtube.com/watch?v=XlepjlHEW00&t=968s", thumb: "assets/roster/lightning-23.jpg", promotion: "KCW", date: "Dec 6, 2026", kcw: true }
    ]
  }
];
