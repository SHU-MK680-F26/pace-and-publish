/* =====================================================================
   Carousel: several figures shown one at a time in the same space,
   with left and right arrows, a "2 / 3" counter, and the arrow keys
   while focus is inside. Wraps around at both ends.
   Use: PP.carousel.html(slides, label) returns the markup for a list of
   HTML strings (one figure each); with a single slide it returns that slide
   alone. Call PP.carousel.init() once after the markup is on the page.
   All slides share one grid cell, so the carousel is as tall as its tallest
   slide and the page doesn't jump when the slide changes. Hidden slides are
   visibility: hidden, so their caption links can't be tabbed to.
   Styles: css/components.css "Carousel". Used on Racetracks (js/features/guide.js).
   ===================================================================== */
(function () {
  "use strict";
  var PP = window.PP, esc = PP.util.esc;
  var ready = false;

  function html(slides, label) {
    slides = (slides || []).filter(Boolean);
    if (slides.length < 2) return slides.join("");
    var n = slides.length;
    return '<div class="carousel" role="region" aria-roledescription="carousel" aria-label="' + esc(label) + '">' +
      '<div class="carousel-slides">' +
      slides.map(function (s, i) {
        return '<div class="carousel-slide' + (i ? "" : " is-current") + '" role="group" aria-roledescription="slide" aria-label="' +
          (i + 1) + " of " + n + '"' + (i ? ' aria-hidden="true"' : "") + ">" + s + "</div>";
      }).join("") + "</div>" +
      '<button type="button" class="carousel-btn carousel-btn--prev" data-carousel-step="-1" aria-label="Previous image"></button>' +
      '<button type="button" class="carousel-btn carousel-btn--next" data-carousel-step="1" aria-label="Next image"></button>' +
      '<p class="carousel-count" aria-live="polite"><span class="visually-hidden">Image </span>' +
      '<span data-carousel-at>1</span> / ' + n + "</p></div>";
  }

  function step(carousel, dir) {
    var slides = carousel.querySelectorAll(".carousel-slide");
    var at = 0;
    slides.forEach(function (s, i) { if (s.classList.contains("is-current")) at = i; });
    var next = (at + dir + slides.length) % slides.length;
    slides.forEach(function (s, i) {
      s.classList.toggle("is-current", i === next);
      if (i === next) s.removeAttribute("aria-hidden"); else s.setAttribute("aria-hidden", "true");
    });
    carousel.querySelector("[data-carousel-at]").textContent = next + 1;
  }

  function init() {
    if (ready) return;
    ready = true;
    document.addEventListener("click", function (e) {
      var btn = e.target.closest && e.target.closest("[data-carousel-step]");
      if (btn) step(btn.closest(".carousel"), Number(btn.getAttribute("data-carousel-step")));
    });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      var c = e.target.closest && e.target.closest(".carousel");
      if (!c) return;
      e.preventDefault();
      step(c, e.key === "ArrowLeft" ? -1 : 1);
    });
  }

  PP.carousel = { html: html, init: init, step: step };
})();
