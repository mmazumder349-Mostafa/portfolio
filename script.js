// ============================================================
// Mohammed Mostafa Mazumder — portfolio interactions
// Mobile menu, scroll reveal, counters, cursor glow.
// All motion is skipped when the user asks for reduced motion.
// ============================================================

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ---------- Footer year ----------
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---------- Portrait fallback ----------
  // Shows a calm placeholder if assets/portrait.jpg is not there yet.
  document.querySelectorAll("[data-portrait]").forEach(function (figure) {
    var img = figure.querySelector(".portrait-img");
    if (!img) return;
    img.addEventListener("error", function () {
      figure.classList.add("is-missing");
    });
    if (img.complete && img.naturalWidth === 0) {
      figure.classList.add("is-missing");
    }
  });

  // ---------- Mobile menu ----------
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var navLinks = nav ? nav.querySelectorAll("a") : [];

  function closeMenu() {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  // ---------- Counters ----------
  function formatNumber(n) {
    return String(n);
  }

  function runCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    if (isNaN(target)) return;

    if (reduceMotion.matches) {
      el.textContent = formatNumber(target) + suffix;
      return;
    }

    var duration = 1500;
    var start = null;
    var from = 0;

    function step(timestamp) {
      if (start === null) start = timestamp;
      var progress = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var value = Math.round(from + (target - from) * eased);
      el.textContent = formatNumber(value) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }

    el.textContent = "0" + suffix;
    requestAnimationFrame(step);
  }

  // ---------- Reveal on scroll + counters ----------
  var reveals = document.querySelectorAll(".reveal");

  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
    document.querySelectorAll(".count").forEach(function (el) {
      var target = el.getAttribute("data-count");
      el.textContent = target + (el.getAttribute("data-suffix") || "");
    });
    return;
  }

  var counted = new WeakSet();

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");

      entry.target.querySelectorAll(".count").forEach(function (countEl) {
        if (counted.has(countEl)) return;
        counted.add(countEl);
        runCounter(countEl);
      });

      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });

  reveals.forEach(function (el) { observer.observe(el); });

  // Counters that are not inside a .reveal block still need to start.
  document.querySelectorAll(".count").forEach(function (el) {
    if (!el.closest(".reveal")) {
      counted.add(el);
      runCounter(el);
    }
  });

  // ---------- Cursor glow (subtle, hover devices only) ----------
  var glow = document.querySelector(".cursor-glow");
  var canHover = window.matchMedia("(hover: hover) and (pointer: fine)");

  if (glow && canHover.matches && !reduceMotion.matches) {
    var gx = window.innerWidth / 2;
    var gy = window.innerHeight / 2;
    var cx = gx;
    var cy = gy;
    var rafId = null;

    function render() {
      cx += (gx - cx) * 0.12;
      cy += (gy - cy) * 0.12;
      glow.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      rafId = requestAnimationFrame(render);
    }

    window.addEventListener("pointermove", function (event) {
      if (event.pointerType === "touch") return;
      gx = event.clientX;
      gy = event.clientY;
      if (!glow.classList.contains("is-on")) {
        glow.classList.add("is-on");
        cx = gx;
        cy = gy;
      }
      if (rafId === null) rafId = requestAnimationFrame(render);
    }, { passive: true });

    document.addEventListener("pointerleave", function () {
      glow.classList.remove("is-on");
    });
  }

  // ---------- Card spotlight position ----------
  if (canHover.matches && !reduceMotion.matches) {
    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        var rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (event.clientX - rect.left) + "px");
        card.style.setProperty("--my", (event.clientY - rect.top) + "px");
      }, { passive: true });
    });
  }
})();
