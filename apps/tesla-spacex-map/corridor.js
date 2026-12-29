// ---------------------------------------------------------------------------
// Corridor sites beyond the original Austin / Bastrop map:
// Terafab (Grimes County), Starbase TX, Starbase LA.
// Research current as of 2026-12-29.
// ---------------------------------------------------------------------------

window.SITE_META = {
  'giga-main':        { company: 'tesla',  category: 'manufacturing' },
  'giga-substation':  { company: 'tesla',  category: 'compute' },
  'cortex-1':         { company: 'tesla',  category: 'compute' },
  'cortex-2':         { company: 'tesla',  category: 'compute' },
  'north-campus':     { company: 'tesla',  category: 'manufacturing' },
  'terafab-proto':    { company: 'joint',  category: 'semiconductor' },
  'cafeteria':        { company: 'tesla',  category: 'logistics' },
  'test-track':       { company: 'tesla',  category: 'logistics' },
  'starlink-factory': { company: 'spacex', category: 'manufacturing' },
  'gigasat':          { company: 'spacex', category: 'manufacturing' },
  'solar-cell':       { company: 'spacex', category: 'manufacturing' },
  'boring-hq':        { company: 'other',  category: 'manufacturing' },
  'snailbrook':       { company: 'other',  category: 'logistics' },
  'hyperloop-plaza':  { company: 'other',  category: 'logistics' },
  'x-corp':           { company: 'spacex', category: 'logistics' },
  'project-amazing':  { company: 'other',  category: 'logistics' },
  'project-echo':     { company: 'spacex', category: 'logistics' },
  'foundry':          { company: 'spacex', category: 'manufacturing' },
  'neuralink':        { company: 'other',  category: 'manufacturing' },
  'abia':             { company: 'other',  category: 'logistics' },
  'bastrop-town':     { company: 'other',  category: 'logistics' },
};

window.HUBS = [
  { id: 'austin',      name: 'Giga Texas',   latlng: [30.220875, -97.618650], jump: 'giga' },
  { id: 'terafab',     name: 'Terafab',      latlng: [30.61885, -96.081833], jump: 'terafab' },
  { id: 'starbase_tx', name: 'Starbase TX',  latlng: [25.98750, -97.18639],  jump: 'starbase_tx' },
  { id: 'starbase_la', name: 'Starbase LA',  latlng: [29.6467, -92.4531],    jump: 'starbase_la' },
];

window.CORRIDOR_SITES = [
  // =======================================================================
  // TERAFAB — Gibbons Creek, Grimes County
  // =======================================================================
  {
    id: 'terafab-prod',
    cluster: 'terafab',
    company: 'joint',
    category: 'semiconductor',
    name: 'Terafab Production Fab',
    entity: 'SpaceX (TeraFab AI, LLC) with Tesla, xAI, Intel',
    status: 'construction',
    pos: 'exact',
    conf: 'verified',
    latlng: [30.616791, -96.081130],
    osm: 'gibbons_plant',
    size: '~100M sq ft planned · 3,000 permanent jobs · ~3,000 ac plant / ~13,000 ac controlled',
    detail: `Volume semiconductor fab on the former <b>Gibbons Creek Steam Electric
      Station</b> (<code>12824 FM 244</code>) south of Gibbons Creek Reservoir,
      north of SH 30, in unincorporated Grimes County between Anderson and Iola.<br><br>
      Announced <b>6 Aug 2026</b>. Phase 1 investment <b>$16.8B+</b>; county
      filings cite <b>$55B</b> initial phases and up to <b>$119B</b> full
      buildout. Texas Enterprise Fund grant <b>$30M</b>. Planned throughput
      100,000 to 1,000,000 wafer starts/month at full scale. Site clearing and
      two access roads to SH 30 have been underway since Aug 2026; limited
      operations targeted late 2027.`,
    caveat: `The OSM outline is the retired power-plant industrial parcel, not the
      full fab footprint. SpaceX reports ~3,000 acres for the plant itself.
      WIT Tech LLC land assembly and the county reinvestment zone are larger
      and only approximately mapped.`,
    sources: [
      ['Governor Abbott — Grimes County Terafab, 6 Aug 2026', 'https://gov.texas.gov/news/post/governor-abbott-announces-spacex-expansion-in-grimes-county'],
      ['Wikipedia — Terafab', 'https://en.wikipedia.org/wiki/Terafab'],
      ['Wikipedia — Gibbons Creek Reservoir', 'https://en.wikipedia.org/wiki/Gibbons_Creek_Reservoir'],
      ['OSM way/127263416', 'https://www.openstreetmap.org/way/127263416'],
    ],
  },
  {
    id: 'gibbons-reservoir',
    cluster: 'terafab',
    company: 'joint',
    category: 'compute',
    name: 'Gibbons Creek Reservoir',
    entity: 'TMPA reservoir; planned Terafab industrial water source',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [30.62417, -96.06417],
    size: '2,770 acres surface · cooling pond since 1981',
    detail: `Cooling reservoir built for the Gibbons Creek coal plant. SpaceX has
      said Terafab will use reservoir water for industrial operations rather
      than groundwater.`,
    sources: [
      ['Wikipedia — Gibbons Creek Reservoir', 'https://en.wikipedia.org/wiki/Gibbons_Creek_Reservoir'],
      ['OSM way/92329884', 'https://www.openstreetmap.org/way/92329884'],
    ],
  },
  {
    id: 'gibbons-substation',
    cluster: 'terafab',
    company: 'other',
    category: 'compute',
    name: 'Gibbons Creek substation / proposed 765 kV station',
    entity: 'Texas Municipal Power Agency',
    status: 'permitted',
    pos: 'exact',
    conf: 'verified',
    latlng: [30.622674, -96.082130],
    osm: 'gibbons_substation',
    size: 'Proposed $571.3M 765 kV ERCOT station · +2,700 MW transfer',
    detail: `Existing TMPA substation beside the retired plant. TMPA has proposed a
      765 kV transmission station here to raise transfer capacity by more than
      2,700 MW. The station moves power; it does not generate it. ERCOT review
      was underway in December 2026, with a cited in-service target of June 2032.`,
    sources: [
      ['KBTX — satellite images and 765 kV proposal, 17 Dec 2026', 'https://www.kbtx.com/2026/12/17/new-satellite-images-reveal-terafab-development-amid-new-gibbons-creek-transmission-station-plans/'],
      ['OSM way/92466556', 'https://www.openstreetmap.org/way/92466556'],
    ],
  },
  {
    id: 'terafab-land',
    cluster: 'terafab',
    company: 'spacex',
    category: 'logistics',
    name: 'WIT Tech land assembly / Reinvestment Zone No. 1',
    entity: 'WIT Tech LLC for SpaceX / TeraFab AI, LLC',
    status: 'announced',
    pos: 'approx',
    conf: 'verified',
    boundary: 'approx',
    latlng: [30.6100, -96.0700],
    size: 'WIT Tech 10,000+ acres · SpaceX ~13,000 acres controlled · zone ~22,000 acres',
    detail: `Land around Gibbons Creek assembled for Terafab. As of Nov 2026, WIT
      Tech LLC held 10,000+ acres across 70+ appraisal accounts. SpaceX has
      reported ~13,000 acres controlled. Grimes County “SpaceX Reinvestment
      Zone No. 1” covers roughly 22,000 acres (JETI filings ~22,429 acres).`,
    caveat: `Approximate boundary. No official public shapefile of the reinvestment
      zone or WIT Tech holdings is drawn here. The dashed polygon is a locator
      around the reservoir, plant, SH 30 and FM 244 — not a survey.`,
    sources: [
      ['KBTX — Terafab land holdings top 10,000 acres, Nov 2026', 'https://www.kbtx.com/2026/11/11/terafab-land-holdings-top-10000-acres-spacex-challenges-release-records-requested-by-kbtx/'],
      ['Grimes County Citizens — TeraFab project summary', 'https://gccrd.org/SpaceX/'],
    ],
  },
  {
    id: 'anderson-town',
    cluster: 'terafab',
    company: 'other',
    category: 'logistics',
    context: true,
    name: 'Anderson (Grimes County seat)',
    entity: '—',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [30.4874, -95.9869],
    size: 'reference point',
    detail: 'County seat southwest of the Gibbons Creek site. Included for orientation.',
    sources: [],
  },

  // =======================================================================
  // STARBASE, TEXAS
  // =======================================================================
  {
    id: 'starfactory',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'manufacturing',
    name: 'Starfactory',
    entity: 'SpaceX',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [25.987506, -97.186571],
    osm: 'starfactory',
    size: 'Main Starship parts and subassembly factory',
    detail: `Primary production hall for Starship rings, domes, heat-shield tiles
      and related subassemblies. OSM relation 20322867, Starbase Build Site.`,
    sources: [
      ['Wikipedia — SpaceX Starbase', 'https://en.wikipedia.org/wiki/SpaceX_Starbase'],
      ['OSM relation/20322867', 'https://www.openstreetmap.org/relation/20322867'],
    ],
  },
  {
    id: 'mega-bay-1',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'manufacturing',
    name: 'Mega Bay 1',
    entity: 'SpaceX',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [25.986425, -97.188333],
    osm: 'mega_bay_1',
    size: 'Booster stacking and engine outfitting · OSM height 100 m',
    detail: `Vertical assembly bay where Super Heavy boosters are stacked and
      outfitted. OSM names the building “Mega Bay” with alt_name “Wide Bay.”`,
    sources: [
      ['Wikipedia — SpaceX Starbase', 'https://en.wikipedia.org/wiki/SpaceX_Starbase'],
      ['OSM way/984432804', 'https://www.openstreetmap.org/way/984432804'],
    ],
  },
  {
    id: 'mega-bay-2',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'manufacturing',
    name: 'Mega Bay 2',
    entity: 'SpaceX',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [25.987256, -97.188537],
    osm: 'mega_bay_2',
    size: 'Ship stacking and final prep · OSM height 100 m',
    detail: `Vertical assembly bay for Starship upper stages. OSM way 1174313744.`,
    sources: [
      ['Wikipedia — SpaceX Starbase', 'https://en.wikipedia.org/wiki/SpaceX_Starbase'],
      ['OSM way/1174313744', 'https://www.openstreetmap.org/way/1174313744'],
    ],
  },
  {
    id: 'gigabay',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'manufacturing',
    name: 'Gigabay',
    entity: 'SpaceX',
    status: 'construction',
    pos: 'exact',
    conf: 'verified',
    latlng: [25.985727, -97.187451],
    osm: 'gigabay',
    size: '~116 m tall · ≥24 work stations · TDLR 700,000 sq ft · ~$250M',
    detail: `Built on the former High Bay / STARGATE footprint for Block 4 Starship
      stretch work. TDLR project TABS2025022205 lists 1 Rocket Rd, start
      1 Jul 2025, completion 31 Dec 2026. OSM tags the building
      <code>building=construction</code> and <code>height=116</code>.`,
    sources: [
      ['TDLR TABS2025022205 — Gigabay', 'https://www.tdlr.texas.gov/TABS/Projects/TABS2025022205'],
      ['OSM way/1413320503', 'https://www.openstreetmap.org/way/1413320503'],
    ],
  },
  {
    id: 'rocket-garden',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'logistics',
    name: 'Rocket Garden',
    entity: 'SpaceX',
    status: 'operating',
    pos: 'approx',
    conf: 'verified',
    latlng: [25.986168, -97.189873],
    size: 'Display / storage yard on the Sanchez site',
    detail: `Retired and waiting ships and boosters are parked here, southwest of
      the factory along Highway 4. Wikipedia places the rocket garden on the
      Sanchez site.`,
    caveat: 'Pin uses a published place coordinate (39498 Remedios Ave area), not a surveyed pad.',
    sources: [
      ['Wikipedia — SpaceX Starbase', 'https://en.wikipedia.org/wiki/SpaceX_Starbase'],
    ],
  },
  {
    id: 'starbase-village',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'logistics',
    name: 'Starbase Village',
    entity: 'City of Starbase / SpaceX residential area',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [25.991461, -97.182978],
    size: 'Former Boca Chica Village along Hwy 4',
    detail: `Residential and community zone of the City of Starbase, incorporated
      in 2025. OSM nominates the city at this coordinate; the village sits
      between the build site and the launch site on Highway 4.`,
    sources: [
      ['Wikipedia — SpaceX Starbase', 'https://en.wikipedia.org/wiki/SpaceX_Starbase'],
      ['OSM relation/19091183', 'https://www.openstreetmap.org/relation/19091183'],
    ],
  },
  {
    id: 'sanchez',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'manufacturing',
    name: 'Sanchez Lot / Build Site support yard',
    entity: 'SpaceX — leased from Sanchez Oil & Gas',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [25.983621, -97.189692],
    osm: 'sanchez',
    size: 'Ground hardware, staging, Pad 1 flame-diverter work',
    detail: `Southwest of the production site. Used for launch-site hardware,
      engine stands, and in 2026 for Pad 1 flame-diverter and orbital-mount
      assembly. OSM relation 17099726.`,
    sources: [
      ['Wikipedia — SpaceX Starbase', 'https://en.wikipedia.org/wiki/SpaceX_Starbase'],
      ['OSM relation/17099726', 'https://www.openstreetmap.org/relation/17099726'],
    ],
  },
  {
    id: 'pad-1',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'launch',
    name: 'Orbital Launch Pad 1 (Pad A)',
    entity: 'SpaceX',
    status: 'construction',
    pos: 'exact',
    conf: 'verified',
    latlng: [25.996234, -97.154482],
    osm: 'pad1_apron',
    size: 'OLP-1 · rebuilding with flame trench',
    detail: `First orbital pad. Hosted Flights 1–11. Decommissioned after Flight 11
      (13 Oct 2025) for a rebuild with a flame trench, diverter and new mount.
      OSM apron way 759249805 sits on the Pad 1 deck.`,
    sources: [
      ['Wikipedia — SpaceX Starbase', 'https://en.wikipedia.org/wiki/SpaceX_Starbase'],
      ['Launch Library — Orbital Launch Pad 1', 'https://ll.thespacedevs.com/2.0.0/pad/188/'],
      ['OSM way/759249805', 'https://www.openstreetmap.org/way/759249805'],
    ],
  },
  {
    id: 'pad-2',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'launch',
    name: 'Orbital Launch Pad 2 (Pad B)',
    entity: 'SpaceX',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [25.99677, -97.15799],
    size: 'OLP-2 · active since Flight 12',
    detail: `Second orbital pad, with a flame trench and diverter. First launch
      <b>22 May 2026</b> (Flight 12). Flight 16 lifted off from Pad 2 on
      <b>21 Dec 2026</b>; SpaceX reported full-stack recovery on 22 Dec.`,
    sources: [
      ['Wikipedia — SpaceX Starbase', 'https://en.wikipedia.org/wiki/SpaceX_Starbase'],
      ['SpaceX — Starship Flight 16', 'https://www.spacex.com/launches/starship-flight-16/'],
      ['Launch Library — Orbital Launch Pad 2', 'https://ll.thespacedevs.com/2.0.0/pad/235/'],
    ],
  },
  {
    id: 'tank-farm',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'launch',
    name: 'Orbital Launch Site propellant tank farm',
    entity: 'SpaceX',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [25.997179, -97.154982],
    osm: 'tank_farm',
    size: 'Shared methane, LOX, water, nitrogen, helium farm',
    detail: `Propellant farm serving the orbital pads. OSM way 1002874668,
      “SpaceX Orbital Launch Pad Tank Farm.”`,
    sources: [
      ['Wikipedia — SpaceX Starbase', 'https://en.wikipedia.org/wiki/SpaceX_Starbase'],
      ['OSM way/1002874668', 'https://www.openstreetmap.org/way/1002874668'],
    ],
  },
  {
    id: 'masseys',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'launch',
    name: "Massey's Test Site",
    entity: 'SpaceX',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [25.950451, -97.249807],
    osm: 'masseys',
    size: 'Cryogenic proof and ship static-fire stands',
    detail: `West along Highway 4 near the Rio Grande, on the former Massey’s Gun
      Shop. Primary site for ship and booster cryo tests and ship static fires.
      OSM relation 23165786, “Starbase Structural Test Site.”`,
    sources: [
      ['Wikipedia — SpaceX Starbase', 'https://en.wikipedia.org/wiki/SpaceX_Starbase'],
      ['OSM relation/23165786', 'https://www.openstreetmap.org/relation/23165786'],
    ],
  },
  {
    id: 'starbase-compute',
    cluster: 'starbase_tx',
    company: 'spacex',
    category: 'compute',
    name: 'Starbase Super-Compute Facility & power plant',
    entity: 'SpaceX',
    status: 'construction',
    pos: 'approx',
    conf: 'conflict',
    latlng: [25.957265, -97.369633],
    size: '~444 acres · ~$24B initial phase · planned ~748 MW behind-the-meter gas',
    detail: `Tract between Boca Chica Boulevard and the Port of Brownsville
      (Cameron CAD Property ID 171887). Brownsville de-annexed the land in
      Aug 2026; Starbase annexed it in Sept 2026. City tax abatement approved
      <b>9 Dec 2026</b>. TCEQ filings describe a behind-the-meter gas plant
      and a super-compute facility.`,
    caveat: `Pin uses the TCEQ filing coordinate 25.957265, −97.369633. Turbine
      counts in secondary reports disagree (about 35 units / ~748 MW vs other
      tallies). The 444-acre parcel outline is not drawn.`,
    sources: [
      ['City of Starbase / 956 Report — 9 Dec 2026 abatement', 'https://www.the956report.com/post/starbase-commission-approves-spacex-tax-abatement-declares-non-binding-intent-to-end-city-property'],
      ['TexasDataCenter.org — Starbase Super Compute Facility', 'https://texasdatacenter.org/facility/spacex-starbase-super-compute-facility-starbase/'],
    ],
  },

  // =======================================================================
  // STARBASE, LOUISIANA
  // =======================================================================
  {
    id: 'la-spaceport',
    cluster: 'starbase_la',
    company: 'spacex',
    category: 'launch',
    name: 'Starbase, Louisiana — spaceport footprint',
    entity: 'SpaceX · land titled to Vermilion Parish IDB',
    status: 'announced',
    pos: 'approx',
    conf: 'verified',
    boundary: 'approx',
    latlng: [29.6467, -92.4531],
    size: '~125,000 acres announced · 118,861 acres on five assessor parcels',
    detail: `Announced <b>25 Aug 2026</b> by Gov. Jeff Landry and SpaceX near
      Pecan Island, Vermilion Parish, bounded on the north by LA Highway 82.
      Planned capital investment up to <b>$100B</b>. Former Exxon marsh
      transferred via coastal-erosion settlement; SpaceX paid <b>$100M</b>.
      Title sits with the Vermilion Parish Industrial Development Board and
      is leased back to SpaceX, with a <b>$1,000</b> purchase option and
      PILOT payments starting at <b>$25M/yr</b> through 31 Dec 2050.
      Construction expected 2027; first Starship launch targeted 2029
      (internal aspiration 2028). About 3,000 direct jobs over 10 years.`,
    caveat: `<b>Approximate boundary.</b> No final official parcel map is published.
      The dashed outline is a locator over the Pecan Island marsh between
      LA 82 and the Gulf, not a survey of the five assessor parcels.`,
    sources: [
      ['Wikipedia — SpaceX Starbase, Louisiana', 'https://en.wikipedia.org/wiki/SpaceX_Starbase,_Louisiana'],
      ['Vermilion Parish Sheriff — PILOT distribution', 'https://vermilionsheriff.gov/transparency/spacex-pilot/printable'],
      ['SpaceX — Starbase, LA', 'https://www.spacex.com/sites/starbase-la'],
    ],
  },
  {
    id: 'la-lc1',
    cluster: 'starbase_la',
    company: 'spacex',
    category: 'launch',
    name: 'Launch Complex 1 (planned)',
    entity: 'SpaceX',
    status: 'announced',
    pos: 'cluster',
    conf: 'verified',
    latlng: [29.575, -92.530],
    size: '2 Starship pads + propellant farm · 3–5 mi exclusion',
    detail: `One of five planned coastal launch complexes (10 pads total).
      Exact pad coordinates have not been published.`,
    caveat: 'Placeholder along the Gulf shoreline. Not a surveyed pad location.',
    sources: [['Wikipedia — SpaceX Starbase, Louisiana', 'https://en.wikipedia.org/wiki/SpaceX_Starbase,_Louisiana']],
  },
  {
    id: 'la-lc2',
    cluster: 'starbase_la',
    company: 'spacex',
    category: 'launch',
    name: 'Launch Complex 2 (planned)',
    entity: 'SpaceX',
    status: 'announced',
    pos: 'cluster',
    conf: 'verified',
    latlng: [29.568, -92.490],
    size: '2 Starship pads + propellant farm · 3–5 mi exclusion',
    detail: 'Second of five planned coastal launch complexes. Exact pad coordinates have not been published.',
    caveat: 'Placeholder along the Gulf shoreline. Not a surveyed pad location.',
    sources: [['Wikipedia — SpaceX Starbase, Louisiana', 'https://en.wikipedia.org/wiki/SpaceX_Starbase,_Louisiana']],
  },
  {
    id: 'la-lc3',
    cluster: 'starbase_la',
    company: 'spacex',
    category: 'launch',
    name: 'Launch Complex 3 (planned)',
    entity: 'SpaceX',
    status: 'announced',
    pos: 'cluster',
    conf: 'verified',
    latlng: [29.562, -92.450],
    size: '2 Starship pads + propellant farm · 3–5 mi exclusion',
    detail: 'Third of five planned coastal launch complexes. Exact pad coordinates have not been published.',
    caveat: 'Placeholder along the Gulf shoreline. Not a surveyed pad location.',
    sources: [['Wikipedia — SpaceX Starbase, Louisiana', 'https://en.wikipedia.org/wiki/SpaceX_Starbase,_Louisiana']],
  },
  {
    id: 'la-lc4',
    cluster: 'starbase_la',
    company: 'spacex',
    category: 'launch',
    name: 'Launch Complex 4 (planned)',
    entity: 'SpaceX',
    status: 'announced',
    pos: 'cluster',
    conf: 'verified',
    latlng: [29.558, -92.405],
    size: '2 Starship pads + propellant farm · 3–5 mi exclusion',
    detail: 'Fourth of five planned coastal launch complexes. Exact pad coordinates have not been published.',
    caveat: 'Placeholder along the Gulf shoreline. Not a surveyed pad location.',
    sources: [['Wikipedia — SpaceX Starbase, Louisiana', 'https://en.wikipedia.org/wiki/SpaceX_Starbase,_Louisiana']],
  },
  {
    id: 'la-lc5',
    cluster: 'starbase_la',
    company: 'spacex',
    category: 'launch',
    name: 'Launch Complex 5 (planned)',
    entity: 'SpaceX',
    status: 'announced',
    pos: 'cluster',
    conf: 'verified',
    latlng: [29.555, -92.360],
    size: '2 Starship pads + propellant farm · 3–5 mi exclusion',
    detail: 'Fifth of five planned coastal launch complexes. Exact pad coordinates have not been published.',
    caveat: 'Placeholder along the Gulf shoreline. Not a surveyed pad location.',
    sources: [['Wikipedia — SpaceX Starbase, Louisiana', 'https://en.wikipedia.org/wiki/SpaceX_Starbase,_Louisiana']],
  },
  {
    id: 'la-propellant',
    cluster: 'starbase_la',
    company: 'spacex',
    category: 'compute',
    name: 'On-site propellant production (planned)',
    entity: 'SpaceX',
    status: 'announced',
    pos: 'cluster',
    conf: 'verified',
    latlng: [29.630, -92.455],
    size: 'Methane / oxygen plant · Henry Hub pipeline access',
    detail: `Planned on-site propellant production using nearby Henry Hub natural
      gas infrastructure, supporting a long-term vision of 30+ flights/day.
      No plant pad has been published.`,
    caveat: 'Placeholder near Pecan Island. Not a surveyed plant location.',
    sources: [
      ['Wikipedia — SpaceX Starbase, Louisiana', 'https://en.wikipedia.org/wiki/SpaceX_Starbase,_Louisiana'],
      ['SpaceX — Starbase, LA', 'https://www.spacex.com/sites/starbase-la'],
    ],
  },
  {
    id: 'la-road-wharf',
    cluster: 'starbase_la',
    company: 'spacex',
    category: 'logistics',
    name: 'Heavy-haul road, Gulf wharf & barge docks',
    entity: 'SpaceX',
    status: 'permitted',
    pos: 'approx',
    conf: 'verified',
    latlng: [29.545511, -92.310436],
    size: '~15.75-mile heavy-haul road · Gulf wharf south of Freshwater City lock',
    detail: `Coastal use / USACE application MVN-2026-00521-SGG describes a
      moderate-draft Gulf wharf on Freshwater Bayou south of the Freshwater
      City lock, inland barge wharves, dredged canals, and an approximately
      15-mile access road from the regional highway network. First waterway
      permits expected Feb 2027. Pin is the USACE location at the terminus of
      LA 3147.`,
    caveat: 'Road alignment is not published as a surveyed centerline on this map.',
    sources: [
      ['USACE MVN-2026-00521-SGG public notice', 'https://www.mvn.usace.army.mil/Missions/Regulatory/Public-Notices/Article/4685439/mvn-2026-00521-sgg/'],
    ],
  },
  {
    id: 'la-school',
    cluster: 'starbase_la',
    company: 'spacex',
    category: 'logistics',
    name: 'Former Pecan Island School & employee housing',
    entity: 'SpaceX lease via UL Lafayette / Ragin’ Cajun Facilities',
    status: 'permitted',
    pos: 'approx',
    conf: 'verified',
    latlng: [29.647145, -92.454161],
    size: '39,000 sq ft · 5.024 acres · 28902 LA 82',
    detail: `Former school on LA 82, leased ahead of a possible 2027 purchase.
      Lease allows offices, lodging, dining, staging and light industrial use.
      Planned employee housing is associated with this early site footprint.`,
    caveat: 'Pin is the published school-lodge coordinate, not a new housing plat.',
    sources: [
      ['The Advocate — SpaceX lease of former Pecan Island High, 22 Oct 2026', 'https://www.theadvocate.com/acadiana/news/education/spacex-to-lease-former-pecan-island-high-pending-purchase/article_e73d765b-84f8-43f8-b3aa-5442c7416555.html'],
    ],
  },
  {
    id: 'pecan-island',
    cluster: 'starbase_la',
    company: 'other',
    category: 'logistics',
    context: true,
    name: 'Pecan Island',
    entity: '—',
    status: 'operating',
    pos: 'exact',
    conf: 'verified',
    latlng: [29.646608, -92.453192],
    size: 'reference point · ~45 mi SW of Lafayette',
    detail: 'Hamlet on the chenier ridge along LA 82. Included for orientation.',
    sources: [['OSM node — Pecan Island', 'https://www.openstreetmap.org/node/151367307']],
  },
];

// Approximate locator polygons. These are NOT surveyed parcel boundaries.
window.APPROX_BOUNDARIES = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        id: 'grimes-rz',
        label: 'Approximate boundary — Grimes County reinvestment zone locator',
        cluster: 'terafab',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-96.145, 30.575],
          [-95.980, 30.575],
          [-95.980, 30.675],
          [-96.145, 30.675],
          [-96.145, 30.575],
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'la-marsh',
        label: 'Approximate boundary — Starbase Louisiana marshland footprint',
        cluster: 'starbase_la',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-92.560, 29.655],
          [-92.330, 29.655],
          [-92.300, 29.545],
          [-92.540, 29.530],
          [-92.560, 29.655],
        ]],
      },
    },
  ],
};
