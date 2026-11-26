/* =========================================================
   AIIMS GUWAHATI — interaction layer
   GSAP + ScrollTrigger + Lenis
   ========================================================= */
(function () {
  "use strict";

  var docEl = document.documentElement;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- graceful fallback ---------- */
  if (!window.gsap || !window.ScrollTrigger) {
    docEl.classList.add("no-anim");
    var l = document.getElementById("loader");
    if (l) l.style.display = "none";
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* =========================================================
     LENIS — smooth scroll
     ========================================================= */
  var lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new Lenis({
      lerp: 0.115,
      wheelMultiplier: 1,
      smoothWheel: true,
      syncTouch: false
    });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    window.__lenis = lenis;
  }

  var scrollTo = function (target, opts) {
    if (lenis) {
      lenis.scrollTo(target, Object.assign({ duration: 0.95, offset: 0 }, opts || {}));
    } else if (typeof target === "string") {
      var el = $(target);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  /* =========================================================
     PRELOADER
     ========================================================= */
  var loader = $("#loader");
  var counterEl = $("#loaderCount");
  var barEl = $("#loaderBar");

  function fillLoaderWord(el) {
    if (!el) return;
    var txt = el.getAttribute("data-word") || "";
    el.textContent = txt;
  }
  fillLoaderWord($("[data-word='AIIMS']"));
  fillLoaderWord($("[data-word='GUWAHATI']"));

  function heroIntro() {
    var tl = gsap.timeline({ defaults: { ease: "power4.out" } });
    tl.to(".hero .line__in", { y: 0, yPercent: 0, duration: 1.0, stagger: 0.07 }, 0)
      .from(".hero__top", { y: 26, opacity: 0, duration: 0.7 }, 0.1)
      .from(".hero__foot", { y: 22, opacity: 0, duration: 0.7 }, 0.28)
      .from(".hero__est", { opacity: 0, y: 12, duration: 0.6 }, 0.36)
      .from(".hero__counter", { opacity: 0, duration: 0.6 }, 0.6);
    return tl;
  }

  var countProxy = { v: 0 };
  var loadTl = gsap.timeline({
    onComplete: function () {
      if (loader) loader.classList.add("is-done");
    }
  });

  if (reduced || !loader) {
    if (loader) loader.style.display = "none";
    gsap.set(".hero .line__in", { yPercent: 0 });
    startSlideshow();
    afterLoad();
  } else {
    if (lenis) lenis.stop();
    document.body.classList.add("is-locked");

    loadTl.to(loader.querySelector(".loader__mark"), { opacity: 1, duration: 0.35, ease: "power2.out" }, 0.1)
      .to(".loader__word", { y: 0, yPercent: 0, duration: 0.65, stagger: 0.06, ease: "power4.out" }, 0.1)
      .fromTo(".loader__top, .loader__bottom", { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.18)
      .to(countProxy, {
        v: 100,
        duration: 1.0,
        ease: "power2.inOut",
        onUpdate: function () {
          var v = Math.round(countProxy.v);
          if (counterEl) counterEl.textContent = String(v).padStart(3, "0");
          if (barEl) gsap.set(barEl, { scaleX: v / 100 });
        }
      }, 0.2)
      .to({}, { duration: 0.05 })
      .add(function () { loader.classList.add("is-leaving"); })
      .to(".loader__curtain i", { yPercent: -100, duration: 0.75, stagger: 0.05, ease: "power4.inOut" }, "<")
      .add(heroIntro, "-=0.4")
      .add(function () {
        loader.style.display = "none";
        document.body.classList.remove("is-locked");
        if (lenis) lenis.start();
        startSlideshow();
        afterLoad();
      });
  }

  /* =========================================================
     HERO SLIDESHOW
     ========================================================= */
  var slides = $$(".hero__slide");
  var slideIdxEl = $("#heroSlideIdx");
  var slideIndex = 0;
  var slideTimer = null;

  function setSlide(n) {
    if (!slides.length) return;
    slideIndex = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle("is-active", i === slideIndex); });
    if (slideIdxEl) slideIdxEl.textContent = String(slideIndex + 1).padStart(2, "0");
  }
  function startSlideshow() {
    if (reduced || !slides || !slides.length || slideTimer) return;
    slideTimer = gsap.delayedCall(4.2, function tick() {
      setSlide(slideIndex + 1);
      slideTimer = gsap.delayedCall(4.2, tick);
    });
  }

  /* =========================================================
     HEADER
     ========================================================= */
  var header = $("#header");
  var lastScroll = 0;

  if (header) {
    ScrollTrigger.create({
      trigger: ".hero",
      start: "bottom top+=70",
      onEnter: function () { header.classList.add("is-solid"); },
      onLeaveBack: function () { header.classList.remove("is-solid"); }
    });
  }

  function onScrollDirection(y) {
    if (!header) return;
    var menu = $("#menu");
    if (menu && menu.classList.contains("is-open")) return;
    if (y > lastScroll + 4 && y > 320) header.classList.add("is-hidden");
    else if (y < lastScroll - 4 || y < 120) header.classList.remove("is-hidden");
    lastScroll = y;
  }
  if (lenis) lenis.on("scroll", function (e) { onScrollDirection(e.scroll); });
  else window.addEventListener("scroll", function () { onScrollDirection(window.scrollY); }, { passive: true });

  /* =========================================================
     MENU
     ========================================================= */
  var menu = $("#menu");
  var menuBtn = $("#menuBtn");
  var menuClose = $("#menuClose");
  var menuOpen = false;
  var lastMenuFocus = null;

  function openMenu() {
    if (!menu || menuOpen) return;
    menuOpen = true;
    lastMenuFocus = document.activeElement;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    header.classList.add("is-open");
    header.classList.remove("is-hidden");
    menuBtn.setAttribute("aria-expanded", "true");
    if (lenis) lenis.stop();
    document.body.classList.add("is-locked");
    gsap.killTweensOf(".menu__link, .menu__foot > *");
    gsap.fromTo(".menu__link", { yPercent: 120, opacity: 0 }, {
      yPercent: 0, opacity: 1, duration: 0.65, stagger: 0.04, ease: "power4.out", delay: 0.12
    });
    gsap.fromTo(".menu__foot > *", { y: 18, opacity: 0 }, {
      y: 0, opacity: 1, duration: 0.55, stagger: 0.05, ease: "power3.out", delay: 0.32
    });
    setTimeout(function () {
      if (menuClose) menuClose.focus({ preventScroll: true });
    }, 80);
  }

  function closeMenu(cb) {
    if (!menu || !menuOpen) { if (cb) cb(); return; }
    menuOpen = false;
    gsap.killTweensOf(".menu__link, .menu__foot > *");
    gsap.to(".menu__link", {
      yPercent: -120, opacity: 0, duration: 0.3, stagger: 0.02, ease: "power3.in",
      onComplete: function () {
        menu.classList.remove("is-open");
        menu.setAttribute("aria-hidden", "true");
        header.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        document.body.classList.remove("is-locked");
        if (lenis) lenis.start();
        gsap.set(".menu__link", { clearProps: "all" });
        var back = lastMenuFocus && lastMenuFocus !== document.body && lastMenuFocus !== document.documentElement && document.contains(lastMenuFocus) ? lastMenuFocus : menuBtn;
        if (back && !cb) back.focus({ preventScroll: true });
        lastMenuFocus = null;
        if (cb) cb();
      }
    });
  }

  if (menuBtn) menuBtn.addEventListener("click", function () { menuOpen ? closeMenu() : openMenu(); });
  if (menuClose) menuClose.addEventListener("click", function () { closeMenu(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (menuOpen) closeMenu();
      closeLightbox();
    }
    if (e.key === "Tab" && menuOpen && menu) {
      var items = $$('a[href], button:not([disabled])', menu);
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus({ preventScroll: true });
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus({ preventScroll: true });
      }
    }
  });

  /* =========================================================
     ANCHOR NAVIGATION
     ========================================================= */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var hash = a.getAttribute("href");
      if (!hash || hash === "#") return;
      e.preventDefault();
      var go = function () {
        var target = hash;
        if (hash === "#home" || hash === "#top") { scrollTo(0); target = "#main"; }
        else scrollTo(hash);
        var el = $(target);
        if (el) {
          if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
          el.focus({ preventScroll: true });
        }
      };
      if (menuOpen) closeMenu(go);
      else go();
    });
  });

  /* =========================================================
     REVEALS
     ========================================================= */
  // masked headings
  $$(".mask-lines").forEach(function (el) {
    var lines = $$(".line__in", el);
    if (!lines.length) return;
    gsap.to(lines, {
      y: 0,
      yPercent: 0,
      duration: 0.85,
      stagger: 0.06,
      ease: "power4.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true }
    });
  });

  // hospital heading (not inside .mask-lines)
  gsap.to(".hospital__title .line__in", {
    y: 0, yPercent: 0, duration: 0.85, stagger: 0.06, ease: "power4.out",
    scrollTrigger: { trigger: ".hospital__title", start: "top 88%", once: true }
  });

  // clip-path image reveals
  $$(".img-reveal").forEach(function (fig) {
    var img = $("img", fig);
    if (!img) return;
    gsap.to(img, {
      clipPath: "inset(0 0 0% 0)",
      duration: 0.95,
      ease: "power3.inOut",
      scrollTrigger: { trigger: fig, start: "top 85%", once: true }
    });
  });

  // small label / card reveals
  gsap.utils.toArray(".spot").forEach(function (el, i) {
    gsap.from(el, {
      y: 44, opacity: 0, duration: 0.7, delay: (i % 4) * 0.04, ease: "power3.out",
      scrollTrigger: { trigger: ".spot-grid", start: "top 88%", once: true }
    });
  });

  gsap.from(".ess-col", {
    y: 30, opacity: 0, duration: 0.65, stagger: 0.07, ease: "power3.out",
    scrollTrigger: { trigger: ".ess-grid", start: "top 88%", once: true }
  });

  gsap.from(".stat", {
    y: 24, opacity: 0, duration: 0.65, stagger: 0.06, ease: "power3.out",
    scrollTrigger: { trigger: ".stats", start: "top 90%", once: true }
  });

  gsap.from(".footer__wordmark", {
    yPercent: 18, opacity: 0, duration: 1.0, ease: "power4.out",
    scrollTrigger: { trigger: ".footer__wordmark", start: "top 96%", once: true }
  });

  gsap.from(".gallery__row .gal", {
    opacity: 0, y: 30, duration: 0.65, stagger: 0.04, ease: "power3.out",
    scrollTrigger: { trigger: ".gallery__rows", start: "top 90%", once: true }
  });

  // statement words
  function splitWords(root) {
    var nodes = Array.prototype.slice.call(root.childNodes);
    nodes.forEach(function (node) {
      if (node.nodeType === 3) {
        var frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part));
          else {
            var s = document.createElement("span");
            s.className = "w";
            s.textContent = part;
            frag.appendChild(s);
          }
        });
        root.replaceChild(frag, node);
      }
    });
  }
  var statement = $(".statement__text");
  if (statement) {
    splitWords(statement);
    gsap.to(".statement__text .w", {
      color: "#0c0c0c",
      stagger: 0.06,
      ease: "none",
      scrollTrigger: { trigger: statement, start: "top 82%", end: "bottom 58%", scrub: 0.45 }
    });
  }

  // stat counters
  $$("[data-count]").forEach(function (el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = String(el.getAttribute("data-count")).split(".")[1];
    var obj = { v: 0 };
    var format = function (n) { return decimals ? n.toFixed(decimals.length) : String(Math.round(n)); };
    if (reduced) { el.textContent = format(target); return; }
    el.textContent = "0";
    ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      once: true,
      onEnter: function () {
        gsap.to(obj, {
          v: target, duration: 1.4, ease: "power3.out",
          onUpdate: function () { el.textContent = format(obj.v); }
        });
      }
    });
  });

  // department rows
  gsap.set(".dept-row", { opacity: 0, y: 14 });
  ScrollTrigger.batch(".dept-row", {
    start: "top 95%",
    onEnter: function (batch) {
      gsap.to(batch, { opacity: 1, y: 0, duration: 0.45, stagger: 0.02, ease: "power2.out" });
    }
  });

  /* =========================================================
     HERO SCROLL PARALLAX
     ========================================================= */
  if (!reduced) {
    gsap.timeline({
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom bottom", scrub: true }
    })
      .to(".hero__media", { yPercent: 7, scale: 1.02, ease: "none" }, 0)
      .to(".hero__shade", { opacity: 0.62, ease: "none" }, 0)
      .to(".hero__red", { opacity: 0.1, ease: "none" }, 0)
      .to(".hero__top", { opacity: 0, ease: "none" }, 0)
      .to(".hero__title-wrap", { yPercent: -12, ease: "none" }, 0);

    gsap.to(".welcome__fig img", {
      yPercent: -4,
      scale: 1.06,
      ease: "none",
      scrollTrigger: { trigger: ".welcome__fig", start: "top bottom", end: "bottom top", scrub: true }
    });
    gsap.to(".visit__fig img", {
      yPercent: -4, scale: 1.03,
      ease: "none",
      scrollTrigger: { trigger: ".visit__fig", start: "top bottom", end: "bottom top", scrub: true }
    });
  }

  /* =========================================================
     DEPARTMENT HOVER PREVIEW
     ========================================================= */
  var preview = $("#deptPreview");
  var previewImg = preview ? $("img", preview) : null;
  var previewName = $("#deptPreviewName");
  var canPreview = finePointer && window.innerWidth > 1024;

  if (preview && canPreview) {
    var px = gsap.quickTo(preview, "x", { duration: 0.45, ease: "power3" });
    var py = gsap.quickTo(preview, "y", { duration: 0.45, ease: "power3" });
    var shown = false;

    $$(".dept-row").forEach(function (row) {
      row.addEventListener("mouseenter", function () {
        if (previewImg) { previewImg.src = row.getAttribute("data-img"); previewImg.alt = ""; }
        if (previewName) previewName.textContent = row.getAttribute("data-name") || "";
        if (!shown) {
          preview.classList.add("is-on");
          gsap.fromTo(preview, { opacity: 0, scale: 0.92, rotate: -3 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.45, ease: "power3.out" });
          shown = true;
        }
      });
      row.addEventListener("mouseleave", function () {
        preview.classList.remove("is-on");
        gsap.to(preview, { opacity: 0, scale: 0.96, duration: 0.3, ease: "power2.in" });
        shown = false;
      });
    });

    document.addEventListener("pointermove", function (e) {
      var w = preview.offsetWidth || 280;
      var h = preview.offsetHeight || 360;
      px(clamp(e.clientX + 26, 10, window.innerWidth - w - 20));
      py(clamp(e.clientY - h * 0.5, 10, window.innerHeight - h - 10));
    });
  }

  /* =========================================================
     LEADERS — pinned horizontal scroll
     ========================================================= */
  var mm = gsap.matchMedia();
  mm.add("(min-width: 861px) and (prefers-reduced-motion: no-preference)", function () {
    var track = $("#leadersTrack");
    var leaders = $("#leaders");
    if (!track || !leaders) return;

    var getDistance = function () {
      return Math.max(0, track.scrollWidth - window.innerWidth + 28);
    };

    var tween = gsap.to(track, {
      x: function () { return -getDistance(); },
      ease: "none",
      scrollTrigger: {
        trigger: leaders,
        start: "top 8%",
        end: function () { return "+=" + (getDistance() + window.innerHeight * 0.35); },
        pin: true,
        scrub: 0.45,
        anticipatePin: 1,
        invalidateOnRefresh: true
      }
    });

    return function () {
      tween.scrollTrigger && tween.scrollTrigger.kill();
      tween.kill();
      gsap.set(track, { clearProps: "transform" });
    };
  });

  /* =========================================================
     GALLERY — clone + scroll parallax + lightbox
     ========================================================= */
  $$(".gallery__row").forEach(function (row) {
    Array.prototype.slice.call(row.children).forEach(function (fig) {
      var clone = fig.cloneNode(true);
      clone.setAttribute("aria-hidden", "true");
      clone.removeAttribute("tabindex");
      row.appendChild(clone);
    });
  });

  $$(".gal").forEach(function (gal) {
    if (gal.getAttribute("aria-hidden") === "true") return;
    var cap = gal.querySelector("figcaption");
    var name = cap ? cap.textContent.replace(/^\/\s*/, "") : "gallery image";
    gal.setAttribute("tabindex", "0");
    gal.setAttribute("role", "button");
    gal.setAttribute("aria-label", "View image: " + name);
  });

  if (!reduced) {
    gsap.fromTo("#galRow1", { x: 0 }, {
      x: "-18%", ease: "none",
      scrollTrigger: { trigger: ".gallery", start: "top bottom", end: "bottom top", scrub: 1.1 }
    });
    gsap.fromTo("#galRow2", { x: "-14%" }, {
      x: "2%", ease: "none",
      scrollTrigger: { trigger: ".gallery", start: "top bottom", end: "bottom top", scrub: 1.1 }
    });
  }

  var lightbox = $("#lightbox");
  var lightboxImg = lightbox ? $("img", lightbox) : null;
  var lightboxMeta = $("#lightboxMeta");
  var lbClose = $("#lightboxClose");
  var lightboxOpen = false;
  var lastGal = null;

  function openLightbox(src, caption, trigger) {
    if (!lightbox || !lightboxImg) return;
    lastGal = trigger || document.activeElement;
    var galImg = trigger && trigger.querySelector ? trigger.querySelector("img") : null;
    lightboxImg.src = src;
    lightboxImg.alt = galImg && galImg.alt ? galImg.alt : (caption || "Gallery image");
    if (lightboxMeta) lightboxMeta.textContent = "/ AIIMS GUWAHATI — " + (caption || "GALLERY").replace(/^\/\s*/, "").toUpperCase();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    lightboxOpen = true;
    if (lenis) lenis.stop();
    setTimeout(function () {
      if (lbClose) lbClose.focus({ preventScroll: true });
    }, 80);
  }
  function closeLightbox() {
    if (!lightbox || !lightboxOpen) return;
    lightbox.classList.remove("is-open");
    lightboxOpen = false;
    if (lastGal && document.contains(lastGal)) lastGal.focus({ preventScroll: true });
    lightbox.setAttribute("aria-hidden", "true");
    if (lenis) lenis.start();
  }
  document.addEventListener("click", function (e) {
    var gal = e.target.closest && e.target.closest(".gal");
    if (gal) {
      var capEl = gal.querySelector("figcaption");
      openLightbox(gal.getAttribute("data-full"), capEl ? capEl.textContent : "Gallery", gal);
      return;
    }
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest(".gal")) {
      e.preventDefault();
      e.target.closest(".gal").click();
    }
    if (lightboxOpen && e.key === "Tab") {
      e.preventDefault();
      if (lbClose) lbClose.focus({ preventScroll: true });
    }
  });
  if (lbClose) lbClose.addEventListener("click", closeLightbox);

  /* =========================================================
     CUSTOM CURSOR
     ========================================================= */
  var cursor = $("#cursor");
  if (cursor && finePointer && !reduced) {
    var label = $("#cursorLabel");
    var dotX = gsap.quickTo($(".cursor__dot", cursor), "x", { duration: 0.08, ease: "power2" });
    var dotY = gsap.quickTo($(".cursor__dot", cursor), "y", { duration: 0.08, ease: "power2" });
    var ringX = gsap.quickTo($(".cursor__ring", cursor), "x", { duration: 0.35, ease: "power3" });
    var ringY = gsap.quickTo($(".cursor__ring", cursor), "y", { duration: 0.35, ease: "power3" });
    var labelX = gsap.quickTo(label, "x", { duration: 0.28, ease: "power3" });
    var labelY = gsap.quickTo(label, "y", { duration: 0.28, ease: "power3" });
    var seen = false;

    document.addEventListener("mousemove", function (e) {
      seen = true;
      dotX(e.clientX); dotY(e.clientY);
      ringX(e.clientX); ringY(e.clientY);
      labelX(e.clientX); labelY(e.clientY);
    });

    document.addEventListener("mouseover", function (e) {
      var el = e.target.closest && e.target.closest("a, button, .dept-row, .gal");
      if (!el) return;
      var text = "Open";
      if (el.classList.contains("gal")) text = "View";
      else if (el.classList.contains("dept-row")) text = "Open";
      if (label) label.textContent = text;
      cursor.classList.add("is-hover");
    });
    document.addEventListener("mouseout", function (e) {
      var el = e.target.closest && e.target.closest("a, button, .dept-row, .gal");
      if (!el) return;
      cursor.classList.remove("is-hover");
    });
    document.addEventListener("mouseleave", function () { cursor.style.opacity = "0"; });
    document.addEventListener("mouseenter", function () { cursor.style.opacity = "1"; });
  }

  /* =========================================================
     PROGRESS BAR + HEADER DIRECTION
     ========================================================= */
  var progressBar = $("#progressBar");
  if (progressBar) {
    var setProgress = function (p) { gsap.set(progressBar, { scaleY: p }); };
    if (lenis) lenis.on("scroll", function (e) { setProgress(e.progress); });
    else ScrollTrigger.create({ start: 0, end: "max", onUpdate: function (st) { setProgress(st.progress); } });
  }

  /* =========================================================
     MAGNETIC BUTTONS
     ========================================================= */
  if (finePointer && !reduced) {
    $$(".opd-btn, .hero__cta, .footer__big-link").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.18;
        var y = (e.clientY - r.top - r.height / 2) * 0.24;
        gsap.to(btn, { x: x, y: y, duration: 0.5, ease: "power3.out" });
      });
      btn.addEventListener("mouseleave", function () {
        gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,0.4)" });
      });
    });
  }

  /* =========================================================
     REFRESH + RESIZE
     ========================================================= */
  function afterLoad() {
    ScrollTrigger.refresh();
    window.addEventListener("load", function () { ScrollTrigger.refresh(); });
    window.addEventListener("resize", function () {
      ScrollTrigger.refresh();
      if (window.innerWidth > 1024 && menuOpen) closeMenu();
    });
  }
})();
