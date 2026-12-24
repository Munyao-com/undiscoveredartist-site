/* Tip the artist: one setting for all four Munyao personal sites
   (Undiscovered Artist, Iced Cacti, Results City, Munyao Co.).
   Each site loads this file from https://undiscovartist.com/family/tip.js.
   A link may sit inside a [data-tip-wrap] element (hidden too), which is shown with it.
   The button stays hidden until TIP_URL holds a Stripe Payment Link.
   To switch it on everywhere, paste the link between the quotes and publish Undiscovered Artist. */
(function () {
  var TIP_URL = "";
  if (!/^https:\/\/(buy|donate)\.stripe\.com\/[A-Za-z0-9_\-\/]+$/.test(TIP_URL)) return;
  function show() {
    var links = document.querySelectorAll("[data-tip-artist]");
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute("href", TIP_URL);
      links[i].setAttribute("target", "_blank");
      links[i].setAttribute("rel", "noopener");
      links[i].hidden = false;
      var wrap = links[i].closest && links[i].closest("[data-tip-wrap]");
      if (wrap) wrap.hidden = false;
    }
  }
  if (document.readyState === "complete") show();
  else window.addEventListener("load", show);
})();
