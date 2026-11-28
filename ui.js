/* SellPix UI layer: scroll progress, navbar shadow, reveal-on-scroll, image fade-in, wallet bump.
   Pure progressive enhancement: the site works the same if this file fails to load. */
(function () {
  "use strict";
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ready(fn) {
    if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", fn); else fn();
  }

  ready(function () {
    /* Skip link + main landmark target */
    var main = doc.querySelector("main");
    if (main && !main.id) main.id = "main";
    if (main && !doc.querySelector(".skip-link")) {
      var a = doc.createElement("a");
      a.className = "skip-link"; a.href = "#main"; a.textContent = "Skip to content";
      doc.body.insertBefore(a, doc.body.firstChild);
    }

    /* Scroll progress + navbar shadow (one rAF-throttled listener) */
    var bar = null;
    if (!reduce) {
      bar = doc.createElement("div");
      bar.className = "sp-progress"; bar.setAttribute("aria-hidden", "true");
      doc.body.appendChild(bar);
    }
    var nav = doc.querySelector(".navbar"), ticking = false;
    function onScroll() {
      ticking = false;
      var y = window.scrollY || root.scrollTop;
      var max = root.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
      if (nav) nav.classList.toggle("is-scrolled", y > 8);
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    onScroll();

    /* Reveal on scroll */
    if (!reduce && "IntersectionObserver" in window) {
      var targets = doc.querySelectorAll("main > section, main .feature-card, main .step-box, main .faq-item, main .plan-card, main .pack-card, main .page-header");
      if (targets.length) {
        root.classList.add("sp-reveal");
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add("sp-in"); io.unobserve(e.target); }
          });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
        targets.forEach(function (el) {
          var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
          el.style.setProperty("--sp-i", Math.min(sib, 5));
          el.classList.add("sp-r");
          io.observe(el);
        });
        /* Safety net: never leave content hidden */
        setTimeout(function () {
          doc.querySelectorAll(".sp-r:not(.sp-in)").forEach(function (el) {
            var r = el.getBoundingClientRect();
            if (r.top < window.innerHeight * 1.2) el.classList.add("sp-in");
          });
        }, 1800);
      }
    }

    /* Lazy images: async decode + fade in */
    doc.querySelectorAll("img").forEach(function (img) {
      if (!img.hasAttribute("decoding")) img.decoding = "async";
      if (img.complete && img.naturalWidth) { img.setAttribute("data-sp-ready", ""); return; }
      img.addEventListener("load", function () { img.classList.add("sp-loaded"); }, { once: true });
      img.addEventListener("error", function () { img.classList.add("sp-loaded"); }, { once: true });
    });


    /* Lock page scroll while a modal is open (modals toggle inline display) */
    var modals = doc.querySelectorAll(".modal");
    function syncModalLock() {
      var open = false;
      doc.querySelectorAll(".modal").forEach(function (m) { if (m.style.display === "flex" || m.style.display === "block") open = true; });
      doc.body.classList.toggle("sp-modal-open", open);
    }
    if ("MutationObserver" in window) {
      var mo = new MutationObserver(syncModalLock);
      var watch = function (m) { mo.observe(m, { attributes: true, attributeFilter: ["style"] }); };
      modals.forEach(watch);
      new MutationObserver(function (recs) {
        recs.forEach(function (r) { r.addedNodes.forEach(function (n) { if (n.classList && n.classList.contains("modal")) { watch(n); } }); });
      }).observe(doc.body, { childList: true });
    }

    /* Wallet bump when the credit number changes */
    var cr = doc.getElementById("walletCredits");
    if (cr && "MutationObserver" in window) {
      var pill = cr.closest(".credit-pill"), first = true;
      new MutationObserver(function () {
        if (first) { first = false; return; }
        if (!pill || reduce) return;
        pill.classList.remove("sp-bump"); void pill.offsetWidth; pill.classList.add("sp-bump");
      }).observe(cr, { childList: true, characterData: true, subtree: true });
    }
  });
})();
