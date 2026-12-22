(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-lang";
  var THEME_KEY = "portfolio-theme";
  var THEME_META_COLOR = { light: "#F2F3EE", dark: "#0B1220" };
  var themeQuery = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;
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

  var currentLang = DEFAULT_LANG;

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

  // True when the language came from ?lang= or the visitor's own saved choice.
  // Auto-detection from navigator.language must not change the URL or canonical.
  function hasExplicitLang() {
    if (readLangParam()) return true;
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ru" || saved === "en") return true;
    } catch (e) {
      /* storage unavailable */
    }
    return false;
  }

  var canonicalBase = null;

  function updateCanonical(lang) {
    var link = document.querySelector('link[rel="canonical"]');
    if (!link) return;
    if (!canonicalBase) canonicalBase = link.getAttribute("href").split("?")[0];
    link.setAttribute(
      "href",
      lang === DEFAULT_LANG ? canonicalBase : canonicalBase + "?lang=" + lang
    );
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

  function refreshMediaLabels(lang) {
    var buttons = document.querySelectorAll(".media-toggle");
    for (var i = 0; i < buttons.length; i++) {
      var state = buttons[i].getAttribute("data-state") || "paused";
      var label = buttons[i].getAttribute("data-" + lang + "-" + state);
      if (label) buttons[i].setAttribute("aria-label", label);
    }
    var videos = document.querySelectorAll("video[data-ru-label][data-en-label]");
    for (var j = 0; j < videos.length; j++) {
      var videoLabel = videos[j].getAttribute("data-" + lang + "-label");
      if (videoLabel) videos[j].setAttribute("aria-label", videoLabel);
    }
  }

  function applyLang(lang, explicit) {
    currentLang = lang;
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("data-lang", lang);
    if (explicit) updateCanonical(lang);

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

    refreshMediaLabels(lang);
    updateThemeToggle();
  }

  // Explicit choice lives in html[data-theme]; otherwise follow the OS/browser scheme.
  function effectiveTheme() {
    var attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    return themeQuery && themeQuery.matches ? "dark" : "light";
  }

  function updateThemeToggle() {
    var btn = document.getElementById("themeToggle");
    var theme = effectiveTheme();
    var next = theme === "dark" ? "light" : "dark";
    var label;
    if (currentLang === "ru") {
      label = next === "dark" ? "Включить тёмную тему" : "Включить светлую тему";
    } else {
      label = next === "dark" ? "Switch to dark theme" : "Switch to light theme";
    }
    if (btn) {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_META_COLOR[theme]);
  }

  function setupTheme() {
    var btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = effectiveTheme() === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {
          /* storage unavailable */
        }
        updateThemeToggle();
      });
    }
    if (themeQuery) {
      var onSchemeChange = function () { updateThemeToggle(); };
      if (themeQuery.addEventListener) themeQuery.addEventListener("change", onSchemeChange);
      else if (themeQuery.addListener) themeQuery.addListener(onSchemeChange);
    }
    updateThemeToggle();
  }

  function setupVideos() {
    var videos = Array.prototype.slice.call(document.querySelectorAll("video.workrow__video"));
    if (!videos.length) return;

    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function setState(video, playing) {
      var btn = video.parentElement.querySelector(".media-toggle");
      if (btn) btn.setAttribute("data-state", playing ? "playing" : "paused");
      refreshMediaLabels(currentLang);
    }

    function safePlay(video) {
      if (reduceMotion) return;
      var promise = video.play();
      if (promise && typeof promise.catch === "function") promise.catch(function () {});
    }

    videos.forEach(function (video) {
      var btn = video.parentElement.querySelector(".media-toggle");
      video._userPaused = false;
      video._inView = false;

      video.addEventListener("play", function () { setState(video, true); });
      video.addEventListener("pause", function () { setState(video, false); });
      setState(video, false);

      if (btn) {
        btn.addEventListener("click", function () {
          if (video.paused) {
            video._userPaused = false;
            var promise = video.play();
            if (promise && typeof promise.catch === "function") promise.catch(function () {});
          } else {
            video._userPaused = true;
            video.pause();
          }
        });
      }
    });

    // Reduced motion: keep posters; playback only on explicit click.
    if (reduceMotion) return;

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var video = entry.target;
          video._inView = entry.isIntersecting;
          if (entry.isIntersecting) {
            if (!video._userPaused && !document.hidden) safePlay(video);
          } else {
            video.pause();
          }
        });
      }, { threshold: 0.2 });
      videos.forEach(function (video) { observer.observe(video); });
    } else {
      videos.forEach(function (video) {
        video._inView = true;
        safePlay(video);
      });
    }

    document.addEventListener("visibilitychange", function () {
      videos.forEach(function (video) {
        if (document.hidden) {
          video.pause();
        } else if (video._inView && !video._userPaused) {
          safePlay(video);
        }
      });
    });
  }

  var current = detectLang();
  var explicit = hasExplicitLang();
  applyLang(current, explicit);
  if (explicit) syncUrl(current);

  var toggleBtn = document.getElementById("langToggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      current = current === "ru" ? "en" : "ru";
      applyLang(current, true);
      syncUrl(current);
    });
  }

  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  setupTheme();
  setupVideos();
})();
