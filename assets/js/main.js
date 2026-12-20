/* Blerim Bala: site behaviour (vanilla JS, no dependencies) */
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
      /* both files in every slot; the stylesheet shows the one for the mode */
      if (b.logoDark) html += '<img class="logo-dark" src="' + esc(b.logoDark) + '" alt="">';
      if (b.logoLight) html += '<img class="logo-light" src="' + esc(b.logoLight) + '" alt="">';
      if (html) el.innerHTML = html; else el.hidden = true;
    });
  })();

  /* ------------------------------------------------------------- scenes */
  var sceneWrap = $("#stage-scenes");
  var THEMES_DARK = {
    platinum: { bg: "#142536", word: "#FFFFFF", outline: false },
    navy:     { bg: "#0F1D2B", word: "#A9C1D6", outline: false },
    ivory:    { bg: "#1B3046", word: "#FFFFFF", outline: true },
    charcoal: { bg: "#0B1621", word: "#FFFFFF", outline: false }
  };
  var THEMES_LIGHT = {
    platinum: { bg: "#F4F1EC", word: "#142536", outline: false },
    navy:     { bg: "#ECE7DF", word: "#3A6287", outline: false },
    ivory:    { bg: "#FAF8F4", word: "#142536", outline: true },
    charcoal: { bg: "#E5DFD5", word: "#142536", outline: false }
  };
  var THEMES = root.classList.contains("light") ? THEMES_LIGHT : THEMES_DARK;
  var sceneEls = [], cur = 0, zTop = 1, sceneTimer = null, paused = reduceMotion;
  var bars = $("#scene-bars");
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
        '<span class="scene-meta">N° ' + pad(i + 1) + " · Blerim Bala</span>";
      sceneWrap.appendChild(el);
      return el;
    });
    if (bars) bars.innerHTML = SCENES.map(function () { return "<i></i>"; }).join("");
    fitScenes();
    setTheme(cur);
    paintBars();
    setCaption();
  }

  /* fit a word to a width by font size (Amagro has a single static weight) */
  var meter = document.createElement("span");
  meter.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;left:-9999px;top:0;font-family:Amagro,serif;font-weight:700;text-transform:uppercase;line-height:1;font-size:100px";
  document.body.appendChild(meter);
  function measure(text) { meter.textContent = text; return meter.getBoundingClientRect().width / 100; }
  function fit(text, target, maxFs, minFs) {
    var fs = Math.min(maxFs, target / measure(text));
    if (fs >= minFs) return { fs: fs, over: 0 };
    return { fs: minFs, over: Math.max(0, measure(text) * minFs - target) };
  }
  function fitScenes() {
    var px = parseFloat(getComputedStyle($(".hero-top")).paddingLeft) || 24;
    var vw = window.innerWidth, vh = window.innerHeight, mobile = vw <= 760;
    var target = vw - px * 2;
    var maxFs = mobile ? vw * 0.17 : Math.min(vh * 0.2, vw * 0.15);
    var minFs = maxFs * 0.62;
    var bottom = 0;
    sceneEls.forEach(function (el, i) {
      var r = fit(L(SCENES[i]).w, target, maxFs, minFs);
      var w = $(".scene-word", el);
      w.style.fontSize = r.fs + "px";
      el.classList.toggle("is-long", r.over > 0);
      el.style.setProperty("--shift", (-r.over) + "px");
      bottom = Math.max(bottom, w.getBoundingClientRect().bottom);
    });
    /* the portrait always starts below the big word: the two never touch */
    var gap = mobile ? 10 : 28, floor = vh;
    if (mobile) { /* phones: the portrait ends where the headline block begins */
      var blk = $(".hero-block").getBoundingClientRect();
      floor = Math.min(vh, blk.top + window.scrollY);
    }
    root.style.setProperty("--photo-b", Math.round(vh - floor) + "px");
    var room = floor - bottom - gap;
    var cap = mobile ? vh * 0.8 : Math.min(vh * 0.9, vw * 0.56);
    if (!mobile) { /* never let the portrait reach the headline block */
      var right = 0;
      $$(".hero-block > *").forEach(function (c) { right = Math.max(right, c.getBoundingClientRect().right); });
      cap = Math.min(cap, (vw * 0.96 - right - 32) / (1007 / 1285));
    }
    root.style.setProperty("--photo-h", Math.round(Math.max(mobile ? 160 : 320, Math.min(cap, room))) + "px");
  }

  function setTheme(i) {
    Object.keys(THEMES).forEach(function (k) { root.classList.remove("theme-" + k); });
    root.classList.add("theme-" + SCENES[i].theme);
  }
  function paintBars() {
    if (!bars) return;
    $$("i", bars).forEach(function (b, i) {
      b.classList.toggle("done", i < cur);
      b.classList.remove("on");
      if (i === cur) { void b.offsetWidth; b.classList.add("on"); }
    });
    var c = $("#scene-cur"); if (c) c.textContent = pad(cur + 1);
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
    paintModeButtons();
    buildTicker();
    buildManifesto();
    buildBand();
    renderProfile(); renderPractice(); renderProcess(); renderPubs(); renderContact(); renderAreas();
    $$("[data-split]").forEach(function (el) { if (el.dataset.seen) el.classList.add("is-visible"); });
  }
  /* ------------------------------------------------------ dark / light */
  function paintModeButtons() {
    var light = root.classList.contains("light");
    $$("[data-mode-toggle]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(light));
      b.setAttribute("aria-label", t(light ? "mode.toDark" : "mode.toLight"));
      b.setAttribute("title", t(light ? "mode.toDark" : "mode.toLight"));
    });
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", light ? "#F4F1EC" : "#142536");
  }
  function setMode(light) {
    function apply() {
      root.classList.toggle("light", light);
      try { localStorage.setItem("bb-mode", light ? "light" : "dark"); } catch (e) {}
      THEMES = light ? THEMES_LIGHT : THEMES_DARK;
      buildScenes();
      paintModeButtons();
    }
    if (reduceMotion) { apply(); return; }
    root.classList.add("leaving");
    setTimeout(function () { apply(); root.classList.remove("leaving"); }, 720);
  }
  $$("[data-mode-toggle]").forEach(function (b) {
    b.addEventListener("click", function () { setMode(!root.classList.contains("light")); });
  });

  function setLang(next) {
    if (next === lang || !I18N[next]) return;
    lang = next;
    try { localStorage.setItem("bb-lang", lang); } catch (e) {}
    root.classList.add("leaving");
    setTimeout(function () {
      applyI18n(); fitFooter(); setupHScroll(); onScroll();
      window.scrollBy(0, 0);
      root.classList.remove("leaving");
    }, reduceMotion ? 0 : 720);
  }
  $$("[data-lang]").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); if (menuOpen) setMenu(false); }); });

  /* ------------------------------------------------------------ ticker */
  function buildTicker() {
    var items = t("ticker").split("|").map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("");
    var track = $("#ticker-track");
    if (track) track.innerHTML = items + items + items + items;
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
    ].filter(function (r) { return r[1]; }); /* unconfirmed facts are simply not shown */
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
    if (!has) { el.innerHTML = '<p class="pub-empty"><span>·</span><span>' + esc(t("pub.empty")) + "</span></p>"; return; }
    var fmt = new Intl.DateTimeFormat(lang === "sq" ? "sq-AL" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
    el.innerHTML = '<ul class="pub-list">' + C.publications.map(function (p) {
      var it = L(p);
      return '<li class="pub-item"><a href="' + esc(p.url || "#") + '">' +
        (p.date ? '<time datetime="' + esc(p.date) + '">' + esc(fmt.format(new Date(p.date))) + "</time>" : "<span></span>") +
        "<div><h3>" + esc(it.t) + "</h3>" + (it.d ? "<p>" + esc(it.d) + "</p>" : "") + '</div><span class="link-line">' + esc(t("pub.read")) + "</span></a></li>";
    }).join("") + "</ul>";
  }

  function renderContact() {
    var c = C.contact, addr = L(C.person.address) || t("contact.officeLine");
    var note = L(C.person.addressNote);
    var rows = [];
    var phones = (c.phones || []).filter(function (p) { return p && p.display; });
    var tel = phones.map(function (p) {
      return '<a href="tel:' + esc(p.href || p.display.replace(/\s+/g, "")) + '">' + esc(p.display) + "</a>";
    }).join("<br>");
    var mail = c.email ? '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>" : "";
    if (tel || C.previewMode) rows.push(["contact.phone", tel || pending()]);
    if (mail || C.previewMode) rows.push(["contact.email", mail || pending()]);
    if (L(c.hours) || C.previewMode) rows.push(["contact.hours", L(c.hours) ? esc(L(c.hours)) : pending()]);
    $("#contact-list").innerHTML = rows.map(function (r) { return "<div><dt>" + esc(t(r[0])) + "</dt><dd>" + r[1] + "</dd></div>"; }).join("");

    var map = $("#map");
    var card = L(C.person.addressCard) || {};
    var embed = (c.mapLat && c.mapLng)
      ? "https://maps.google.com/maps?q=" + encodeURIComponent(c.mapLat + "," + c.mapLng) + "&t=p&z=17&output=embed"
      : c.mapEmbedUrl;
    if (embed) {
      map.innerHTML =
        '<div class="map-frame">' +
          '<iframe src="' + esc(embed) + '" title="Google Maps: ' + esc(addr) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
        '</div>' +
        '<div class="map-card">' +
          '<p class="map-k"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="9.5" r="2.4" fill="currentColor"/></svg>' + esc(t("map.label")) + "</p>" +
          '<p class="map-street">' + esc(card.street || addr) + "</p>" +
          (card.detail ? '<p class="map-detail">' + esc(card.detail) + "</p>" : "") +
          (card.city ? '<p class="map-city">' + esc(card.city) + "</p>" : "") +
          (note ? '<p class="map-note">' + esc(note) + "</p>" : "") +
          (c.mapLinkUrl ? '<a class="map-btn" href="' + esc(c.mapLinkUrl) + '" target="_blank" rel="noopener"><span>' + esc(t("map.directions")) + '</span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></a>' : "") +
        "</div>";
    } else if (C.previewMode) {
      map.innerHTML = '<div class="map-pending"><strong>' + esc(t("contact.officeLine")) + "</strong><span>" + esc(t("contact.mapPending")) + "</span></div>";
    } else map.innerHTML = "";

    var f = ["<li>" + esc(addr) + "</li>"];
    phones.forEach(function (p) { f.push('<li><a href="tel:' + esc(p.href || p.display.replace(/\s+/g, "")) + '">' + esc(p.display) + "</a></li>"); });
    if (mail) f.push("<li>" + mail + "</li>");
    if (!tel && !mail && C.previewMode) f.push("<li>" + pending() + "</li>");
    $("#footer-contact").innerHTML = f.join("");
  }

  function renderAreas() {
    var sel = $("#f-area"), v = sel.value;
    sel.innerHTML = '<option value="">' + esc(t("form.area")) + ": " + esc(t("form.areaPick")) + "</option>" +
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
  var WA = String(C.form.whatsapp || "").replace(/\D/g, "");
  if (WA) $('button[type="submit"] .btn-label', form).setAttribute("data-i18n", "form.submitWa");
  function whatsappText() {
    var el = form.elements, area = el.area.value;
    if (area === "other") area = t("form.areaOther");
    var rows = [t("form.waTitle"), "",
      t("form.waName") + ": " + el.name.value.trim(),
      t("form.waEmail") + ": " + el.email.value.trim()];
    if (el.phone.value.trim()) rows.push(t("form.waPhone") + ": " + el.phone.value.trim());
    if (area) rows.push(t("form.waArea") + ": " + area);
    rows.push("", t("form.waMessage") + ":", el.message.value.trim());
    return rows.join("\n");
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault(); statusEl.hidden = true;
    if (!validate()) return;
    if (WA) {
      var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(whatsappText());
      var w = window.open(url, "_blank");
      if (w) { try { w.opener = null; } catch (err) {} } else location.href = url;
      status("form.waOpened");
      return;
    }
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
    var r = fit(txt, footGiant.clientWidth - px * 2 - 2, window.innerWidth * 0.2, 20);
    if (!span.dataset.built) { span.innerHTML = chars(txt); span.dataset.built = "1"; }
    footGiant.style.fontSize = r.fs + "px";
    /* correct against the real rendered width (per-letter spans space differently) */
    var target = footGiant.clientWidth - px * 2 - 2, real = span.getBoundingClientRect().width;
    if (real > 0) footGiant.style.fontSize = (r.fs * Math.min(1.2, target / real)) + "px";
    /* designer credit: half the giant name, shrunk if it would not fit */
    var cr = $("#foot-credit");
    if (cr) {
      var half = parseFloat(footGiant.style.fontSize) / 2;
      cr.style.fontSize = half + "px";
      var w = cr.getBoundingClientRect().width;
      if (w > target) cr.style.fontSize = (half * target / w) + "px";
    }
  }

  /* ------------- phones: process cards slide sideways as the page scrolls */
  var hs = null;
  function setupHScroll() {
    var sec = $("#bashkepunimi"), list = $("#process-list");
    if (!sec || !list) return;
    var wrap = $(".wrap", sec);
    root.classList.remove("hs"); hs = null;
    sec.style.height = ""; wrap.style.top = ""; list.style.transform = "";
    if (window.innerWidth > 760 || reduceMotion || !list.children.length) return;
    root.classList.add("hs");
    var hdrH = parseFloat(getComputedStyle(root).getPropertyValue("--hdr")) || 64;
    var stick = hdrH + 8;
    var last = list.lastElementChild;
    var lr = list.getBoundingClientRect();
    var travel = last.getBoundingClientRect().right - (lr.right - parseFloat(getComputedStyle(list).paddingRight));
    if (travel <= 0 || wrap.offsetHeight > window.innerHeight - stick) { root.classList.remove("hs"); return; }
    sec.style.height = (sec.offsetHeight + travel) + "px";
    wrap.style.top = stick + "px";
    hs = { sec: sec, list: list, travel: travel, stick: stick, pad: parseFloat(getComputedStyle(sec).paddingTop) };
  }

  /* ------------------------------------------------- scroll-linked FX */
  var ticking = false;
  var mCta = $(".m-cta"), contactSec = $("#kontakti");
  function onScroll() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    hdr.classList.toggle("is-solid", y > hero.offsetHeight - 76);
    var pinned = false;
    if (hs) {
      var hsr = hs.sec.getBoundingClientRect();
      var hp = (hs.stick - (hsr.top + hs.pad)) / hs.travel;
      pinned = hsr.top + hs.pad <= hs.stick + 1 && hsr.bottom > vh * 0.6;
      hp = Math.max(0, Math.min(1, hp));
      hs.list.style.transform = "translate3d(" + (-hp * hs.travel).toFixed(1) + "px,0,0)";
    }

    if (mWords.length) {
      var r = $("#manifesto").getBoundingClientRect();
      var p = (vh * 0.85 - r.top) / (r.height + vh * 0.3);
      var n = reduceMotion ? mWords.length : Math.round(Math.max(0, Math.min(1, p)) * mWords.length);
      mWords.forEach(function (w, i) { w.classList.toggle("on", i < n); });
    }
    if (mCta) mCta.classList.toggle("is-on", !pinned && y > vh * 0.85 && contactSec.getBoundingClientRect().top > vh * 0.5);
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
    resizeT = setTimeout(function () { fitScenes(); fitFooter(); setupHScroll(); onScroll(); if (menuOpen && innerWidth > 1180) setMenu(false); }, 120);
  });

  function start() {
    root.classList.add("is-ready");
    schedule();
    onScroll();
  }
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
    fitScenes(); fitFooter(); setupHScroll();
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
