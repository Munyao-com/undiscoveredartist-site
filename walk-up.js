/* Walk-up effect for paintings.
 * Gallery cards ([data-walk="scroll"]) start small and far off, like a painting on the far wall,
 * and come up close as they scroll into view. The painting on its own page
 * ([data-walk="arrive"]) comes up to you once the page opens; a tap steps back and forward.
 * With reduced motion, paintings simply show at full size. */
(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var root = document.documentElement;
  root.classList.add("walk-on");

  var cards = [];
  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight;
    for (var i = 0; i < cards.length; i++) {
      var r = cards[i].getBoundingClientRect();
      if (r.bottom < -40 || r.top > vh + 40) continue;
      var p = (vh - r.top) / (vh * 0.7);
      p = p < 0 ? 0 : p > 1 ? 1 : p;
      cards[i].style.setProperty("--walk", p.toFixed(3));
    }
  }
  function queue() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }
  function scan() {
    cards = Array.prototype.slice.call(document.querySelectorAll('[data-walk="scroll"]'));
    document.querySelectorAll('[data-walk="arrive"]').forEach(function (el) {
      if (el.dataset.walkReady) return;
      el.dataset.walkReady = "1";
      setTimeout(function () { el.classList.add("is-close"); }, 180);
      el.addEventListener("click", function () { el.classList.toggle("is-close"); });
    });
    update();
  }
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan);
  else scan();
  // Re-scan after client-side page changes.
  new MutationObserver(function () { queue(); if (document.querySelectorAll("[data-walk]").length !== cards.length) scan(); })
    .observe(document.body || root, { childList: true, subtree: true });
})();
