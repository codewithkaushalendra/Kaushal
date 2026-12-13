(function () {
  "use strict";
  let currentLang = localStorage.getItem("cm_kamal_lang") === "en" ? "en" : "hi";

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll("[data-hi][data-en]").forEach((el) => {
      const val = currentLang === "hi" ? el.getAttribute("data-hi") : el.getAttribute("data-en");
      if (val !== null) el.textContent = val;
    });
    const label = document.getElementById("langToggleLabel");
    if (label) label.textContent = currentLang === "hi" ? "English" : "हिन्दी";
  }

  function applyConfigPlaceholders() {
    const cfg = window.SITE_CONFIG || {};
    document.querySelectorAll("[data-cfg]").forEach((el) => {
      const key = el.getAttribute("data-cfg");
      if (key && cfg[key]) {
        el.textContent = cfg[key];
        if (el.tagName === "A" && key.toLowerCase().includes("email")) {
          el.setAttribute("href", "mailto:" + cfg[key]);
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyConfigPlaceholders();
    applyTranslations();

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        currentLang = currentLang === "hi" ? "en" : "hi";
        localStorage.setItem("cm_kamal_lang", currentLang);
        applyTranslations();
      });
    }

    const menuBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => drawer.classList.toggle("open"));
    }
  });
})();
