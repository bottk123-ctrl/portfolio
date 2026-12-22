(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-lang";
  var DEFAULT_LANG = "ru";
  var META = {
    ru: {
      title: "Romanchik — Python-разработчик: боты, автоматизация, дашборды",
      description:
        "Python-разработчик из Минска: Telegram-боты, парсеры, дашборды и видео-пайплайны. Беру задачу целиком — от обсуждения до запуска."
    },
    en: {
      title: "Romanchik — Python developer: bots, automation, dashboards",
      description:
        "Python developer in Minsk: Telegram bots, scrapers, dashboards and video pipelines. I take the task end to end — from first chat to launch."
    }
  };

  function readLangParam() {
    try {
      var param = new URLSearchParams(window.location.search).get("lang");
      if (param === "ru" || param === "en") return param;
    } catch (e) {
      /* URLSearchParams unavailable */
    }
    return null;
  }

  function detectLang() {
    var fromUrl = readLangParam();
    if (fromUrl) return fromUrl;

    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ru" || saved === "en") return saved;
    } catch (e) {
      /* storage unavailable */
    }

    var nav = (navigator.language || "ru").toLowerCase();
    return nav.indexOf("ru") === 0 || nav.indexOf("be") === 0 ? "ru" : "en";
  }

  function syncUrl(lang) {
    try {
      var url = new URL(window.location.href);
      if (lang === DEFAULT_LANG) url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    } catch (e) {
      /* history unavailable */
    }
  }

  function applyLang(lang) {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("data-lang", lang);

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* storage unavailable */
    }

    var nodes = document.querySelectorAll("[data-ru][data-en]");
    for (var i = 0; i < nodes.length; i++) {
      var value = nodes[i].getAttribute("data-" + lang);
      if (value !== null) nodes[i].textContent = value;
    }

    var images = document.querySelectorAll("[data-ru-alt][data-en-alt]");
    for (var j = 0; j < images.length; j++) {
      var alt = images[j].getAttribute("data-" + lang + "-alt");
      if (alt !== null) images[j].setAttribute("alt", alt);
    }

    var meta = META[lang] || META[DEFAULT_LANG];
    document.title = meta.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.description);

    var toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.textContent = lang === "ru" ? "EN" : "RU";
      toggle.setAttribute(
        "aria-label",
        lang === "ru" ? "Switch to English" : "Переключить на русский"
      );
    }
  }

  var current = detectLang();
  applyLang(current);
  syncUrl(current);

  var toggleBtn = document.getElementById("langToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      current = current === "ru" ? "en" : "ru";
      applyLang(current);
      syncUrl(current);
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
