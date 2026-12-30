(function () {
  const COMPANIES = [
    { name: "TSMC", ticker: "TSM", layer: "Foundry / packaging", listing: "Public", role: "COUPE silicon photonics, SoIC hybrid bonding and CoWoS-class CPO packaging." },
    { name: "Tower Semiconductor", ticker: "TSEM", layer: "Foundry / packaging", listing: "Public", role: "Merchant SiPh foundry. Q2 2026 run rate $680M, from $180M; $1.3B of 2027 contracts." },
    { name: "GlobalFoundries", ticker: "GFS", layer: "Foundry / packaging", listing: "Public", role: "300 mm silicon photonics in Malta, NY. Shared line for PsiQuantum and Xanadu." },
    { name: "NVIDIA", ticker: "NVDA", layer: "Switch / ASIC / CPO", listing: "Public", role: "Quantum-X800 and Spectrum-X Photonics CPO; Feynman CPO scale-up confirmed for 2028." },
    { name: "Broadcom", ticker: "AVGO", layer: "Switch / ASIC / CPO", listing: "Public", role: "Bailly 51.2T CPO (Mar 2024) and Davisson 102.4T CPO (Oct 2025)." },
    { name: "Marvell", ticker: "MRVL", layer: "Switch / ASIC / CPO", listing: "Public", role: "Closed Celestial AI on 2 Feb 2026; NVIDIA $2B investment and NVLink Fusion." },
    { name: "Lumentum", ticker: "LITE", layer: "Lasers / optics / components", listing: "Public", role: "NVIDIA $2B, March 2026. Named as sole initial CPO laser supplier." },
    { name: "Coherent", ticker: "COHR", layer: "Lasers / optics / components", listing: "Public", role: "NVIDIA $2B, March 2026. Second laser supplier from late 2026." },
    { name: "Fabrinet", ticker: "FN", layer: "Lasers / optics / components", listing: "Public", role: "Optical packaging and assembly for transceiver and photonics customers." },
    { name: "Corning", ticker: "GLW", layer: "Lasers / optics / components", listing: "Public", role: "Fibre, cable and connectivity. NVIDIA $500M warrants, up to $3.2B." },
    { name: "Applied Optoelectronics", ticker: "AAOI", layer: "Lasers / optics / components", listing: "Public", role: "Lasers and optical transceivers for data-centre networks." },
    { name: "POET Technologies", ticker: "POET", layer: "Lasers / optics / components", listing: "Public", role: "Optical interposer platform for integrated photonic engines." },
    { name: "Ayar Labs", ticker: "Private", layer: "Private leaders", listing: "Private", role: "Optical I/O. $500M Series E at $3.75B; COUPE tape-out with MediaTek, 2 Dec 2026." },
    { name: "Lightmatter", ticker: "Private", layer: "Private leaders", listing: "Private", role: "Passage active photonic interposer for chip-to-chip optical I/O." },
    { name: "Lightelligence", ticker: "Private", layer: "Private leaders", listing: "Private", role: "Photonic computing and optical interconnect research-to-product work." },
    { name: "Scintil Photonics", ticker: "Private", layer: "Private leaders", listing: "Private", role: "Integrated lasers on silicon photonics. NVentures stake." },
    { name: "PsiQuantum", ticker: "Private", layer: "Private leaders", listing: "Private", role: "Photonic quantum stack on GF Malta; 8×8 optical circuit switch, Oct 2026." },
  ];

  const SOURCES = [
    { title: "Charles K. Kao and low-loss optical fibre", site: "Nobel Prize", date: "2009", href: "https://www.nobelprize.org/prizes/physics/2009/kao/facts/" },
    { title: "Intel silicon photonics: 12M PICs and 45M lasers", site: "Intel", date: "2026", href: "https://www.intel.com/content/www/us/en/products/details/networking/silicon-photonics.html" },
    { title: "TSMC COUPE and silicon photonics roadmap", site: "TrendForce", date: "Aug 2026", href: "https://www.trendforce.com/news/2026/08/31/news-tsmc-soic-cowos-drive-50x-compute-by-2029-silicon-photonics-to-top-50-of-transceiver-market-by-2027/" },
    { title: "How TSMC is wiring the AI era with light", site: "SemiWiki", date: "Aug 2026", href: "https://semiwiki.com/semiconductor-manufacturers/tsmc/372488-how-tsmc-is-wiring-the-ai-era-with-light/" },
    { title: "Broadcom Bailly 51.2T CPO switch", site: "Broadcom", date: "Mar 2024", href: "https://www.broadcom.com/company/news/product-releases/61946" },
    { title: "Broadcom Tomahawk 6 Davisson 102.4T CPO", site: "Broadcom", date: "Oct 2025", href: "https://investors.broadcom.com/news-releases/news-release-details/broadcom-announces-tomahawkr-6-davisson-industrys-first-1024" },
    { title: "NVIDIA co-packaged silicon photonics switches webinar", site: "NVIDIA / StockAnalysis", date: "Feb 2026", href: "https://stockanalysis.com/stocks/nvda/transcripts/550152-co-packaged-silicon-photonics-switches-for-gigawatt-ai-factories-webinar/" },
    { title: "Spectrum-X Ethernet Photonics enters full production", site: "StorageReview", date: "Aug 2026", href: "https://www.storagereview.com/news/nvidia-spectrum-x-ethernet-photonics-enters-full-production-with-4x-fewer-lasers-and-a-five-vendor-cpo-supply-chain" },
    { title: "NVIDIA GTC 2026 CPO and Feynman recap", site: "Prince Tech Advisors", date: "Mar 2026", href: "https://www.princetechadvisors.com/cpo-and-quantum-newsletter-20-march-2026" },
    { title: "Marvell completes acquisition of Celestial AI", site: "Marvell", date: "Feb 2026", href: "https://www.marvell.com/company/newsroom/marvell-completes-acquisition-of-celestial-ai.html" },
    { title: "Ayar Labs and MediaTek tape out optical engines on TSMC COUPE", site: "MediaTek", date: "Dec 2026", href: "https://www.mediatek.com/press-room/ayar-labs-and-mediatek-collaborate-to-tape-out-portfolio-of-optical-engines-on-tsmcs-coupe-platform" },
    { title: "Ayar Labs closes $500M Series E at $3.75B", site: "Ayar Labs", date: "Mar 2026", href: "https://ayarlabs.com/news/ayar-labs-closes-500m-series-e-accelerates-volume-production-of-co-packaged-optics/" },
    { title: "Tower photonics run rate reaches $680M", site: "IN Electronics", date: "Aug 2026", href: "https://www.inelectronics.co.uk/tower-photonics-run-rate-reaches-680m/" },
    { title: "Tower signs $1.3B silicon photonics contracts for 2027", site: "Tower Semiconductor", date: "May 2026", href: "https://ir.towersemi.com/news-releases/news-release-details/tower-semiconductor-signs-customer-contracts-13-billion-silicon/" },
    { title: "NVIDIA strategic partnership with Lumentum", site: "NVIDIA", date: "Mar 2026", href: "https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Strategic-Partnership-With-Lumentum-to-Develop-State-of-the-Art-Optics-Technology/default.aspx" },
    { title: "NVIDIA to invest $2B each in Lumentum and Coherent", site: "Reuters", date: "Mar 2026", href: "https://www.reuters.com/technology/nvidia-invest-2-billion-photonic-product-maker-lumentum-2026-03-02/" },
    { title: "NVIDIA photonics investments since March 2026", site: "The Next Web", date: "May 2026", href: "https://thenextweb.com/news/nvidia-photonics-investment-copper-bottleneck-ai-data-centre" },
    { title: "PsiQuantum and GF expand silicon photonics partnership", site: "GlobalFoundries", date: "Dec 2026", href: "https://gf.com/news-and-events/news/psiquantum-and-globalfoundries-expand-silicon-photonics-partnership-to-advance-utility-scale-quantum-computing/" },
    { title: "PsiQuantum unveils 8×8 optical circuit switch", site: "PsiQuantum", date: "Oct 2026", href: "https://www.psiquantum.com/news-import/psiquantum-unveils-optical-circuit-switch-technology-built-on-advanced-low-loss-silicon-photonics-platform" },
    { title: "Xanadu lists on Nasdaq and TSX as XNDU", site: "Xanadu", date: "Mar 2026", href: "https://www.xanadu.ai/press/xanadu-becomes-first-pure-play-photonic-quantum-computing-company-to-go-public" },
    { title: "Xanadu and GlobalFoundries quantum manufacturing partnership", site: "Xanadu", date: "Oct 2026", href: "https://www.xanadu.ai/press/xanadu-and-globalfoundries-announce-strategic-partnership-to-accelerate-utility-scale-quantum-manufacturing" },
    { title: "Optical pluggables, LPO, NPO and CPO outlook", site: "MapYourTech", date: "Jan 2026", href: "https://mapyourtech.com/optical-pluggables-trends-analysis-future-outlook/" },
  ];

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const layerSel = document.querySelector("[data-eco-layer]");
  const listingSel = document.querySelector("[data-eco-listing]");
  const ecoBody = document.querySelector("[data-eco-body]");
  const ecoCards = document.querySelector("[data-eco-cards]");
  const ecoCount = document.querySelector("[data-eco-count]");

  function renderEco() {
    if (!ecoBody) return;
    const layer = layerSel.value;
    const listing = listingSel.value;
    const rows = COMPANIES.filter(
      (c) => (layer === "All layers" || c.layer === layer) && (listing === "All listings" || c.listing === listing)
    );
    ecoCount.textContent = `${rows.length} of ${COMPANIES.length} names shown. Research only, not financial advice.`;
    if (!rows.length) {
      ecoBody.innerHTML = `<tr><td colspan="4">No names match these filters. Choose All layers and All listings to see the full map.</td></tr>`;
      if (ecoCards) ecoCards.innerHTML = `<article class="matrix-card"><p>No names match these filters. Choose All layers and All listings to see the full map.</p></article>`;
      return;
    }
    ecoBody.innerHTML = rows
      .map(
        (c) =>
          `<tr><td>${escapeHtml(c.name)}</td><td>${escapeHtml(c.ticker)}</td><td>${escapeHtml(c.layer)}</td><td>${escapeHtml(c.role)}</td></tr>`
      )
      .join("");
    if (ecoCards) {
      ecoCards.innerHTML = rows
        .map(
          (c) =>
            `<article class="matrix-card"><span class="tier">${escapeHtml(c.listing)} · ${escapeHtml(c.ticker)}</span><h3>${escapeHtml(c.name)}</h3><p>${escapeHtml(c.layer)}</p><p>${escapeHtml(c.role)}</p></article>`
        )
        .join("");
    }
  }

  layerSel?.addEventListener("change", renderEco);
  listingSel?.addEventListener("change", renderEco);
  renderEco();

  const sourceList = document.querySelector("[data-source-list]");
  const sourceFilter = document.querySelector("[data-source-filter]");
  const sourceCount = document.querySelector("[data-source-count]");

  function renderSources() {
    if (!sourceList) return;
    const q = (sourceFilter?.value || "").trim().toLowerCase();
    const rows = SOURCES.filter((s) => !q || `${s.title} ${s.site} ${s.date}`.toLowerCase().includes(q));
    sourceCount.textContent = `${rows.length} of ${SOURCES.length} sources`;
    sourceList.innerHTML = rows
      .map((s) => {
        const n = SOURCES.indexOf(s) + 1;
        return `<a class="source" href="${s.href}" target="_blank" rel="noopener noreferrer">
          <span class="idx">${String(n).padStart(2, "0")}</span>
          <span><strong>${escapeHtml(s.title)}</strong><div class="meta">${escapeHtml(s.site)} · ${escapeHtml(s.date)}</div></span>
          <span class="meta">Open</span>
        </a>`;
      })
      .join("");
  }

  sourceFilter?.addEventListener("input", renderSources);
  renderSources();
})();
