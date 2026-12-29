(function () {
  const THEME_KEY = "learning-theme";

  function preferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === "light" || stored === "dark") return stored;
    return "dark";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
      btn.textContent = theme === "dark" ? "☀" : "☾";
    });
  }

  window.LearningTheme = { applyTheme, preferredTheme, THEME_KEY };

  const slides = Array.from(document.querySelectorAll(".slide"));
  if (!slides.length) return;

  document.body.classList.add("deck-body");
  applyTheme(preferredTheme());

  const deckTitle = document.body.getAttribute("data-deck-title") || document.title;
  let index = 0;
  let overviewOpen = false;
  let touchX = null;

  const chrome = document.createElement("header");
  chrome.className = "deck-chrome";
  chrome.innerHTML = `
    <div class="chrome-left">
      <a class="icon-btn" href="../../" aria-label="Back to deck library" title="Library">⌂</a>
      <button class="icon-btn" type="button" data-overview-toggle aria-label="Open slide overview" title="Overview (G)">▦</button>
      <div class="chrome-title">${escapeHtml(deckTitle)}</div>
    </div>
    <div class="chrome-center">
      <button class="nav-btn" type="button" data-prev aria-label="Previous slide">←</button>
      <div class="slide-counter" data-counter>1 / ${slides.length}</div>
      <button class="nav-btn" type="button" data-next aria-label="Next slide">→</button>
    </div>
    <div class="chrome-right">
      <button class="theme-btn" type="button" data-theme-toggle aria-label="Toggle theme">☀</button>
      <button class="icon-btn" type="button" data-print aria-label="Print or save PDF" title="Print">⎙</button>
    </div>
  `;

  const progress = document.createElement("div");
  progress.className = "progress-track";
  progress.innerHTML = `<div class="progress-fill" data-progress></div>`;

  const overview = document.createElement("div");
  overview.className = "overview";
  overview.setAttribute("role", "dialog");
  overview.setAttribute("aria-label", "Slide overview");
  overview.innerHTML = `
    <div class="chrome-left" style="max-width:1180px;margin:0 auto;justify-content:space-between;">
      <div>
        <p class="kicker">Jump grid</p>
        <h2>Slide overview</h2>
      </div>
      <button class="nav-btn" type="button" data-overview-close>Close</button>
    </div>
    <div class="overview-grid" data-overview-grid></div>
  `;

  const hint = document.createElement("div");
  hint.className = "footer-hint";
  hint.textContent = "← → Space · G overview · P print";

  const skip = document.createElement("a");
  skip.className = "skip-link";
  skip.href = "#deck";
  skip.textContent = "Skip to slides";

  document.body.prepend(skip, chrome, progress, overview, hint);
  applyTheme(preferredTheme());

  const grid = overview.querySelector("[data-overview-grid]");
  slides.forEach((slide, i) => {
    slide.id = slide.id || `slide-${i + 1}`;
    slide.setAttribute("aria-hidden", "true");
    const title = slide.querySelector("h1,h2")?.textContent || slide.getAttribute("data-title") || `Slide ${i + 1}`;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "overview-card";
    card.innerHTML = `<div class="n">${String(i + 1).padStart(2, "0")}</div><strong>${escapeHtml(title)}</strong>`;
    card.addEventListener("click", () => {
      goTo(i);
      setOverview(false);
    });
    grid.appendChild(card);
  });

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseHash() {
    const match = location.hash.match(/slide-(\d+)/i);
    if (!match) return 0;
    const n = Number(match[1]) - 1;
    return Number.isFinite(n) ? Math.min(Math.max(n, 0), slides.length - 1) : 0;
  }

  function goTo(next, { push = true } = {}) {
    index = Math.min(Math.max(next, 0), slides.length - 1);
    slides.forEach((slide, i) => {
      const active = i === index;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });
    grid.querySelectorAll(".overview-card").forEach((card, i) => {
      card.classList.toggle("is-current", i === index);
    });
    chrome.querySelector("[data-counter]").textContent = `${index + 1} / ${slides.length}`;
    progress.querySelector("[data-progress]").style.width = `${((index + 1) / slides.length) * 100}%`;
    const hash = `#slide-${index + 1}`;
    if (push && location.hash !== hash) history.replaceState(null, "", hash);
    slides[index].scrollTop = 0;
    document.dispatchEvent(new CustomEvent("deck:slide", { detail: { index, slide: slides[index] } }));
  }

  function setOverview(open) {
    overviewOpen = open;
    overview.classList.toggle("is-open", open);
    chrome.querySelector("[data-overview-toggle]").setAttribute("aria-expanded", open ? "true" : "false");
  }

  function isTypingTarget(el) {
    return el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable);
  }

  chrome.querySelector("[data-prev]").addEventListener("click", () => goTo(index - 1));
  chrome.querySelector("[data-next]").addEventListener("click", () => goTo(index + 1));
  chrome.querySelector("[data-overview-toggle]").addEventListener("click", () => setOverview(!overviewOpen));
  overview.querySelector("[data-overview-close]").addEventListener("click", () => setOverview(false));
  chrome.querySelector("[data-print]").addEventListener("click", () => window.print());
  chrome.querySelector("[data-theme-toggle]").addEventListener("click", () => {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  document.addEventListener("keydown", (event) => {
    if (isTypingTarget(event.target)) return;
    if (event.key === "g" || event.key === "G") {
      event.preventDefault();
      setOverview(!overviewOpen);
      return;
    }
    if (event.key === "Escape" && overviewOpen) {
      setOverview(false);
      return;
    }
    if (overviewOpen) return;
    if (event.key === "ArrowRight" || event.key === " " || event.key === "PageDown") {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === "ArrowLeft" || event.key === "PageUp") {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(slides.length - 1);
    } else if (event.key === "p" || event.key === "P") {
      window.print();
    }
  });

  document.addEventListener("click", (event) => {
    const next = event.target.closest("[data-click-next]");
    if (next) goTo(index + 1);
  });

  document.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length === 1) touchX = event.touches[0].clientX;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (event) => {
      if (touchX == null) return;
      const dx = event.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) < 50) return;
      if (event.target.closest("table, .table-wrap, input, select, .toolbar, .seg, a, button")) return;
      if (dx < 0) goTo(index + 1);
      else goTo(index - 1);
    },
    { passive: true }
  );

  window.addEventListener("hashchange", () => goTo(parseHash(), { push: false }));

  function initBars(root = document) {
    root.querySelectorAll("[data-bars]").forEach((chart) => {
      const max = Number(chart.getAttribute("data-max") || 100);
      chart.querySelectorAll(".bar-row").forEach((row) => {
        const value = Number(row.getAttribute("data-value") || 0);
        const fill = row.querySelector(".bar-fill");
        if (fill) fill.style.width = `${Math.max(0, Math.min(100, (value / max) * 100))}%`;
      });
    });
  }

  function initColumns(root = document) {
    root.querySelectorAll("[data-columns]").forEach((chart) => {
      const values = Array.from(chart.querySelectorAll(".col")).map((col) => Number(col.getAttribute("data-value") || 0));
      const max = Math.max(...values, 1);
      chart.querySelectorAll(".col").forEach((col) => {
        const value = Number(col.getAttribute("data-value") || 0);
        const shaft = col.querySelector(".shaft");
        if (shaft) shaft.style.height = `${Math.max(12, (value / max) * 150)}px`;
      });
    });
  }

  function initSegments(root = document) {
    root.querySelectorAll("[data-seg]").forEach((group) => {
      const target = group.getAttribute("data-seg");
      group.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          group.querySelectorAll("button").forEach((b) => b.classList.toggle("is-on", b === btn));
          const view = btn.getAttribute("data-view");
          document.querySelectorAll(`[data-seg-panel="${target}"]`).forEach((panel) => {
            panel.classList.toggle("hidden", panel.getAttribute("data-view") !== view);
          });
          document.dispatchEvent(new CustomEvent("deck:view", { detail: { target, view } }));
        });
      });
    });
  }

  window.DeckEngine = { goTo, initBars, initColumns, slides };

  initBars();
  initColumns();
  initSegments();
  goTo(parseHash(), { push: !location.hash });
})();
