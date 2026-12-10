/* KCW remote-control support: D-pad / arrow-key navigation for the KCW app (Android, Fire TV, Google TV)
   and TV browsers. On phones and computers only the in-app Back handler is added, so nothing changes there. */
(function () {
  var ua = navigator.userAgent || "";
  var inApp = /KCWApp\//.test(ua);
  var isTv = /\(TV\)|Android TV|GoogleTV|AFT[A-Z0-9]|SmartTV|SMART-TV|Tizen|Web0S|BRAVIA|CrKey|AppleTV/i.test(ua);
  var root = document.documentElement;
  if (inApp) root.classList.add("kcw-app");
  if (isTv) root.classList.add("kcw-tv");
  window.KCW_ENV = { inApp: inApp, isTv: isTv, standalone: (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true };

  /* Back button in the app: close the video player, then the mobile menu; otherwise let the app go back a page. */
  window.kcwAppBack = function () {
    if (window.KCW_closePlayer && window.KCW_closePlayer()) return true;
    var nav = document.querySelector(".nav.open");
    if (nav) { nav.classList.remove("open"); var mb = document.querySelector(".menu-btn"); if (mb) mb.focus(); return true; }
    return false;
  };

  var spatial = inApp || isTv;
  var SEL = 'a[href], button:not([disabled]), input:not([disabled]):not([type=hidden]), select, textarea, [tabindex]:not([tabindex="-1"]), iframe';
  function visible(el) {
    if (el.closest("[hidden]")) return false;
    var r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return false;
    var cs = getComputedStyle(el);
    return cs.visibility !== "hidden" && cs.display !== "none" && cs.opacity !== "0";
  }
  function scope() { return document.querySelector(".kcw-player.open") || document; }
  function candidates() {
    return Array.prototype.filter.call(scope().querySelectorAll(SEL), visible);
  }
  function center(r) { return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
  function pick(cur, dir) {
    var a = cur.getBoundingClientRect(), ca = center(a), best = null, bestScore = Infinity;
    candidates().forEach(function (el) {
      if (el === cur || el.contains(cur) || cur.contains(el)) return;
      var b = el.getBoundingClientRect(), cb = center(b), main, cross;
      if (dir === "down") { if (b.top < a.bottom - 4 && cb.y <= ca.y + 4) return; main = Math.max(0, b.top - a.bottom); cross = Math.max(0, Math.max(a.left, b.left) - Math.min(a.right, b.right)) ? Math.abs(cb.x - ca.x) : 0; }
      else if (dir === "up") { if (b.bottom > a.top + 4 && cb.y >= ca.y - 4) return; main = Math.max(0, a.top - b.bottom); cross = Math.max(0, Math.max(a.left, b.left) - Math.min(a.right, b.right)) ? Math.abs(cb.x - ca.x) : 0; }
      else if (dir === "right") { if (b.left < a.right - 4 && cb.x <= ca.x + 4) return; main = Math.max(0, b.left - a.right); cross = Math.max(0, Math.max(a.top, b.top) - Math.min(a.bottom, b.bottom)) ? Math.abs(cb.y - ca.y) : 0; }
      else { if (b.right > a.left + 4 && cb.x >= ca.x - 4) return; main = Math.max(0, a.left - b.right); cross = Math.max(0, Math.max(a.top, b.top) - Math.min(a.bottom, b.bottom)) ? Math.abs(cb.y - ca.y) : 0; }
      var score = main + cross * 2.5;
      if (score < bestScore) { bestScore = score; best = el; }
    });
    return best;
  }
  function go(el) {
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    var r = el.getBoundingClientRect(), vh = window.innerHeight, head = 80;
    if (r.top < head || r.bottom > vh - 20) el.scrollIntoView({ block: "center", inline: "nearest", behavior: "smooth" });
  }
  function firstVisible() {
    var list = candidates(), vh = window.innerHeight;
    for (var i = 0; i < list.length; i++) { var r = list[i].getBoundingClientRect(); if (r.top >= 60 && r.bottom <= vh) return list[i]; }
    return list[0];
  }
  if (spatial) {
    var DIRS = { ArrowDown: "down", ArrowUp: "up", ArrowLeft: "left", ArrowRight: "right", Down: "down", Up: "up", Left: "left", Right: "right" };
    document.addEventListener("keydown", function (e) {
      var dir = DIRS[e.key] || ({ 37: "left", 38: "up", 39: "right", 40: "down" })[e.keyCode];
      var cur = document.activeElement;
      if (!dir) return;
      if (cur && /^(INPUT|TEXTAREA|SELECT)$/.test(cur.tagName) && (dir === "left" || dir === "right") && cur.type !== "checkbox") return;
      if (!cur || cur === document.body || cur === root || !visible(cur)) { var f = firstVisible(); if (f) { e.preventDefault(); go(f); } return; }
      var next = pick(cur, dir);
      e.preventDefault();
      if (next) {
        // Long gaps (e.g. a wall of text): scroll a bit first so nothing is skipped.
        var nr = next.getBoundingClientRect(), vh = window.innerHeight;
        if ((dir === "down" && nr.top > vh * 1.6) || (dir === "up" && nr.bottom < -vh * 0.6)) { window.scrollBy({ top: (dir === "down" ? 1 : -1) * vh * 0.6, behavior: "smooth" }); return; }
        go(next);
      } else if (dir === "down" || dir === "up") {
        window.scrollBy({ top: (dir === "down" ? 1 : -1) * window.innerHeight * 0.6, behavior: "smooth" });
      }
    }, true);
    // Start with something focused so the remote works right away.
    window.addEventListener("load", function () {
      if (document.activeElement && document.activeElement !== document.body) return;
      var f = document.querySelector("[data-tv-start]") || firstVisible();
      if (f) { try { f.focus({ preventScroll: true }); } catch (e) { f.focus(); } }
    });
  }
})();
