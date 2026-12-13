/* Blerim Bala — site behaviour (vanilla JS, no dependencies) */
(function () {
  "use strict";

  var C = window.SITE_CONFIG, I18N = window.SITE_I18N, SCENES = window.SITE_SCENES;
  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SCENE_MS = 3600;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------ helpers */
  var lang = (function () {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && I18N[q]) return q;
    try { var s = localStorage.getItem("bb-lang"); if (s && I18N[s]) return s; } catch (e) {}
    return C.defaultLanguage || "sq";
  })();
  function t(k) { return (I18N[lang] && I18N[lang][k]) || I18N.sq[k] || ""; }
  function L(o) { return o ? (o[lang] || o.sq || "") : ""; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function pending() { return '<span class="pending">' + esc(t("pending")) + "</span>"; }
  function chars(str) {
    return Array.prototype.map.call(str, function (c, i) {
      return '<span class="ch" style="--i:' + i + '">' + (c === " " ? "&nbsp;" : esc(c)) + "</span>";
    }).join("");
  }

  /* ---------------------------------------------------------- logo slot */
  (function () {
    var b = C.brand || {};
    $$("[data-logo]").forEach(function (el) {
      var mode = el.getAttribute("data-logo");
      var html = "";
      if (mode === "auto") {
        if (b.logoDark) html += '<img class="logo-dark" src="' + esc(b.logoDark) + '" alt="">';
        if (b.logoLight) html += '<img class="logo-light" src="' + esc(b.logoLight) + '" alt="">';
      } else if (b.logoLight) {
        html = '<img src="' + esc(b.logoLight) + '" alt="">';
      }
      if (html) el.innerHTML = html; else el.hidden = true;
    });
  })();

  /* ------------------------------------------------------------- scenes */
  var sceneWrap = $("#stage-scenes");
  var THEMES = {
    platinum: { bg: "#E4E1DC", word: "#142536", outline: false },
    navy:     { bg: "#142536", word: "#98764E", outline: false },
    ivory:    { bg: "#FAF9F6", word: "#142536", outline: true },
    charcoal: { bg: "#191C20", word: "#E4E1DC", outline: false }
  };
  var sceneEls = [], cur = 0, zTop = 1, sceneTimer = null, paused = reduceMotion;
  var bars = $("#scene-bars");
  $("#scene-total").textContent = pad(SCENES.length);
  root.style.setProperty("--scene-ms", SCENE_MS + "ms");

  function buildScenes() {
    sceneWrap.innerHTML = "";
    sceneEls = SCENES.map(function (s, i) {
      var th = THEMES[s.theme] || THEMES.platinum;
      var el = document.createElement("div");
      el.className = "scene" + (th.outline ? " is-outline" : "") + (i === cur ? " is-base" : "");
      el.style.setProperty("--bg", th.bg);
      el.style.setProperty("--word", th.word);
      el.innerHTML = '<div class="scene-word"><span class="scene-word-in">' + chars(L(s).w) + "</span></div>" +
        '<span class="scene-meta">N° ' + pad(i + 1) + " — Blerim Bala</span>";
      sceneWrap.appendChild(el);
      return el;
    });
    bars.innerHTML = SCENES.map(function () { return "<i></i>"; }).join("");
    fitScenes();
    setTheme(cur);
    paintBars();
    setCaption();
  }

  /* fit a word to a width by varying the font's width axis (62–125%) */
  var meter = document.createElement("span");
  meter.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;left:-9999px;top:0;font-family:Archivo,sans-serif;text-transform:uppercase;line-height:1";
  document.body.appendChild(meter);
  function measure(text, fs, stretch, weight) {
    meter.style.fontSize = fs + "px"; meter.style.fontStretch = stretch + "%"; meter.style.fontWeight = weight;
    meter.textContent = text;
    return meter.getBoundingClientRect().width;
  }
  function fit(text, target, baseFs, minFs, weight) {
    var lo = 62, hi = 125;
    var wMin = measure(text, baseFs, lo, weight), wMax = measure(text, baseFs, hi, weight);
    if (wMax <= target) { // too short even at widest: grow the size a little
      return { fs: Math.min(baseFs * 1.25, baseFs * target / wMax), st: hi, over: 0 };
    }
    if (wMin > target) { // too long even at narrowest: shrink, then pan
      var fs = Math.max(minFs, baseFs * target / wMin);
      var w = measure(text, fs, lo, weight);
      return { fs: fs, st: lo, over: Math.max(0, w - target) };
    }
    for (var k = 0; k < 12; k++) {
      var mid = (lo + hi) / 2;
      if (measure(text, baseFs, mid, weight) > target) hi = mid; else lo = mid;
    }
    return { fs: baseFs, st: lo, over: 0 };
  }
  function fitScenes() {
    var px = parseFloat(getComputedStyle($(".hero-top")).paddingLeft) || 24;
    var target = window.innerWidth - px * 2;
    var mobile = window.innerWidth <= 760;
    var base = mobile ? window.innerWidth * 0.34 : Math.min(window.innerHeight * 0.31, window.innerWidth * 0.26);
    var minFs = mobile ? window.innerWidth * 0.24 : base * 0.55;
    sceneEls.forEach(function (el, i) {
      var r = fit(L(SCENES[i]).w, target, base, minFs, 900);
      var w = $(".scene-word", el);
      w.style.fontSize = r.fs + "px";
      w.style.fontStretch = r.st + "%";
      el.classList.toggle("is-long", r.over > 0);
      el.style.setProperty("--shift", (-r.over) + "px");
    });
  }

  function setTheme(i) {
    Object.keys(THEMES).forEach(function (k) { root.classList.remove("theme-" + k); });
    root.classList.add("theme-" + SCENES[i].theme);
  }
  function paintBars() {
    $$("i", bars).forEach(function (b, i) {
      b.classList.toggle("done", i < cur);
      b.classList.remove("on");
      if (i === cur) { void b.offsetWidth; b.classList.add("on"); }
    });
    $("#scene-cur").textContent = pad(cur + 1);
  }
  function setCaption() {
    $("#hero-caption").innerHTML = '<b>' + pad(cur + 1) + "</b><span>" + esc(L(SCENES[cur]).c) + "</span>";
  }
  function showScene(n) {
    n = (n + sceneEls.length) % sceneEls.length;
    if (n === cur) return;
    var prev = sceneEls[cur], next = sceneEls[n];
    next.classList.remove("is-base", "is-in");
    next.style.zIndex = ++zTop;
    void next.offsetWidth;
    next.classList.add("is-in");
    cur = n;
    setTheme(n); paintBars(); setCaption();
    setTimeout(function () {
      if (sceneEls[cur] !== next) return;
      sceneEls.forEach(function (el) { if (el !== next) el.classList.remove("is-base", "is-in"); });
      next.classList.add("is-base");
    }, 1150);
    schedule();
  }
  function schedule() {
    clearTimeout(sceneTimer);
    if (paused) return;
    sceneTimer = setTimeout(function () { showScene(cur + 1); }, SCENE_MS);
  }
  var toggleBtn = $("#scene-toggle");
  function setPaused(p) {
    paused = p;
    root.classList.toggle("scenes-paused", p);
    toggleBtn.setAttribute("aria-pressed", String(p));
    toggleBtn.setAttribute("aria-label", t(p ? "hero.play" : "hero.pause"));
    if (p) clearTimeout(sceneTimer); else { paintBars(); schedule(); }
  }
  toggleBtn.addEventListener("click", function () { setPaused(!paused); });
  $("#scene-next").addEventListener("click", function () { showScene(cur + 1); });
  var hiddenPause = false;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden && !paused) { hiddenPause = true; setPaused(true); }
    else if (!document.hidden && hiddenPause) { hiddenPause = false; setPaused(false); }
  });

  /* ------------------------------------------------------------- i18n */
  function splitLines(el) {
    var parts = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = parts.map(function (p) { return '<span class="ln"><span class="ln-i">' + p + "</span></span>"; }).join("");
  }
  function applyI18n() {
    root.lang = lang;
    document.title = t("meta.title");
    var md = $('meta[name="description"]'); if (md) md.content = t("meta.description");
    $$("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (!v) return;
      if (el.classList.contains("roll")) el.innerHTML = "<i>" + v + "</i>";
      else el.innerHTML = v;
      if (el.hasAttribute("data-split")) splitLines(el);
    });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    $$("[data-lang]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    toggleBtn.setAttribute("aria-label", t(paused ? "hero.play" : "hero.pause"));
    var ml = $(".hdr-menu-label"); if (ml) ml.textContent = t(menuOpen ? "nav.close" : "nav.menu");

    buildScenes();
    buildTicker();
    buildManifesto();
    buildBand();
    renderProfile(); renderPractice(); renderProcess(); renderPubs(); renderContact(); renderAreas();
    $$("[data-split]").forEach(function (el) { if (el.dataset.seen) el.classList.add("is-visible"); });
  }
  function setLang(next) {
    if (next === lang || !I18N[next]) return;
    lang = next;
    try { localStorage.setItem("bb-lang", lang); } catch (e) {}
    root.classList.add("leaving");
    setTimeout(function () {
      applyI18n(); fitFooter();
      window.scrollBy(0, 0);
      root.classList.remove("leaving");
    }, reduceMotion ? 0 : 720);
  }
  $$("[data-lang]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); if (menuOpen) setMenu(false); }); });

  /* ------------------------------------------------------------ ticker */
  function buildTicker() {
    var items = t("ticker").split("|").map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("");
    $("#ticker-track").innerHTML = items + items + items + items;
  }

  /* --------------------------------------------------------- manifesto */
  var mWords = [];
  function buildManifesto() {
    var src = t("profile.manifesto");
    var html = src.split(/(\*[^*]+\*)/).map(function (seg) {
      if (!seg) return "";
      var em = seg.charAt(0) === "*";
      var words = (em ? seg.slice(1, -1) : seg).split(/(\s+)/);
      return words.map(function (w) {
        if (!w.trim()) return w;
        return em ? '<em class="w">' + esc(w) + "</em>" : '<span class="w">' + esc(w) + "</span>";
      }).join("");
    }).join("");
    var m = $("#manifesto");
    m.innerHTML = html;
    mWords = $$(".w", m);
  }

  /* --------------------------------------------------------- scroll band */
  var bandTrack = $("#band-track");
  function buildBand() {
    var s = t("band") + " ";
    bandTrack.textContent = s + s + s;
  }

  /* -------------------------------------------------------- page render */
  function renderProfile() {
    var rows = [
      ["profile.education", L(C.profile.education)], ["profile.experience", L(C.profile.experience)],
      ["profile.qualifications", L(C.profile.qualifications)], ["profile.languages", L(C.profile.languages)],
      ["profile.memberships", L(C.profile.memberships)], ["profile.license", C.person.licenseNumber]
    ].filter(function (r) { return r[1] || C.previewMode; });
    $("#profile-facts").innerHTML = rows.map(function (r) {
      return "<div><dt>" + esc(t(r[0])) + "</dt><dd>" + (r[1] ? esc(r[1]) : pending()) + "</dd></div>";
    }).join("");
    $(".profile-facts").hidden = !rows.length;
  }

  var openIdx = -1;
  function renderPractice() {
    $("#practice-count").textContent = pad(C.practiceAreas.length);
    $("#practice-list").innerHTML = C.practiceAreas.map(function (p, i) {
      var it = L(p), open = i === openIdx;
      return '<li class="practice-item' + (open ? " is-open" : "") + '" data-reveal>' +
        '<h3><button class="practice-btn" type="button" id="pb-' + i + '" aria-expanded="' + open + '" aria-controls="pp-' + i + '">' +
        '<span class="practice-num">' + pad(i + 1) + '</span><span class="practice-name">' + esc(it.t) + "</span>" +
        '<span class="practice-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M6 18L18 6M8 6h10v10" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></span>' +
        '</button></h3><div class="practice-panel" id="pp-' + i + '" role="region" aria-labelledby="pb-' + i + '"><div><p>' + esc(it.d) + "</p></div></div></li>";
    }).join("");
    $("#practice-note").hidden = !(C.previewMode && !C.practiceAreasVerified);
    observeReveals();
  }
  $("#practice-list").addEventListener("click", function (e) {
    var btn = e.target.closest(".practice-btn"); if (!btn) return;
    var li = btn.closest(".practice-item");
    var items = $$(".practice-item", this);
    var willOpen = btn.getAttribute("aria-expanded") !== "true";
    items.forEach(function (it) { it.classList.remove("is-open"); $(".practice-btn", it).setAttribute("aria-expanded", "false"); });
    if (willOpen) { li.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
    openIdx = willOpen ? items.indexOf(li) : -1;
  });

  function renderProcess() {
    $("#process-list").innerHTML = C.process.map(function (s, i) {
      var it = L(s);
      return '<li><span class="step-num" aria-hidden="true">' + pad(i + 1) + "</span><h3>" + esc(it.t) + "</h3><p>" + esc(it.d) + "</p></li>";
    }).join("");
    $("#process-note").hidden = !(C.previewMode && !C.processVerified);
  }

  function renderPubs() {
    var has = C.publications && C.publications.length, show = has || C.previewMode;
    $("#publikime").hidden = !show;
    $$("[data-pub-link]").forEach(function (li) { li.hidden = !show; });
    var el = $("#pub-list");
    if (!has) { el.innerHTML = '<p class="pub-empty"><span>—</span><span>' + esc(t("pub.empty")) + "</span></p>"; return; }
    var fmt = new Intl.DateTimeFormat(lang === "sq" ? "sq-AL" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
    el.innerHTML = '<ul class="pub-list">' + C.publications.map(function (p) {
      var it = L(p);
      return '<li class="pub-item"><a href="' + esc(p.url || "#") + '">' +
        (p.date ? '<time datetime="' + esc(p.date) + '">' + esc(fmt.format(new Date(p.date))) + "</time>" : "<span></span>") +
        "<div><h3>" + esc(it.t) + "</h3>" + (it.d ? "<p>" + esc(it.d) + "</p>" : "") + '</div><span class="link-line">' + esc(t("pub.read")) + "</span></a></li>";
    }).join("") + "</ul>";
  }

  function renderContact() {
    var c = C.contact, addr = L(C.person.address) || t("contact.officeLine"), rows = [["contact.office", esc(addr)]];
    var tel = c.phone ? '<a href="tel:' + esc(c.phoneHref || c.phone.replace(/\s+/g, "")) + '">' + esc(c.phone) + "</a>" : "";
    var mail = c.email ? '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>" : "";
    if (tel || C.previewMode) rows.push(["contact.phone", tel || pending()]);
    if (mail || C.previewMode) rows.push(["contact.email", mail || pending()]);
    if (L(c.hours) || C.previewMode) rows.push(["contact.hours", L(c.hours) ? esc(L(c.hours)) : pending()]);
    $("#contact-list").innerHTML = rows.map(function (r) { return "<div><dt>" + esc(t(r[0])) + "</dt><dd>" + r[1] + "</dd></div>"; }).join("");

    var map = $("#map");
    if (c.mapEmbedUrl) {
      map.innerHTML = '<iframe src="' + esc(c.mapEmbedUrl) + '" title="Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
        (c.mapLinkUrl ? '<p style="margin-top:14px"><a class="link-line" href="' + esc(c.mapLinkUrl) + '" target="_blank" rel="noopener">' + esc(t("contact.openMap")) + "</a></p>" : "");
    } else if (C.previewMode) {
      map.innerHTML = '<div class="map-pending"><strong>' + esc(t("contact.officeLine")) + "</strong><span>" + esc(t("contact.mapPending")) + "</span></div>";
    } else map.innerHTML = "";

    var f = ["<li>" + esc(addr) + "</li>"];
    if (tel) f.push("<li>" + tel + "</li>");
    if (mail) f.push("<li>" + mail + "</li>");
    if (!tel && !mail && C.previewMode) f.push("<li>" + pending() + "</li>");
    $("#footer-contact").innerHTML = f.join("");
  }

  function renderAreas() {
    var sel = $("#f-area"), v = sel.value;
    sel.innerHTML = '<option value="">' + esc(t("form.area")) + " — " + esc(t("form.areaPick")) + "</option>" +
      C.practiceAreas.map(function (p) { var n = L(p).t; return '<option value="' + esc(n) + '">' + esc(n) + "</option>"; }).join("") +
      '<option value="other">' + esc(t("form.areaOther")) + "</option>";
    sel.value = v;
  }

  /* ------------------------------------------------------------- form */
  var form = $("#contact-form"), statusEl = $("#form-status");
  function setErr(input, key) {
    var f = input.closest(".field"), e = $(".field-error", f);
    f.classList.toggle("has-error", !!key); e.textContent = key ? t(key) : "";
    if (key) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
  }
  function validate() {
    var ok = true, first = null, el = form.elements;
    function chk(i, k) { setErr(i, k); if (k) { ok = false; first = first || i; } }
    chk(el.name, el.name.value.trim() ? null : "form.required");
    chk(el.email, !el.email.value.trim() ? "form.required" : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.email.value.trim()) ? null : "form.invalidEmail"));
    chk(el.message, el.message.value.trim() ? null : "form.required");
    chk(el.consent, el.consent.checked ? null : "form.needConsent");
    if (first) first.focus();
    return ok;
  }
  function status(k, err) { statusEl.hidden = false; statusEl.textContent = t(k); statusEl.classList.toggle("is-error", !!err); }
  form.addEventListener("submit", function (e) {
    e.preventDefault(); statusEl.hidden = true;
    if (!validate()) return;
    if (!C.form.endpoint) { status("form.notConnected", true); return; }
    var btn = $('button[type="submit"]', form), lbl = $(".btn-label", btn);
    btn.disabled = true; lbl.textContent = t("form.sending");
    fetch(C.form.endpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
      .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); status("form.ok"); })
      .catch(function () { status("form.fail", true); })
      .then(function () { btn.disabled = false; lbl.textContent = t("form.submit"); });
  });
  form.addEventListener("input", function (e) { if (e.target.closest(".has-error")) setErr(e.target, null); });

  /* ------------------------------------------------------------ header */
  var hdr = $(".hdr"), hero = $(".hero");
  var navLinks = $$(".hdr-nav a");

  /* -------------------------------------------------------------- menu */
  var menuBtn = $(".hdr-menu"), menu = $("#menu"), menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    menuBtn.setAttribute("aria-expanded", String(open));
    $(".hdr-menu-label").textContent = t(open ? "nav.close" : "nav.menu");
    menuBtn.setAttribute("aria-label", t(open ? "nav.close" : "nav.menu"));
    root.classList.toggle("menu-open", open);
    if (open) { menu.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add("is-open"); }); }); document.body.style.overflow = "hidden"; }
    else { menu.classList.remove("is-open"); document.body.style.overflow = ""; setTimeout(function () { if (!menuOpen) menu.hidden = true; }, 900); }
  }
  menuBtn.addEventListener("click", function () { setMenu(!menuOpen); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menuOpen) { setMenu(false); menuBtn.focus(); } });

  /* ------------------------------------------------------------ footer */
  var footGiant = $("#foot-giant");
  function fitFooter() {
    var span = $("span", footGiant), txt = "Blerim Bala";
    var px = parseFloat(getComputedStyle(footGiant).paddingLeft) || 24;
    var r = fit(txt, footGiant.clientWidth - px * 2 - 2, window.innerWidth * 0.2, 20, 900);
    footGiant.style.fontSize = r.fs + "px";
    footGiant.style.fontStretch = r.st + "%";
    if (!span.dataset.built) { span.innerHTML = chars(txt); span.dataset.built = "1"; }
  }

  /* ------------------------------------------------- scroll-linked FX */
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    hdr.classList.toggle("is-solid", y > hero.offsetHeight - 76);

    if (mWords.length) {
      var r = $("#manifesto").getBoundingClientRect();
      var p = (vh * 0.85 - r.top) / (r.height + vh * 0.3);
      var n = reduceMotion ? mWords.length : Math.round(Math.max(0, Math.min(1, p)) * mWords.length);
      mWords.forEach(function (w, i) { w.classList.toggle("on", i < n); });
    }
    var win = bandTrack.parentNode.parentNode.getBoundingClientRect();
    if (win.bottom > 0 && win.top < vh) {
      var q = (vh - win.top) / (vh + win.height);
      var max = bandTrack.scrollWidth - window.innerWidth;
      bandTrack.style.transform = "translate3d(" + (-q * max * 0.6) + "px,0,0)";
    }
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  if ("IntersectionObserver" in window) {
    var secObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id === "bashkepunimi" ? "fushat" : e.target.id;
        navLinks.forEach(function (a) { if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { secObs.observe(s); });
  }

  /* ----------------------------------------------------------- reveals */
  var revObs = ("IntersectionObserver" in window && !reduceMotion) ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-visible"); e.target.dataset.seen = "1";
      revObs.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.05 }) : null;
  function observeReveals() {
    $$("[data-reveal]:not(.is-visible), [data-split]:not(.is-visible), .steps, #foot-giant").forEach(function (el, i) {
      if (revObs) { el.style.transitionDelay = el.matches(".practice-item") ? (i % 8) * 50 + "ms" : ""; revObs.observe(el); }
      else { el.classList.add("is-visible"); el.dataset.seen = "1"; }
    });
  }

  /* -------------------------------------------------- page transition */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[data-transition]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || reduceMotion) return;
    e.preventDefault();
    root.classList.add("leaving");
    setTimeout(function () { location.href = a.href; }, 650);
  });
  window.addEventListener("pageshow", function () { root.classList.remove("leaving"); });

  /* -------------------------------------------------------------- init */
  $("#year").textContent = new Date().getFullYear();
  applyI18n();
  observeReveals();
  if (reduceMotion) setPaused(true);

  var resizeT;
  window.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () { fitScenes(); fitFooter(); onScroll(); if (menuOpen && innerWidth > 1180) setMenu(false); }, 120);
  });

  function start() {
    root.classList.add("is-ready");
    schedule();
    onScroll();
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
    fitScenes(); fitFooter();
    if (!root.classList.contains("intro")) { start(); return; }
    var counter = $(".ic-count b"), t0 = performance.now(), D = 1000;
    (function tick(now) {
      var p = Math.min(1, (now - t0) / D);
      counter.textContent = ("00" + Math.round(p * 100)).slice(-3);
      if (p < 1) return requestAnimationFrame(tick);
      root.classList.add("intro-out");
      setTimeout(start, 250);
      setTimeout(function () { root.classList.remove("intro", "intro-out"); }, 1100);
      try { sessionStorage.setItem("bb-intro", "1"); } catch (e) {}
    })(t0);
  });
})();
