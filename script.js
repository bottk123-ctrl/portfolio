(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-lang";
  var DEFAULT_LANG = "ru";

  function detectLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ru" || saved === "en") return saved;
    } catch (e) {
      /* storage unavailable */
    }
    var nav = (navigator.language || "ru").toLowerCase();
    return nav.indexOf("ru") === 0 || nav.indexOf("be") === 0 ? "ru" : "en";
  }

  function applyLang(lang) {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("data-lang", lang);

    var nodes = document.querySelectorAll("[data-ru][data-en]");
    for (var i = 0; i < nodes.length; i++) {
      var value = nodes[i].getAttribute("data-" + lang);
      if (value !== null) nodes[i].textContent = value;
    }

    var toggle = document.getElementById("langToggle");
    if (toggle) {
      // Button shows the language you can switch TO.
      toggle.textContent = lang === "ru" ? "EN" : "RU";
      toggle.setAttribute(
        "aria-label",
        lang === "ru" ? "Switch to English" : "Переключить на русский"
      );
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore */
    }
  }

  var current = detectLang();
  applyLang(current);

  var toggleBtn = document.getElementById("langToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      current = current === "ru" ? "en" : "ru";
      applyLang(current);
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
