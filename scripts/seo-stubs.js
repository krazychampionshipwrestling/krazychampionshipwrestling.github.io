/* Roster pages that are still thin (little real published info). They stay linked from roster.html and crawlable,
   but carry <meta name="robots" content="noindex,follow"> and are left out of sitemap.xml until a real bio is added.
   When a wrestler gets a real bio, remove the slug from this list, then run prerender.js and gen-sitemap.js. */
module.exports = ["zhukov", "dos-locos", "mr-pickles", "one-man-riot", "steve-savage", "barry-ace", "big-daddy-bobby", "cowboy-willy", "kevin-karizma", "fly-guy", "mr-x-jr", "the-ninja", "dante", "jason-chaos", "tony-jones", "jay-roch"];
