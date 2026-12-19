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

  /* ---------- theme ----------
     The browser cross-fades a snapshot of the old theme into the new one
     (see .theme-vt in style.css). Without View Transitions it switches at once. */
  var toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.checked = root.getAttribute("data-theme") === "dark";
    toggle.addEventListener("change", function () {
      var theme = toggle.checked ? "dark" : "light";
      var apply = function () {
        root.setAttribute("data-theme", theme);
        try { localStorage.setItem("theme", theme); } catch (e) {}
      };
      if (reduce || !document.startViewTransition) { apply(); return; }
      root.classList.add("theme-vt");
      document.startViewTransition(apply).finished
        .catch(function () {})
        .then(function () { root.classList.remove("theme-vt"); });
    });
  }

  /* ---------- pinned top bar: a hairline appears once you scroll ---------- */
  var head = document.querySelector(".site-head");
  if (head) {
    var onScroll = function () { head.classList.toggle("scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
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
    for (var i = 0; i < count; i++) parts.push(Math.floor(r() * 2000) + "px " + Math.floor(r() * 1200) + "px");
    return parts.join(","); /* no colour: the stars take the theme's colour */
  }
  var skies = document.querySelectorAll(".sky");
  if (skies.length) {
    var layers = [starShadows(130, 7), starShadows(40, 21), starShadows(16, 42)];
    var skyWatch = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { e.target.classList.toggle("paused", !e.isIntersecting); });
    }) : null;
    skies.forEach(function (sky) {
      sky.innerHTML = '<i class="s1"></i><i class="s2"></i><i class="s3"></i>';
      var stars = sky.querySelectorAll("i");
      for (var i = 0; i < 3; i++) stars[i].style.setProperty("--s", layers[i]);
      if (skyWatch) skyWatch.observe(sky);
    });
  }

  /* ---------- smooth scroll (Lenis) ---------- */
  if (!reduce && window.Lenis) {
    new window.Lenis({ autoRaf: true, anchors: true });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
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

    var legend = document.getElementById("legend"), DRAW = 1600, tls = 0;
    bar.classList.remove("drawn");
    bar.innerHTML = "";
    legend.innerHTML = "";
    phases.forEach(function (p, i) {
      var len = p[3] - p[2];
      if (p[0] === "tls") tls = len;
      var seg = document.createElement("span");
      seg.className = "seg c-" + p[0];
      seg.style.left = ((p[2] - t0) / total * 100) + "%";
      seg.style.width = "max(4px, " + (len / total * 100) + "%)";
      seg.style.transitionDelay = Math.round((p[2] - t0) / total * DRAW * 0.8) + "ms";
      seg.style.transitionDuration = Math.max(500, Math.round(len / total * DRAW)) + "ms";
      bar.appendChild(seg);
      var li = document.createElement("li");
      li.style.animationDelay = (150 + i * 90) + "ms";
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

  /* the packet: glides to the server and comes back as a page */
  var packet = document.getElementById("packet");
  var GLIDE = "cubic-bezier(0.65, 0, 0.35, 1)";
  function sendPacket() {
    if (!packet || reduce || !packet.animate) return Promise.resolve();
    var dist = Math.max(0, packet.parentElement.clientWidth - packet.offsetWidth);
    packet.setAttribute("data-pix", "packet"); paint(packet);
    packet.getAnimations().forEach(function (a) { a.cancel(); });
    return packet.animate(
      [{ transform: "translate(0, -50%)" }, { transform: "translate(" + dist + "px, -50%)" }],
      { duration: 1100, easing: GLIDE, fill: "forwards" }).finished
      .then(function () {
        return packet.animate([{ opacity: 1, transform: "translate(" + dist + "px, -50%)" }, { opacity: 0, transform: "translate(" + dist + "px, -50%) scale(0.6)" }],
          { duration: 260, easing: "ease-in", fill: "forwards" }).finished;
      }).then(function () {
        packet.setAttribute("data-pix", "page"); paint(packet);
        return packet.animate(
          [{ opacity: 0, transform: "translate(" + dist + "px, -50%) scale(0.6)" },
           { opacity: 1, transform: "translate(" + (dist * 0.92) + "px, -50%) scale(1)", offset: 0.15 },
           { opacity: 1, transform: "translate(0, -50%) scale(1)" }],
          { duration: 1100, easing: GLIDE, fill: "forwards" }).finished;
      });
  }

  function firstDraw() {
    var nav = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
    if (location.protocol !== "https:" || !nav) return;
    var r = drawTiming(nav, document.getElementById("visit-head").getAttribute("data-headline") || "This page took % to reach you.");
    if (r) setNote(r.tls, true);
    sendPacket();
  }

  /* ---------- the page-load moment ----------
     Wait for the fonts (so nothing jumps when they swap in), then let the hero
     rise in order, then draw this visit's timings. */
  var hero = document.querySelector(".hero");
  var started = false;
  function start() {
    if (started) return;
    started = true;
    if (hero) hero.classList.add("ready");
    if (document.getElementById("bar")) setTimeout(firstDraw, reduce ? 0 : 650);
  }
  function whenLoaded(fn) {
    if (document.readyState === "complete") fn();
    else window.addEventListener("load", fn);
  }
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise(function (ok) { setTimeout(ok, 1500); })])
      .then(function () { whenLoaded(function () { requestAnimationFrame(start); }); });
  } else {
    whenLoaded(start);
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
        var r = drawTiming(entries[entries.length - 1], "That request took %.");
        if (r) setNote(r.tls, false);
      }).catch(function () {}).then(function () { return trip; })
        .then(function () { again.disabled = false; });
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

  /* ---------- workbench ---------- */
  var note = document.getElementById("tool-note");
  var tools = document.querySelectorAll(".tool");
  var current = null;
  function show(tool) {
    if (!note || tool === current) return;
    current = tool;
    tools.forEach(function (t) { t.setAttribute("aria-pressed", t === tool ? "true" : "false"); });
    var name = note.querySelector(".tool-name"), desc = note.querySelector(".tool-desc");
    desc.style.opacity = "0";
    setTimeout(function () {
      name.textContent = tool.getAttribute("data-name");
      desc.textContent = tool.getAttribute("data-desc");
      desc.style.opacity = "1";
    }, reduce ? 0 : 140);
  }
  tools.forEach(function (tool) {
    tool.addEventListener("click", function () { show(tool); });
    tool.addEventListener("mouseenter", function () { show(tool); });
    tool.addEventListener("focus", function () { show(tool); });
  });
  if (tools.length) show(tools[0]);

  /* ---------- landscape: a lake, fields and a cottage, by day and by night ----------
     Drawn by code into a small canvas (one canvas pixel per art pixel) and scaled
     up with crisp edges. Both versions come from the same seed, so they line up;
     the theme only decides which one is shown. Redrawn only when the width changes. */
  var LAND_H = 76, HORIZON = 50;
  var LAND = {
    day: {
      far: "#bcd9e8", farHi: "#cfe5ef", mid: "#93d1a3", midHi: "#a9dcb5",
      tree: "#2f9460", treeHi: "#47ac74", treeDark: "#237a4c", trunk: "#8a6a4a",
      water: "#6fc2ea", waterDeep: "#55aede", shine: "#ffffff", ripple: "#e3f6fd", shore: "#5fb876",
      field: ["#a3d97c", "#93cf6d"], wheat: ["#efd67d", "#e2c766"],
      wall: "#f6ecd8", roof: "#c75b48", roofDark: "#a8493a", window: "#5aa7d6", door: "#8a5a3c", glow: null,
      orb: "#ffe48a", orbRim: "#fff1bf", spot: null,
      flower: ["#ffffff", "#ffb3c7", "#ffe066"], fence: "#b8895a", smoke: "#e8eef0"
    },
    night: {
      far: "#13233a", farHi: "#1a2d47", mid: "#163a3c", midHi: "#1c4648",
      tree: "#0b2224", treeHi: "#102e30", treeDark: "#081a1c", trunk: "#1a1a24",
      water: "#123150", waterDeep: "#0d2540", shine: "#f0e3a6", ripple: "#21497a", shore: "#10302f",
      field: ["#133233", "#102c2d"], wheat: ["#2a2b25", "#24251f"],
      wall: "#2e3850", roof: "#2a2033", roofDark: "#211a29", window: "#ffcf5e", door: "#1d1826", glow: "#4a3f2a",
      orb: "#efe9cf", orbRim: null, spot: "#d3cdb2",
      flower: ["#2c3a52", "#33405a", "#3a4560"], fence: "#2a2a3a", smoke: null
    }
  };
  var BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];

  function drawLand(cv, p, W) {
    var H = LAND_H, c = cv.getContext("2d"), r = rng(11);
    cv.width = W; cv.height = H;
    c.clearRect(0, 0, W, H);
    function px(x, y, w, h, col) { if (!col) return; c.fillStyle = col; c.fillRect(x, y, w || 1, h || 1); }
    function blob(cx, cy, rad, col, hi) {
      for (var dy = -rad; dy <= rad; dy++) {
        var half = Math.round(Math.sqrt(rad * rad - dy * dy));
        px(cx - half, cy + dy, half * 2 + 1, 1, col);
        if (hi && dy < 0) px(cx - half, cy + dy, 1, 1, hi);
      }
    }
    function pine(x, base, h, col, hi) {
      for (var i = 0; i < h; i++) {
        var w = Math.min(5, 1 + 2 * Math.floor(i / 2));
        px(x - (w - 1) / 2, base - h + i, w, 1, col);
        if (hi && w > 1) px(x - (w - 1) / 2, base - h + i, 1, 1, hi);
      }
    }

    var lakeL = Math.round(W * 0.3), lakeR = Math.round(W * 0.68), lakeCx = Math.round((lakeL + lakeR) / 2);
    var orbX = Math.round(lakeCx + (lakeR - lakeL) * 0.2), orbY = 14;
    var houseX = Math.min(W - 10, lakeR + 7);

    /* sun or moon */
    if (p.orbRim) blob(orbX, orbY, 7, p.orbRim);
    blob(orbX, orbY, 5, p.orb);
    if (p.spot) { px(orbX - 2, orbY - 1, 2, 2, p.spot); px(orbX + 2, orbY + 2, 1, 1, p.spot); px(orbX + 1, orbY - 3, 1, 1, p.spot); }

    /* far mountains, then nearer hills */
    var x, y;
    for (x = 0; x < W; x++) {
      var far = Math.round(27 + 6 * Math.sin(x * 0.045 + 0.5) + 4 * Math.sin(x * 0.13 + 2) + 1.5 * Math.sin(x * 0.37));
      px(x, far, 1, HORIZON - far, p.far);
      px(x, far, 1, 1, p.farHi);
    }
    var ridge = [];
    for (x = 0; x < W; x++) {
      ridge[x] = Math.round(41 + 3 * Math.sin(x * 0.03 + 1.3) + 2 * Math.sin(x * 0.09));
      px(x, ridge[x], 1, HORIZON - ridge[x], p.mid);
      px(x, ridge[x], 1, 1, p.midHi);
    }

    /* the treeline along the hills */
    for (x = 1; x < W; x += 2 + Math.floor(r() * 3)) {
      var kind = r(), size = r();
      if (Math.abs(x - houseX) < 8) continue;
      if (kind < 0.55) pine(x, ridge[x] + 3, 5 + Math.floor(size * 5), p.tree, p.treeHi);
      else blob(x, ridge[x] - 1, 2 + Math.floor(size * 2), p.tree, p.treeHi);
    }

    /* patchwork fields in three bands, nearer bands with wider plots and thicker rows */
    var tiers = [[HORIZON, 57, 1, 10, 24], [57, 65, 2, 16, 34], [65, H, 3, 24, 50]];
    tiers.forEach(function (t) {
      var x0 = -Math.floor(r() * 10);
      while (x0 < W) {
        var w = t[3] + Math.floor(r() * (t[4] - t[3])), cols = r() < 0.28 ? p.wheat : p.field;
        for (y = t[0]; y < t[1]; y++) px(x0, y, w, 1, cols[Math.floor((y - t[0]) / t[2]) % 2]);
        x0 += w;
      }
      /* a hedgerow along the top of each nearer band */
      if (t[0] > HORIZON) for (x = 0; x < W; x += 2) px(x, t[0] - (r() < 0.4 ? 1 : 0), 2, 2, p.treeDark);
    });

    /* the lake, its shore, shimmer and the reflection of the sun or moon */
    for (y = 0; y < 10; y++) {
      var half = Math.round((lakeR - lakeL) / 2 * Math.sqrt(1 - Math.pow(y / 10, 2)));
      px(lakeCx - half - 1, HORIZON + y, half * 2 + 3, 1, p.shore);
      px(lakeCx - half, HORIZON + y, half * 2 + 1, 1, y < 2 ? p.waterDeep : p.water);
      var ref = orbX - 1 + Math.floor(r() * 3), len = 1 + Math.floor(r() * 3);
      if (y > 0 && ref > lakeCx - half && ref + len < lakeCx + half && y % 2 === 1) px(ref, HORIZON + y, len, 1, p.shine);
    }
    px(lakeCx - 4, HORIZON + 10, 9, 1, p.shore);
    for (var s = 0; s < Math.round((lakeR - lakeL) / 6); s++) {
      var sy = 2 + Math.floor(r() * 7), shalf = Math.round((lakeR - lakeL) / 2 * Math.sqrt(1 - Math.pow(sy / 10, 2))) - 3;
      var sx = lakeCx - shalf + Math.floor(r() * shalf * 2);
      if (Math.abs(sx - orbX) > 3 && r() < 0.7) px(sx, HORIZON + sy, 2, 1, p.ripple);
    }

    /* the cottage on the far shore */
    var b = HORIZON + 2;
    px(houseX - 4, b - 5, 9, 5, p.wall);
    [[3, 9], [7, 8], [9, 7], [11, 6]].forEach(function (row) { px(houseX - (row[0] - 1) / 2, b - row[1], row[0], 1, p.roof); });
    px(houseX - 5, b - 6, 11, 1, p.roofDark);
    px(houseX + 3, b - 10, 1, 2, p.roofDark);
    px(houseX - 3, b - 4, 2, 2, p.window);
    if (p.glow) { px(houseX - 4, b - 4, 1, 2, p.glow); px(houseX - 3, b - 2, 2, 1, p.glow); }
    px(houseX + 1, b - 3, 2, 3, p.door);
    if (p.smoke) { px(houseX + 4, b - 12, 1, 1, p.smoke); px(houseX + 5, b - 14, 2, 1, p.smoke); px(houseX + 7, b - 16, 1, 1, p.smoke); }

    /* flowers and a fence in the foreground */
    for (s = 0; s < Math.round(W / 5); s++) px(Math.floor(r() * W), 67 + Math.floor(r() * 7), 1, 1, p.flower[Math.floor(r() * 3)]);
    var fenceEnd = Math.round(W * 0.26);
    for (x = 2; x < fenceEnd; x += 6) px(x, H - 14, 1, 6, p.fence);
    px(0, H - 13, fenceEnd, 1, p.fence);
    px(0, H - 11, fenceEnd, 1, p.fence);

    /* one big tree in front, to the right */
    var tx = Math.round(W * 0.86);
    px(tx, H - 13, 2, 8, p.trunk);
    blob(tx + 1, H - 18, 6, p.tree, p.treeHi);
    blob(tx - 3, H - 15, 3, p.treeDark);

    /* the last rows dissolve into the page with an ordered dither */
    for (y = H - 6; y < H; y++) {
      var keep = (H - y) / 7;
      for (x = 0; x < W; x++) if (BAYER[y % 4][x % 4] / 16 >= keep) c.clearRect(x, y, 1, 1);
    }
  }

  var CLOUDS = [
    ["....####..........", "..########..####..", ".################.", "##################", ".oooooooooooooooo."],
    ["...######....", ".##########..", "#############", ".ooooooooooo."],
    [".....###.......", "..#########.##.", ".##############", "###############", "..ooooooooooo.."]
  ];
  function drawCloud(rows) {
    var cv = document.createElement("canvas"), c = cv.getContext("2d");
    cv.width = rows[0].length; cv.height = rows.length;
    rows.forEach(function (row, y) {
      for (var x = 0; x < row.length; x++) {
        if (row[x] === ".") continue;
        c.fillStyle = row[x] === "#" ? "#ffffff" : "#e2eef4";
        c.fillRect(x, y, 1, 1);
      }
    });
    return cv;
  }

  var land = document.querySelector(".land");
  if (land) {
    var landDay = document.createElement("canvas"), landNight = document.createElement("canvas");
    landDay.className = "day"; landNight.className = "night";
    var extras = document.createElement("div");
    extras.className = "land-extras";
    land.appendChild(landDay); land.appendChild(landNight); land.appendChild(extras);
    var landWidth = 0;
    var layoutLand = function () {
      var dpr = window.devicePixelRatio || 1;
      var unit = Math.max(2, Math.round((innerWidth < 600 ? 3 : 4) * dpr)) / dpr; /* whole device pixels per art pixel */
      var W = Math.ceil(land.clientWidth / unit);
      if (W === landWidth) return;
      landWidth = W;
      drawLand(landDay, LAND.day, W);
      drawLand(landNight, LAND.night, W);
      [landDay, landNight].forEach(function (cv) { cv.style.width = W * unit + "px"; cv.style.height = LAND_H * unit + "px"; });
      land.style.height = LAND_H * unit + "px";
      land.style.setProperty("--horizon-at", (HORIZON / LAND_H * 100) + "%");

      /* clouds by day and fireflies by night; both move with transforms only */
      extras.innerHTML = "";
      var r = rng(5);
      CLOUDS.forEach(function (rows, i) {
        var cv = drawCloud(rows);
        cv.className = "cloud";
        cv.style.width = rows[0].length * unit + "px";
        cv.style.height = rows.length * unit + "px";
        cv.style.top = (2 + i * 6 + Math.floor(r() * 4)) * unit + "px";
        cv.style.animationDuration = (110 + i * 35) + "s";
        cv.style.animationDelay = -(r() * 120) + "s";
        extras.appendChild(cv);
      });
      for (var i = 0; i < 10; i++) {
        var fly = document.createElement("i");
        fly.className = "firefly";
        fly.style.width = fly.style.height = unit + "px";
        fly.style.left = (4 + r() * 92) + "%";
        fly.style.top = ((HORIZON + 6 + r() * 16) * unit) + "px";
        fly.style.setProperty("--dx", Math.round((r() - 0.5) * 16 * unit) + "px");
        fly.style.setProperty("--dy", Math.round(-r() * 8 * unit) + "px");
        fly.style.animationDuration = (3 + r() * 3).toFixed(1) + "s, " + (7 + r() * 6).toFixed(1) + "s";
        fly.style.animationDelay = -(r() * 6).toFixed(1) + "s, " + -(r() * 6).toFixed(1) + "s";
        extras.appendChild(fly);
      }
    };
    layoutLand();
    var landTimer = 0;
    window.addEventListener("resize", function () { clearTimeout(landTimer); landTimer = setTimeout(layoutLand, 150); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { land.classList.toggle("paused", !e.isIntersecting); });
      }).observe(land);
    }
  }

  /* ---------- the time in Bengaluru ---------- */
  var clock = document.getElementById("clock");
  if (clock && window.Intl) {
    var f = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
    var tick = function () { clock.textContent = "It’s " + f.format(new Date()).toLowerCase() + " in Bengaluru right now."; };
    tick();
    setInterval(tick, 30000);
  }
})();
