/* Blerim Bala — site behaviour (no dependencies) */
(function () {
  "use strict";

  var C = window.SITE_CONFIG;
  var I18N = window.SITE_I18N;
  var doc = document.documentElement;
  doc.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = readLang();

  function readLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q && I18N[q]) return q;
    try { var s = localStorage.getItem("bb-lang"); if (s && I18N[s]) return s; } catch (e) {}
    return C.defaultLanguage || "sq";
  }
  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.sq[key] || ""; }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function L(obj) { return obj ? (obj[lang] || obj.sq || "") : ""; }
  function pendingHTML() { return '<span class="pending">' + esc(t("pending")) + "</span>"; }

  /* ------------------------------------------------------------ i18n --- */
  function applyI18n() {
    doc.lang = lang;
    document.title = t("meta.title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = t(el.getAttribute("data-i18n"));
      if (!v) return;
      if (el.closest(".hero-title")) return; // handled by slider
      el.innerHTML = v; // translation strings are trusted, may contain <br>
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    var mt = document.querySelector(".menu-toggle-label");
    if (mt) mt.textContent = t(menuOpen ? "nav.close" : "nav.menu");

    buildHeroLines();
    renderProfile();
    renderPractice();
    renderProcess();
    renderPublications();
    renderContact();
    renderFormOptions();
  }

  function setLang(next) {
    if (next === lang || !I18N[next]) return;
    lang = next;
    try { localStorage.setItem("bb-lang", lang); } catch (e) {}
    document.body.style.transition = "opacity .25s ease";
    document.body.style.opacity = reduceMotion ? "1" : "0.35";
    setTimeout(function () {
      applyI18n();
      document.body.style.opacity = "1";
    }, reduceMotion ? 0 : 220);
  }
  document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  /* ------------------------------------------------------ hero slider --- */
  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-title .slide"));
  var bars = Array.prototype.slice.call(document.querySelectorAll(".slider-bars .bar"));
  var sliderUI = document.querySelector(".slider-ui");
  var currentEl = document.querySelector(".slider-current");
  var current = 0, timer = null, SLIDE_MS = 7000;
  sliderUI.style.setProperty("--slide-ms", SLIDE_MS + "ms");

  function buildHeroLines() {
    slides.forEach(function (s, i) {
      var html = t("hero.s" + (i + 1));
      var lines = html.split(/<br\s*\/?>/i);
      s.innerHTML = lines.map(function (l) {
        return '<span class="ln"><span class="ln-i">' + l + "</span></span>";
      }).join("");
    });
  }

  function go(n, user) {
    n = (n + slides.length) % slides.length;
    if (n === current) return;
    var prev = slides[current];
    prev.classList.remove("is-active");
    prev.classList.add("is-leaving");
    prev.setAttribute("aria-hidden", "true");
    setTimeout(function () { prev.classList.remove("is-leaving"); }, 650);
    slides[n].classList.add("is-active");
    slides[n].removeAttribute("aria-hidden");
    bars.forEach(function (b, i) {
      b.classList.toggle("is-active", i === n);
      b.setAttribute("aria-selected", String(i === n));
    });
    // restart progress animation
    var bar = bars[n].querySelector("i");
    bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
    current = n;
    currentEl.textContent = "0" + (n + 1);
    if (user) restart();
  }
  function restart() {
    clearInterval(timer);
    if (reduceMotion) return;
    timer = setInterval(function () { if (!paused) go(current + 1); }, SLIDE_MS);
  }
  var paused = false;
  function setPaused(p) { paused = p; sliderUI.classList.toggle("is-paused", p); }

  bars.forEach(function (b) { b.addEventListener("click", function () { go(+b.dataset.go, true); }); });
  document.querySelectorAll(".arrow").forEach(function (a) {
    a.addEventListener("click", function () { go(current + +a.dataset.step, true); });
  });
  var heroCopy = document.querySelector(".hero-copy");
  heroCopy.addEventListener("mouseenter", function () { setPaused(true); });
  heroCopy.addEventListener("mouseleave", function () { setPaused(false); });
  heroCopy.addEventListener("focusin", function () { setPaused(true); });
  heroCopy.addEventListener("focusout", function () { setPaused(false); });
  document.addEventListener("visibilitychange", function () { setPaused(document.hidden); });
  if (reduceMotion) sliderUI.classList.add("is-static");

  /* ------------------------------------------------------------ header --- */
  var header = document.querySelector(".site-header");
  function onScroll() { header.classList.toggle("is-compact", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // active nav state
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".main-nav a"));
  if ("IntersectionObserver" in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id === "bashkepunimi" ? "fushat" : e.target.id;
        navLinks.forEach(function (a) {
          if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { secObs.observe(s); });
  }

  /* ------------------------------------------------------- mobile menu --- */
  var menuBtn = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  var menuOpen = false;
  function setMenu(open) {
    menuOpen = open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.querySelector(".menu-toggle-label").textContent = t(open ? "nav.close" : "nav.menu");
    menuBtn.setAttribute("aria-label", t(open ? "nav.close" : "nav.menu"));
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { menu.classList.add("is-open"); });
      document.body.style.overflow = "hidden";
      header.classList.add("is-compact");
    } else {
      menu.classList.remove("is-open");
      document.body.style.overflow = "";
      setTimeout(function () { if (!menuOpen) menu.hidden = true; }, 400);
      onScroll();
    }
  }
  menuBtn.addEventListener("click", function () { setMenu(!menuOpen); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menuOpen) { setMenu(false); menuBtn.focus(); } });
  window.addEventListener("resize", function () { if (menuOpen && window.innerWidth > 1100) setMenu(false); });

  /* ----------------------------------------------------------- profile --- */
  function renderProfile() {
    var el = document.getElementById("profile-facts");
    var rows = [
      ["profile.education", L(C.profile.education)],
      ["profile.experience", L(C.profile.experience)],
      ["profile.qualifications", L(C.profile.qualifications)],
      ["profile.languages", L(C.profile.languages)],
      ["profile.memberships", L(C.profile.memberships)],
      ["profile.license", C.person.licenseNumber]
    ];
    var html = rows.filter(function (r) { return r[1] || C.previewMode; }).map(function (r) {
      return "<div><dt>" + esc(t(r[0])) + "</dt><dd>" + (r[1] ? esc(r[1]) : pendingHTML()) + "</dd></div>";
    }).join("");
    el.innerHTML = html;
    el.hidden = !html;
  }

  /* ---------------------------------------------------------- practice --- */
  var openPractice = -1;
  function renderPractice() {
    var el = document.getElementById("practice-list");
    el.innerHTML = C.practiceAreas.map(function (p, i) {
      var n = (i < 9 ? "0" : "") + (i + 1);
      var item = L(p);
      var open = i === openPractice;
      return '<li class="practice-item' + (open ? " is-open" : "") + '">' +
        '<h3><button class="practice-btn" type="button" aria-expanded="' + open + '" aria-controls="pp-' + i + '" id="pb-' + i + '">' +
        '<span class="practice-num">' + n + "</span>" +
        '<span class="practice-name">' + esc(item.t) + "</span>" +
        '<span class="practice-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.4"/></svg></span>' +
        "</button></h3>" +
        '<div class="practice-panel" id="pp-' + i + '" role="region" aria-labelledby="pb-' + i + '"><div><p>' + esc(item.d) + "</p></div></div></li>";
    }).join("");
    document.getElementById("practice-note").hidden = !(C.previewMode && !C.practiceAreasVerified);
  }
  document.getElementById("practice-list").addEventListener("click", function (e) {
    var btn = e.target.closest(".practice-btn");
    if (!btn) return;
    var li = btn.parentElement.parentElement;
    var idx = Array.prototype.indexOf.call(li.parentElement.children, li);
    var willOpen = btn.getAttribute("aria-expanded") !== "true";
    li.parentElement.querySelectorAll(".practice-item").forEach(function (it) {
      it.classList.remove("is-open");
      it.querySelector(".practice-btn").setAttribute("aria-expanded", "false");
    });
    if (willOpen) { li.classList.add("is-open"); btn.setAttribute("aria-expanded", "true"); }
    openPractice = willOpen ? idx : -1;
  });

  /* ----------------------------------------------------------- process --- */
  function renderProcess() {
    document.getElementById("process-list").innerHTML = C.process.map(function (s, i) {
      var it = L(s);
      return '<li><span class="process-num">0' + (i + 1) + "</span><h3>" + esc(it.t) + "</h3><p>" + esc(it.d) + "</p></li>";
    }).join("");
    document.getElementById("process-note").hidden = !(C.previewMode && !C.processVerified);
  }

  /* ------------------------------------------------------ publications --- */
  function renderPublications() {
    var has = C.publications && C.publications.length > 0;
    var show = has || C.previewMode;
    document.getElementById("publikime").hidden = !show;
    document.querySelectorAll("[data-pub-link]").forEach(function (li) { li.hidden = !show; });
    var el = document.getElementById("pub-list");
    if (!has) {
      el.innerHTML = '<p class="pub-empty"><span>—</span><span>' + esc(t("pub.empty")) + "</span></p>";
      return;
    }
    var fmt = new Intl.DateTimeFormat(lang === "sq" ? "sq-AL" : "en-GB", { day: "numeric", month: "long", year: "numeric" });
    el.innerHTML = "<ul>" + C.publications.map(function (p) {
      var it = L(p);
      var d = p.date ? new Date(p.date) : null;
      return '<li class="pub-item"><a href="' + esc(p.url || "#") + '">' +
        (d ? '<time datetime="' + esc(p.date) + '">' + esc(fmt.format(d)) + "</time>" : "<span></span>") +
        "<div><h3>" + esc(it.t) + "</h3>" + (it.d ? "<p>" + esc(it.d) + "</p>" : "") + "</div>" +
        '<span class="btn-text">' + esc(t("pub.read")) + "</span></a></li>";
    }).join("") + "</ul>";
  }

  /* ----------------------------------------------------------- contact --- */
  function renderContact() {
    var c = C.contact;
    var address = L(C.person.address);
    var rows = [];
    rows.push(["contact.office", esc(address || t("contact.officeLine"))]);
    if (c.phone) rows.push(["contact.phone", '<a href="tel:' + esc(c.phoneHref || c.phone.replace(/\s+/g, "")) + '">' + esc(c.phone) + "</a>"]);
    else if (C.previewMode) rows.push(["contact.phone", pendingHTML()]);
    if (c.email) rows.push(["contact.email", '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a>"]);
    else if (C.previewMode) rows.push(["contact.email", pendingHTML()]);
    var hours = L(c.hours);
    if (hours) rows.push(["contact.hours", esc(hours)]);
    else if (C.previewMode) rows.push(["contact.hours", pendingHTML()]);

    document.getElementById("contact-list").innerHTML = rows.map(function (r) {
      return "<div><dt>" + esc(t(r[0])) + "</dt><dd>" + r[1] + "</dd></div>";
    }).join("");

    var map = document.getElementById("map");
    if (c.mapEmbedUrl) {
      map.innerHTML = '<iframe src="' + esc(c.mapEmbedUrl) + '" title="Google Maps — ' + esc(t("contact.office")) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>' +
        (c.mapLinkUrl ? '<p style="margin-top:14px"><a class="btn-text" href="' + esc(c.mapLinkUrl) + '" target="_blank" rel="noopener">' + esc(t("contact.openMap")) + "</a></p>" : "");
    } else if (C.previewMode) {
      map.innerHTML = '<div class="map-pending"><strong>' + esc(t("contact.officeLine")) + "</strong><span>" + esc(t("contact.mapPending")) + "</span></div>";
    } else {
      map.innerHTML = "";
    }

    var fc = document.getElementById("footer-contact");
    var f = ["<li>" + esc(address || t("contact.officeLine")) + "</li>"];
    if (c.phone) f.push('<li><a href="tel:' + esc(c.phoneHref || c.phone.replace(/\s+/g, "")) + '">' + esc(c.phone) + "</a></li>");
    if (c.email) f.push('<li><a href="mailto:' + esc(c.email) + '">' + esc(c.email) + "</a></li>");
    if (!c.phone && !c.email && C.previewMode) f.push("<li>" + pendingHTML() + "</li>");
    fc.innerHTML = f.join("");
  }

  function renderFormOptions() {
    var sel = document.getElementById("f-area");
    var val = sel.value;
    sel.innerHTML = '<option value="">' + esc(t("form.areaPick")) + "</option>" +
      C.practiceAreas.map(function (p) { var n = L(p).t; return '<option value="' + esc(n) + '">' + esc(n) + "</option>"; }).join("") +
      '<option value="other">' + esc(t("form.areaOther")) + "</option>";
    sel.value = val;
  }

  /* -------------------------------------------------------------- form --- */
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");
  function setError(input, key) {
    var field = input.closest(".field");
    var err = field.querySelector(".field-error");
    field.classList.toggle("has-error", !!key);
    err.textContent = key ? t(key) : "";
    if (key) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
  }
  function validate() {
    var ok = true, first = null;
    function check(input, key) { setError(input, key); if (key) { ok = false; first = first || input; } }
    var name = form.elements.name, email = form.elements.email, msg = form.elements.message, consent = form.elements.consent;
    check(name, name.value.trim() ? null : "form.required");
    check(email, !email.value.trim() ? "form.required" : (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim()) ? null : "form.invalidEmail"));
    check(msg, msg.value.trim() ? null : "form.required");
    check(consent, consent.checked ? null : "form.needConsent");
    if (first) first.focus();
    return ok;
  }
  function showStatus(key, isError) {
    statusEl.hidden = false;
    statusEl.textContent = t(key);
    statusEl.classList.toggle("is-error", !!isError);
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    statusEl.hidden = true;
    if (!validate()) return;
    if (!C.form.endpoint) { showStatus("form.notConnected", true); return; }
    var btn = form.querySelector('button[type="submit"]');
    var label = btn.querySelector(".btn-label");
    btn.disabled = true; label.textContent = t("form.sending");
    fetch(C.form.endpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset(); showStatus("form.ok", false);
      })
      .catch(function () { showStatus("form.fail", true); })
      .then(function () { btn.disabled = false; label.textContent = t("form.submit"); });
  });
  form.addEventListener("input", function (e) {
    if (e.target.closest(".field.has-error")) setError(e.target, null);
  });

  /* ----------------------------------------------------- scroll reveal --- */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); obs.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    document.querySelectorAll(".reveal, .process").forEach(function (el) { obs.observe(el); });
  } else {
    document.querySelectorAll(".reveal, .process").forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* -------------------------------------------------------------- init --- */
  document.getElementById("year").textContent = new Date().getFullYear();
  applyI18n();
  restart();
})();
