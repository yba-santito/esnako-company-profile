(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function isOpen() {
    return toggle && toggle.getAttribute("aria-expanded") === "true";
  }

  function setMenu(open) {
    if (!toggle || !nav) {
      return;
    }

    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(!isOpen());
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest(".nav__link")) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    var desktop = window.matchMedia("(min-width: 901px)");

    function onBreakpointChange(event) {
      if (event.matches) {
        setMenu(false);
      }
    }

    if (typeof desktop.addEventListener === "function") {
      desktop.addEventListener("change", onBreakpointChange);
    } else if (typeof desktop.addListener === "function") {
      desktop.addListener(onBreakpointChange);
    }
  }
})();
