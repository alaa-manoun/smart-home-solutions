/* =========================================================
   SMART HOME SOLUTIONS — Site script (no frameworks)
   ---------------------------------------------------------
   1. Language (English / Arabic)      6. Product window
   2. Header & mobile menu             7. Experience demo
   3. Reveal on scroll                 8. Brand film player
   4. Hero video                       9. Poster lightbox
   5. Products & filters              10. Consultation form (Netlify)
                                      11. WhatsApp links
                                      12. Cart & order requests (Netlify)
   ========================================================= */
(function () {
  "use strict";

  var SHS = window.SHS || {};
  var doc = document.documentElement;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var page = document.body.getAttribute("data-page");

  /* ---------- 1. LANGUAGE ---------- */
  var lang = doc.lang === "ar" ? "ar" : "en";
  var originals = new WeakMap();      // English text written in the HTML
  var originalAttrs = new WeakMap();
  var originalTitle = document.title;
  var onLang = [];                    // things to re-draw after a language change

  function ui(key, vars) {
    var table = (SHS.UI && SHS.UI[lang]) || {};
    var s = table[key] != null ? table[key] : ((SHS.UI && SHS.UI.en[key]) || key);
    if (vars) Object.keys(vars).forEach(function (k) { s = s.split("{" + k + "}").join(vars[k]); });
    return s;
  }
  // Text for a key in the current language (product keys look like p.door-lock.name)
  function tr(key, fallback) {
    var m = /^p\.([a-z-]+)\.(\w+)$/.exec(key);
    if (m && SHS.PRODUCTS && SHS.PRODUCTS[m[1]]) return SHS.PRODUCTS[m[1]][lang][m[2]];
    var c = /^cat\.(\w+)$/.exec(key);
    if (c && SHS.CATEGORIES && SHS.CATEGORIES[c[1]]) return SHS.CATEGORIES[c[1]][lang];
    if (lang === "ar" && SHS.AR && SHS.AR[key] != null) return SHS.AR[key];
    return fallback;
  }
  function productName(id) { return SHS.PRODUCTS[id][lang].name; }

  function applyLanguage() {
    doc.lang = lang;
    doc.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(function (el) {
      if (!originals.has(el)) originals.set(el, el.innerHTML);
      var key = el.getAttribute("data-i18n");
      var text = tr(key, null);
      el.innerHTML = (lang === "en" || text == null) ? (/^(p|cat)\./.test(key) && text != null ? text : originals.get(el)) : text;
    });
    $$("[data-i18n-attr]").forEach(function (el) {
      if (!originalAttrs.has(el)) originalAttrs.set(el, {});
      var store = originalAttrs.get(el);
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var bits = pair.split(":"); var attr = bits[0].trim(); var key = bits[1].trim();
        if (!(attr in store)) store[attr] = el.getAttribute(attr) || "";
        var text = tr(key, null);
        el.setAttribute(attr, (lang === "en" || text == null) ? (/^(p|cat)\./.test(key) && text != null ? text : store[attr]) : text);
      });
    });
    var titleKey = "title." + (page === "thanks" ? "thanks" : page);
    document.title = lang === "ar" && SHS.AR && SHS.AR[titleKey] ? SHS.AR[titleKey] : originalTitle;
    $$("[data-lang-toggle]").forEach(function (b) {
      b.textContent = ui("langLabel");
      b.setAttribute("lang", lang === "ar" ? "en" : "ar");
      b.setAttribute("aria-label", ui("langAria"));
    });
    onLang.forEach(function (fn) { fn(); });
  }
  $$("[data-lang-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = lang === "ar" ? "en" : "ar";
      try { localStorage.setItem("shs-lang", lang); } catch (e) { /* private mode */ }
      applyLanguage();
    });
  });

  function formatPrice(n) {
    var v = Number(n).toFixed(3);
    return lang === "ar" ? v + " ر.ع" : "OMR " + v;
  }
  function drawPrices() { $$("[data-price]").forEach(function (el) { el.textContent = formatPrice(el.getAttribute("data-price")); el.setAttribute("dir", lang === "ar" ? "rtl" : "ltr"); }); }
  onLang.push(drawPrices);

  /* ---------- 2. HEADER & MOBILE MENU ---------- */
  var header = $("[data-header]");
  var toggle = $(".nav-toggle");
  function onScroll() { if (header) header.classList.toggle("is-scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    document.body.classList.toggle("nav-open", open);
    if (!toggle) return;
    toggle.setAttribute("aria-expanded", String(open));
    var key = open ? "a11y.closeMenu" : "a11y.openMenu";
    toggle.setAttribute("aria-label", tr(key, open ? "Close menu" : "Open menu"));
  }
  if (toggle) {
    toggle.addEventListener("click", function () { setMenu(!document.body.classList.contains("nav-open")); });
    $$("#site-nav a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) { setMenu(false); toggle.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 1020) setMenu(false); });
  }

  /* ---------- 3. REVEAL ON SCROLL ---------- */
  var reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- 4. HERO VIDEO (silent; the photo shows until it is ready) ---------- */
  var heroVideo = $("[data-hero-video]");
  var heroBtn = $("[data-hero-toggle]");
  if (heroVideo) {
    var saveData = navigator.connection && navigator.connection.saveData;
    var heroPaused = reduceMotion || saveData;
    function heroLabel() {
      if (!heroBtn) return;
      var playing = !heroVideo.paused;
      heroBtn.setAttribute("aria-pressed", String(!playing));
      $("[data-ico-pause]", heroBtn).toggleAttribute("hidden", !playing);
      $("[data-ico-play]", heroBtn).toggleAttribute("hidden", playing);
      $("[data-hero-label]", heroBtn).textContent = playing ? ui("pauseVideo") : ui("playVideo");
    }
    function loadHero() {
      if (!heroVideo.getAttribute("src")) { heroVideo.src = heroVideo.getAttribute("data-src"); heroVideo.preload = "auto"; }
    }
    heroVideo.muted = true;
    heroVideo.addEventListener("playing", function () { heroVideo.classList.add("is-playing"); heroLabel(); });
    heroVideo.addEventListener("pause", heroLabel);
    heroVideo.addEventListener("error", function () { document.body.classList.add("no-video"); });
    if (!heroPaused) {
      loadHero();
      var p = heroVideo.play();
      if (p && p.catch) p.catch(function () { heroLabel(); });
    }
    if (heroBtn) heroBtn.addEventListener("click", function () {
      if (heroVideo.paused) { loadHero(); heroVideo.play().catch(function () {}); } else { heroVideo.pause(); }
    });
    heroLabel();
    onLang.push(heroLabel);
  }

  /* ---------- 5. PRODUCTS & FILTERS ---------- */
  var grid = $("[data-grid]");
  var filterBtns = $$("[data-filter]");
  var activeFilter = "all";
  function drawFilter() {
    if (!grid) return;
    var shown = 0;
    $$(".p-card", grid).forEach(function (card) {
      var match = activeFilter === "all" || card.getAttribute("data-category") === activeFilter;
      card.hidden = !match; if (match) shown++;
    });
    filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === activeFilter)); });
    var st = $("[data-filter-status]");
    if (st) st.textContent = shown === 1 ? ui("showingOne") : ui("showing", { n: shown });
  }
  if (grid) {
    var qCat = new URLSearchParams(location.search).get("category");
    if (qCat && SHS.CATEGORIES[qCat]) activeFilter = qCat;
    filterBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        activeFilter = b.getAttribute("data-filter");
        drawFilter();
        var url = new URL(location.href);
        if (activeFilter === "all") url.searchParams.delete("category"); else url.searchParams.set("category", activeFilter);
        history.replaceState(null, "", url.pathname + url.search + url.hash);
      });
    });
    onLang.push(drawFilter);
  }

  /* ---------- 6. PRODUCT WINDOW ---------- */
  var dlg = $("#product-dialog");
  var currentProduct = null, currentView = "product";
  function setView(view) {
    if (!dlg || !currentProduct) return;
    var p = SHS.PRODUCTS[currentProduct];
    var stage = $(".pd-stage", dlg), img = $("[data-pd-img]", dlg), vid = $("[data-pd-video]", dlg);
    if (view === "demo" && !p.demo) view = "product";
    currentView = view;
    $$("[data-pd-view]", dlg).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-pd-view") === view)); });
    stage.classList.toggle("is-zoom", view === "closeup");
    var demo = view === "demo";
    vid.hidden = !demo; img.hidden = demo;
    $("[data-pd-demo-note]", dlg).hidden = !demo;
    if (demo) {
      if (vid.getAttribute("src") !== p.demo.src) { vid.poster = p.demo.poster; vid.src = p.demo.src; }
      if (!reduceMotion) vid.play().catch(function () {}); else vid.controls = true;
    } else { vid.pause(); }
  }
  function fillProduct() {
    if (!dlg || !currentProduct) return;
    var p = SHS.PRODUCTS[currentProduct], t = p[lang];
    var img = $("[data-pd-img]", dlg);
    img.src = p.image; img.alt = t.alt;
    $(".pd-stage", dlg).style.setProperty("--fx", p.focus[0] + "%");
    $(".pd-stage", dlg).style.setProperty("--fy", p.focus[1] + "%");
    $("[data-pd-cat]", dlg).textContent = SHS.CATEGORIES[p.category][lang];
    $("[data-pd-name]", dlg).textContent = t.name;
    $("[data-pd-tag]", dlg).textContent = t.tag;
    $("[data-pd-summary]", dlg).textContent = t.summary;
    [["[data-pd-features]", t.features], ["[data-pd-uses]", t.uses], ["[data-pd-app]", t.app]].forEach(function (pair) {
      var list = $(pair[0], dlg); list.innerHTML = "";
      pair[1].forEach(function (line) { var li = document.createElement("li"); li.textContent = line; list.appendChild(li); });
    });
    var price = $("[data-pd-price]", dlg); price.textContent = formatPrice(p.price); price.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    $("[data-pd-quote]", dlg).href = "contact.html?product=" + encodeURIComponent(currentProduct) + "#book";
    var wa = $("[data-wa-product]", dlg); if (wa) wa.href = waURL(ui("wa.product", { p: t.name }));
    $('[data-pd-view="demo"]', dlg).hidden = !p.demo;
  }
  function openProduct(id) {
    if (!dlg || !SHS.PRODUCTS[id]) return;
    currentProduct = id;
    fillProduct();
    setView("product");
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    doc.style.overflow = "hidden";
    $(".pd", document) && dlg.scrollTo && dlg.scrollTo(0, 0);
  }
  function closeProduct() { if (dlg && dlg.open) { if (dlg.close) dlg.close(); else dlg.removeAttribute("open"); } }
  if (dlg) {
    document.addEventListener("click", function (e) {
      var opener = e.target.closest("[data-product]");
      if (opener) { e.preventDefault(); openProduct(opener.getAttribute("data-product")); }
    });
    $$("[data-pd-view]", dlg).forEach(function (b) { b.addEventListener("click", function () { setView(b.getAttribute("data-pd-view")); }); });
    $("[data-pd-close]", dlg).addEventListener("click", closeProduct);
    dlg.addEventListener("click", function (e) { if (e.target === dlg) closeProduct(); });
    dlg.addEventListener("close", function () { $("[data-pd-video]", dlg).pause(); doc.style.overflow = ""; currentProduct = null; });
    onLang.push(function () { if (currentProduct) { fillProduct(); } });
    var qProd = new URLSearchParams(location.search).get("product");
    if (page === "products" && qProd && SHS.PRODUCTS[qProd]) setTimeout(function () { openProduct(qProd); }, 300);
  }

  /* ---------- 7. EXPERIENCE YOUR SMART HOME (demonstration only) ----------
     One state object drives everything: the four room photographs, the
     dashboard, the routines and the voice assistant all go through apply().
       lights on  + curtains open   → room-lit-open.jpg
       lights on  + curtains closed → room-lit-closed.jpg
       lights off + curtains open   → room-dark-open.jpg
       lights off + curtains closed → room-dark-closed.jpg
     Brightness blends the lit photo over the dark one, plus a soft dimming layer. */
  var exp = $("[data-exp]");
  if (exp) {
    var stage = $("[data-stage]", exp);
    var state = { lights: true, bright: 75, curtains: "open", climate: true, temp: 22, door: "locked", camera: false };
    var activeRoutine = null, bannerTimer = null, voiceTimers = [], audio = null, lastSaid = null, lastNote = null;
    var range = $("[data-bright]", exp);
    var voice = $(".voice", exp), reply = $("[data-voice-reply]", exp);
    var spk = $("[data-spk]", exp), bubble = $("[data-bubble]", exp);
    var T = reduceMotion ? { listen: 350, process: 250, note: 2600, end: 900 } : { listen: 750, process: 450, note: 2400, end: 1500 };

    // Where the voice assistant sits in the photographs (1012 × 1524 px)
    var SPK = { x: 0.651, y: 0.616, d: 0.066 }, IMG_W = 1012, IMG_H = 1524;
    function placeSpeaker() {
      var img = $(".room", stage); if (!img) return;
      var W = stage.clientWidth, H = stage.clientHeight; if (!W || !H) return;
      var s = Math.max(W / IMG_W, H / IMG_H), dw = IMG_W * s, dh = IMG_H * s;      // object-fit: cover
      var pos = getComputedStyle(img).objectPosition.split(" ");
      var px = parseFloat(pos[0]) / 100, py = parseFloat(pos[1] || "50%") / 100;
      var x = (W - dw) * px + SPK.x * dw, y = (H - dh) * py + SPK.y * dh, d = SPK.d * dw;
      stage.style.setProperty("--spk-x", x.toFixed(1) + "px");
      stage.style.setProperty("--spk-y", y.toFixed(1) + "px");
      stage.style.setProperty("--spk-d", d.toFixed(1) + "px");
      // keep the speech bubble inside the room while its tail points at the speaker
      var bw = bubble.offsetWidth || 200, margin = 12;
      var left = Math.min(Math.max(x, bw / 2 + margin), W - bw / 2 - margin);
      stage.style.setProperty("--bubble-x", left.toFixed(1) + "px");
      stage.style.setProperty("--tail-x", (x - left + bw / 2).toFixed(1) + "px");
    }
    if ("ResizeObserver" in window) new ResizeObserver(placeSpeaker).observe(stage);
    window.addEventListener("resize", placeSpeaker);
    $$(".room", stage).forEach(function (im) { im.addEventListener("load", placeSpeaker); });

    function draw() {
      var b = state.bright / 100;
      stage.style.setProperty("--lit", state.lights ? (0.42 + 0.58 * b).toFixed(2) : "0");
      stage.style.setProperty("--dim", state.lights ? ((1 - b) * 0.42).toFixed(2) : "0");
      stage.classList.toggle("is-closed", state.curtains === "closed");
      // dashboard
      $('[data-state="lights"]', exp).textContent = state.lights ? ui("st.on", { b: state.bright }) : ui("st.off");
      $('[data-state="climate"]', exp).textContent = state.climate ? ui("st.cooling", { t: state.temp }) : ui("st.climateOff");
      $('[data-state="curtains"]', exp).textContent = state.curtains === "open" ? ui("st.open") : ui("st.closed");
      $('[data-state="door"]', exp).textContent = state.door === "locked" ? ui("st.locked") : ui("st.unlocked");
      $('[data-state="camera"]', exp).textContent = state.camera ? ui("st.monitoring") : ui("st.camOff");
      $('[data-toggle="lights"]', exp).setAttribute("aria-checked", String(state.lights));
      $('[data-toggle="climate"]', exp).setAttribute("aria-checked", String(state.climate));
      $('[data-toggle="camera"]', exp).setAttribute("aria-checked", String(state.camera));
      $$("[data-curtains]", exp).forEach(function (bt) { bt.setAttribute("aria-pressed", String(bt.getAttribute("data-curtains") === state.curtains)); });
      $$("[data-door]", exp).forEach(function (bt) { bt.setAttribute("aria-pressed", String(bt.getAttribute("data-door") === state.door)); });
      range.value = state.bright; range.disabled = !state.lights;
      range.style.setProperty("--fill", ((state.bright - 5) / 95 * 100).toFixed(1) + "%");
      $("[data-temp-out]", exp).textContent = state.temp + "°";
      $$("[data-temp]", exp).forEach(function (bt) { bt.disabled = !state.climate; });
      $('[data-dev="lights"]', exp).classList.toggle("is-active", state.lights);
      $('[data-dev="climate"]', exp).classList.toggle("is-active", state.climate);
      $('[data-dev="curtains"]', exp).classList.toggle("is-active", state.curtains === "closed");
      $('[data-dev="door"]', exp).classList.toggle("is-active", state.door === "locked");
      $('[data-dev="camera"]', exp).classList.toggle("is-active", state.camera);
      // status chips on the room
      $("[data-hud-temp]", exp).textContent = state.climate ? state.temp + "°C" : "—";
      $("[data-hud-light]", exp).textContent = state.lights ? ui("hud.lights", { b: state.bright }) : ui("hud.dark");
      var lock = $("[data-hud-lock]", exp);
      lock.classList.toggle("is-unlocked", state.door !== "locked");
      $("[data-hud-lock-text]", exp).textContent = state.door === "locked" ? ui("st.locked") : ui("st.unlocked");
      $("[data-hud-cam]", exp).hidden = !state.camera;
      $$("[data-routine]", exp).forEach(function (bt) { bt.setAttribute("aria-pressed", String(bt.getAttribute("data-routine") === activeRoutine)); });
    }

    // The single place where the home changes
    function apply(change, routine) {
      Object.keys(change).forEach(function (k) { state[k] = change[k]; });
      activeRoutine = routine || null;
      draw();
    }

    // Floating notification on the room
    function note(key, vars) {
      lastNote = [key, vars];
      var b = $("[data-banner]", exp);
      $("[data-banner-text]", b).textContent = ui(key, vars);
      b.classList.add("is-on");
      clearTimeout(bannerTimer);
      bannerTimer = setTimeout(function () { b.classList.remove("is-on"); lastNote = null; }, T.note);
    }

    // Speaker light: "listening" (pulses), "processing" (steady glow), then fades
    function speaker(mode) {
      spk.classList.toggle("is-listening", mode === "listening");
      spk.classList.toggle("is-processing", mode === "processing");
      spk.classList.toggle("is-on", !!mode);
      voice.classList.toggle("is-speaking", !!mode);
    }
    function pulseOnce() {          // routines: a brief blue pulse
      speaker("listening");
      voiceTimers.push(setTimeout(function () { speaker(null); }, 1100));
    }
    function clearVoice() {
      voiceTimers.forEach(clearTimeout); voiceTimers = [];
      if (audio) { audio.pause(); audio = null; }
      speaker(null); bubble.classList.remove("is-on");
    }

    function runRoutine(name) {
      var r = SHS.ROUTINES[name]; if (!r) return;
      apply(r, name);
      note("r." + name);
    }

    // What each spoken command does (same state changes as the controls)
    var COMMANDS = {
      on:    function () { apply({ lights: true, bright: state.bright < 40 ? 80 : state.bright }); },
      off:   function () { apply({ lights: false }); },
      dim:   function () { apply({ lights: true, bright: 30 }); },
      open:  function () { apply({ curtains: "open" }); },
      close: function () { apply({ curtains: "closed" }); },
      movie: function () { apply(SHS.ROUTINES.movie, "movie"); },
      night: function () { apply(SHS.ROUTINES.night, "night"); },
      home:  function () { apply(SHS.ROUTINES.home, "home"); },
      away:  function () { apply(SHS.ROUTINES.away, "away"); }
    };

    function say(cmd) {
      if (!COMMANDS[cmd]) return;
      clearVoice();
      lastSaid = cmd;
      $$("[data-say]", exp).forEach(function (bt) { bt.setAttribute("aria-pressed", String(bt.getAttribute("data-say") === cmd)); });
      // 1–2. The command appears beside the speaker, which starts listening
      $("[data-bubble-cmd]", bubble).textContent = lang === "ar" ? "«" + ui("cmd." + cmd) + "»" : "“" + ui("cmd." + cmd) + "”";
      $("[data-bubble-status]", bubble).textContent = ui("v.listening");
      bubble.classList.add("is-on");
      placeSpeaker();
      reply.textContent = ui("v.listening");
      speaker("listening");
      // 3. Processing
      voiceTimers.push(setTimeout(function () {
        speaker("processing");
        $("[data-bubble-status]", bubble).textContent = ui("v.processing");
        reply.textContent = ui("v.processing");
      }, T.listen));
      // 4–6. The home responds, the app updates, the confirmation appears
      voiceTimers.push(setTimeout(function () {
        COMMANDS[cmd]();
        reply.textContent = ui("res." + cmd);
        note("res." + cmd);
        bubble.classList.remove("is-on");
        var finish = function () { speaker(null); };
        if (lang === "en") {           // the recorded replies are in English; Arabic shows the written reply
          audio = new Audio("assets/audio/voice/" + cmd + ".mp3");
          audio.addEventListener("ended", finish);
          audio.play().catch(function () { voiceTimers.push(setTimeout(finish, T.end)); });
          voiceTimers.push(setTimeout(finish, 4500));   // safety net
        } else { voiceTimers.push(setTimeout(finish, T.end)); }
      }, T.listen + T.process));
    }

    // Routine buttons
    $$("[data-routine]", exp).forEach(function (bt) {
      bt.addEventListener("click", function () { clearVoice(); runRoutine(bt.getAttribute("data-routine")); pulseOnce(); });
    });
    // Manual controls
    $$("[data-toggle]", exp).forEach(function (bt) {
      bt.addEventListener("click", function () {
        var k = bt.getAttribute("data-toggle"), c = {}; c[k] = !state[k]; apply(c);
        if (k === "lights") note(state.lights ? "n.lightsOn" : "n.lightsOff", { b: state.bright });
        if (k === "climate") note(state.climate ? "n.cool" : "n.climateOff", { t: state.temp });
        if (k === "camera") note(state.camera ? "n.camOn" : "n.camOff");
      });
    });
    range.addEventListener("input", function () { apply({ bright: Number(range.value), lights: true }); });
    range.addEventListener("change", function () { note("n.bright", { b: state.bright }); });
    $$("[data-temp]", exp).forEach(function (bt) {
      bt.addEventListener("click", function () {
        apply({ temp: Math.min(28, Math.max(16, state.temp + Number(bt.getAttribute("data-temp")))) });
        note("n.cool", { t: state.temp });
      });
    });
    $$("[data-curtains]", exp).forEach(function (bt) {
      bt.addEventListener("click", function () {
        var v = bt.getAttribute("data-curtains"); if (v === state.curtains) return;
        apply({ curtains: v }); note(v === "open" ? "res.open" : "res.close");
      });
    });
    $$("[data-door]", exp).forEach(function (bt) {
      bt.addEventListener("click", function () {
        var v = bt.getAttribute("data-door"); if (v === state.door) return;
        apply({ door: v }); note(v === "locked" ? "n.locked" : "n.unlocked");
      });
    });
    // Voice commands
    $$("[data-say]", exp).forEach(function (bt) { bt.setAttribute("aria-pressed", "false"); bt.addEventListener("click", function () { say(bt.getAttribute("data-say")); }); });

    onLang.push(function () {
      draw();
      if (!voice.classList.contains("is-speaking")) reply.textContent = lastSaid ? ui("res." + lastSaid) : tr("exp.v.hint", "Tap a command to speak to the voice assistant on the coffee table.");
      if (lastNote) $("[data-banner-text]", exp).textContent = ui(lastNote[0], lastNote[1]);
      placeSpeaker();
    });
    draw();
    placeSpeaker();
  }

  /* ---------- 8. BRAND FILM PLAYER (one video, custom controls) ---------- */
  var player = $("[data-player]");
  if (player) {
    var film = $("video", player), big = $("[data-p-big]", player), bar = $("[data-p-bar]", player);
    var seek = $("[data-p-seek]", player), vol = $("[data-p-vol]", player), time = $("[data-p-time]", player);
    var bPlay = $("[data-p-play]", player), bMute = $("[data-p-mute]", player), bFs = $("[data-p-fs]", player);
    var idleTimer = null;
    film.controls = false; big.hidden = false; bar.hidden = false; player.classList.add("is-custom");
    function fmt(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
    function labels() {
      var playing = !film.paused;
      $("[data-ico-play]", bPlay).toggleAttribute("hidden", playing); $("[data-ico-pause]", bPlay).toggleAttribute("hidden", !playing);
      bPlay.setAttribute("aria-label", playing ? ui("pause") : ui("play"));
      $("[data-ico-vol]", bMute).toggleAttribute("hidden", film.muted); $("[data-ico-muted]", bMute).toggleAttribute("hidden", !film.muted);
      bMute.setAttribute("aria-label", film.muted ? ui("unmute") : ui("mute"));
      seek.setAttribute("aria-label", ui("seek")); vol.setAttribute("aria-label", ui("volume")); bFs.setAttribute("aria-label", ui("fullscreen"));
      player.classList.toggle("is-playing", playing);
    }
    function progress() {
      var d = film.duration || 60;
      seek.max = d; seek.value = film.currentTime;
      seek.style.setProperty("--fill", (film.currentTime / d * 100).toFixed(2) + "%");
      time.textContent = fmt(film.currentTime) + " / " + fmt(d);
    }
    function togglePlay() { if (film.paused) film.play().catch(function () {}); else film.pause(); }
    function wake() {
      player.classList.remove("is-idle"); clearTimeout(idleTimer);
      idleTimer = setTimeout(function () { if (!film.paused) player.classList.add("is-idle"); }, 2500);
    }
    big.addEventListener("click", function () { player.classList.add("is-started"); film.play().catch(function () {}); bPlay.focus({ preventScroll: true }); });
    film.addEventListener("click", togglePlay);
    bPlay.addEventListener("click", togglePlay);
    film.addEventListener("play", function () { player.classList.add("is-started"); labels(); wake(); });
    film.addEventListener("pause", function () { labels(); player.classList.remove("is-idle"); });
    film.addEventListener("ended", function () { labels(); });
    film.addEventListener("timeupdate", progress);
    film.addEventListener("loadedmetadata", progress);
    film.addEventListener("volumechange", function () { vol.value = film.muted ? 0 : film.volume; vol.style.setProperty("--fill", (vol.value * 100) + "%"); labels(); });
    seek.addEventListener("input", function () { film.currentTime = Number(seek.value); progress(); });
    vol.addEventListener("input", function () { film.volume = Number(vol.value); film.muted = film.volume === 0; });
    bMute.addEventListener("click", function () { film.muted = !film.muted; if (!film.muted && film.volume === 0) film.volume = 0.8; });
    bFs.addEventListener("click", function () {
      if (document.fullscreenElement) { document.exitFullscreen(); return; }
      if (player.requestFullscreen) player.requestFullscreen().catch(function () {});
      else if (film.webkitEnterFullscreen) film.webkitEnterFullscreen();   // iPhone
    });
    ["mousemove", "touchstart", "keydown", "focusin"].forEach(function (ev) { player.addEventListener(ev, wake, { passive: true }); });
    player.addEventListener("keydown", function (e) {
      if (e.target.matches("input")) return;
      if (e.key === " " || e.key === "k") { e.preventDefault(); togglePlay(); }
    });
    vol.style.setProperty("--fill", "100%");
    labels(); progress();
    onLang.push(labels);
  }

  /* ---------- 9. POSTER LIGHTBOX (original proportions) ---------- */
  var lb = $("#poster-box");
  if (lb) {
    $$("[data-poster]").forEach(function (b) { b.addEventListener("click", function () { lb.showModal ? lb.showModal() : lb.setAttribute("open", ""); }); });
    $("[data-lb-close]", lb).addEventListener("click", function () { lb.close(); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
  }

  /* ---------- 10. CONSULTATION FORM (Netlify Forms) ----------
     The request is posted to Netlify. "Thank you" is shown ONLY when Netlify
     answers that it has received it; otherwise an error is shown. */
  var form = $("#book-form");
  if (form) {
    form.noValidate = true;            // we show our own, translated messages
    var success = $("#form-success"), alertBox = $("[data-form-alert]", form), submitBtn = $("[data-submit]", form);
    var sending = false, sent = false, tried = false;
    var params = new URLSearchParams(location.search);

    // Earliest date: tomorrow (local time)
    var dateInput = $("#f-date");
    var tm = new Date(); tm.setDate(tm.getDate() + 1);
    var minDate = tm.getFullYear() + "-" + String(tm.getMonth() + 1).padStart(2, "0") + "-" + String(tm.getDate()).padStart(2, "0");
    dateInput.min = minDate;

    // Pre-fill from "Request a Quote" (product) or a service link
    var chip = function (v) { var c = form.querySelector('input[name="interest"][value="' + v + '"]'); if (c) c.checked = true; };
    var qp = params.get("product");
    var msg = $("#f-msg");
    if (qp && SHS.PRODUCTS[qp]) { chip(SHS.PRODUCTS[qp].category); msg.value = ui("productMsg", { p: productName(qp) }); msg.setAttribute("data-auto", qp); }
    var serviceChips = { consultation: ["consultation"], installation: ["installation"], security: ["security"], automation: ["lighting", "comfort"], support: ["support"] };
    var qs = params.get("service");
    if (qs && serviceChips[qs]) serviceChips[qs].forEach(chip);
    onLang.push(function () {
      var auto = msg.getAttribute("data-auto");
      if (auto && /^(I am interested in|أنا مهتم بـ)/.test(msg.value)) msg.value = ui("productMsg", { p: productName(auto) });
      form.elements.language.value = lang;
      if (sent) $("[data-success-text]", success).textContent = ui("success");
      if (tried) validate();
      if (!alertBox.hidden && alertBox.getAttribute("data-kind")) alertBox.textContent = ui(alertBox.getAttribute("data-kind"));
    });

    var rules = [
      ["f-name", "err.name", function (v) { return v.trim().length >= 2; }],
      ["f-phone", "err.phone", function (v) { var d = v.replace(/[\s()+\-.]/g, ""); return /^\d{8,15}$/.test(d); }],
      ["f-email", "err.email", function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }],
      ["f-area", "err.area", function (v) { return v !== ""; }],
      ["f-type", "err.type", function (v) { return v !== ""; }],
      ["f-date", "err.date", function (v) { return v !== "" && v >= minDate; }]
    ];
    function validate() {
      var first = null;
      rules.forEach(function (r) {
        var el = document.getElementById(r[0]), ok = r[2](el.value), err = document.getElementById(r[0] + "-err");
        el.closest(".field").classList.toggle("is-invalid", !ok);
        el.setAttribute("aria-invalid", String(!ok));
        err.textContent = ok ? "" : ui(r[1]);
        if (!ok && !first) first = el;
      });
      return first;
    }
    form.addEventListener("input", function () { if (tried) validate(); });
    form.addEventListener("change", function () { if (tried) validate(); });

    function showAlert(kind) { alertBox.setAttribute("data-kind", kind); alertBox.textContent = ui(kind); alertBox.hidden = false; }
    function setSending(on) {
      sending = on; submitBtn.disabled = on;
      submitBtn.setAttribute("aria-busy", String(on));
      $("span", submitBtn).textContent = on ? ui("sending") : ui("submitConsult");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (sending || sent) return;                // no duplicate submissions
      tried = true;
      alertBox.hidden = true;
      var bad = validate();
      if (bad) { showAlert("err.fix"); bad.focus(); return; }

      form.elements.interests.value = $$('input[name="interest"]:checked', form).map(function (c) { return c.value; }).join(", ");
      form.elements.language.value = lang;
      var data = new FormData(form);
      data.delete("interest");
      setSending(true);
      postToNetlify(data).then(function () {
        sent = true;
        form.hidden = true;
        $("[data-success-text]", success).textContent = ui("success");
        success.hidden = false;
        success.focus();
      }).catch(function () {
        setSending(false);
        showAlert("fail");
      });
    });
  }

  /* ---------- Shared: post a form to Netlify Forms ----------
     Netlify accepts URL-encoded data posted to "/". The promise only
     resolves when Netlify answers with a success status. */
  function postToNetlify(data) {
    return fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(data).toString()
    }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res;
    });
  }

  /* ---------- 11. WHATSAPP LINKS ----------
     Every WhatsApp link opens a chat with +968 94394954 with a message
     already written (in the visitor's language). */
  var WA_NUMBER = "96894394954";
  function waURL(text) { return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text); }
  function drawWA() {
    $$("[data-wa]").forEach(function (a) { a.href = waURL(ui("wa." + a.getAttribute("data-wa"))); });
  }
  onLang.push(drawWA);

  /* ---------- 12. CART & ORDER REQUESTS ----------
     The cart lives in localStorage ("shs-cart") so it survives refreshes and
     page changes. "Submit Order Request" posts the Netlify form "product-order".
     No payment is taken: the team confirms availability, pricing and next steps. */
  var CART_KEY = "shs-cart", MAX_QTY = 20;
  var cart = loadCart();
  var cartDlg = $("#cart");
  var toastEl = $("[data-toast]"), toastTimer = null;

  function sanitize(list) {
    var seen = {}, out = [];
    (Array.isArray(list) ? list : []).forEach(function (it) {
      if (!it || !SHS.PRODUCTS[it.id]) return;
      var q = Math.floor(Number(it.qty));
      if (!isFinite(q) || q < 1) return;
      if (seen[it.id]) { seen[it.id].qty = Math.min(MAX_QTY, seen[it.id].qty + q); return; }   // no duplicate lines
      seen[it.id] = { id: it.id, qty: Math.min(MAX_QTY, q) };
      out.push(seen[it.id]);
    });
    return out;
  }
  function loadCart() {
    try { return sanitize(JSON.parse(localStorage.getItem(CART_KEY) || "[]")); } catch (e) { return []; }
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* storage blocked: cart still works on this page */ }
  }
  function cartCount() { return cart.reduce(function (n, it) { return n + it.qty; }, 0); }
  function cartTotal() { return cart.reduce(function (n, it) { return n + it.qty * SHS.PRODUCTS[it.id].price; }, 0); }
  function findLine(id) { for (var i = 0; i < cart.length; i++) if (cart[i].id === id) return cart[i]; return null; }
  function setLimit(on) { var el = $("[data-cart-limit]"); if (el) el.textContent = on ? ui("maxQty", { m: MAX_QTY }) : ""; }

  function addToCart(id, qty) {
    if (!SHS.PRODUCTS[id]) return false;
    var line = findLine(id), limited = false;
    if (line) {
      if (line.qty >= MAX_QTY) limited = true;
      line.qty = Math.min(MAX_QTY, line.qty + (qty || 1));
    } else { cart.push({ id: id, qty: Math.min(MAX_QTY, qty || 1) }); }
    saveCart(); drawCart();
    setLimit(limited);
    var btn = $(".cart-btn");
    if (btn) { btn.classList.remove("is-bump"); void btn.offsetWidth; btn.classList.add("is-bump"); }
    return !limited;
  }
  function setQty(id, qty) {
    var line = findLine(id); if (!line) return;
    var q = Math.floor(Number(qty));
    if (!isFinite(q) || q < 1) q = 1;
    setLimit(q > MAX_QTY);
    line.qty = Math.min(MAX_QTY, q);
    saveCart(); drawCart();
  }
  function removeLine(id) { cart = cart.filter(function (it) { return it.id !== id; }); setLimit(false); saveCart(); drawCart(); }
  function clearCart() { cart = []; setLimit(false); saveCart(); drawCart(); }

  function thumb(p, size) {
    var f = document.createElement("span"); f.className = "cart-thumb";
    var img = document.createElement("img"); img.src = p.thumb; img.alt = ""; img.width = size; img.height = size; img.loading = "lazy";
    img.style.transformOrigin = p.focus[0] + "% " + p.focus[1] + "%"; img.style.transform = "scale(1.45)";   // small thumbnails focus on the device
    f.appendChild(img); return f;
  }
  function icon(name) {
    var paths = { minus: '<path d="M6 12h12"/>', plus: '<path d="M12 6v12M6 12h12"/>', trash: '<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>' };
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + "</svg>";
  }

  function drawCart() {
    var n = cartCount();
    // header badge (every page)
    $$("[data-cart-count]").forEach(function (b) { b.textContent = n > 99 ? "99+" : String(n); b.hidden = n === 0; });
    $$("[data-cart-open].cart-btn").forEach(function (b) { b.setAttribute("aria-label", n ? ui("cartAria", { n: n }) : tr("cart.open", "Open cart")); });
    if (!cartDlg) return;
    var label = $("[data-cart-items-label]", cartDlg);
    label.textContent = n ? "(" + (n === 1 ? ui("itemOne") : ui("items", { n: n })) + ")" : "";
    $("[data-cart-empty]", cartDlg).hidden = n > 0;
    $("[data-cart-foot]", cartDlg).hidden = n === 0;
    $$("[data-cart-total]", cartDlg).forEach(function (el) { el.textContent = formatPrice(cartTotal()); el.setAttribute("dir", lang === "ar" ? "rtl" : "ltr"); });

    // cart lines
    var list = $("[data-cart-items]", cartDlg);
    var focusId = document.activeElement && document.activeElement.closest && document.activeElement.closest("[data-line]");
    var focusKey = focusId ? focusId.getAttribute("data-line") + "|" + (document.activeElement.getAttribute("data-act") || "") : null;
    list.innerHTML = "";
    cart.forEach(function (it) {
      var p = SHS.PRODUCTS[it.id], name = p[lang].name;
      var li = document.createElement("li"); li.className = "cart-item"; li.setAttribute("data-line", it.id);
      li.appendChild(thumb(p, 76));
      var info = document.createElement("p"); info.className = "cart-name"; info.textContent = name;
      var unit = document.createElement("span"); unit.className = "cart-unit"; unit.textContent = formatPrice(p.price) + " " + ui("each");
      info.appendChild(unit); li.appendChild(info);
      var sub = document.createElement("span"); sub.className = "cart-line"; sub.textContent = formatPrice(p.price * it.qty);
      sub.setAttribute("aria-label", ui("subtotal") + ": " + formatPrice(p.price * it.qty)); li.appendChild(sub);
      var qty = document.createElement("div"); qty.className = "cart-qty";
      qty.innerHTML = '<button type="button" data-act="dec">' + icon("minus") + '</button><input type="number" inputmode="numeric" min="1" max="' + MAX_QTY + '" data-act="qty"><button type="button" data-act="inc">' + icon("plus") + "</button>";
      var dec = qty.children[0], input = qty.children[1], inc = qty.children[2];
      dec.setAttribute("aria-label", ui("dec", { p: name })); dec.disabled = it.qty <= 1;
      inc.setAttribute("aria-label", ui("inc", { p: name })); inc.disabled = it.qty >= MAX_QTY;
      input.value = it.qty; input.setAttribute("aria-label", ui("qty", { p: name }));
      li.appendChild(qty);
      var rm = document.createElement("button"); rm.type = "button"; rm.className = "cart-remove"; rm.setAttribute("data-act", "remove");
      rm.innerHTML = icon("trash") + "<span></span>"; rm.lastChild.textContent = ui("remove"); rm.setAttribute("aria-label", ui("removeAria", { p: name }));
      li.appendChild(rm);
      list.appendChild(li);
    });
    if (focusKey) {   // keep keyboard focus on the same control after re-drawing
      var bits = focusKey.split("|"), el = list.querySelector('[data-line="' + bits[0] + '"] [data-act="' + bits[1] + '"]');
      if (el && !el.disabled) el.focus(); else if (el) { var q = el.parentNode.querySelector("input"); if (q) q.focus(); }
    }
    drawSummary();
  }

  function drawSummary() {
    if (!cartDlg) return;
    var sl = $("[data-sum-list]", cartDlg); sl.innerHTML = "";
    cart.forEach(function (it) {
      var p = SHS.PRODUCTS[it.id];
      var li = document.createElement("li");
      li.appendChild(thumb(p, 44));
      var mid = document.createElement("span"); mid.textContent = p[lang].name;
      var small = document.createElement("small"); small.textContent = it.qty + " × " + formatPrice(p.price); mid.appendChild(small);
      li.appendChild(mid);
      var st = document.createElement("strong"); st.textContent = formatPrice(p.price * it.qty); li.appendChild(st);
      sl.appendChild(li);
    });
    var waBtn = $("[data-wa-order]", cartDlg); if (waBtn) waBtn.href = waURL(orderMessage());
  }

  function orderMessage() {
    var lines = [ui("wa.orderHead"), ""];
    cart.forEach(function (it) {
      var p = SHS.PRODUCTS[it.id];
      lines.push(ui("wa.orderLine", { p: p[lang].name, q: it.qty, s: formatPrice(p.price * it.qty) }));
    });
    lines.push("", ui("wa.orderTotal", { t: formatPrice(cartTotal()) }));
    var of = $("#order-form");
    if (of) {
      var nm = of.elements.name.value.trim(), ar = of.elements.area;
      var loc = of.elements.location.value.trim();
      if (nm) lines.push(ui("wa.orderName", { v: nm }));
      if (ar.value) lines.push(ui("wa.orderArea", { v: ar.options[ar.selectedIndex].text + (loc ? " — " + loc : "") }));
    }
    lines.push("", ui("wa.orderEnd"));
    return lines.join("\n");
  }

  // English summary for the team (the language the visitor used is sent too)
  function orderForTeam() {
    var text = cart.map(function (it) {
      var p = SHS.PRODUCTS[it.id];
      return p.en.name + " × " + it.qty + " @ OMR " + p.price.toFixed(3) + " = OMR " + (p.price * it.qty).toFixed(3);
    }).join("\n");
    var items = cart.map(function (it) {
      var p = SHS.PRODUCTS[it.id];
      return { id: it.id, name: p.en.name, qty: it.qty, unit: p.price.toFixed(3), subtotal: (p.price * it.qty).toFixed(3) };
    });
    return { text: text, items: JSON.stringify(items), total: "OMR " + cartTotal().toFixed(3) + " (estimated, guide prices incl. VAT)", count: String(cartCount()) };
  }

  function showView(v) {
    $$("[data-cart-view]", cartDlg).forEach(function (el) { el.hidden = el.getAttribute("data-cart-view") !== v; });
    var view = $('[data-cart-view="' + v + '"]', cartDlg);
    if (view) view.scrollTop = 0;
  }
  function openCart(view) {
    if (!cartDlg) return;
    var pd = $("#product-dialog");
    if (pd && pd.open) pd.close();
    hideToast();
    showView(view || "cart");
    drawCart();
    if (!cartDlg.open) { if (cartDlg.showModal) cartDlg.showModal(); else cartDlg.setAttribute("open", ""); }
    doc.style.overflow = "hidden";
  }
  function closeCart() { if (cartDlg && cartDlg.open) { if (cartDlg.close) cartDlg.close(); else cartDlg.removeAttribute("open"); } }

  function showToast(text) {
    if (!toastEl) return;
    var host = document.querySelector("dialog[open]") || document.body;   // stay visible above an open window
    if (toastEl.parentNode !== host) host.appendChild(toastEl);
    $("[data-toast-text]", toastEl).textContent = text;
    $("[data-toast-view]", toastEl).textContent = ui("viewCart");
    toastEl.hidden = false;
    requestAnimationFrame(function () { toastEl.classList.add("is-on"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3200);
  }
  function hideToast() {
    if (!toastEl) return;
    toastEl.classList.remove("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 350);
  }
  function flashButton(btn) {
    if (!btn) return;
    var span = btn.querySelector("[data-i18n]"); if (!span) return;
    btn.classList.add("is-added");
    span.textContent = ui("added");
    clearTimeout(btn._t);
    btn._t = setTimeout(function () { btn.classList.remove("is-added"); span.textContent = tr("btn.add", "Add to Cart"); }, 1600);
  }

  // Add to Cart (cards and product window)
  document.addEventListener("click", function (e) {
    var add = e.target.closest("[data-add]");
    if (add) {
      var id = add.getAttribute("data-add");
      var ok = addToCart(id, 1);
      flashButton(add);
      showToast(ok ? ui("addedName", { p: productName(id) }) : ui("maxQty", { m: MAX_QTY }));
      return;
    }
    var pdAdd = e.target.closest("[data-pd-add]");
    if (pdAdd && currentProduct) {
      var ok2 = addToCart(currentProduct, 1);
      flashButton(pdAdd);
      showToast(ok2 ? ui("addedName", { p: productName(currentProduct) }) : ui("maxQty", { m: MAX_QTY }));
      return;
    }
    if (e.target.closest("[data-cart-open]")) { e.preventDefault(); openCart(); return; }
  });

  if (cartDlg) {
    $$("[data-cart-close]", cartDlg).forEach(function (b) { b.addEventListener("click", closeCart); });
    cartDlg.addEventListener("click", function (e) { if (e.target === cartDlg) closeCart(); });
    cartDlg.addEventListener("close", function () {
      doc.style.overflow = "";
      if (cartDlg.getAttribute("data-done") === "1") { cartDlg.removeAttribute("data-done"); resetOrderForm(); }
      showView("cart");
    });
    $("[data-cart-items]", cartDlg).addEventListener("click", function (e) {
      var b = e.target.closest("[data-act]"); if (!b || b.tagName === "INPUT") return;
      var id = b.closest("[data-line]").getAttribute("data-line"), line = findLine(id);
      var act = b.getAttribute("data-act");
      if (act === "inc") { if (line.qty >= MAX_QTY) setLimit(true); else setQty(id, line.qty + 1); }
      if (act === "dec") setQty(id, line.qty - 1);
      if (act === "remove") removeLine(id);
    });
    $("[data-cart-items]", cartDlg).addEventListener("change", function (e) {
      if (e.target.getAttribute("data-act") !== "qty") return;
      setQty(e.target.closest("[data-line]").getAttribute("data-line"), e.target.value);
    });
    // "Clear cart" asks for a second tap, so it is never cleared by accident
    var clearBtn = $("[data-cart-clear]", cartDlg), clearArmed = null;
    clearBtn.addEventListener("click", function () {
      var lbl = $("[data-cart-clear-label]", clearBtn);
      if (clearArmed) { clearTimeout(clearArmed); clearArmed = null; lbl.textContent = tr("cart.clear", "Clear cart"); clearCart(); return; }
      lbl.textContent = ui("clearConfirm");
      clearArmed = setTimeout(function () { clearArmed = null; lbl.textContent = tr("cart.clear", "Clear cart"); }, 3000);
    });
    $("[data-cart-checkout]", cartDlg).addEventListener("click", function () {
      if (!cart.length) return;
      showView("checkout"); drawSummary();
      var first = $("#o-name"); if (first) first.focus({ preventScroll: true });
    });
    $("[data-cart-back]", cartDlg).addEventListener("click", function () { showView("cart"); });
  }

  // Keep every open tab in step
  window.addEventListener("storage", function (e) { if (e.key === CART_KEY) { cart = loadCart(); drawCart(); } });
  onLang.push(drawCart);

  // ---- Order request form (Netlify form "product-order") ----
  var orderForm = $("#order-form");
  var resetOrderForm = function () {};
  if (orderForm) {
    orderForm.noValidate = true;
    var oAlert = $("[data-form-alert]", orderForm), oBtn = $("[data-submit]", orderForm);
    var oSending = false, oTried = false;
    var oRules = [
      ["o-name", "err.name", function (v) { return v.trim().length >= 2; }],
      ["o-phone", "err.phone", function (v) { var d = v.replace(/[\s()+\-.]/g, ""); return /^\d{8,15}$/.test(d); }],
      ["o-email", "err.email", function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }],
      ["o-area", "err.area", function (v) { return v !== ""; }],
      ["o-location", "err.location", function (v) { return v.trim().length >= 2; }]
    ];
    var oValidate = function () {
      var first = null;
      oRules.forEach(function (r) {
        var el = document.getElementById(r[0]), ok = r[2](el.value), err = document.getElementById(r[0] + "-err");
        el.closest(".field").classList.toggle("is-invalid", !ok);
        el.setAttribute("aria-invalid", String(!ok));
        err.textContent = ok ? "" : ui(r[1]);
        if (!ok && !first) first = el;
      });
      return first;
    };
    var oShow = function (kind) { oAlert.setAttribute("data-kind", kind); oAlert.textContent = ui(kind); oAlert.hidden = false; };
    var oSet = function (on) {
      oSending = on; oBtn.disabled = on; oBtn.setAttribute("aria-busy", String(on));
      $("span", oBtn).textContent = on ? ui("sending") : ui("submitOrder");
    };
    resetOrderForm = function () {
      orderForm.reset(); oTried = false; oAlert.hidden = true; oSet(false);
      $$(".field", orderForm).forEach(function (f) { f.classList.remove("is-invalid"); });
      $$(".field-err", orderForm).forEach(function (f) { f.textContent = ""; });
    };
    orderForm.addEventListener("input", function () { if (oTried) oValidate(); drawSummary(); });
    orderForm.addEventListener("change", function () { if (oTried) oValidate(); drawSummary(); });
    onLang.push(function () {
      if (oTried) oValidate();
      if (!oAlert.hidden && oAlert.getAttribute("data-kind")) oAlert.textContent = ui(oAlert.getAttribute("data-kind"));
      var done = $("[data-order-success]"); if (done && done.textContent) done.textContent = ui("orderSuccess");
    });

    orderForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (oSending) return;                         // no duplicate submissions
      oTried = true; oAlert.hidden = true;
      if (!cart.length) { oShow("err.empty"); return; }
      var bad = oValidate();
      if (bad) { oShow("err.fix"); bad.focus(); return; }
      var o = orderForTeam();
      orderForm.elements["order-summary"].value = o.text;
      orderForm.elements["order-items"].value = o.items;
      orderForm.elements["estimated-total"].value = o.total;
      orderForm.elements["item-count"].value = o.count;
      orderForm.elements.language.value = lang;
      oSet(true);
      postToNetlify(new FormData(orderForm)).then(function () {
        clearCart();                                // only now: the request was accepted
        $("[data-order-success]").textContent = ui("orderSuccess");
        cartDlg.setAttribute("data-done", "1");
        showView("done");
        $('[data-cart-view="done"]', cartDlg).focus();
        oSet(false);
      }).catch(function () {
        oSet(false);
        oShow("orderFail");                         // the cart is kept
      });
    });
  }

  /* ---------- start ---------- */
  drawWA();
  drawCart();

  applyLanguage();
})();
