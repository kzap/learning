// ---------------------------------------------------------------------------
// Site + project data for the Austin / Bastrop Musk-entity map.
//
// EVERY entry carries two independent quality flags. Please respect them.
//
//   pos:    how the marker location was derived
//             "exact"   - from OSM/Overpass geometry or a published lat-long
//             "approx"  - correct site, position within it is estimated
//             "cluster" - only the general cluster is known; pin is a placeholder
//
//   conf:   how well sourced the CLAIM is
//             "verified"  - primary/major outlet, URL given
//             "conflict"  - real, but sources disagree on figures
//             "thin"      - single low-quality source
//             "unverified"- could not confirm; shown for completeness only
//
// Nothing here is invented. Where a number could not be sourced it says so.
// Austin / Bastrop research current as of 2026-09-02.
// Corridor sites (Terafab, Starbase TX/LA) added 2026-12-29.
// ---------------------------------------------------------------------------

window.CLUSTERS = {
  giga:        { name: 'Giga Texas campus',     center: [30.2230, -97.6138], zoom: 15 },
  bastrop:     { name: 'Bastrop cluster',       center: [30.1550, -97.4050], zoom: 14 },
  terafab:     { name: 'Terafab — Gibbons Creek', center: [30.6240, -96.0640], zoom: 13 },
  starbase_tx: { name: 'Starbase, Texas',       center: [25.9875, -97.1864], zoom: 16 },
  starbase_la: { name: 'Starbase, Louisiana',   center: [29.6100, -92.4300], zoom: 12 },
};

window.COMPANIES = {
  tesla:  { label: 'Tesla' },
  spacex: { label: 'SpaceX' },
  joint:  { label: 'Joint Tesla / SpaceX' },
  other:  { label: 'Other / context' },
};

window.CATEGORIES = {
  manufacturing: { label: 'Manufacturing' },
  launch:        { label: 'Launch & Test' },
  semiconductor: { label: 'Semiconductor Fab' },
  compute:       { label: 'AI Compute & Power' },
  logistics:     { label: 'Logistics & Community' },
};

window.STATUS = {
  operating:    { label: 'Operating',          color: '#2e9e5b' },
  construction: { label: 'Under construction', color: '#e8862a' },
  permitted:    { label: 'Permitted / filed',  color: '#3d7fd6' },
  announced:    { label: 'Announced only',     color: '#9b59b6' },
  unverified:   { label: 'Unverified / rumor', color: '#8a8f98' },
};

// ---------------------------------------------------------------------------
// What the live CAD parcel data did and did not settle.
// Geometry is real; ownership is NOT available from these services.
// ---------------------------------------------------------------------------
window.PARCEL_FINDINGS = {
  note: `Parcel boundaries come from the <b>Travis CAD</b> and <b>Bastrop CAD</b>
    ArcGIS services. They are selected <b>geographically</b> — by spatial
    intersect with the known built footprints — because
    <b>neither service publishes an owner-name field</b>. Confirmed by query:
    <code>UPPER(OWNER) LIKE …</code> returns <i>"Invalid field: OWNER"</i>.<br><br>
    So a highlighted parcel means <b>"this parcel underlies the known site"</b>,
    <b>not</b> "a Musk entity owns this". Every popup carries a PROP_ID link to
    the county record so ownership can be confirmed by hand.`,
  rows: [
    ['Giga Texas is a single parcel',
     'PROP_ID 292257, measured 1,700.9 ac. Both the plant and the substation sit on it.'],
    ['That is below every published figure',
     'Reporting says 2,000 / 2,100 / 2,500 ac. The parcel under the plant is ~1,701 ac, so those figures must include adjacent holdings — which cannot be confirmed without owner data.'],
    ['Travis CAD publishes no attributes',
     'Every field except PROP_ID returns NULL — no owner, no situs, no land value, no acreage. Travis acreage here is computed geodesically from the geometry.'],
    ['The method is validated',
     'Against Bastrop CAD\u2019s own CALC_ACRE, the geodesic areas agree within ~1–3%, so the Travis figure is trustworthy.'],
    ['SpaceX Bastrop spans 4 parcels',
     '113.99 + 46.63 + 43.43 + 34.68 = 238.7 ac measured (CAD: 238.9 ac). All in the J MANUEL BANGS survey.'],
    ['Boring Co. footprint ≠ full holding',
     'The parcel under the mapped Boring/Snailbrook footprint is only 27.05 ac, against a reported 73-acre purchase. The OSM footprint covers part of the holding, not all of it.'],
    ['2 pins upgraded off placeholder',
     'Cortex 1 → exact, on real OSM building way/1221574918 (~426,600 sq ft, tagged telecom=data_center). X Corp. HQ → approximate, via geocoding 865 FM 1209.'],
    ['7 pins deliberately left as placeholders',
     'Gigasat, Solar cell factory, Project Amazing, Project Echo, Turbine foundry, Neuralink, Employee cafeteria, Test track. An Overpass name search across both clusters returned <b>zero</b> matches for these, and none has a street address. Snapping them to a nearby parcel centroid would be fabrication, since no owner data exists to link a parcel to a project.'],
  ],
};

window.SITES = [
  // =======================================================================
  // GIGA TEXAS — Del Valle, Travis County
  // =======================================================================
  {
    id: 'giga-main',
    cluster: 'giga',
    name: 'Tesla Giga Texas — main building',
    entity: 'Tesla / Colorado River Project LLC',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [30.220875, -97.618650],
    osm: 'giga_main',
    size: '~10,000,000 sq ft',
    detail: `Tesla corporate HQ and vehicle plant. Builds <b>Model Y, Cybertruck and
      Cybercab</b>, plus a next-gen vehicle. 4680 cells produced on site
      (2nd-gen confirmed Apr 2023).<br><br>
      Trial production Aug 2021; "Cyber Rodeo" opening 7 Apr 2022.<br><br>
      <b>Headcount is falling, not rising.</b> ~20,000 in 2023; ~2,700 laid off in
      2024; down a further 4,685 (&minus;22%) during 2025. The original
      "60,000 jobs" projection did not materialise.`,
    caveat: `Land area is <b>disputed</b>: 2,100 ac (Wikipedia), ~2,500 ac held by
      Colorado River Project LLC (CoStar), ~2,000 ac in the Travis County sale
      (Austin Chronicle).<br><br>
      <b>Measured from live Travis CAD data:</b> the plant sits on a
      <b>single parcel, PROP_ID 292257, of 1,700.9 acres</b> — below all three
      published figures. Those larger numbers must therefore include adjacent
      parcels, which cannot be confirmed because Travis CAD publishes no owner
      field. Toggle the parcel layer to see the boundary.`,
    sources: [
      ['Wikipedia — Gigafactory Texas', 'https://en.wikipedia.org/wiki/Gigafactory_Texas'],
      ['Statesman — 2026 employment figures', 'https://www.statesman.com/business//business//business//business//business/article/tesla-gigafactory-texas-employment-austin-musk-22162199.php'],
      ['TX Comptroller Ch.313 agreement #1496 (Colorado River Project LLC)', 'https://comptroller.texas.gov/economy/local/ch313/agreement-docs-details.php?id=1496'],
    ],
  },
  {
    id: 'giga-substation',
    cluster: 'giga',
    name: 'Tesla Battery Substation',
    entity: 'Tesla',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [30.23147, -97.61587],
    osm: 'giga_substation',
    size: '345 kV / 24.9 kV',
    detail: `Generation substation at the north end of the campus. Relevant because
      it is the interconnect feeding the on-site AI compute load.`,
    sources: [['OpenStreetMap way/1217222658', 'https://www.openstreetmap.org/way/1217222658']],
  },
  {
    id: 'cortex-1',
    cluster: 'giga',
    name: 'Cortex 1 — AI training cluster',
    entity: 'Tesla',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [30.215645, -97.619080],
    osm: ['cortex_building'],
    size: '~130 MW, ~100k H100-class GPUs · building ~426,600 sq ft',
    detail: `Tesla's first large AI training cluster, announced Aug 2024, at the
      <b>south end</b> of the campus. This is the "FSD / robotaxi compute" —
      there is no separate robotaxi compute building.<br><br>
      <b>Position upgraded:</b> now drawn on the real OSM building footprint
      <code>way/1221574918</code>, named "Cortex supercomputer" and tagged
      <code>telecom=data_center</code>. Measured 39,634 m² / ~426,600 sq ft
      (9.8 acres).`,
    caveat: `The OSM footprint is sourced to Musk's own post, not to a filing or
      permit. Its position <b>confirms</b> the earlier reporting: it sits at the
      <b>south end</b> of the campus (lat 30.2148&ndash;30.2165), just past the
      main building's southern edge and slightly overlapping it.`,
    sources: [
      ['Wikipedia — Gigafactory Texas', 'https://en.wikipedia.org/wiki/Gigafactory_Texas'],
      ['OSM way/1221574918', 'https://www.openstreetmap.org/way/1221574918'],
    ],
  },
  {
    id: 'cortex-2',
    cluster: 'giga',
    name: 'Cortex 2 — AI data centre',
    entity: 'Tesla',
    status: 'operating',
    pos: 'approx',
    conf: 'verified',
    latlng: [30.2285, -97.6165],
    size: '250 MW initial → ~500 MW target',
    detail: `Second, much larger AI data centre on the <b>north/central</b> campus,
      opposite Cortex 1. Went live ~<b>April 2026</b> and is running training
      workloads. Backed by ~250 Megapacks. A campus permit indicated up to 200 MW.<br><br>
      A related TDLR filing, <b>"Cortex 2.0"</b> — 46,400 sq ft at
      <b>1035 Robotic Ave</b> — is classed as a semiconductor facility,
      completion 31 Dec 2029.<br><br>
      Tesla projects <b>~400 MW</b> of AI compute at Giga Texas by end of 2026.`,
    sources: [
      ['Converge Digest — Cortex 2 live, Apr 2026', 'https://convergedigest.com/tesla-cortex-2/tesla-cortex-2//tesla-cortex-2/tesla-cortex-2//tesla-cortex-2/tesla-cortex-2//'],
      ['Not a Tesla App — Q2 2026 compute doubling', 'https://www.notateslaapp.com/news/4509/tesla-doubles-texas-ai-compute-capacity-in-q2-2026'],
      ['MySA — TDLR filings, Aug 2026', 'https://www.mysanantonio.com/news/austin/article/tesla-gigafactory-austin-22405895.php'],
    ],
  },
  {
    id: 'north-campus',
    cluster: 'giga',
    name: 'North Campus Manufacturing',
    entity: 'Tesla',
    status: 'construction',
    pos: 'approx',
    conf: 'verified',
    latlng: [30.2335, -97.6215],
    size: 'TDLR: 6.97M sq ft "North Campus Manufacturing"',
    detail: `Ground-up manufacturing filing at <b>1 Harold Green Rd</b>, completion
      <b>31 Dec 2029</b>. Distinct from the vehicle plant, and from the research
      fab now mapped on the east campus.<br><br>
      Tesla’s December 2026 state grant describes a <b>~2 million sq ft</b>
      expansion for the semiconductor research and fabrication learning facility.`,
    caveat: `Press coverage of the TDLR filings quotes "$50,000" fees. Those are
      <b>filing fees, not construction cost</b>. The north-campus pin remains
      approximate; the research fab itself is drawn on OSM way/1553482280.`,
    sources: [
      ['MySA — Tesla TDLR semiconductor filings', 'https://www.mysanantonio.com/news/austin/article/tesla-gigafactory-austin-22405895.php'],
      ['Governor Abbott — TSIF grant, 18 Dec 2026', 'https://gov.texas.gov/news/post/governor-abbott-announces-texas-semiconductor-innovation-fund-grant-to-tesla'],
    ],
  },
  {
    id: 'terafab-proto',
    cluster: 'giga',
    name: 'Terafab Research Fab (Advanced Technology Chip Fab)',
    entity: 'Joint Tesla / SpaceX / xAI — Intel foundry partner',
    status: 'construction',
    pos: 'exact',
    conf: 'verified',
    latlng: [30.223525, -97.608452],
    osm: 'terafab_research',
    size: '~2M sq ft expansion · TDLR Austin Semiconductor Fab 489,600 sq ft · ~500 jobs',
    detail: `Joint Tesla, SpaceX and xAI semiconductor research and pilot fab on the
      Giga Texas <b>east / north campus</b> at <code>1 Harold Green Road</code>.
      Develops logic, memory, packaging and test recipes for AI6 / AI7+ chips
      before volume transfer to the Grimes County production fab.<br><br>
      Groundbreaking <b>April 2026</b>. Steel erection since <b>Oct 2026</b>;
      equipment deliveries since <b>Nov 2026</b>; commissioning targeted
      <b>2027</b>. Announced investment is now <b>$8B</b> (up from ~$3B at the
      April 22 earnings call). Texas awarded a <b>$40M</b> Semiconductor
      Innovation Fund grant on <b>18 Dec 2026</b>.`,
    caveat: `Tesla’s public materials say “North Campus”; drone observers place the
      ATCF slab on the <b>east support campus</b>, south of Tesla Road. The pin
      and outline follow OSM way/1553482280, named “Advanced Technology Chip Fab.”
      TDLR also lists 6.97M sq ft of “North Campus Manufacturing” at the same
      street address — that filing is mapped separately.`,
    sources: [
      ['Governor Abbott — $40M TSIF grant, 18 Dec 2026', 'https://gov.texas.gov/news/post/governor-abbott-announces-texas-semiconductor-innovation-fund-grant-to-tesla'],
      ['TDLR TABS2026028764 — Austin Semiconductor Fab', 'https://www.tdlr.texas.gov/TABS/Projects/TABS2026028764'],
      ['Wikipedia — Terafab', 'https://en.wikipedia.org/wiki/Terafab'],
      ['OSM way/1553482280', 'https://www.openstreetmap.org/way/1553482280'],
    ],
  },
  {
    id: 'cafeteria',
    cluster: 'giga',
    name: 'Employee cafeteria',
    entity: 'Tesla',
    status: 'permitted',
    pos: 'cluster',
    conf: 'verified',
    latlng: [30.2178, -97.6148],
    size: '22,000 sq ft',
    detail: `Permit-stage staff cafeteria. <b>Not</b> the Tesla Diner — that is in
      Hollywood, with Starbase named as the next location. No Austin Tesla Diner
      is announced or permitted, only hinted at by Musk.`,
    caveat: 'Location within the campus is unknown; pin is a placeholder.',
    sources: [['InsideEVs', 'https://insideevs.com/news/tesla//news/tesla//news/tesla//news/']],
  },
  {
    id: 'test-track',
    cluster: 'giga',
    name: 'Test track / North Campus earthworks',
    entity: 'Tesla',
    status: 'unverified',
    pos: 'cluster',
    conf: 'thin',
    latlng: [30.2368, -97.6155],
    size: 'unknown',
    detail: 'Reported Mar 2026 by drone-watching accounts and aggregator blogs.',
    caveat: 'No permit or mainstream source found. Position is a guess. Treat as rumour.',
    sources: [],
  },

  // =======================================================================
  // BASTROP CLUSTER — ~20-30 mi east, along FM 1209 / FM 969
  // =======================================================================
  {
    id: 'starlink-factory',
    cluster: 'bastrop',
    name: 'Starlink Factory (SpaceX Bastrop)',
    entity: 'SpaceX — land held via Gapped Bass LLC',
    status: 'operating',
    pos: 'approx',
    conf: 'conflict',
    latlng: [30.15756, -97.40607],
    osm: ['starlink_factory', 'spacex_landuse'],
    size: '550k sq ft / 1M sq ft / 1.7M target — see caveat',
    detail: `858 FM 1209, Bastrop. Builds Starlink user terminals and, increasingly,
      advanced silicon. Output reported at <b>15,000 dishes/day</b> and
      <b>70,000 kits/week</b>; 10-millionth kit built by mid-2025.<br><br>
      <b>Expansion history:</b><br>
      • Mar 2025 — $280M, +1M sq ft over 3 years<br>
      • Mar 2025 — $17.3M Texas Enterprise Fund grant<br>
      • Aug–Sep 2025 — $8M upgrades filed<br>
      • Jan 2026 — $20M upgrade filed<br>
      • Feb 2026 — expanding again, "already as big as a mall"<br>
      • Aug 2026 — another multimillion-dollar expansion`,
    caveat: `Floor area is <b>genuinely unresolved</b>: 550,000 sq ft (Crypto Briefing),
      "over 1M sq ft" (low-quality trade directory), 1.7M sq ft target
      (Tesla Oracle). May be one building vs. campus total.<br><br>
      The OSM footprint shown carries the mapper's own note:
      <i>"size and position is approximate based on drone flyby."</i><br><br>
      <b>From live Bastrop CAD data:</b> the site spans <b>4 parcels totalling
      238.7 acres</b> (PROP_IDs 36088, 108531, 35975, 29798), all in the
      J MANUEL BANGS survey.`,
    sources: [
      ['REBusinessOnline — $280M expansion', 'https://rebusinessonline.com/category/industrial/category/industrial//category/industrial/category/industrial//category/industrial/category/industrial//'],
      ['KUT — $17.3M Texas Enterprise Fund grant', 'https://www.kut.org/austin/business/austin/business/austin/business/austin'],
      ['Community Impact — $20M upgrade, Jan 2026', 'https://communityimpact.com/austin//austin//austin//austin/'],
    ],
  },
  {
    id: 'gigasat',
    cluster: 'bastrop',
    name: 'Gigasat factory',
    entity: 'SpaceX',
    status: 'announced',
    pos: 'cluster',
    conf: 'conflict',
    latlng: [30.1640, -97.4130],
    size: '~11M sq ft potential / ~1.1M sq ft permitted',
    detail: `Announced <b>8 Jun 2026</b>. Would manufacture <b>AI1 orbital
      data-centre satellites</b> plus a full solar supply chain
      (silicon → ingots → wafers → cells → panels), at <b>10 GW</b> of solar scale.
      Musk claims <b>1,000+ acres</b> owned or under contract on FM 1209.
      First satellites targeted by <b>end of 2027</b>.<br><br>
      If built at 11M sq ft it would be <b>larger than Giga Texas</b>.`,
    caveat: `Big gap between announcement and permit: Bastrop County has confirmed
      permits for ~<b>1.1M sq ft</b> (expandable to ~1.6M), an order of magnitude
      below the 11M sq ft headline. Map this as announced, only partly permitted.
      <b>No verified coordinates</b> — pin is a placeholder near the existing campus.`,
    sources: [
      ['The Real Deal (citing Austin Business Journal), Jun 2026', 'https://therealdeal.com/texas/austin//texas/austin//texas/austin//national/'],
      ['Connect CRE, 11 Jun 2026', 'https://www.connectcre.com/stories/texas//stories/texas//stories/texas//stories/'],
    ],
  },
  {
    id: 'solar-cell',
    cluster: 'bastrop',
    name: 'Solar cell factory',
    entity: 'SpaceX',
    status: 'construction',
    pos: 'cluster',
    conf: 'verified',
    latlng: [30.1600, -97.4140],
    size: '1,000,000 sq ft',
    detail: `Reported under construction as of <b>May 2026</b>. Appears to be the
      first physical phase of the Gigasat programme.`,
    caveat: 'No verified coordinates; pin is a placeholder.',
    sources: [['The Real Deal, 14 May 2026', 'https://therealdeal.com/texas/austin//texas/austin//texas/austin//national/']],
  },
  {
    id: 'boring-hq',
    cluster: 'bastrop',
    name: 'The Boring Company HQ',
    entity: 'The Boring Company — land via Gapped Bass LLC',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [30.15313, -97.40413],
    osm: 'boring_landuse',
    size: '~73 acres (2021 purchase)',
    detail: `HQ and engineering moved to Bastrop before Apr 2023. The original
      <b>Gapped Bass LLC</b> purchase of <b>73 acres</b> in May 2021 was the first
      Musk land buy in the county. Gapped Bass shares an address and staff with
      Boring Co. and is the owner of record under <i>both</i> the Boring and SpaceX
      Bastrop sites.`,
    caveat: `The parcel under the mapped footprint (PROP_ID 30991) measures only
      <b>27.05 ac</b> against the reported <b>73-acre</b> purchase — the mapped
      footprint covers part of the holding, not all of it. Ownership cannot be
      confirmed from CAD geometry alone.`,
    sources: [
      ['Wikipedia — The Boring Company', 'https://en.wikipedia.org/wiki/The_Boring_Company'],
      ['Statesman — first 73-acre purchase, Jul 2021', 'https://www.statesman.com/business//business//business//business/'],
    ],
  },
  {
    id: 'snailbrook',
    cluster: 'bastrop',
    name: 'Snailbrook — company town',
    entity: 'The Boring Company',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [30.15472, -97.40444],
    osm: ['snailbrook_rd_a', 'snailbrook_rd_b'],
    size: 'population 12 (2023)',
    detail: `Unincorporated company town, ZIP 78602, on the Colorado River.<br><br>
      Housing is <b>~15 trailers</b> behind the warehouses — 2- and 3-bedroom,
      from <b>$800/mo</b> against a ~$1,400 area average. Employees must vacate
      within <b>one month of being laid off</b>. There are no apartments or
      conventional houses. Also a pool, tennis court and two pickleball courts.<br><br>
      <b>Ad Astra</b>, a Montessori-style school for ages 3–9 (planned capacity 50),
      was permitted in 2024 and opened <b>Aug 2024</b>.<br><br>
      UT Austin's urban design director has called the site
      "essentially a trailer park."`,
    caveat: `Wikipedia states the distance to Giga Texas as <b>both 13 mi and 25 mi</b>
      in different articles. Straight-line on this map is ~21 km / 13 mi, so the
      13 mi figure is the credible one.`,
    sources: [
      ['Wikipedia — Snailbrook, Texas', 'https://en.wikipedia.org/wiki/Snailbrook,_Texas'],
      ['Statesman — inside Snailbrook, Jan 2025', 'https://www.statesman.com/business//business//business//business//story/business/2025/01/10/elon-musk-snailbrook-texas-bastrop-county-spacex-hyperloop-plaza/77494250007/'],
    ],
  },
  {
    id: 'hyperloop-plaza',
    cluster: 'bastrop',
    name: 'Hyperloop Plaza',
    entity: 'The Boring Company / X Corp.',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [30.15574, -97.40330],
    osm: 'hyperloop_plaza',
    size: 'retail / amenity plaza',
    detail: `Contains the <b>Boring Bodega</b> (the only grocery store in the area), a
      playground, a lounge with video games, cornhole, and a pickleball court
      rentable at <b>$1/hour</b>. Retail leases signed Dec 2024.<br><br>
      Also hosts the <b>Safety X Support Center</b>, announced Jul 2024.<br><br>
      <b>There is no hyperloop here.</b> It is named after the concept.`,
    sources: [
      ['Community Impact — X support center', 'https://communityimpact.com/austin//austin//austin//austin//austin/bastrop-cedar-creek/business/2024/07/30/elon-musk-to-expand-bastrop-footprint-with-x-support-center'],
      ['Statesman, Jan 2025', 'https://www.statesman.com/business//business//business//business//story/business/2025/01/10/elon-musk-snailbrook-texas-bastrop-county-spacex-hyperloop-plaza/77494250007/'],
    ],
  },
  {
    id: 'x-corp',
    cluster: 'bastrop',
    name: 'X Corp. headquarters',
    entity: 'X Corp. → SpaceXAI → SpaceX',
    status: 'operating',
    pos: 'approx',
    conf: 'conflict',
    latlng: [30.154493, -97.405254],
    size: '865 FM 1209, Building 2',
    detail: `X's official HQ of record, housing the <b>trust and safety division</b>.
      Move filed Sept 2024; 100+ staff relocated from Austin.<br><br>
      <b>Corporate chain as of now:</b> X Corp. is a subsidiary of <b>SpaceXAI</b>
      (since Mar 2025), which became a subsidiary of <b>SpaceX</b> on
      <b>2 Feb 2026</b>. "SpaceX", "xAI" and "X" in Bastrop are one corporate stack.`,
    caveat: `<b>Position upgraded from placeholder to approximate.</b> Geocoding
      "865 FM 1209" against Nominatim returns <b>two different address nodes
      both numbered 865</b>, 307 m apart:
      <code>30.154493, -97.405254</code> and <code>30.156863, -97.403620</code>.
      The pin uses the first. Which building is "Building 2" is unresolved, so
      treat this as ±300 m, not a precise location.`,
    sources: [
      ['mySA — X Bastrop HQ, Sep 2025', 'https://www.mysanantonio.com/business/article/x-bastrop-texas-headquarters-21028478.php'],
      ['Wikipedia — X Corp.', 'https://en.wikipedia.org/wiki/X_Corp.'],
      ['Nominatim geocode', 'https://nominatim.openstreetmap.org/ui/search.html?q=865+FM+1209%2C+Bastrop%2C+TX'],
    ],
  },
  {
    id: 'project-amazing',
    cluster: 'bastrop',
    name: 'Project Amazing — 110-house subdivision',
    entity: 'The Boring Company',
    status: 'announced',
    pos: 'cluster',
    conf: 'verified',
    latlng: [30.1505, -97.4005],
    size: '110 houses planned',
    detail: `Dense worker subdivision announced 2023, with street names
      <i>Cutterhead Crossing</i>, <i>Waterjet Way</i> and <i>Porpoise Place</i>.`,
    caveat: `<b>Largely not built.</b> As of Jan 2025 housing at Snailbrook was still
      trailers. Position is a placeholder.`,
    sources: [['Dezeen, 17 Feb 2023', 'https://www.dezeen.com/architecture//architecture//architecture//architecture/']],
  },
  {
    id: 'project-echo',
    cluster: 'bastrop',
    name: 'Project Echo — employee recreation complex',
    entity: 'SpaceX',
    status: 'permitted',
    pos: 'cluster',
    conf: 'conflict',
    latlng: [30.1508, -97.4128],
    size: 'several acres, riverfront',
    detail: `A <b>private, employee-only</b> outdoor recreation complex on the Colorado
      River next to the Starlink site: tennis ("Ternnis"), basketball, pickleball,
      picnic areas, possibly a floating kayak deck. Bastrop County issued a
      development permit and clarified it is <b>not</b> a public park.<br><br>
      Permanent buildings and solar lighting were <b>scrapped over floodplain risk</b>;
      elevation certificates are required at three construction milestones.`,
    caveat: `<b>Naming is contested.</b> Some coverage uses "Project Echo" to mean the
      Starlink <i>factory</i> expansion instead. The recreation-complex reading has an
      actual county permit behind it, so it is the better-supported one — but be
      careful when reading other sources.`,
    sources: [['Drive Tesla — riverfront rec complex, Jul 2025', 'https://driveteslacanada.ca/spacex/spacex-plans-private-riverfront-recreation-complex-for-employees-in-bastrop/']],
  },
  {
    id: 'foundry',
    cluster: 'bastrop',
    name: 'Turbine blade & vane foundry',
    entity: 'SpaceX',
    status: 'announced',
    pos: 'cluster',
    conf: 'thin',
    latlng: [30.1685, -97.4055],
    size: 'unknown',
    detail: `Musk-confirmed foundry for turbine blades and vanes, intended for
      AI data-centre power infrastructure. Reported ~30 Aug 2026.`,
    caveat: 'Single low-tier source. No permit, no size, no location. Pin is a placeholder.',
    sources: [['Tech Times, ~Aug 2026', 'https://www.techtimes.com/articles/articles//articles/articles//articles/articles//']],
  },
  {
    id: 'neuralink',
    cluster: 'bastrop',
    name: 'Neuralink site',
    entity: 'Neuralink',
    status: 'unverified',
    pos: 'cluster',
    conf: 'unverified',
    latlng: [30.1478, -97.4082],
    size: 'unknown',
    detail: 'Wikipedia\u2019s Snailbrook article mentions a Neuralink site in the immediate vicinity.',
    caveat: 'Location and size could not be independently verified. Pin is a pure placeholder.',
    sources: [['Wikipedia — Snailbrook, Texas', 'https://en.wikipedia.org/wiki/Snailbrook,_Texas']],
  },

  // =======================================================================
  // CONTEXT — not Musk entities, for orientation
  // =======================================================================
  {
    id: 'abia',
    cluster: 'giga',
    name: 'Austin-Bergstrom International Airport',
    entity: 'City of Austin',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    context: true,
    latlng: [30.19349, -97.66501],
    size: 'reference point',
    detail: 'Immediately west of Giga Texas. Included for orientation only.',
    sources: [],
  },
  {
    id: 'bastrop-town',
    cluster: 'bastrop',
    name: 'Bastrop (town centre)',
    entity: '—',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    context: true,
    latlng: [30.11049, -97.31527],
    size: 'reference point',
    detail: `The town itself, southeast of the Musk cluster. Its new <b>$32.6M
      Wastewater Treatment Plant No. 3</b> began serving SpaceX in early 2026.`,
    sources: [['Community Impact — WWTP agreement', 'https://communityimpact.com/austin//austin//austin//austin//bastrop/government/city-of-bastrop-wastewater-treatment-plant-to-serve-spacex-in-2026/']],
  },
];

// ---------------------------------------------------------------------------
// Sites people expect to be here but which are NOT in the Austin/Bastrop area.
// Rendered as a sidebar note so the map isn't misread.
// ---------------------------------------------------------------------------
window.ELSEWHERE = [
  ['Tesla lithium refinery', 'Now mapped at Robstown, Nueces County — use Texas / Gulf Coast'],
  ['xAI Colossus 1/2/3', 'Memphis TN + Southaven MS — there is NO Colossus on this map'],
  ['Tesla Diner', 'Hollywood CA; a Starbase diner has been discussed, not Austin'],
  ['International factories and pads', 'Berlin, Shanghai, Prüm, Auckland, Māhia, Sydney and Toronto appear in Global view'],
  ['Starfactory / launch pads', 'Mapped under Starbase, Texas — use the site switcher'],
  ['Terafab production fab', 'Mapped at Gibbons Creek, Grimes County'],
  ['Starbase, Louisiana', 'Mapped at Pecan Island, Vermilion Parish'],
];

// Claims that did NOT survive checking. Shown so they don't get re-added.
window.DEBUNKED = [
  ['"Project Cathode" / "Project Spark"', 'No evidence these codenames exist anywhere.'],
  ['Cathode plant at Giga Texas', 'Unverified. Only a 2023 note about "two mysterious presses".'],
  ['Employee housing at Giga Texas', 'Unverified. Confirmed worker housing is in Bastrop.'],
  ['"35,000 acres / $2.5B"', 'Single German source; ~10x every other figure. Likely an error.'],
  ['xAI data centre near Austin', 'None found. A paywalled Jul 2026 story on a possible SpaceXAI Texas data centre could not be located geographically.'],
  ['$440M Cedar Creek data centre', 'Real, but ownership NOT confirmed as Musk-related.'],
];

// Parcel-level ground truth. This is where to go to replace the "cluster" pins.
window.PARCEL_LINKS = [
  ['Travis County CAD property search', 'https://travis.prodigycad.com/property-search'],
  ['Bastrop County CAD property search', 'https://esearch.bastropcad.org/'],
  ['Austin Build + Connect permit search', 'https://abc.austintexas.gov/web/permit/public-search-other'],
  ['Houston Chronicle — interactive map, 500+ Musk properties', 'https://www.houstonchronicle.com/business/article/elon-musk-texas-properties-empire-20772500.php'],
  ['NYT — Musk\u2019s web of Texas companies (Feb 2026)', 'https://www.nytimes.com/2026/02/27/technology/elon-musk-companies-texas.html'],
  ['Community Impact — Bastrop land transformation', 'https://communityimpact.com/austin//austin//austin//austin//austin/bastrop/development/2024/04/02/fields-to-factories-elon-musk-led-companies-spur-transformation-of-bastrop-landscape'],
  ['muskmile.com — deed-record tracking (unvetted)', 'https://muskmile.com'],
];
