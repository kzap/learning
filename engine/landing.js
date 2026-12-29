(function () {
  const THEME_KEY = "learning-theme";
  const TYPE_LABELS = {
    presentation: "Presentation",
    app: "Interactive App",
  };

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

  const list = document.querySelector("[data-item-list]");
  const status = document.querySelector("[data-status]");
  const filters = document.querySelector("[data-filters]");
  let items = [];
  let activeFilter = "all";

  function formatDate(iso) {
    const date = new Date(`${iso}T00:00:00`);
    if (Number.isNaN(date.getTime())) return iso;
    return date.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  }

  function normalizeType(type) {
    if (type === "presentation" || type === "deck") return "presentation";
    if (type === "app" || type === "interactive-app") return "app";
    return type || "presentation";
  }

  function defaultHref(item) {
    if (item.href) return item.href;
    return normalizeType(item.type) === "app" ? `apps/${item.id}/` : `decks/${item.id}/`;
  }

  function openLabel(type) {
    return type === "app" ? "Open app →" : "Open presentation →";
  }

  function metaBits(item, type) {
    const bits = [];
    if (item.date) bits.push(`<span>${escapeHtml(formatDate(item.date))}</span>`);
    if (type === "presentation" && item.slides) {
      bits.push(`<span>${escapeHtml(String(item.slides))} slides</span>`);
    }
    if (item.subtitle) bits.push(`<span>${escapeHtml(item.subtitle)}</span>`);
    return bits.join("");
  }

  function render() {
    const visible = items.filter((item) => activeFilter === "all" || item.type === activeFilter);
    if (!items.length) {
      list.innerHTML = `<div class="empty">Nothing here yet. Add an entry to <code>catalog.json</code>.</div>`;
      return;
    }
    if (!visible.length) {
      list.innerHTML = `<div class="empty">No ${activeFilter === "app" ? "interactive apps" : "presentations"} in this view.</div>`;
      return;
    }

    list.innerHTML = visible
      .map((item) => {
        const href = escapeHtml(defaultHref(item));
        const type = item.type;
        return `
            <a class="deck-card" href="${href}" data-type="${escapeHtml(type)}">
              <div>
                <div class="card-top">
                  <p class="kicker">${escapeHtml(item.topic || "Research")}</p>
                  <span class="type-badge type-${escapeHtml(type)}">${escapeHtml(TYPE_LABELS[type] || type)}</span>
                </div>
                <h2>${escapeHtml(item.title || item.id)}</h2>
                <div class="meta">${metaBits(item, type)}</div>
                <p class="summary">${escapeHtml(item.summary || "")}</p>
              </div>
              <div class="open">${openLabel(type)}</div>
            </a>
          `;
      })
      .join("");
  }

  function setFilter(next) {
    activeFilter = next;
    filters?.querySelectorAll("[data-filter]").forEach((btn) => {
      const on = btn.getAttribute("data-filter") === activeFilter;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    render();
  }

  filters?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-filter]");
    if (!btn) return;
    setFilter(btn.getAttribute("data-filter"));
  });

  fetch("catalog.json")
    .then((res) => {
      if (!res.ok) throw new Error(`Could not load catalog.json (${res.status})`);
      return res.json();
    })
    .then((data) => {
      const site = data.site || {};
      if (site.title) document.title = `${site.title} · Research library`;
      if (site.kicker) document.querySelector("[data-kicker]").textContent = site.kicker;
      if (site.title) document.querySelector("[data-site-title]").textContent = site.title;
      if (site.description) document.querySelector("[data-site-desc]").textContent = site.description;

      const raw = Array.isArray(data.items) ? data.items : Array.isArray(data.decks) ? data.decks : [];
      items = raw.map((item) => ({ ...item, type: normalizeType(item.type) }));
      status.textContent = "";
      render();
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
