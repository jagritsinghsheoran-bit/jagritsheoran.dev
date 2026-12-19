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

  /* ---------- landscape ----------
     A valley under the hero: mountains, hills, forest, a village with a windmill,
     a lake and patchwork fields. Drawn pixel by pixel into a canvas (one canvas
     pixel per art pixel) and scaled up with crisp edges. Day and night come from
     the same seed, so they line up exactly; the theme only chooses which canvas
     shows. Redrawn only when the width changes. */
  var LAND_H = 272, HORIZON = 215; /* hero text stays above row 186 (166 on phones) */
  var LAND = {
    day: {
      orb: "#ffe27a", orbCore: "#fff3b8", orbRim: "#fbf1c8", halo: null, orbShade: null, spot: null, bird: "#5b7584",
      far: "#b7d4e4", farLight: "#c9e1ee", farShadow: "#a8c8da", snow: "#f6fbfe", snowShadow: "#d9e8f1", haze: "#cfe5ef",
      hill: "#9fcdb8", hillLight: "#b6dbc8", hillShadow: "#89bfa8",
      forest: "#6aad86", forestLight: "#80bd97", forestDark: "#58997a",
      pine: ["#256f48", "#2f8a57", "#4aa56f"], leaf: ["#2f8550", "#43a061", "#6cc082"], trunk: ["#5e4430", "#7a5a3e"],
      water: "#62b8e6", waterDeep: "#4aa2d6", waterLight: "#9ad4f1", shine: "#ffffff", ripple: "#d2eefb", reflect: 0.45,
      sand: "#e2d49c", sandDark: "#cbbb80", reed: ["#4f8f45", "#6fae55"], cattail: "#8a5a3c", lily: "#3f9a50",
      grass: ["#a3d97c", "#93cf6d", "#80c35e"], wheat: ["#f0d77e", "#e5c866", "#d3b052"], lavender: ["#b9a3e6", "#93c46a", "#a48dd9"],
      hedge: ["#2f7f4a", "#3f9a5b", "#57b06f"],
      path: "#e8d49d", pathEdge: "#d2bb7f", pebble: "#c8b07a",
      wall: "#f6ecd8", wallShade: "#e0d0b3", roofA: ["#a8493a", "#c75b48", "#dc7560"], roofB: ["#4b6b8e", "#5d7fa3", "#7697bb"],
      window: "#5aa7d6", frame: "#fbf6ea", glow: null, door: "#8a5a3c", smoke: "#eef3f5",
      mill: "#efe4cf", millShade: "#d6c6a8", blade: "#7a5a3e", sail: "#fbf6ea",
      fence: ["#94693f", "#b8895a"], flower: ["#ffffff", "#ffb3c7", "#ffe066", "#c7a8ff"], rock: ["#8e9895", "#aab3b0", "#c4ccc9"]
    },
    night: {
      orb: "#efe9d0", orbCore: "#f7f3e2", orbRim: null, halo: "#1d3150", orbShade: "#cfc8ab", spot: "#c4bd9f", bird: null,
      far: "#16273e", farLight: "#1d3250", farShadow: "#111f33", snow: "#33496a", snowShadow: "#283c5a", haze: "#18293f",
      hill: "#142e39", hillLight: "#193744", hillShadow: "#102631",
      forest: "#0f272b", forestLight: "#132f33", forestDark: "#0c2124",
      pine: ["#081a1c", "#0b2124", "#10292c"], leaf: ["#0a1f22", "#0e272a", "#133034"], trunk: ["#121119", "#1b1a24"],
      water: "#102e4a", waterDeep: "#0b223a", waterLight: "#173c60", shine: "#f3e6ad", ripple: "#22507e", reflect: 0.5,
      sand: "#232c30", sandDark: "#1b2327", reed: ["#0e2a26", "#133530"], cattail: "#261f2c", lily: "#123029",
      grass: ["#143536", "#11302f", "#0e2829"], wheat: ["#2d2e26", "#27281f", "#202119"], lavender: ["#25234a", "#11302f", "#1f1d40"],
      hedge: ["#081b1d", "#0b2325", "#0f2b2d"],
      path: "#252a30", pathEdge: "#1d2227", pebble: "#2c3239",
      wall: "#2c364d", wallShade: "#232b3f", roofA: ["#1d1724", "#2a2033", "#352941"], roofB: ["#161d2b", "#1d2638", "#263149"],
      window: "#ffcf5e", frame: "#3a3b4a", glow: "#3b3424", door: "#1a1622", smoke: null,
      mill: "#2a3246", millShade: "#222839", blade: "#17161f", sail: "#39415a",
      fence: ["#1f1f2b", "#2a2a3a"], flower: ["#2c3a52", "#33405a", "#3a4560", "#3f3a62"], rock: ["#1a2128", "#222b33", "#2b353e"]
    }
  };
  var BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  function rgb(hex) { var n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function pack(c) { return ((255 << 24) | (c[2] << 16) | (c[1] << 8) | c[0]) >>> 0; }
  function unpack(v) { return [v & 255, (v >> 8) & 255, (v >> 16) & 255]; }
  function mixc(a, b, t) { return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t)]; }
  function hash2(x, y) { var h = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return h - Math.floor(h); }
  function noise1(seed) {
    function h(i) { var v = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453; return v - Math.floor(v); }
    return function (x) { var i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return h(i) * (1 - u) + h(i + 1) * u; };
  }
  function fbm(n, x, oct) { var s = 0, a = 1, t = 0; for (var o = 0; o < oct; o++) { s += a * n(x); t += a; x *= 2.07; a *= 0.5; } return s / t; }

  function drawLand(cv, pal, W) {
    var H = LAND_H, Y0 = HORIZON, x, y, i, k, dy, dx;
    cv.width = W; cv.height = H;
    var ctx = cv.getContext("2d"), img = ctx.createImageData(W, H), buf = new Uint32Array(img.data.buffer);
    var P = {};
    Object.keys(pal).forEach(function (key) {
      var v = pal[key];
      P[key] = v === null ? null : typeof v === "number" ? v : Array.isArray(v) ? v.map(rgb) : rgb(v);
    });
    var r = rng(11);
    function set(px, py, c) { px = Math.round(px); py = Math.round(py); if (c && px >= 0 && py >= 0 && px < W && py < H) buf[py * W + px] = pack(c); }
    function rect(px, py, w, h, c) { for (var j = 0; j < h; j++) for (var q = 0; q < w; q++) set(px + q, py + j, c); }
    function get(px, py) { px = Math.max(0, Math.min(W - 1, Math.round(px))); py = Math.max(0, Math.min(H - 1, Math.round(py))); return buf[py * W + px]; }
    function dith(px, py, t) { return BAYER[((py % 4) + 4) % 4][((px % 4) + 4) % 4] / 16 < t; }
    /* a shaded ball, lit from the upper right: c3 = [dark, mid, light] */
    function ball(cx, cy, rad, c3) {
      for (var j = -rad; j <= rad; j++) for (var q = -rad; q <= rad; q++) {
        if (q * q + j * j > rad * rad + rad * 0.6) continue;
        var s = (j - q) / Math.max(1, rad), c = c3[1];
        if (s < -0.55 || (s < -0.25 && dith(cx + q, cy + j, 0.5))) c = c3[2];
        else if (s > 0.75 || (s > 0.35 && dith(cx + q, cy + j, 0.5))) c = c3[0];
        set(cx + q, cy + j, c);
      }
    }
    function pine(px, base, h, c3) {
      set(px, base, P.trunk[0]); set(px, base - 1, P.trunk[0]);
      var top = base - 1 - h;
      for (var j = 0; j < h; j++) {
        var half = Math.min(5, Math.floor(j * 0.42)) - (j % 4 === 0 && j > 3 ? 1 : 0);
        for (var q = -half; q <= half; q++) set(px + q, top + j, q < 0 ? c3[0] : (q === half && half > 0) ? c3[2] : c3[1]);
      }
    }
    function tree(px, base, rad) {
      rect(px, base - rad, 1, rad + 1, P.trunk[0]); set(px + 1, base, P.trunk[1]);
      ball(px, base - 2 * rad + 1, rad, P.leaf);
      if (rad > 3) {
        ball(px - Math.round(rad * 0.6), base - rad - 1, Math.round(rad * 0.6), P.leaf);
        ball(px + Math.round(rad * 0.6), base - rad, Math.round(rad * 0.55), P.leaf);
      }
    }
    function windowAt(px, py, w, h) {
      if (P.glow) for (var j = -1; j <= h; j++) for (var q = -1; q <= w; q++)
        if ((q < 0 || j < 0 || q >= w || j >= h) && dith(px + q, py + j, 0.55)) set(px + q, py + j, P.glow);
      rect(px, py, w, h, P.window);
      if (!P.glow) rect(px, py + h, w, 1, P.frame);
    }

    /* sun or moon, with birds by day */
    var ox = Math.round(W * 0.8), oy = 58;
    for (dy = -16; dy <= 16; dy++) for (dx = -16; dx <= 16; dx++) {
      var d = Math.sqrt(dx * dx + dy * dy), oc = null;
      if (d <= 7.5) {
        oc = P.orb;
        if (P.orbShade && dx < -1 && dith(ox + dx, oy + dy, (-dx - 1) / 6)) oc = P.orbShade;
        if (!P.orbShade && d < 4.5 && dx > -3 && dy < 2) oc = P.orbCore;
      } else if (P.orbRim && d <= 10.5) { if (dith(ox + dx, oy + dy, 1 - (d - 7.5) / 3.5)) oc = P.orbRim; }
      else if (P.halo && d <= 15.5 && dith(ox + dx, oy + dy, (1 - (d - 7.5) / 8) * 0.6)) oc = P.halo;
      set(ox + dx, oy + dy, oc);
    }
    if (P.spot) [[-3, -2, 2], [2, 1, 2], [1, -4, 1], [-1, 3, 1], [4, -2, 1]].forEach(function (s) { rect(ox + s[0], oy + s[1], s[2], s[2], P.spot); });
    if (P.bird) [[22, 34], [29, 39], [15, 42], [48, 24], [55, 28]].forEach(function (b) {
      [[-2, 1], [-1, 0], [0, 1], [1, 0], [2, 1]].forEach(function (q) { set(ox + b[0] + q[0], b[1] + q[1], P.bird); });
    });

    /* far mountains: lit faces, shadowed faces, snow on the peaks, haze low down */
    var n1 = noise1(1.7), n2 = noise1(4.2), n3 = noise1(8.9);
    function farR(px) { return Math.round(150 - 78 * Math.pow(fbm(n1, px * 0.0105 + 3, 3), 1.4)); }
    for (x = 0; x < W; x++) {
      var ftop = farR(x), slope = farR(x + 4) - farR(x - 4), tone = slope > 1 ? 1 : slope < -1 ? -1 : 0;
      var snowLine = 108 + Math.round(4 * n3(x * 0.15));
      for (y = ftop; y < Y0; y++) {
        var depth = y - ftop, fc = P.far;
        if (y < snowLine && depth < 12) fc = tone > 0 ? P.snow : tone < 0 ? P.snowShadow : (dith(x, y, 0.5) ? P.snow : P.snowShadow);
        else if (depth < 14) {
          var lt = tone > 0 ? P.farLight : tone < 0 ? P.farShadow : null;
          if (lt && !dith(x, y, depth / 14)) fc = lt;
        }
        if (y > 168 && dith(x, y, (y - 168) / 40)) fc = P.haze;
        set(x, y, fc);
      }
    }

    /* rolling hills */
    function hillR(px) { return Math.round(186 - 30 * fbm(n2, px * 0.017 + 1, 3)); }
    for (x = 0; x < W; x++) {
      var htop = hillR(x), hlit = hillR(x + 2) >= hillR(x - 2);
      for (y = htop; y < Y0; y++) {
        var hd = y - htop;
        set(x, y, (hd < 3 || (hd < 6 && dith(x, y, 0.5))) ? (hlit ? P.hillLight : P.hillShadow) : P.hill);
      }
      var sp = r();
      if (sp < 0.06) set(x, htop + 2 + Math.floor(sp * 50), P.forestDark);
    }

    /* a distant forest */
    function woodR(px) { return Math.round(200 - 7 * fbm(n3, px * 0.04 + 5, 2)); }
    for (x = 0; x < W; x++) for (y = woodR(x); y < Y0; y++) set(x, y, dith(x, y, 0.15) ? P.forestDark : P.forest);
    for (x = 0; x < W; x += 2 + Math.floor(r() * 2)) {
      var th = 3 + Math.floor(r() * 5), wb = woodR(x) + 1;
      for (i = 0; i < th; i++) {
        var hw = Math.floor(i / 2.5);
        for (dx = -hw; dx <= hw; dx++) set(x + dx, wb - th + i, dx > 0 ? P.forestLight : dx < 0 ? P.forestDark : P.forest);
      }
    }

    /* the shore treeline, with a clearing for the village */
    var vL = Math.round(W * 0.08), vR = Math.round(W * 0.42), VS = vR - vL;
    var lakeL = Math.round(W * 0.46), lakeR = Math.round(W * 0.98), lakeCx = (lakeL + lakeR) / 2, lakeHalf = (lakeR - lakeL) / 2, LD = 30;
    for (x = -3; x < W + 3; x += 3 + Math.floor(r() * 4)) {
      var kind = r(), size = r(), jit = r();
      if (x > vL - 2 && x < vR + 2) continue;
      if (kind < 0.5) pine(x, Y0 + 1 - Math.floor(jit * 2), 9 + Math.floor(size * 12), P.pine);
      else tree(x, Y0 + 1, 3 + Math.floor(size * 3));
    }
    [0.2, 0.45, 0.68, 0.93].forEach(function (f, n) { tree(Math.round(vL + VS * f), Y0 + 1, 4 + (n % 2)); });

    /* patchwork fields: bands get taller toward you, plots wider, crop rows thicker */
    var bands = [[Y0, 222, 1, 14, 30], [222, 231, 1, 22, 44], [231, 243, 2, 30, 60], [243, 257, 2, 44, 80], [257, H, 3, 60, 110]];
    bands.forEach(function (b, bi) {
      var x0 = -Math.floor(r() * 20);
      while (x0 < W) {
        var w = b[3] + Math.floor(r() * (b[4] - b[3])), pk = r();
        var cols = pk < 0.22 ? P.wheat : (pk < 0.3 && bi > 0) ? P.lavender : P.grass;
        for (y = b[0]; y < b[1]; y++) {
          var row = Math.floor((y - b[0]) / b[2]);
          for (i = 0; i < w; i++) {
            var hs = hash2(x0 + i, y), fcol = cols[row % 2];
            if (hs < 0.1) fcol = cols[2];
            else if (hs > 0.94 && cols !== P.lavender) fcol = cols[(row + 1) % 2];
            set(x0 + i, y, fcol);
          }
          set(x0, y, cols[2]);
        }
        x0 += w;
      }
      if (bi > 0) for (x = 0; x < W; x += 1 + b[2]) {
        var bj = r();
        if (n3(x * 0.045 + bi * 17) < 0.5) continue; /* hedgerows come and go */
        ball(x, b[0] - (bj < 0.4 ? 1 : 0), 1 + Math.floor(bi / 2), P.hedge);
        if (bj > 0.985) tree(x, b[0], 2 + Math.floor(bi / 2));
      }
    });

    /* the lake: mirrors what stands above it, then ripples, sand and reeds */
    function halfAt(row) { return lakeHalf * Math.sqrt(Math.max(0, 1 - Math.pow(row / LD, 2))) + 2 * (n2(row * 0.4 + 9) - 0.5); }
    for (dy = 0; dy < LD; dy++) {
      var lw = halfAt(dy), ly = Y0 + dy;
      for (x = Math.ceil(lakeCx - lw); x <= Math.floor(lakeCx + lw); x++) {
        var wbase = dy < 2 ? P.waterDeep : P.water;
        var wob = dy > 4 ? Math.round(Math.sin(dy * 1.7 + x * 0.11)) : 0;
        var src = get(x + wob, Y0 - 1 - dy), wc;
        if (!src) wc = mixc(P.waterLight, wbase, Math.min(1, dy / LD * 1.4));
        else wc = mixc(unpack(src), wbase, Math.min(1, P.reflect + 0.35 * dy / LD));
        if (dy % 6 === 4 && dith(x, ly, 0.5)) wc = mixc(wc, P.waterLight, 0.35);
        set(x, ly, wc);
      }
      set(Math.ceil(lakeCx - lw) - 1, ly, P.sand);
      set(Math.floor(lakeCx + lw) + 1, ly, P.sand);
    }
    var lastW = halfAt(LD - 1);
    for (x = Math.ceil(lakeCx - lastW); x <= Math.floor(lakeCx + lastW); x++) {
      set(x, Y0 + LD, P.sand);
      if (dith(x, Y0 + LD + 1, 0.5)) set(x, Y0 + LD + 1, P.sandDark);
    }
    for (dy = 1; dy < LD; dy++) {
      var ra = r(), rb = r(), rc = r(), rw = halfAt(dy);
      if (ox < lakeCx - rw + 2 || ox > lakeCx + rw - 2) continue;
      if (dy % 2 === 1 || ra < 0.35) {
        var len = 1 + Math.floor(dy / 7) + Math.floor(rb * 3);
        rect(ox - Math.floor(len / 2) + Math.round((rc - 0.5) * 3), Y0 + dy, len, 1, P.shine);
      }
    }
    for (k = 0; k < Math.round(lakeHalf / 2); k++) {
      var rdy = 2 + Math.floor(r() * (LD - 4)), rx = lakeCx + (r() * 2 - 1) * halfAt(rdy) * 0.8, rl = 2 + Math.floor(r() * 4);
      if (Math.abs(rx - ox) > 6) rect(rx, Y0 + rdy, rl, 1, P.ripple);
    }
    for (k = 0; k < 6; k++) {
      var pdy = 6 + Math.floor(r() * 20), side = r() < 0.5 ? -1 : 1, pf = 0.6 + r() * 0.25;
      var pxl = Math.round(lakeCx + side * halfAt(pdy) * pf);
      rect(pxl, Y0 + pdy, 2, 1, P.lily); set(pxl + 2, Y0 + pdy, P.lily);
    }
    [[lakeL + 1, 1], [lakeR - 1, -1]].forEach(function (end) {
      for (var q = 0; q < 10; q++) {
        var ry = Y0 + 3 + Math.floor(r() * 12), rxx = end[0] + end[1] * Math.floor(r() * 12), rh = 4 + Math.floor(r() * 6), tail = r();
        for (var j = 0; j < rh; j++) set(rxx, ry - j, j < 2 ? P.reed[0] : P.reed[1]);
        if (tail < 0.5) rect(rxx, ry - rh - 1, 1, 2, P.cattail);
      }
    });
    if (W > 260) {
      var dkx = Math.round(lakeCx - lakeHalf * 0.2);
      for (y = Y0 + LD - 12; y <= Y0 + LD + 1; y++) rect(dkx, y, 5, 1, y % 3 === 0 ? P.fence[0] : P.fence[1]);
      [[-1, -12], [5, -12], [-1, -6], [5, -6]].forEach(function (q) { rect(dkx + q[0], Y0 + LD + q[1], 1, 2, P.fence[0]); });
    }

    /* the village: a windmill and three houses */
    function house(cx, base, w, h, roof, front) {
      var x0 = cx - Math.floor(w / 2), q, j;
      rect(x0, base - h, w, h, P.wall);
      rect(x0 + w - 2, base - h, 2, h, P.wallShade);
      if (front) {
        var rh = Math.ceil((w + 2) / 2);
        for (j = 0; j < rh; j++) for (q = -(j + 1); q < j + 1; q++)
          set(cx + q, base - h - rh + j, (q === -(j + 1) || q === j) ? roof[0] : q >= 0 ? roof[2] : roof[1]);
        windowAt(cx - 1, base - h - 3, 2, 2);
        windowAt(x0 + 2, base - h + 2, 2, 2);
        rect(x0 + w - 5, base - 5, 3, 5, P.door);
      } else {
        for (j = 0; j < 5; j++) {
          var inset = 4 - j;
          rect(x0 - 1 + inset, base - h - 5 + j, w + 2 - inset * 2, 1, j === 0 ? roof[2] : (j % 2 ? roof[1] : roof[0]));
        }
        rect(x0 + w - 4, base - h - 8, 2, 4, P.roofA ? roof[0] : roof[0]);
        if (P.smoke) [[0, -10], [1, -12], [0, -14], [2, -16], [3, -18]].forEach(function (s, n) { if (n % 2 === 0 || P.smoke) set(x0 + w - 3 + s[0], base - h + s[1], P.smoke); });
        for (q = x0 + 2; q < x0 + w - 6; q += 5) windowAt(q, base - h + 2, 2, 3);
        rect(x0 + w - 5, base - 5, 3, 5, P.door);
      }
      rect(x0, base, w, 1, P.hedge[0]);
    }
    var mx = Math.round(vL + VS * 0.08), mb = Y0 + 5, mh = 26;
    for (i = 0; i < mh; i++) {
      var mhw = 3 + Math.floor(i / 9);
      rect(mx - mhw, mb - mh + i, mhw * 2 + 1, 1, P.mill);
      rect(mx + mhw - 1, mb - mh + i, 2, 1, P.millShade);
    }
    [[2, 3], [3, 2], [4, 1]].forEach(function (c, n) { rect(mx - c[0], mb - mh - c[1], c[0] * 2 + 1, 1, P.roofA[n === 0 ? 2 : 1]); });
    rect(mx - 1, mb - 5, 3, 5, P.door);
    windowAt(mx - 1, mb - mh + 9, 2, 2);
    house(Math.round(vL + VS * 0.32), Y0 + 4, 18, 9, P.roofA, false);
    house(Math.round(vL + VS * 0.56), Y0 + 4, 11, 8, P.roofB, true);
    house(Math.round(vL + VS * 0.8), Y0 + 4, 14, 8, P.roofA, false);

    /* a dirt path winding down from the village */
    var p0 = vL + VS * 0.62, p1 = W * 0.36;
    for (y = Y0 + 5; y < H; y++) {
      var t = (y - Y0) / (H - Y0), pc = p0 + (p1 - p0) * t + Math.sin(t * 3.2) * W * 0.04, pw = 2 + t * 20;
      for (x = Math.round(pc - pw / 2); x <= Math.round(pc + pw / 2); x++) {
        var edge = x <= Math.round(pc - pw / 2) || x >= Math.round(pc + pw / 2);
        set(x, y, edge ? P.pathEdge : hash2(x, y) < 0.06 ? P.pebble : P.path);
      }
    }

    /* foreground: a fence, rocks, flowers and grass, and one big tree */
    var fenceEnd = Math.round(p1 - 14);
    var fy = H - 30;
    for (x = 1; x < fenceEnd; x += 9) { rect(x, fy, 2, 11, P.fence[1]); set(x, fy, P.fence[0]); rect(x, fy + 10, 2, 1, P.fence[0]); }
    rect(0, fy + 2, fenceEnd, 1, P.fence[1]); rect(0, fy + 3, fenceEnd, 1, P.fence[0]);
    rect(0, fy + 6, fenceEnd, 1, P.fence[1]); rect(0, fy + 7, fenceEnd, 1, P.fence[0]);
    [[lakeL + 6, Y0 + LD + 3, 3], [lakeL + 12, Y0 + LD + 4, 2], [Math.round(W * 0.6), H - 20, 3]].forEach(function (rk) { ball(rk[0], rk[1], rk[2], P.rock); });
    for (k = 0; k < Math.round(W / 2); k++) {
      var fx = Math.floor(r() * W), fly = H - 28 + Math.floor(r() * 28), fk = r(), fcl = Math.floor(r() * 4);
      if (fk < 0.55) { set(fx, fly, P.grass[2]); set(fx - 1, fly - 1, P.grass[2]); set(fx + 1, fly - 1, P.grass[2]); }
      else { set(fx, fly, P.grass[2]); set(fx, fly - 1, P.flower[fcl]); }
    }
    var tx = Math.round(W * 0.9);
    rect(tx - 2, H - 38, 5, 34, P.trunk[1]); rect(tx - 2, H - 38, 1, 34, P.trunk[0]); rect(tx - 4, H - 6, 9, 2, P.trunk[0]);
    [[tx, H - 52, 16], [tx - 12, H - 44, 11], [tx + 12, H - 45, 12], [tx - 4, H - 64, 11], [tx + 7, H - 60, 10]].forEach(function (b) { ball(b[0], b[1], b[2], P.leaf); });

    /* the last rows dissolve into the page */
    for (y = H - 14; y < H; y++) {
      var keep = (H - y) / 15;
      for (x = 0; x < W; x++) if (!dith(x, y, keep)) buf[y * W + x] = 0;
    }
    ctx.putImageData(img, 0, 0);
    return { hubX: mx, hubY: mb - mh - 1 };
  }

  /* windmill sails: two frames, upright and diagonal, swapped in turn */
  function drawSails(cv, pal, diag) {
    var S = 31, c = cv.getContext("2d");
    cv.width = cv.height = S;
    for (var y = 0; y < S; y++) for (var x = 0; x < S; x++) {
      var px = x - 15, py = y - 15;
      for (var a = 0; a < 4; a++) {
        var ang = a * Math.PI / 2 + (diag ? Math.PI / 4 : 0);
        var u = px * Math.cos(ang) + py * Math.sin(ang), v = -px * Math.sin(ang) + py * Math.cos(ang);
        if (u < 1 || u > 15) continue;
        if (Math.abs(v) <= 0.5) { c.fillStyle = pal.blade; c.fillRect(x, y, 1, 1); break; }
        if (u >= 4 && v > 0.5 && v <= 3.6) { c.fillStyle = Math.round(u) % 3 === 0 ? pal.blade : pal.sail; c.fillRect(x, y, 1, 1); break; }
      }
    }
    c.fillStyle = pal.blade;
    c.fillRect(14, 14, 3, 3);
  }

  /* puffy clouds, white on top and blue-grey underneath */
  function drawCloud(cv, w) {
    var h = Math.round(w * 0.34), c = cv.getContext("2d");
    cv.width = w; cv.height = h;
    var bumps = [[0.24, 0.64, 0.3], [0.45, 0.46, 0.44], [0.67, 0.52, 0.38], [0.84, 0.68, 0.24]];
    for (var y = 0; y < Math.round(h * 0.9); y++) for (var x = 0; x < w; x++) {
      var inside = bumps.some(function (b) { var dx = x - b[0] * w, dy = (y - b[1] * h) * 1.15; return dx * dx + dy * dy <= Math.pow(b[2] * h * 1.1, 2); });
      if (!inside) continue;
      c.fillStyle = y > h * 0.66 ? "#d9e8f1" : y > h * 0.55 && BAYER[y % 4][x % 4] < 8 ? "#d9e8f1" : y < h * 0.38 ? "#ffffff" : "#f3f8fb";
      c.fillRect(x, y, 1, 1);
    }
  }

  var land = document.querySelector(".land");
  if (land) {
    var landHero = land.closest(".hero");
    var art = {}, landWidth = 0;
    ["day", "night"].forEach(function (mode) {
      art[mode] = document.createElement("canvas");
      art[mode].className = "land-art " + mode;
      land.appendChild(art[mode]);
    });
    var sails = [];
    ["day", "night"].forEach(function (mode) {
      ["a", "b"].forEach(function (frame) {
        var cv = document.createElement("canvas");
        cv.className = "mill " + mode + " " + frame;
        drawSails(cv, LAND[mode], frame === "b");
        sails.push(cv);
        land.appendChild(cv);
      });
    });
    var extras = document.createElement("div");
    extras.className = "land-extras";
    land.appendChild(extras);
    var clouds = document.createElement("div");
    clouds.className = "hero-clouds";
    clouds.setAttribute("aria-hidden", "true");
    if (landHero) landHero.insertBefore(clouds, landHero.firstChild);

    var drawn = {}, idleTimer = 0;
    var ensureDrawn = function (mode) {
      if (drawn[mode] || !landWidth) return;
      drawn[mode] = true;
      drawLand(art[mode], LAND[mode], landWidth);
    };
    /* a theme switch before the idle draw: draw the new version first */
    new MutationObserver(function () {
      ensureDrawn(root.getAttribute("data-theme") === "dark" ? "night" : "day");
    }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    var layoutLand = function () {
      var dpr = window.devicePixelRatio || 1;
      var unit = Math.max(2, Math.round(2 * dpr)) / dpr; /* whole device pixels per art pixel */
      var W = Math.ceil(land.clientWidth / unit);
      if (W === landWidth) return;
      landWidth = W;
      /* draw the version on screen now and the other one when the browser is idle */
      var shown = root.getAttribute("data-theme") === "dark" ? "night" : "day", other = shown === "day" ? "night" : "day";
      drawn = {};
      var hub = drawLand(art[shown], LAND[shown], W);
      drawn[shown] = true;
      clearTimeout(idleTimer);
      idleTimer = setTimeout(function () { ensureDrawn(other); }, 1200);
      ["day", "night"].forEach(function (mode) { art[mode].style.width = W * unit + "px"; art[mode].style.height = LAND_H * unit + "px"; });
      sails.forEach(function (cv) {
        cv.style.width = cv.style.height = 31 * unit + "px";
        cv.style.left = (hub.hubX - 15) * unit + "px";
        cv.style.top = (hub.hubY - 15) * unit + "px";
      });
      land.style.height = LAND_H * unit + "px";
      land.style.setProperty("--horizon-at", (HORIZON / LAND_H * 100) + "%");
      if (landHero) landHero.style.setProperty("--land-clear", (LAND_H - (innerWidth < 600 ? 166 : 186)) * unit + "px");

      /* clouds by day and fireflies by night; both move with transforms only */
      extras.innerHTML = "";
      clouds.innerHTML = "";
      var r = rng(5);
      [56, 36, 48].forEach(function (w, n) {
        var cv = document.createElement("canvas");
        drawCloud(cv, w);
        cv.className = "cloud";
        cv.style.width = w * unit + "px";
        cv.style.height = cv.height * unit + "px";
        cv.style.top = (5 + n * 17 + Math.floor(r() * 5)) * unit + "px";
        cv.style.setProperty("--cw", w * unit + "px");
        cv.style.animationDuration = (150 + n * 40) + "s";
        cv.style.animationDelay = -(r() * 150) + "s";
        clouds.appendChild(cv);
      });
      for (var n = 0; n < 16; n++) {
        var fly = document.createElement("i");
        fly.className = "firefly";
        fly.style.width = fly.style.height = unit + "px";
        fly.style.left = (3 + r() * 94) + "%";
        fly.style.top = ((HORIZON + 6 + r() * 70) * unit) + "px";
        fly.style.setProperty("--dx", Math.round((r() - 0.5) * 20 * unit) + "px");
        fly.style.setProperty("--dy", Math.round(-r() * 10 * unit) + "px");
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
        entries.forEach(function (e) { land.classList.toggle("paused", !e.isIntersecting); clouds.classList.toggle("paused", !e.isIntersecting); });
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
