/* Shared behaviour for every page: load fade-in, header state, scroll reveal, mobile menu. */
(function () {
  window.addEventListener("load", function () { document.body.classList.add("loaded"); });
  // Safety net: never leave the page invisible if "load" is slow or blocked.
  setTimeout(function () { document.body.classList.add("loaded"); }, 2500);

  var header = document.querySelector("header");
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      requestAnimationFrame(function () {
        if (header) header.classList.toggle("scrolled", window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  var items = document.querySelectorAll(".fade-in");
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("show"); revealObserver.unobserve(e.target); }
      });
    }, { threshold: 0.08 });
    items.forEach(function (el) { revealObserver.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("show"); });
  }

  var nav = document.getElementById("navMenu");
  var toggle = document.querySelector(".menu-toggle");
  function setMenu(open) {
    if (!nav || !toggle) return;
    nav.classList.toggle("active", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  if (toggle) {
    toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("active")); });
  }
  document.addEventListener("click", function (e) {
    if (nav && toggle && !nav.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("active")) { setMenu(false); toggle.focus(); }
  });
})();
