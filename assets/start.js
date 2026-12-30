/* Local demonstration only. No project data, requests or persisted state. */
(() => {
  "use strict";
  const one = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];
  const root = document.documentElement;
  const header = one("header");
  const toggle = one(".toggle");
  const copy = one("#copy-demo");
  const sample = one("#handoff-text");
  const feedback = one(".feedback");
  const selectors = all(".steps button");
  const languages = all("[data-lang]");
  const description = one('meta[name="description"]');

  const words = {
    de: {
      title: document.title,
      description: description.content,
      copied: "Übergabe kopiert.",
      manual: "Der Text ist markiert. Kopiere ihn über das Kontextmenü.",
      text: "Atlas · Checkpoint #12\nZiel ist es, Leerzeilen beim Import zu behalten. Die Parser-Tests bestanden um 09:12. Um 09:26 wurde parser.py geändert. Ein neuer Test ist noch offen.\n\nPrüfe die Änderung und schlage einen Test mit zwei Leerzeilen vor.",
    },
    en: {
      title: "CL NG · Context Link Next Generation — New chat. Same project.",
      description: "Save checkpoints locally, compare changes and hand off the next step to a fresh AI chat. Try CL NG for Windows for 14 days.",
      copied: "Handoff copied.",
      manual: "The text is selected. Use the context menu to copy it.",
      text: "Atlas · Checkpoint #12\nGoal is to preserve blank lines on import. The parser tests passed at 09:12. At 09:26 parser.py changed. A fresh test is still needed.\n\nReview the change and suggest a test with two blank lines.",
    },
  };
  let action = 0;
  function showLanguage(lang) {
    action++;
    root.lang = lang;
    document.title = words[lang].title;
    description.content = words[lang].description;
    languages.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang)));
    one("[data-guide]").href = "https://github.com/emre06er69-gif/cl-ng" + (lang === "de" ? "#deutsch" : "");
    sample.value = words[lang].text;
    feedback.textContent = "";
  }
  function fromLocation() {
    showLanguage(location.hash === "#en" || new URLSearchParams(location.search).get("lang") === "en" ? "en" : "de");
  }
  languages.forEach((btn) => btn.addEventListener("click", () => {
    const lang = btn.dataset.lang;
    showLanguage(lang);
    const url = new URL(location.href);
    if (lang === "de") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    if (url.hash === "#en") url.hash = "";
    if (/^https?:$/.test(location.protocol)) history.replaceState(null, "", url);
  }));
  fromLocation();
  if (location.hash === "#en" && /^https?:$/.test(location.protocol)) {
    const url = new URL(location.href);
    url.searchParams.set("lang", "en");
    url.hash = "";
    history.replaceState(null, "", url);
  }
  window.addEventListener("popstate", fromLocation);

  toggle.hidden = false;
  function menu(open) {
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", () => menu(!header.classList.contains("menu-open")));
  document.addEventListener("click", (ev) => {
    if (header.classList.contains("menu-open") && !toggle.contains(ev.target)) menu(false);
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape" && header.classList.contains("menu-open")) {
      menu(false);
      toggle.focus();
    }
  });
  header.addEventListener("focusout", (ev) => {
    if (ev.relatedTarget && !header.contains(ev.relatedTarget)) menu(false);
  });

  function showStep(index, moveFocus = false) {
    action++;
    feedback.textContent = "";
    selectors.forEach((button, pos) => {
      button.setAttribute("aria-pressed", String(pos === index));
      document.getElementById(button.getAttribute("aria-controls")).hidden = pos !== index;
    });
    if (moveFocus) selectors[index].focus({preventScroll: true});
  }
  selectors.forEach((btn, index) => {
    btn.addEventListener("click", () => showStep(index));
    btn.addEventListener("keydown", (ev) => {
      const keys = {ArrowUp: -1, ArrowLeft: -1, ArrowRight: 1, ArrowDown: 1};
      if (!Object.hasOwn(keys, ev.key)) return;
      ev.preventDefault();
      showStep((selectors.length + index + keys[ev.key]) % selectors.length, true);
    });
  });
  all("[data-next]").forEach((btn) => {
    btn.addEventListener("click", () => showStep(Number(btn.dataset.next) - 1, true));
  });
  copy.addEventListener("click", async () => {
    const ticket = ++action;
    const strings = words[root.lang];
    try {
      await navigator.clipboard.writeText(sample.value);
      if (ticket === action) feedback.textContent = strings.copied;
    } catch {
      if (ticket !== action) return;
      sample.focus();
      sample.select();
      feedback.textContent = strings.manual;
    }
  });
})();
