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
    const btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      btn.textContent = theme === "dark" ? "☀" : "☾";
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
  }

  applyTheme(preferredTheme());
  document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  const list = document.querySelector("[data-deck-list]");
  const status = document.querySelector("[data-status]");

  function formatDate(iso) {
    const date = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  }

  fetch("decks.json")
    .then((res) => {
      if (!res.ok) throw new Error(`Could not load decks.json (${res.status})`);
      return res.json();
    })
    .then((data) => {
      const site = data.site || {};
      if (site.title) document.title = `${site.title} · Research decks`;
      if (site.kicker) document.querySelector("[data-kicker]").textContent = site.kicker;
      if (site.title) document.querySelector("[data-site-title]").textContent = site.title;
      if (site.description) document.querySelector("[data-site-desc]").textContent = site.description;

      const decks = Array.isArray(data.decks) ? data.decks : [];
      if (!decks.length) {
        list.innerHTML = `<div class="empty">No decks yet. Add an entry to <code>decks.json</code> and a folder under <code>decks/</code>.</div>`;
        return;
      }

      list.innerHTML = decks
        .map((deck) => {
          const href = deck.href || `decks/${deck.id}/`;
          return `
            <a class="deck-card" href="${href}">
              <div>
                <p class="kicker">${escapeHtml(deck.topic || "Research")}</p>
                <h2>${escapeHtml(deck.title || deck.id)}</h2>
                <div class="meta">
                  <span>${escapeHtml(formatDate(deck.date || ""))}</span>
                  <span>${escapeHtml(String(deck.slides || "—"))} slides</span>
                  ${deck.subtitle ? `<span>${escapeHtml(deck.subtitle)}</span>` : ""}
                </div>
                <p class="summary">${escapeHtml(deck.summary || "")}</p>
              </div>
              <div class="open">Open deck →</div>
            </a>
          `;
        })
        .join("");
      status.textContent = "";
    })
    .catch((err) => {
      status.innerHTML = `<div class="error">${escapeHtml(err.message)}</div>`;
    });

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
})();
