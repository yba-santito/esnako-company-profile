(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");

  function isMenuOpen() {
    return Boolean(toggle && toggle.getAttribute("aria-expanded") === "true");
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
      setMenu(!isMenuOpen());
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest(".nav__link, .nav__item--mobile .button")) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && isMenuOpen()) {
        setMenu(false);
        toggle.focus();
      }
    });

    var desktop = window.matchMedia("(min-width: 1021px)");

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

  function showMessage(target, message) {
    if (!target) {
      return;
    }

    target.textContent = message;
    target.hidden = false;
    target.focus();
  }

  document.querySelectorAll("[data-demo-message]").forEach(function (button) {
    button.addEventListener("click", function () {
      var targetSelector = button.getAttribute("data-feedback");
      var target = targetSelector ? document.querySelector(targetSelector) : null;
      var message = button.getAttribute("data-demo-message") || "This action is not connected in the preview.";

      showMessage(target, message);
    });
  });

  var form = document.getElementById("enquiry-form");

  if (form) {
    var params = new URLSearchParams(window.location.search);
    var serviceSelect = document.getElementById("service");
    var typeSelect = document.getElementById("enquiry-type");
    var serviceParam = params.get("service");
    var typeParam = params.get("type");
    var typeAliases = {
      quote: "quote",
      service: "service",
      general: "general",
      documents: "documents"
    };

    if (serviceSelect && serviceParam) {
      var serviceExists = Array.prototype.some.call(serviceSelect.options, function (option) {
        return option.value === serviceParam;
      });

      if (serviceExists) {
        serviceSelect.value = serviceParam;
      }
    }

    if (typeSelect && typeParam && typeAliases[typeParam]) {
      typeSelect.value = typeAliases[typeParam];
    }

    function submitDemoEnquiry(event) {
      event.preventDefault();

      var status = document.getElementById("form-status");

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      showMessage(
        status,
        "Preview only: this enquiry form is not connected yet, so nothing has been sent. The service and enquiry selections are working as a frontend demonstration."
      );
    }

    form.addEventListener("submit", submitDemoEnquiry);

    var submitButton = form.querySelector("[data-submit-enquiry]");

    if (submitButton) {
      submitButton.addEventListener("click", function (event) {
        event.preventDefault();
        submitDemoEnquiry(event);
      });
    }
  }
})();
