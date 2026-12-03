/* =====================================================================
   Race strip (Miranda): a race car and driver drive across a strip
   above a checkered line. Decoration only (aria-hidden).
   Artwork from archive/brand-site-miranda/js/site.js, recolored with
   brand tokens (her green and lime team colors became navy and yellow,
   with yellow wheel hubs like the logo). The body and wings take a
   series color, outlined in white: that series' color on its own page,
   elsewhere a new one every lap.
   Use: put <div data-race-strip></div> where the strip goes (above
   <div id="site-footer"></div>), load this file after js/layout.js,
   then call PP.raceStrip.render(). Styles: css/components.css "Race strip".
   ===================================================================== */
(function () {
  "use strict";
  var PP = window.PP;

  var CAR =
    '<svg class="car" viewBox="0 0 120 34" width="124" height="35" focusable="false">' +
      '<path d="M6 14 h10 v-6 h6 v8 z" class="rs-body"/>' +                                          // rear wing
      '<path d="M58.5 16 C58.5 11 61.5 9.4 66 9.4 L76 9.4 C79 9.4 81 11.2 81 16 Z" class="rs-suit"/>' +    // shoulders
      '<path d="M61 11 C63.5 10 66 9.8 69 9.8" class="rs-trim" stroke-width="0.9" fill="none"/>' +       // suit trim
      '<path d="M74 11.2 L85 13.4" class="rs-suit-line" stroke-width="2.6" stroke-linecap="round"/>' +    // arm to the wheel
      '<circle cx="85.4" cy="13.5" r="1.5" class="rs-dark"/>' +                                          // glove
      '<path d="M14 22 C14 16 26 14 40 14 L57 14 C60 16.4 79 16.4 83 14.6 L100 16 C108 17 114 19 116 23 L116 25 L14 25 Z" class="rs-body"/>' + // body
      '<path d="M62 10.4 C62 2.6 65.6 0.4 70.2 0.4 C75.4 0.4 78.4 3.6 78.4 8.2 L78.4 10.6 C75 11.8 65.5 11.8 62 10.4 Z" class="rs-helmet"/>' + // helmet
      '<path d="M62.3 6.4 C66 4.7 72.5 4.4 78.4 5.2 L78.4 7 C72.6 6.3 66.3 6.6 62.5 8.2 Z" class="rs-stripe"/>' + // helmet stripe
      '<path d="M62.6 8.6 C66.4 7.1 72.6 6.9 78.4 7.5" class="rs-trim" stroke-width="0.6" fill="none"/>' +
      '<path d="M70.6 3.4 h7.6 v3.4 h-8.2 z" class="rs-dark"/>' +                                        // visor
      '<path d="M71.6 4.2 l4.6 -0.2 M72.2 5.4 l2.4 -0.1" class="rs-glint" stroke-width="0.6" opacity=".8"/>' + // visor reflection
      '<path d="M70.2 7.2 h8.2 v2.4 c-2.8 0.7 -5.6 0.7 -8.2 0 z" class="rs-chin"/>' +                     // chin bar
      '<rect x="65.4" y="0.9" width="3.4" height="1.3" rx="0.6" class="rs-stripe"/>' +                   // air vent
      '<path d="M58 14 C61 9.5 67 9 70 9.5 M70 9.5 C74 10 77.5 11.5 79 13" fill="none" class="rs-dark-line" stroke-width="2"/>' + // halo
      '<path d="M104 23 h14 v3 h-16 z" class="rs-body"/>' +                                           // front wing
      '<circle cx="28" cy="25" r="7.5" class="rs-dark"/><circle cx="28" cy="25" r="3" class="rs-hub"/>' + // rear wheel
      '<circle cx="96" cy="25" r="6.5" class="rs-dark"/><circle cx="96" cy="25" r="2.6" class="rs-hub"/>' + // front wheel
      '<path d="M0 18 h8 M2 22 h7 M0 26 h6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>' + // speed lines
    "</svg>";

  /* Body color: a series color (its --series-<id>-bar token, the same color as its news-card bar),
     a new one each lap, changed while the car is off-screen. New series join automatically.
     On a series page the color stays that series' color. */
  function seriesColor(id) {
    return getComputedStyle(document.documentElement).getPropertyValue("--series-" + id + "-bar").trim();
  }
  function nextColor(current) {
    var ids = (PP.series || []).map(function (s) { return s.id; });
    var shown = current && seriesColor(current.replace(/^var\(--series-|-bar\)$/g, ""));
    // Never the same color twice in a row (some series share a color, e.g. F1 and IMSA are both orange).
    var options = ids.filter(function (id) { return seriesColor(id) && seriesColor(id) !== shown; });
    if (!options.length) options = ids;
    return "var(--series-" + options[Math.floor(Math.random() * options.length)] + "-bar)";
  }

  function render() {
    var page = document.body.getAttribute("data-page") === "series" ? PP.util.param("id") : null;
    PP.util.all("[data-race-strip]").forEach(function (host) {
      host.className = "race-strip";
      host.setAttribute("aria-hidden", "true");
      host.innerHTML = '<div class="racer">' + CAR + "</div>";
      var racer = host.firstChild;
      if (page && PP.util.series(page)) {   // series page: locked to that series' color
        racer.style.setProperty("--car-color", "var(--series-" + page + "-bar)");
        return;
      }
      var color = nextColor(null);
      racer.style.setProperty("--car-color", color);
      racer.addEventListener("animationiteration", function () {
        color = nextColor(color);
        racer.style.setProperty("--car-color", color);
      });
    });
  }

  PP.raceStrip = { render: render };
})();
