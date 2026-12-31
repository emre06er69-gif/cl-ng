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
      title: "CL NG · Neuer Chat. Dasselbe Projekt.",
      description: "Mit CL NG sicherst du lokale Checkpoints, prüfst Codeänderungen und übergibst den nächsten Schritt an ChatGPT oder Codex. 14 Tage für Windows testen.",
      copied: "Übergabe kopiert.",
      code: "Kopiert.",
      full: "In Originalgröße öffnen",
      manual: "Der Text ist markiert. Kopiere ihn über das Kontextmenü.",
      text: "Atlas · Checkpoint #2\nZiel ist es, Leerzeilen beim Import zu behalten. Die Parser-Tests bestanden um 09:12. Um 09:26 wurde parser.py geändert. Ein neuer Test ist noch offen.\n\nPrüfe die Änderung und schlage einen Test mit zwei Leerzeilen vor.",
    },
    en: {
      title: "CL NG · New chat. Same project.",
      description: "Save checkpoints locally, review code changes and resume work in ChatGPT or Codex. Try CL NG for Windows free for 14 days.",
      copied: "Handoff copied.",
      code: "Copied.",
      full: "Open original size",
      manual: "The text is selected. Use the context menu to copy it.",
      text: "Atlas · Checkpoint #2\nGoal is to preserve blank lines on import. The parser tests passed at 09:12. At 09:26 parser.py changed. A fresh test is still needed.\n\nReview the change and suggest a test with two blank lines.",
    },
  };
  const staticSite = root.dataset.site;
  // Preserve relative assets when a language toggle changes the URL in place.
  const base = new URL(staticSite === "en" ? "../" : "./", location.href);
  if (staticSite && /^https?:$/.test(location.protocol)) {
    const icon = one('link[rel="icon"]');
    icon.href = new URL(icon.getAttribute("href"), location.href).href;
    all(".gallery a").forEach((link) => {
      const image = link.querySelector("img");
      const source = new URL(image.getAttribute("src"), location.href).href;
      link.href = source;
      image.src = source;
    });
  }
  let action = 0;
  function showLanguage(lang) {
    action++;
    root.lang = lang;
    document.title = words[lang].title;
    description.content = words[lang].description;
    languages.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang)));
    one("[data-guide]").href = "https://github.com/emre06er69-gif/cl-ng" + (lang === "de" ? "#deutsch" : "#english");
    all(".copy-status").forEach((el) => { el.textContent = ""; });
    sample.value = words[lang].text;
    feedback.textContent = "";
  }
  function setAddress(lang) {
    if (!/^https?:$/.test(location.protocol)) return;
    const url = new URL(location.href);
    if (staticSite) url.pathname = base.pathname + (lang === "en" ? "en/" : "");
    if (staticSite || lang === "de") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    if (url.hash === "#en") url.hash = "";
    if (url.href !== location.href) history.replaceState(null, "", url);
  }
  function fromLocation() {
    const query = new URLSearchParams(location.search).get("lang");
    const path = location.pathname.replace(/index\.html$/, "");
    const lang = location.hash === "#en" || query === "en" ||
      (query !== "de" && staticSite && path === base.pathname + "en/") ? "en" : "de";
    showLanguage(lang);
    setAddress(lang);
    if (location.hash === "#trial" || location.hash === "#codex") {
      one(location.hash).open = true;
    }
  }
  languages.forEach((btn) => btn.addEventListener("click", () => {
    showLanguage(btn.dataset.lang);
    setAddress(btn.dataset.lang);
  }));
  fromLocation();
  window.addEventListener("popstate", fromLocation);
  window.addEventListener("hashchange", fromLocation);
  all('a[href="#trial"]').forEach((link) => link.addEventListener("click", () => {
    one("#trial").open = true;
  }));
  const dialog = one(".product-shots dialog");
  if (dialog.showModal) {
    const caption = one("#shot-caption");
    const frame = dialog.querySelector("img");
    all(".gallery a").forEach((link) => {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", (ev) => {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey || ev.button !== 0) return;
        ev.preventDefault();
        frame.src = link.href;
        frame.alt = link.innerText.trim();
        caption.href = link.href;
        caption.textContent = frame.alt + " · " + words[root.lang].full;
        dialog.showModal();
      });
    });
    dialog.querySelector("button").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (ev) => {
      if (ev.target === dialog) dialog.close();
    });
  }
  all("[data-copy]").forEach((button) => {
    button.hidden = false;
    const field = document.getElementById(button.dataset.copy);
    const status = button.nextElementSibling;
    button.addEventListener("click", async () => {
      const current = ++action;
      status.textContent = "";
      try {
        await navigator.clipboard.writeText(field.textContent);
        if (current === action) status.textContent = words[root.lang].code;
      } catch {
        if (current !== action) return;
        field.parentElement.focus();
        const range = document.createRange();
        range.selectNodeContents(field);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = words[root.lang].manual;
      }
    });
  });

  toggle.hidden = false;
  function menu(open) {
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }
  toggle.addEventListener("click", () => {
    const opening = !header.classList.contains("menu-open");
    menu(opening);
    if (opening) one("nav a").focus();
  });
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
