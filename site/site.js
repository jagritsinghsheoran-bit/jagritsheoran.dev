/* jagritsheoran.dev: everything that moves or reacts on the site.
   Plain JavaScript, no framework, no build step. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- pixel art ----------
     Each picture is a grid of characters: "." is empty, "#" is the ink colour,
     "+" brass, "o" the light fill, "*" a green LED. Drawn as crisp SVG rects. */
  var ART = {
    laptop: [
      "................",
      "..############..",
      "..#oooooooooo#..",
      "..#o++oo+++oo#..",
      "..#oooooooooo#..",
      "..#o+++o++ooo#..",
      "..#oooooooooo#..",
      "..#o++++ooooo#..",
      "..#oooooooooo#..",
      "..############..",
      ".##############.",
      "################",
      ".##############."
    ],
    server: [
      "...##########...",
      "...#oooooooo#...",
      "...#o+o+ooo*#...",
      "...#oooooooo#...",
      "...##########...",
      "...#oooooooo#...",
      "...#o+o+ooo*#...",
      "...#oooooooo#...",
      "...##########...",
      "...#oooooooo#...",
      "...#o+o+ooo*#...",
      "...#oooooooo#...",
      "...##########...",
      "....#......#....",
      "...###....###..."
    ],
    packet: [
      "########",
      "##oooo##",
      "#o#oo#o#",
      "#oo##oo#",
      "#oooooo#",
      "########"
    ],
    page: [
      "#####.",
      "#ooo##",
      "#o++o#",
      "#oooo#",
      "#o++o#",
      "#oooo#",
      "######"
    ],
    cpp: [
      "................",
      "................",
      "................",
      "................",
      "................",
      ".###............",
      "#.....+.....+...",
      "#.....+.....+...",
      "#...+++++.+++++.",
      "#.....+.....+...",
      "#.....+.....+...",
      ".###............"
    ],
    hammer: [
      "................",
      "...##########...",
      "...##########...",
      "...#++++++++#...",
      "...##########...",
      ".......##.......",
      ".......##.......",
      ".......##.......",
      ".......##.......",
      ".......##.......",
      ".......##.......",
      ".......##.......",
      "......####......",
      "......####......"
    ],
    gear: [
      "................",
      ".......##.......",
      "...#..####..#...",
      "..############..",
      "...##########...",
      "...###....###...",
      "..###......###..",
      ".####......####.",
      ".####......####.",
      "..###......###..",
      "...###....###...",
      "...##########...",
      "..############..",
      "...#..####..#...",
      ".......##......."
    ],
    branch: [
      "....##..........",
      "...#++#.........",
      "...#++#....##...",
      "....##....#++#..",
      "....#.....#++#..",
      "....#......##...",
      "....#......#....",
      "....#.....#.....",
      "....#....#......",
      "....#..##.......",
      "....###.........",
      "....##..........",
      "...#++#.........",
      "...#++#.........",
      "....##.........."
    ],
    penguin: [
      "......####......",
      ".....######.....",
      ".....#o##o#.....",
      ".....##++##.....",
      "....##oooo##....",
      "....#oooooo#....",
      "...##oooooo##...",
      "...#oooooooo#...",
      "...#oooooooo#...",
      "...##oooooo##...",
      "....##oooo##....",
      "...++######++...",
      "..+++......+++.."
    ],
    padlock: [
      ".....######.....",
      "....##....##....",
      "....#......#....",
      "....#......#....",
      "....#......#....",
      "..############..",
      "..#++++++++++#..",
      "..#++++##++++#..",
      "..#++++##++++#..",
      "..#+++++#++++#..",
      "..#++++++++++#..",
      "..############.."
    ],
    stopwatch: [
      "......####......",
      ".......##.......",
      ".....######.....",
      "....##....##....",
      "...#........#...",
      "..#.....+....#..",
      "..#.....+....#..",
      "..#.....+++..#..",
      "..#..........#..",
      "..#..........#..",
      "...#........#...",
      "....##....##....",
      ".....######....."
    ],
    magnifier: [
      "...######.......",
      "..#......#......",
      ".#..+..+..#.....",
      ".#...++...#.....",
      ".#..++++..#.....",
      ".#...++...#.....",
      "..#......#......",
      "...######.##....",
      "..........###...",
      "...........###..",
      "............###.",
      ".............##."
    ],
    question: [
      ".....######.....",
      "....##....##....",
      "....##....##....",
      "..........##....",
      ".........##.....",
      "........##......",
      ".......##.......",
      ".......##.......",
      "................",
      ".......##.......",
      ".......##......."
    ]
  };
  var CLASS = { "#": "c1", "+": "c2", "o": "c3", "*": "c4" };

  function pixelSvg(rows, scale) {
    var w = rows[0].length, h = rows.length, out = "";
    for (var y = 0; y < h; y++) {
      var row = rows[y], x = 0;
      while (x < w) {
        var ch = row[x];
        if (ch === "." || !CLASS[ch]) { x++; continue; }
        var run = 1;
        while (x + run < w && row[x + run] === ch) run++;
        out += '<rect class="' + CLASS[ch] + '" x="' + x + '" y="' + y + '" width="' + run + '" height="1"/>';
        x += run;
      }
    }
    return '<svg viewBox="0 0 ' + w + " " + h + '" width="' + w * scale + '" height="' + h * scale +
      '" aria-hidden="true" focusable="false">' + out + "</svg>";
  }
  function paint(el) {
    var art = ART[el.getAttribute("data-pix")];
    if (art) el.innerHTML = pixelSvg(art, Number(el.getAttribute("data-scale")) || 3);
  }
  document.querySelectorAll("[data-pix]").forEach(paint);

  /* ---------- theme ---------- */
  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.checked = root.getAttribute("data-theme") === "dark";
    toggle.addEventListener("change", function () {
      var theme = toggle.checked ? "dark" : "light";
      root.setAttribute("data-theme", theme);
      try { localStorage.setItem("theme", theme); } catch (e) {}
    });
  }

  /* ---------- starfield (idea and animation from Uiverse.io by jaykdoe, MIT) ---------- */
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function starShadows(count, seed) {
    var r = rng(seed), parts = [];
    for (var i = 0; i < count; i++) {
      parts.push(Math.floor(r() * 2000) + "px " + Math.floor(r() * 2000) + "px #fff");
    }
    return parts.join(",");
  }
  var skies = document.querySelectorAll(".sky");
  if (skies.length) {
    var layers = [starShadows(220, 7), starShadows(70, 21), starShadows(30, 42)];
    skies.forEach(function (sky) {
      sky.innerHTML = '<i class="s1"></i><i class="s2"></i><i class="s3"></i>';
      var stars = sky.querySelectorAll("i");
      for (var i = 0; i < 3; i++) stars[i].style.setProperty("--s", layers[i]);
    });
  }

  /* ---------- smooth scroll (Lenis) ---------- */
  if (!reduce && window.Lenis) {
    new window.Lenis({ autoRaf: true, anchors: true });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal, .snap");
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- the timing bar ---------- */
  function fmt(ms) { return ms < 10 ? ms.toFixed(1) : String(Math.round(ms)); }

  function drawTiming(n, headline) {
    var bar = document.getElementById("bar");
    if (!bar || !n || !n.responseEnd) return null;
    var tlsStart = n.secureConnectionStart > 0 ? n.secureConnectionStart : n.connectEnd;
    var phases = [
      ["lookup", "Finding the server", n.domainLookupStart, n.domainLookupEnd],
      ["connect", "Opening a connection", n.connectStart, tlsStart],
      ["tls", "TLS handshake", tlsStart, n.connectEnd],
      ["wait", "Waiting for the reply", n.requestStart, n.responseStart],
      ["receive", "Receiving the page", n.responseStart, n.responseEnd]
    ].filter(function (p) { return p[3] - p[2] > 0.05; });
    if (!phases.length) return null;
    /* start at the first thing that took time, so a reused connection doesn't leave a blank stretch */
    var t0 = phases[0][2], total = n.responseEnd - t0;
    if (total <= 0) return null;

    var legend = document.getElementById("legend"), DRAW = 1500, tls = 0;
    bar.classList.remove("drawn");
    bar.innerHTML = "";
    legend.innerHTML = "";
    phases.forEach(function (p) {
      var len = p[3] - p[2];
      if (p[0] === "tls") tls = len;
      var seg = document.createElement("span");
      seg.className = "seg c-" + p[0];
      seg.style.left = ((p[2] - t0) / total * 100) + "%";
      seg.style.width = "max(4px, " + (len / total * 100) + "%)";
      seg.style.transitionDelay = Math.round((p[2] - t0) / total * DRAW) + "ms";
      seg.style.transitionDuration = Math.max(200, Math.round(len / total * DRAW)) + "ms";
      bar.appendChild(seg);
      var li = document.createElement("li");
      li.innerHTML = '<i class="c-' + p[0] + '"></i>' + p[1] + '<span class="ms">' + fmt(len) + " ms</span>";
      legend.appendChild(li);
    });

    document.getElementById("visit-head").innerHTML = headline.replace("%", "<b>" + fmt(total) + " ms</b>");
    bar.hidden = false;
    void bar.offsetWidth; /* restart the draw */
    requestAnimationFrame(function () { bar.classList.add("drawn"); });
    return { tls: tls };
  }

  function setNote(tls, firstVisit) {
    var note = document.getElementById("visit-note");
    if (!note) return;
    var link = note.getAttribute("data-link");
    var text = tls > 0
      ? "The handshake was done by one of my server’s worker threads, before it read a single byte of your request."
      : firstVisit
        ? "Your browser reused a connection it already had open, so there was no handshake this time."
        : "That one reused the open connection, so there was no handshake: the bar is the server reading your request and sending the page.";
    note.innerHTML = text + (link ? ' <a href="' + link + '">What happens in each step</a>.' : "");
  }

  /* the packet: travels to the server and comes back as a page */
  var packet = document.getElementById("packet");
  function sendPacket() {
    if (!packet || reduce || !packet.animate) return Promise.resolve();
    var track = packet.parentElement;
    var dist = Math.max(0, track.clientWidth - packet.offsetWidth);
    packet.setAttribute("data-pix", "packet"); paint(packet);
    packet.style.opacity = "1";
    var go = packet.animate(
      [{ transform: "translate(0, -50%)" }, { transform: "translate(" + dist + "px, -50%)" }],
      { duration: 950, easing: "steps(14, end)", fill: "forwards" });
    return go.finished.then(function () {
      return packet.animate([{ opacity: 1 }, { opacity: 0 }, { opacity: 0 }, { opacity: 1 }],
        { duration: 420, easing: "steps(4, end)" }).finished;
    }).then(function () {
      packet.setAttribute("data-pix", "page"); paint(packet);
      return packet.animate(
        [{ transform: "translate(" + dist + "px, -50%)" }, { transform: "translate(0, -50%)" }],
        { duration: 850, easing: "steps(12, end)", fill: "forwards" }).finished;
    });
  }

  function firstDraw() {
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    if (location.protocol !== "https:" || !nav) return;
    var r = drawTiming(nav, document.getElementById("visit-head").getAttribute("data-headline") || "This page took % to reach you.");
    if (r) setNote(r.tls, true);
    sendPacket();
  }
  if (document.getElementById("bar")) {
    if (document.readyState === "complete") firstDraw();
    else window.addEventListener("load", function () { setTimeout(firstDraw, 0); });
  }

  /* "Send another request": a real request to the server, timed the same way */
  var again = document.getElementById("again");
  if (again) {
    again.addEventListener("click", function () {
      if (again.disabled) return;
      again.disabled = true;
      var url = location.pathname + "?again=" + Date.now(); /* the server ignores the query string */
      var trip = sendPacket();
      fetch(url, { cache: "no-store" }).then(function (res) { return res.text(); }).then(function () {
        var entries = performance.getEntriesByName(new URL(url, location.href).href);
        var e = entries[entries.length - 1];
        var r = drawTiming(e, "That request took %.");
        if (r) setNote(r.tls, false);
      }).catch(function () {}).then(function () {
        return trip;
      }).then(function () { again.disabled = false; });
    });
  }

  /* ---------- live request and response details ---------- */
  document.querySelectorAll("[data-r]").forEach(function (s) {
    var v = { path: location.pathname, host: location.host, ua: navigator.userAgent }[s.getAttribute("data-r")];
    if (v) s.textContent = v;
  });
  var slots = document.querySelectorAll("[data-h]");
  if (slots.length) {
    fetch(location.pathname, { method: "HEAD", cache: "no-store" }).then(function (r) {
      slots.forEach(function (s) {
        var v = r.headers.get(s.getAttribute("data-h"));
        if (v) s.textContent = v;
      });
    }).catch(function () {});
  }

  /* ---------- inventory ---------- */
  var card = document.getElementById("item-card");
  var items = document.querySelectorAll(".slot");
  function show(slot) {
    if (!card) return;
    items.forEach(function (s) { s.setAttribute("aria-pressed", s === slot ? "true" : "false"); });
    card.querySelector(".item-name").textContent = slot.getAttribute("data-name");
    card.querySelector(".item-desc").textContent = slot.getAttribute("data-desc");
  }
  items.forEach(function (slot) {
    slot.addEventListener("click", function () { show(slot); });
    slot.addEventListener("mouseenter", function () { show(slot); });
    slot.addEventListener("focus", function () { show(slot); });
  });
  if (items.length) show(items[0]);

  /* ---------- the time in Bengaluru ---------- */
  var clock = document.getElementById("clock");
  if (clock && window.Intl) {
    var f = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
    var tick = function () { clock.textContent = "It’s " + f.format(new Date()).toLowerCase() + " in Bengaluru right now."; };
    tick();
    setInterval(tick, 30000);
  }
})();
