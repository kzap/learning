(function () {
  const BOTTLENECKS = [
    {
      id: "oisl",
      name: "Optical inter-satellite link terminals",
      stage: "Payloads & links",
      tier: "Critical",
      score: 83,
      lead: "Long; SDA Tranche 1 Transport had 20 of 500+ terminals by Jan 2025",
      leadSource: "GAO, via Setcoin",
      constraint: "Only four merchant suppliers are SDA-qualified, and SpaceX builds its own terminals and does not sell them. Demand jumped from dozens to hundreds a year with proliferated defence constellations.",
      scale: "Scale helps only where a builder brings terminals in-house. For merchant buyers, consolidation shrinks the independent supplier base.",
      y5: "Eases slowly as Rocket Lab expands Mynaric capacity and Tesat, Skyloom and CACI ramp; defence tranches stay first in line.",
      y10: "Standardised SDA-style terminals and in-house production at large builders reduce scarcity for volume buyers; merchant supply stays concentrated.",
      suppliers: "Rocket Lab (Mynaric, acquired Apr 2026), Tesat-Spacecom (Airbus), CACI, Skyloom; SpaceX in-house",
    },
    {
      id: "launch",
      name: "Launch slots (non-SpaceX)",
      stage: "Launch & regulation",
      tier: "Critical",
      score: 77,
      lead: "Thousands of satellites lacked launch agreements before 2030",
      leadSource: "Novaspace, Dec 2026",
      constraint: "SpaceX increasingly prioritises its own demand and government missions. New Glenn was grounded after a pad mishap, and Amazon Leo had about 452 satellites in orbit on 27 Dec 2026.",
      scale: "More launch options help only once new vehicles fly often. Until then, launch, not factories, caps deployment for everyone except SpaceX.",
      y5: "Tight through 2027–2028; relief depends on New Glenn's return, Neutron, Ariane 6 cadence and Starship carrying outside payloads.",
      y10: "If Starship and New Glenn reach high cadence, the constraint moves back to parts, test and spectrum.",
      suppliers: "SpaceX, Blue Origin, ULA, Arianespace, Rocket Lab, Chinese launch providers",
    },
    {
      id: "radhard",
      name: "Rad-hard processors, FPGAs & space electronics",
      stage: "Components",
      tier: "Critical",
      score: 75,
      lead: "One to two years for rad-hard processors",
      leadSource: "Setcoin, Oct 2026",
      constraint: "Few qualified fabs and packaging lines. Space volumes are tiny next to automotive and AI chip demand, so space buyers get low priority at shared suppliers.",
      scale: "Scale partly fixes it: large constellations move to screened COTS-plus parts, while defence and long-life missions still need full rad-hard.",
      y5: "Persists for rad-hard; COTS-plus screening spreads in LEO.",
      y10: "COTS-plus becomes the default for short-life LEO; rad-hard stays a niche with pricing power in defence.",
      suppliers: "Microchip, AMD (Xilinx), BAE Systems, Frontgrade, Teledyne, Texas Instruments, STMicroelectronics",
    },
    {
      id: "solar",
      name: "III-V space solar cells & germanium",
      stage: "Power",
      tier: "Critical",
      score: 75,
      lead: "18+ months for triple-junction cells, or pay a premium",
      leadSource: "Dcubed, World Space Business Week, Sept 2026",
      constraint: "China leads germanium supply and makes 99% of primary gallium. Its suspension of the US export ban now runs to 27 Jan 2027, and licences are still required for every country. Azur Space entered 2026 with a maxed-out backlog.",
      scale: "Scale pushes large LEO constellations to silicon cells; III-V capacity is measured in megawatts a year worldwide.",
      y5: "Tight for III-V buyers; germanium-free IMM cells and silicon alternatives start to relieve it.",
      y10: "Silicon heterojunction and germanium-free cells take most high-volume LEO demand; III-V stays for defence, GEO and long-life missions.",
      suppliers: "Rocket Lab (SolAero), Spectrolab (Boeing), Azur Space (5N Plus), CESI; York Space (Solestial, acquired Jun 2026); Redwire (ROSA arrays)",
    },
    {
      id: "switchgear",
      name: "Space-grade power switchgear, connectors & harnesses",
      stage: "Components",
      tier: "Serious",
      score: 71,
      lead: "Up to 27 months for space-grade switchgear",
      leadSource: "PwC/AIA study, Mar 2026, via Setcoin",
      constraint: "These parts share factories with power grids and data centres, whose demand is surging. A cheap part can set a programme's launch date.",
      scale: "Scale worsens it while AI data-centre and grid build-outs compete for the same lines.",
      y5: "Persists; long-lead small parts keep setting schedules.",
      y10: "Eases only if suppliers add dedicated space lines or builders qualify alternates early.",
      suppliers: "Specialist connector and switchgear makers shared with industrial markets",
    },
    {
      id: "rf",
      name: "GaN/GaAs RF parts & phased arrays",
      stage: "Payloads & links",
      tier: "Serious",
      score: 67,
      lead: "Not published as a single figure",
      leadSource: "—",
      constraint: "Gallium supply is concentrated in China, and RF lines compete with defence radar and 5G demand. Direct-to-device satellites need very large phased arrays.",
      scale: "Scale raises demand for beamforming ICs and T/R modules faster than qualified capacity grows.",
      y5: "Persists as direct-to-device and defence constellations ramp.",
      y10: "More gallium refining outside China and larger in-house array lines reduce exposure.",
      suppliers: "MDA Space, Qorvo, MACOM, Analog Devices, Northrop Grumman, Airbus, CesiumAstro",
    },
    {
      id: "adcs",
      name: "Reaction wheels, star trackers & ADCS",
      stage: "Components",
      tier: "Watch",
      score: 58,
      lead: "Median stated lead time about six months in one smallsat parts catalogue",
      leadSource: "Setcoin, Oct 2026",
      constraint: "Precision mechanisms need skilled assembly and test. Setcoin inferred that one leading smallsat attitude-control supplier's thermal-vacuum capacity caps it at about 400–500 units a year.",
      scale: "Scale is limited by test throughput more than machining.",
      y5: "Manageable but tight; suppliers are adding lines.",
      y10: "More suppliers and in-house ADCS at large builders ease merchant scarcity.",
      suppliers: "Rocket Lab (Sinclair), Blue Canyon (MDA acquisition pending), Bradford Space, Sodern, Jena-Optronik, Honeywell, Redwire",
    },
    {
      id: "propulsion",
      name: "Electric propulsion & propellants",
      stage: "Propulsion",
      tier: "Watch",
      score: 58,
      lead: "Thruster makers report lines at or near capacity",
      leadSource: "Orbion, ThrustMe, Sept 2026",
      constraint: "Orbion said it runs at about 90% of capacity. World xenon output is a few tens of tonnes a year, and one 1,500-satellite fleet at 10 kg each would take about a quarter of it.",
      scale: "Scale pushes big builders to krypton and argon, which cost far less but need more power and larger tanks.",
      y5: "Xenon stays volatile; krypton and argon become standard for large LEO fleets.",
      y10: "Alternative propellants (argon, iodine) and in-house thrusters reduce xenon exposure.",
      suppliers: "Busek, Safran, L3Harris (Aerojet Rocketdyne), Exotrail, ThrustMe, Orbion (York Space); SpaceX in-house",
    },
    {
      id: "test",
      name: "Environmental test: TVAC, vibration, EMC",
      stage: "AI&T / test",
      tier: "Watch",
      score: 55,
      lead: "Large chambers are few; national labs have queues",
      leadSource: "Setcoin, Oct 2026",
      constraint: "A thermal-vacuum cycle takes far longer than a vibration test, so TVAC and accredited bay time limit throughput. IMV reported capacity tightness from high utilisation in FY2026, and ESPEC said sales lagged record orders because of long-lead large products.",
      scale: "At very high rates, builders switch to lot sampling, batch chambers and faster screening, so shaker demand grows slower than satellite counts.",
      y5: "Test time tightens as new factories ramp faster than chambers are installed.",
      y10: "Sampling and batch testing ease per-unit demand; chamber makers benefit from factory build-outs rather than unit counts.",
      suppliers: "ESPEC, Weiss Technik (CSZ, Dynavac), Thermotron, Angelantoni, Tenney, IMV, Unholtz-Dickie, Data Physics, Suzhou Sushi, Element/NTS",
    },
    {
      id: "regulatory",
      name: "Export controls, spectrum & debris licensing",
      stage: "Launch & regulation",
      tier: "Not scored",
      score: null,
      lead: "Licence timelines vary by country and agency",
      leadSource: "—",
      constraint: "ITAR/EAR and Canadian controlled-goods rules govern cross-border hardware, and spectrum plus orbital-debris filings (FCC five-year deorbit rule) gate operations. Novaspace says 70% of manufacturing value was nationally captive in its 2025 edition.",
      scale: "Scale does not remove licensing; sovereign procurement keeps demand inside national supply chains.",
      y5: "Persists; sovereign constellations (IRIS², national defence) keep supply chains regional.",
      y10: "Orbital slots, spectrum and debris rules become harder limits than factory capacity.",
      suppliers: "Regulators: US State/Commerce, Global Affairs Canada, FCC, ISED, ITU",
    },
  ];

  const SOURCES = [
    { title: "67,300 Satellites to Launch by 2035", site: "Novaspace", date: "Dec 2026", href: "https://nova.space/press-release/67300-satellites-to-launch-by-2035-reshaping-global-space-economy/" },
    { title: "Novaspace Projects $665B in Satellite Build and Launch Activity", site: "Novaspace", date: "Oct 2025", href: "https://nova.space/press-release/novaspace-projects-665b-in-satellite-build-and-launch-activity/" },
    { title: "6,500+ EO satellites to launch by 2035", site: "SpaceNews / Novaspace", date: "Aug 2026", href: "https://spacenews.com/new-novaspace-forecast-6500-eo-satellites-to-launch-by" },
    { title: "State of the Satellite Industry Report 2026 announcement", site: "Satellite Markets & Research / SIA", date: "May 2026", href: "https://satellitemarkets.com/market-trends/affordability-and-productivity-drive-historic-satellite-industry-growth" },
    { title: "Smallsats by the Numbers 2026", site: "BryceTech", date: "Jul 2026", href: "https://www.brycetech.com/reports/report-documents/smallsats-2026/BryceTech_Smallsats-by-the-Numbers-2026.pdf" },
    { title: "Space Supply Chain Bottlenecks", site: "Setcoin", date: "Oct 2026", href: "https://setcoin.group/space-supply-chain-analysis/" },
    { title: "Test Facilities: Thermal Vacuum, Vibration and EMC", site: "Setcoin", date: "2026", href: "https://setcoin.group/analysis/read/space-supply-chain/test-facilities-thermal-vacuum-vibration-and-emc/" },
    { title: "Propellants for Electric Propulsion", site: "Setcoin", date: "2026", href: "https://setcoin.group/analysis/read/space-supply-chain/propellants-for-electric-propulsion-xenon-krypton-argon-and-/" },
    { title: "Satellite Primes Quoted Factory Rates of Up to Two a Day in Paris", site: "SatNews", date: "Sep 2026", href: "https://satnews.com/2026/09/27/satellite-primes-quoted-factory-rates-of-up-to-two-a-day-in-paris-the-component-tier-below-them-described-18-month-waits/" },
    { title: "China's Gallium, Germanium and Antimony Ban: Status Now", site: "Metals Bench", date: "Dec 2026", href: "https://metalsbench.com/china-gallium-germanium-antimony-export-ban/" },
    { title: "Rocket Lab launches 31.5%-efficient germanium-free space solar cell", site: "pv magazine", date: "Sep 2026", href: "https://www.pv-magazine.com/2026/09/11/rocket-lab-launches-lightweight-space-solar-cell-built-without-critical-minerals/" },
    { title: "5N Plus to increase space solar cell capacity by 25% in 2026", site: "Semiconductor Today", date: "Feb 2026", href: "https://www.semiconductor-today.com/news_items/2026/feb/5nplus-030226.shtml" },
    { title: "Singulus signs SpaceX deal for heterojunction solar cell line", site: "pv magazine", date: "Nov 2026", href: "https://www.pv-magazine.com/2026/11/singulus-signs-spacex-deal-for-heterojunction-solar-cell-line/" },
    { title: "The OISL Market After Mynaric", site: "Ex Terra / Tom Patton", date: "May 2026", href: "https://www.exterrajsc.com/p/the-oisl-market-after-mynaric" },
    { title: "How Space M&A Reshaped the Industry in 2026", site: "GovConWire", date: "Dec 2026", href: "https://www.govconwire.com/articles/space-industry-mergers-acquisitions-2026-review" },
    { title: "Is SpaceX's Starship finally operational?", site: "Ars Technica", date: "Dec 2026", href: "https://arstechnica.com/space/2026/12/is-spacexs-starship-finally-operational-yes-with-a-few-caveats/" },
    { title: "Starlink V3 on Starship: flights, counts and results", site: "Starship Desk", date: "Dec 2026", href: "https://starshipdesk.com/payloads/starlink-v3/" },
    { title: "Blue Origin pushes launch to 2027", site: "CNBC", date: "Nov 2026", href: "https://www.cnbc.com/2026/11/05/blue-origin-launch-new-glenn.html" },
    { title: "Telesat Q3 2026: Lightspeed global service slips to mid-2028", site: "SpaceQ", date: "Oct 2026", href: "https://spaceq.ca/telesat-q3-2026-lightspeed-global-service-slips/" },
    { title: "MDA Space Q3 2026", site: "SpaceQ", date: "Nov 2026", href: "https://spaceq.ca/mda-space-q3-2026-forecast-rises/" },
    { title: "Amazon Leo satellites in orbit", site: "Flight Atlas", date: "Dec 2026", href: "https://www.flightatlas.org/satellite-constellations/amazon-leo" },
    { title: "Starlink satellites launched by year", site: "Satellites Tonight (CelesTrak)", date: "Dec 2026", href: "https://www.satellitestonight.com/starlink-satellites/launched-by-year/" },
    { title: "ESPEC latest financial results", site: "ESPEC", date: "2026", href: "https://www.espec.co.jp/english/ir/data/recent.html" },
    { title: "IMV FY September 2026 results", site: "IMV / JPX", date: "Nov 2026", href: "https://www2.jpx.co.jp/disc/77600/140120261105566026.pdf" },
    { title: "Largest satellite companies by market cap", site: "Largest Cap Companies", date: "Dec 2026", href: "https://largestcapcompanies.com/largest-satellite-companies-by-market-cap/" },
    { title: "ESPEC market cap", site: "StockAnalysis", date: "Dec 2026", href: "https://stockanalysis.com/quote/tyo/6859/market-cap/" },
    { title: "IMV market cap", site: "MarketCapWatch", date: "Dec 2026", href: "https://www.marketcapwatch.com/company/tyo-7760-marketcap" },
    { title: "Suzhou Sushi Testing market cap", site: "StockAnalysis", date: "Dec 2026", href: "https://stockanalysis.com/quote/she/300416/market-cap/" },
    { title: "Satellite Manufacturing Market 2026–2035", site: "GMI", date: "Nov 2026", href: "https://www.gminsights.com/toc/details/satellite-manufacturing-market" },
    { title: "Satellite Manufacturing Market Forecast 2026–2036", site: "Future Market Insights", date: "Dec 2026", href: "https://www.futuremarketinsights.com/reports/satellite-manufacturing-market" },
  ];

  const stageSel = document.querySelector("[data-matrix-stage]");
  const tierSel = document.querySelector("[data-matrix-tier]");
  const viewGroup = document.querySelector("[data-matrix-view]");
  const matrixBody = document.querySelector("[data-matrix-body]");
  const matrixHead = document.querySelector("[data-matrix-head]");
  const matrixCards = document.querySelector("[data-matrix-cards]");
  const matrixCount = document.querySelector("[data-matrix-count]");
  let matrixView = "Constraint";

  function tierClass(tier) {
    if (tier === "Critical") return "tier tier-critical";
    if (tier === "Serious") return "tier tier-serious";
    if (tier === "Watch") return "tier tier-watch";
    return "tier";
  }

  function renderMatrix() {
    if (!matrixBody) return;
    const stage = stageSel.value;
    const tier = tierSel.value;
    const rows = BOTTLENECKS.filter((b) => (stage === "All stages" || b.stage === stage) && (tier === "All tiers" || b.tier === tier));
    const cols =
      matrixView === "Constraint"
        ? ["Bottleneck", "Tier (Setcoin)", "Lead time", "Why it constrains output"]
        : matrixView === "Scale"
        ? ["Bottleneck", "Tier (Setcoin)", "Does scale fix it?", "Key suppliers"]
        : ["Bottleneck", "Tier (Setcoin)", "2026–2031 outlook", "2026–2036 outlook"];
    matrixHead.innerHTML = `<tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr>`;
    matrixCount.textContent = `${rows.length} of ${BOTTLENECKS.length} bottlenecks shown. Tiers and scores are Setcoin's October 2026 scorecard (0–100; 75+ critical, 64–74 serious, below 64 watch).`;
    if (!rows.length) {
      matrixBody.innerHTML = `<tr><td colspan="4">No bottlenecks match these filters. Choose All stages and All tiers to see the full matrix.</td></tr>`;
      if (matrixCards) matrixCards.innerHTML = `<article class="matrix-card"><p>No bottlenecks match these filters. Choose All stages and All tiers to see the full matrix.</p></article>`;
      return;
    }
    matrixBody.innerHTML = rows
      .map((b) => {
        const tierCell = `<span class="${tierClass(b.tier)}">${b.score === null ? b.tier : `${b.tier} · ${b.score}`}</span>`;
        const lead = b.lead + (b.leadSource !== "—" ? ` (${b.leadSource})` : "");
        const cells =
          matrixView === "Constraint"
            ? [b.name, tierCell, lead, b.constraint]
            : matrixView === "Scale"
            ? [b.name, tierCell, b.scale, b.suppliers]
            : [b.name, tierCell, b.y5, b.y10];
        return `<tr>${cells.map((c, i) => `<td>${i === 1 ? c : escapeHtml(c)}</td>`).join("")}</tr>`;
      })
      .join("");
    if (matrixCards) {
      matrixCards.innerHTML = rows
        .map((b) => {
          const tierLabel = b.score === null ? b.tier : `${b.tier} · ${b.score}`;
          const lead = b.lead + (b.leadSource !== "—" ? ` (${b.leadSource})` : "");
          const detail =
            matrixView === "Constraint"
              ? `<p><strong>Lead time.</strong> ${escapeHtml(lead)}</p><p>${escapeHtml(b.constraint)}</p>`
              : matrixView === "Scale"
              ? `<p><strong>Scale.</strong> ${escapeHtml(b.scale)}</p><p><strong>Suppliers.</strong> ${escapeHtml(b.suppliers)}</p>`
              : `<p><strong>2026–2031.</strong> ${escapeHtml(b.y5)}</p><p><strong>2026–2036.</strong> ${escapeHtml(b.y10)}</p>`;
          return `<article class="matrix-card"><span class="${tierClass(b.tier)}">${escapeHtml(tierLabel)}</span><h3>${escapeHtml(b.name)}</h3>${detail}</article>`;
        })
        .join("");
    }
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  stageSel?.addEventListener("change", renderMatrix);
  tierSel?.addEventListener("change", renderMatrix);
  viewGroup?.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      matrixView = btn.getAttribute("data-view");
      viewGroup.querySelectorAll("button").forEach((b) => b.classList.toggle("is-on", b === btn));
      renderMatrix();
    });
  });
  renderMatrix();

  const sourceList = document.querySelector("[data-source-list]");
  const sourceFilter = document.querySelector("[data-source-filter]");
  const sourceCount = document.querySelector("[data-source-count]");

  function renderSources() {
    if (!sourceList) return;
    const q = (sourceFilter?.value || "").trim().toLowerCase();
    const rows = SOURCES.filter((s) => !q || `${s.title} ${s.site} ${s.date}`.toLowerCase().includes(q));
    sourceCount.textContent = `${rows.length} of ${SOURCES.length} sources`;
    sourceList.innerHTML = rows
      .map((s, i) => {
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
