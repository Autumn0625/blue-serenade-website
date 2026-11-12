(function () {
  "use strict";

  var STORAGE_KEY = "bs-lang";

  function applyLang(lang) {
    document.documentElement.setAttribute("data-lang", lang);
    var buttons = document.querySelectorAll("[data-lang-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].textContent = lang === "zh" ? "EN" : "中文";
    }
  }

  function getSavedLang() {
    try {
      return localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* private mode / storage blocked — ignore, toggle still works for this view */
    }
  }

  function init() {
    var saved = getSavedLang();
    var initial = saved === "en" ? "en" : "zh";
    applyLang(initial);

    var buttons = document.querySelectorAll("[data-lang-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-lang");
        var next = current === "zh" ? "en" : "zh";
        applyLang(next);
        saveLang(next);
      });
    }

    var navToggle = document.querySelector("[data-nav-toggle]");
    var navLinks = document.querySelector("[data-nav-links]");
    if (navToggle && navLinks) {
      navToggle.addEventListener("click", function () {
        navLinks.classList.toggle("open");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
