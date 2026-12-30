// ---------------------------------------------------------------------------
// Nationwide / global expansion beyond the Texas–Louisiana corridor.
// Coordinates are OSM/Nominatim, Wikipedia, Launch Library, FAA, or published
// street-address geocodes. Approximate pins are flagged.
// Research current as of 2026-12-29.
// ---------------------------------------------------------------------------

(function () {
  'use strict';

  Object.assign(window.COMPANIES, {
    anduril:   { label: 'Anduril' },
    rocketlab: { label: 'Rocket Lab' },
    saronic:   { label: 'Saronic' },
    nasa:      { label: 'NASA / MARS (Wallops)' },
  });

  Object.assign(window.CATEGORIES, {
    shipyard: { label: 'Shipyards' },
    energy:   { label: 'Energy / Refining / Solar' },
    hq:       { label: 'HQ & R&D' },
  });
  window.CATEGORIES.manufacturing.label = 'Manufacturing / Factories';

  Object.assign(window.CLUSTERS, {
    saronic_hq:     { name: 'Saronic HQ — Austin',              center: [30.21853, -97.76109], zoom: 16 },
    franklin:       { name: 'Saronic Franklin shipyard',        center: [29.81935, -91.54535], zoom: 16 },
    brookshire:     { name: 'Tesla Megafactory Texas',          center: [29.77978, -95.93202], zoom: 15 },
    crystal_sun:    { name: 'Project Crystal Sun — Fort Bend',  center: [29.43000, -95.73500], zoom: 13 },
    lithium:        { name: 'Tesla lithium / polysilicon',      center: [27.75000, -97.67000], zoom: 11 },
    mcgregor:       { name: 'SpaceX McGregor',                  center: [31.40368, -97.46176], zoom: 13 },
    wallops:        { name: 'Wallops Island / MARS',            center: [37.86000, -75.49000], zoom: 13 },
    middle_river:   { name: 'Rocket Lab Middle River',          center: [39.33213, -76.43455], zoom: 15 },
    florida:        { name: 'Florida Space Coast',              center: [28.56000, -80.60000], zoom: 11 },
    fremont:        { name: 'Tesla Fremont / Kato Road',        center: [37.48500, -121.93500], zoom: 13 },
    lathrop:        { name: 'Tesla Megafactory California',     center: [37.79997, -121.28719], zoom: 15 },
    socal:          { name: 'Hawthorne / Long Beach / Costa Mesa', center: [33.82000, -118.15000], zoom: 10 },
    vandenberg:     { name: 'Vandenberg SFB',                   center: [34.62000, -120.61500], zoom: 12 },
    nevada:         { name: 'Gigafactory Nevada / Semi',        center: [39.54200, -119.44200], zoom: 14 },
    redmond:        { name: 'SpaceX Redmond Starlink',          center: [47.69591, -122.03819], zoom: 15 },
    buffalo:        { name: 'Gigafactory New York',             center: [42.85920, -78.84006], zoom: 15 },
    arsenal:        { name: 'Anduril Arsenal-1 — Ohio',         center: [39.78035, -82.92542], zoom: 14 },
    anduril_south:  { name: 'Anduril South — MS / GA / RI',     center: [32.50000, -86.00000], zoom: 6 },
    rocketlab_west: { name: 'Rocket Lab NM / CO',               center: [37.30000, -105.80000], zoom: 6 },
    intl:           { name: 'International sites',              center: [20.00000,  20.00000], zoom: 2 },
  });

  window.VIEWS = {
    overview:     { type: 'us' },
    global:       { type: 'global' },
    texas:        { type: 'bounds', bounds: [[25.85, -98.05], [31.55, -91.30]] },
    wallops:      { type: 'bounds', bounds: [[37.825, -75.530], [37.950, -75.450]] },
    florida:      { type: 'bounds', bounds: [[28.40, -80.70], [28.63, -80.52]] },
    california:   { type: 'bounds', bounds: [[33.65, -122.10], [37.85, -117.85]] },
    ohio:         { type: 'cluster', cluster: 'arsenal' },
    west_east:    { type: 'bounds', bounds: [[39.40, -122.10], [47.80, -78.70]] },
    giga:         { type: 'cluster', cluster: 'giga' },
    bastrop:      { type: 'cluster', cluster: 'bastrop' },
    terafab:      { type: 'cluster', cluster: 'terafab' },
    starbase_tx:  { type: 'bounds', bounds: [[25.93, -97.40], [26.03, -97.14]] },
    port_alpha:   { type: 'cluster', cluster: 'starbase_tx' },
    starbase_la:  { type: 'cluster', cluster: 'starbase_la' },
    franklin:     { type: 'cluster', cluster: 'franklin' },
    mars:         { type: 'bounds', bounds: [[37.825, -75.530], [37.950, -75.450]] },
    ksc:          { type: 'cluster', cluster: 'florida' },
    arsenal:      { type: 'cluster', cluster: 'arsenal' },
    bay_socal:    { type: 'bounds', bounds: [[33.68, -122.00], [37.55, -117.90]] },
    fremont:      { type: 'cluster', cluster: 'fremont' },
    hawthorne:    { type: 'bounds', bounds: [[33.68, -118.34], [33.93, -117.90]] },
    nevada:       { type: 'cluster', cluster: 'nevada' },
    redmond:      { type: 'cluster', cluster: 'redmond' },
    buffalo:      { type: 'cluster', cluster: 'buffalo' },
    mcgregor:     { type: 'cluster', cluster: 'mcgregor' },
  };

  window.HUBS = [
    { id: 'austin',      name: 'Giga TX',           latlng: [30.220875, -97.618650], jump: 'giga' },
    { id: 'terafab',     name: 'Terafab',           latlng: [30.61885, -96.081833],  jump: 'terafab' },
    { id: 'starbase_tx', name: 'Starbase TX',       latlng: [25.99000, -97.20000], jump: 'starbase_tx' },
    { id: 'starbase_la', name: 'Starbase LA',       latlng: [29.6467, -92.4531],     jump: 'starbase_la' },
    { id: 'franklin',    name: 'Franklin',          latlng: [29.81935, -91.54535],   jump: 'franklin' },
    { id: 'wallops',     name: 'Wallops',           latlng: [37.8333, -75.4882],     jump: 'wallops' },
    { id: 'florida',     name: 'KSC / Cape',        latlng: [28.572, -80.585],       jump: 'florida' },
    { id: 'arsenal',     name: 'Arsenal-1',         latlng: [39.78035, -82.92542],   jump: 'arsenal' },
    { id: 'fremont',     name: 'Fremont',           latlng: [37.49269, -121.94151],  jump: 'fremont' },
    { id: 'socal',       name: 'Hawthorne',         latlng: [33.875, -118.235],      jump: 'hawthorne' },
    { id: 'nevada',      name: 'Giga NV',           latlng: [39.54039, -119.43905],  jump: 'nevada' },
    { id: 'mcgregor',    name: 'McGregor',          latlng: [31.40368, -97.46176],   jump: 'mcgregor' },
  ];

  window.US_BOUNDS = [[24.4, -124.8], [49.4, -66.8]];
  window.GLOBAL_BOUNDS = [[-40.0, -125.0], [55.0, 178.0]];

  function site(o) { return o; }

  window.EXPANSION_SITES = [
    // =====================================================================
    // SARONIC
    // =====================================================================
    site({
      id: 'saronic-hq', cluster: 'saronic_hq', company: 'saronic', category: 'hq',
      name: 'Saronic Technologies headquarters',
      entity: 'Saronic Technologies, Inc.',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [30.2185316, -97.7610924],
      size: '400 Industrial Blvd, Austin, TX 78745',
      detail: `Company headquarters and maritime-autonomy R&amp;D. SEC, GSA and
        USASpending filings list this East Austin / St. Elmo address as the
        principal office.`,
      sources: [
        ['SEC Form D — Saronic, Apr 2026', 'https://www.sec.gov/Archives/edgar/data/2033142/000089183626000030/0000891836-26-000030.txt'],
        ['GSA schedule — 400 Industrial Blvd', 'https://www.gsaadvantage.gov/ref_text/47QTCA26D003X/47QTCA26D003X_Saronic_FSS.pdf'],
        ['OSM Nominatim — 400 Industrial Blvd', 'https://nominatim.openstreetmap.org/ui/search.html?q=400+Industrial+Boulevard+Austin'],
      ],
    }),
    site({
      id: 'port-alpha', cluster: 'starbase_tx', company: 'saronic', category: 'shipyard',
      name: 'Saronic Port Alpha — Port of Brownsville',
      entity: 'Saronic Technologies · Port of Brownsville lease',
      status: 'construction', pos: 'approx', conf: 'verified', boundary: 'approx',
      latlng: [25.9960, -97.2280],
      size: '835 acres · option to ~4,400 acres · >$3B · up to 10,000 jobs',
      detail: `Next-generation shipyard on the <b>south side of the Brownsville Ship
        Channel</b>, described as sitting roughly between Rio Grande LNG and
        Starbase. Groundbreaking <b>30 Sep 2026</b>. Phase 1: 1.2M sq ft enclosed
        production inside a 2.5M sq ft activity area across 8–10 buildings;
        &gt;2,500 ft deepwater quay; Syncrolift / 67,000-tonne-class shiplift;
        Pemamek robotic panel line. Initial capacity 150,000 gross tons/year,
        scalable above 2M. Builds autonomous and manned vessels up to 850 ft
        (1,200+ ft with later expansion). First Navy work includes LCU landing
        craft. Operations targeted 2028.`,
      caveat: `<b>Approximate boundary.</b> No public surveyed parcel for Port Alpha
        has been published. The pin and dashed locator sit on the south bank of
        the ship channel between the Rio Grande LNG terminal and Starbase,
        matching local reporting. Do not read the outline as a lease plat.`,
      sources: [
        ['Port of Brownsville — groundbreaking, 30 Sep 2026', 'https://www.portofbrownsville.com/saronic-breaks-ground-on-port-alpha-a-new-model-for-american-shipbuilding/'],
        ['Governor Abbott — Port Alpha groundbreaking', 'https://gov.texas.gov/news/post/governor-abbott-breaks-ground-on-saronics-3-billion-port-alpha-shipyard'],
        ['RGV Business Journal — south side of ship channel', 'https://www.rgvbusinessjournal.com/news/10/03/2026/point-isabel-saronic-shipyard-incentive-deal/'],
        ['Saronic — Port Alpha', 'https://www.saronic.com/portalpha'],
      ],
    }),
    site({
      id: 'saronic-franklin', cluster: 'franklin', company: 'saronic', category: 'shipyard',
      name: 'Saronic Franklin Shipyard',
      entity: 'Saronic Technologies · former Gulf Craft yard',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [29.81935, -91.54535],
      size: '320 Boro Lane · ~100 acres · $300M expansion · Marauder line',
      detail: `Acquired the former Gulf Craft yard in April 2025. Builds the 180-ft
        autonomous <b>Marauder</b> surface vessel (first launch May 2026; up to
        20/year after expansion). $300M expansion broke ground Nov 2025, adding
        &gt;300,000 sq ft, three slips and 1,500 direct jobs. Construction
        topped out in <b>August 2026</b>; completion targeted early 2027.`,
      caveat: `Approximate pin on the Charenton Canal industrial yard at 320 Boro
        Lane. Published geocodes for that address disagree by a few hundred
        metres and some fall in adjacent fields; this pin sits on the yard
        buildings visible in satellite imagery. Some secondary write-ups say the
        topping-out was December 2026; WorkBoat and Alberici date it August 2026.`,
      sources: [
        ['Louisiana Economic Development — Franklin expansion', 'https://www.opportunitylouisiana.gov/news/saronic-technologies-investing-300-million-to-expand-franklin-shipyard-creating-3200-jobs-in-louisianas-bayou-region'],
        ['WorkBoat — topping out, Aug 2026', 'https://www.workboat.com/saronic-tops-out-300-million-louisiana-shipyard-expansion'],
        ['Saronic Progress 2026', 'https://www.saronic.com/assets/docs/Saronic-Progress-2026.pdf'],
      ],
    }),

    // =====================================================================
    // ANDURIL
    // =====================================================================
    site({
      id: 'anduril-hq', cluster: 'socal', company: 'anduril', category: 'hq',
      name: 'Anduril HQ — The Press, Costa Mesa',
      entity: 'Anduril Industries',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [33.6937720, -117.9192072],
      size: '634,000 sq ft · 1400 Anduril, Costa Mesa',
      detail: `Main headquarters and R&amp;D campus in the former Los Angeles Times
        press building. Anduril leases the full campus. The property sold in
        December 2026; Anduril remains the tenant.`,
      sources: [
        ['Wikipedia — Anduril Industries', 'https://en.wikipedia.org/wiki/Anduril_Industries'],
        ['Bisnow — 634k sq ft HQ sale, Dec 2026', 'https://www.bisnow.com/news/los-angeles/office/steelwave-invesco-sell-634k-sf-costa-mesa-anduril-hq'],
        ['OSM Nominatim — Anduril, Costa Mesa', 'https://www.openstreetmap.org/search?query=Anduril%20Costa%20Mesa'],
      ],
    }),
    site({
      id: 'arsenal-1', cluster: 'arsenal', company: 'anduril', category: 'manufacturing',
      name: 'Anduril Arsenal-1',
      entity: 'Anduril Industries · Pickaway County / Ashville, OH',
      status: 'operating', pos: 'approx', conf: 'verified', boundary: 'approx',
      latlng: [39.780351, -82.925418],
      size: '500 acres · 5M sq ft planned · 4641 Elizabeth Ave',
      detail: `Hyperscale defense factory south of Rickenbacker International Airport.
        $910.5M capital commitment and 4,008 jobs by 2035; $310M JobsOhio grant.
        Building 1 is producing the USAF CCA <b>YFQ-44A / FQ-44A Fury</b> — first
        Ohio-built aircraft rolled out <b>27 Jul 2026</b>, line rated up to
        150 aircraft/year — and is adding ALTIUS 600 production. Building 2
        (~924k–1M sq ft) was still being fitted out in 2026. Full campus target
        is ~12 buildings / 5M sq ft.`,
      caveat: `<b>Approximate boundary.</b> Pin is the published 4641 Elizabeth Ave
        coordinate. The dashed outline is a 500-acre locator around the
        Rickenbacker logistics park site, not a survey. July 2026 reporting put
        on-site headcount well below the 4,008 pledge.`,
      sources: [
        ['JobsOhio — first Ohio-built Fury, 27 Jul 2026', 'https://www.jobsohio.com/newsroom/news-press/first-ohio-built-fury-rolls-off-andurils-arsenal-1-production-line'],
        ['WOSU — Arsenal-1 first Fury', 'https://www.wosu.org/2026-07-27/anduril-celebrates-first-military-drone-to-come-off-the-production-line-in-pickaway-county'],
        ['Anduril — Fury production ramp', 'https://www.anduril.com/news/fury-first-flight-to-combat-capability-in-406-days'],
      ],
    }),
    site({
      id: 'anduril-mchenry', cluster: 'anduril_south', company: 'anduril', category: 'manufacturing',
      name: 'Anduril Rocket Motor Systems — McHenry, MS',
      entity: 'Anduril Industries',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [30.7017698, -89.0942815],
      size: '488 E McHenry Rd · 450+ acres · 6,000+ SRMs/year target',
      detail: `Full-rate solid rocket motor complex opened <b>Aug 2025</b> after a
        Jan 2024 groundbreaking. Nine buildings; motor-case prep, AP milling,
        propellant mix and static test. DPA Title III support in 2025–2026.
        Combined Mississippi and California capacity is cited at 6,000+ motors
        per year.`,
      sources: [
        ['Anduril — third U.S. SRM supplier, Aug 2025', 'https://www.anduril.com/news/enter-anduril-the-united-states-third-supplier-of-solid-rocket-motors'],
        ['MDEQ — 488 East McHenry Road', 'https://opc.deq.state.ms.us/ai_info.aspx?ai=81051'],
        ['OSM Nominatim — 488 East McHenry Road', 'https://nominatim.openstreetmap.org/ui/search.html?q=488+East+McHenry+Road+McHenry+MS'],
      ],
    }),
    site({
      id: 'anduril-quonset', cluster: 'anduril_south', company: 'anduril', category: 'manufacturing',
      name: 'Anduril undersea factory — Quonset, RI',
      entity: 'Anduril Industries',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [41.6116897, -71.4280884],
      size: '150,000 sq ft · 421 Jones Rd · 200+ large-diameter hulls/year',
      detail: `Full-rate UUV/AUV factory at Quonset Business Park for Dive-LD and
        Dive-XL. Opened late 2025. Quonset Development Corp. describes capacity
        above 200 large-diameter hulls per year.`,
      caveat: 'Pin is OSM Jones Road / published 421 Jones Rd geocode, not a surveyed building centroid.',
      sources: [
        ['Quonset Development Corp. — Anduril at Quonset', 'https://quonset.com/anduril-sets-down-roots-at-quonset/'],
        ['OSM Nominatim — Jones Road, North Kingstown', 'https://nominatim.openstreetmap.org/ui/search.html?q=421+Jones+Rd+North+Kingstown'],
      ],
    }),
    site({
      id: 'anduril-atlanta', cluster: 'anduril_south', company: 'anduril', category: 'manufacturing',
      name: 'Anduril Atlanta — ALTIUS production',
      entity: 'Anduril Industries · former Area-I',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [33.8126838, -84.4345602],
      size: '1435 Hills Place NW · 180,000+ sq ft',
      detail: `Atlanta design and production home for ALTIUS tube-launched autonomous
        aircraft, inherited with Area-I. USASpending lists this address as the
        place of performance for ALTIUS 600M-V production.`,
      sources: [
        ['Georgia Governor — Atlanta facility, 2022', 'https://gov.georgia.gov/press-releases/2022-07-14/gov-kemp-anduril-industries-invest-60-million-create-180-new-jobs-fulton-county'],
        ['USASpending — ALTIUS 600M-V, Atlanta', 'https://www.usaspending.gov/award/CONT_AWD_N0016425CJR94_9700_-NONE-_-NONE-'],
        ['OSM Nominatim — 1435 Hills Place NW', 'https://nominatim.openstreetmap.org/ui/search.html?q=1435+Hills+Place+Atlanta'],
      ],
    }),
    site({
      id: 'anduril-sydney', cluster: 'intl', company: 'anduril', category: 'manufacturing',
      intl: true,
      name: 'Anduril Ghost Shark factory — Sydney',
      entity: 'Anduril Australia',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [-33.90763, 151.19600],
      size: '7,400 m² · Alexandria / Maddox Street industrial estate',
      detail: `Opened <b>31 Oct 2025</b> for Ghost Shark XL-AUV production for the
        Royal Australian Navy (A$1.7B program of record). First production
        vehicle rolled off ahead of planned January 2026 delivery. Shown in
        Global view.`,
      caveat: `Approximate. Australian reporting places the factory in Alexandria.
        OSM currently tags 15 Maddox Street as a Tesla delivery centre; the
        Ghost Shark plant is described as the 15–51 Maddox Street industrial
        estate. Pin is on that estate, not a surveyed factory centroid.`,
      sources: [
        ['Anduril — Ghost Shark factory opening', 'https://www.anduril.com/news/ghost-shark-factory-opens-in-sydney-first-vehicle-off-the-line-ahead-of-schedule-ready-for'],
        ['Australian Defence Ministers — Sydney production opening', 'https://www.minister.defence.gov.au/speeches/2025-10-31/anduril-sydney-production-facility-opening'],
      ],
    }),

    // =====================================================================
    // WALLOPS / ROCKET LAB
    // =====================================================================
    site({
      id: 'wallops-main', cluster: 'wallops', company: 'nasa', category: 'launch',
      name: 'NASA Wallops Flight Facility — Main Base',
      entity: 'NASA · operated under KSC since May 2026',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [37.940194, -75.466389],
      size: 'Research airport KWAL · range control · ~6,200 acres in three parcels',
      detail: `Main Base on the Delmarva Peninsula: airfield, sounding-rocket and
        balloon support, and range control. Wallops Island launch pads sit about
        7 miles southeast, reached by causeway. Wikipedia lists headquarters at
        37.93333, −75.46778; the FAA airfield reference point is used here.`,
      sources: [
        ['Wikipedia — Wallops Flight Facility', 'https://en.wikipedia.org/wiki/Wallops_Flight_Facility'],
        ['FAA / AirNav — KWAL', 'https://www.airnav.com/airport/KWAL'],
      ],
    }),
    site({
      id: 'mars-0a', cluster: 'wallops', company: 'nasa', category: 'launch',
      name: 'MARS Pad 0A',
      entity: 'Virginia Spaceport Authority · Northrop Grumman / Firefly',
      status: 'construction', pos: 'exact', conf: 'verified',
      latlng: [37.833959, -75.487833],
      size: 'Antares 330 / Firefly Eclipse renovation',
      detail: `Historic MARS orbital pad. Last Antares 230+ flight Aug 2023. Offline
        for Antares 330 / Firefly Eclipse upgrades; Firefly also plans Alpha
        from this pad.`,
      sources: [
        ['Wikipedia — Mid-Atlantic Regional Spaceport', 'https://en.wikipedia.org/wiki/Mid-Atlantic_Regional_Spaceport'],
        ['Launch Library — Launch Area 0 A', 'https://ll.thespacedevs.com/2.2.0/pad/76/'],
      ],
    }),
    site({
      id: 'mars-0b', cluster: 'wallops', company: 'nasa', category: 'launch',
      name: 'MARS Pad 0B',
      entity: 'Virginia Spaceport Authority · Northrop Grumman',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [37.831158, -75.491383],
      size: 'Minotaur I / IV / V',
      detail: `Defense and NASA Minotaur pad. Active, with multi-year gaps between
        flights. Last listed Minotaur I launch June 2021.`,
      sources: [
        ['Wikipedia — Mid-Atlantic Regional Spaceport', 'https://en.wikipedia.org/wiki/Mid-Atlantic_Regional_Spaceport'],
        ['Launch Library — Launch Area 0 B', 'https://ll.thespacedevs.com/2.2.0/pad/56/'],
      ],
    }),
    site({
      id: 'rl-lc2', cluster: 'wallops', company: 'rocketlab', category: 'launch',
      name: 'Rocket Lab Launch Complex 2 (MARS Pad 0C)',
      entity: 'Rocket Lab · Virginia Spaceport Authority',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [37.833262, -75.488235],
      size: 'Electron and HASTE · first Wallops Electron 24 Jan 2023',
      detail: `Dedicated Electron pad, also used for HASTE hypersonic / suborbital
        defense flights. Wikipedia lists a HASTE flight on 16 Dec 2026.`,
      sources: [
        ['Wikipedia — Mid-Atlantic Regional Spaceport', 'https://en.wikipedia.org/wiki/Mid-Atlantic_Regional_Spaceport'],
        ['Launch Library — Rocket Lab LC-2', 'https://ll.thespacedevs.com/2.2.0/pad/79/'],
      ],
    }),
    site({
      id: 'rl-lc3', cluster: 'wallops', company: 'rocketlab', category: 'launch',
      name: 'Rocket Lab Launch Complex 3 (MARS Pad 0D)',
      entity: 'Rocket Lab',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [37.8321693, -75.4899046],
      size: 'Neutron launch, static-fire and landing pad',
      detail: `Purpose-built Neutron pad between 0A and 0B. Opened
        <b>28 Aug 2025</b>. Rocket Lab describes a 200+ ft water tower with
        200,000+ gallon capacity. Neutron thrust-module integrated fluids tests
        completed <b>23 Dec 2026</b>; Archimedes engine integration and pad
        static fire are next. First Neutron launch is now targeted for 2027.`,
      caveat: `Some secondary summaries quote ~200,000 gal/min deluge and a 285-ft
        tower. Rocket Lab’s opening release describes a 200+ ft tower and
        200,000+ gallon capacity, which is the figure used here.`,
      sources: [
        ['Rocket Lab — LC-3 opening, 28 Aug 2025', 'https://rocketlabcorp.com/updates/rocket-lab-opens-launch-complex-3-a-critical-milestone-on-the-path-to-neutrons-first-launch/'],
        ['Launch Library — LC-3 / Pad 0D', 'https://ll.thespacedevs.com/2.2.0/pad/234/'],
        ['Wikipedia — Mid-Atlantic Regional Spaceport', 'https://en.wikipedia.org/wiki/Mid-Atlantic_Regional_Spaceport'],
      ],
    }),
    site({
      id: 'rl-aic', cluster: 'wallops', company: 'rocketlab', category: 'manufacturing',
      name: 'Rocket Lab Neutron Assembly & Integration Complex',
      entity: 'Rocket Lab',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [37.8695243, -75.5146047],
      size: '28 acres · ~250,000 sq ft planned · 32355 Wallops Island Rd',
      detail: `Final Neutron assembly and integration, within 2.5 miles of LC-3,
        directly outside the NASA Wallops entrance. Buildings 0 and 1 handle
        vehicle integration and operations.`,
      caveat: 'Pin is the OSM geocode for Wallops Island Road at the published street address, not a surveyed building centroid.',
      sources: [
        ['Rocket Lab Neutron Payload User’s Guide', 'https://rocketlabcorp.com/assets/Uploads/Rocket-Lab-Neutron-PUG-reduced-final.pdf'],
        ['Rocket Lab — Wallops groundbreaking, 2022', 'https://rocketlabcorp.com/updates/rocket-lab-breaks-ground-on-neutron-production-complex-in-wallops-virginia/'],
      ],
    }),
    site({
      id: 'rl-hq', cluster: 'socal', company: 'rocketlab', category: 'hq',
      name: 'Rocket Lab HQ & Engine Development Complex',
      entity: 'Rocket Lab Corporation',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [33.830346, -118.142931],
      size: '3881 McGowen Street, Long Beach · Archimedes & Rutherford',
      detail: `Global HQ, spacecraft production, and engine development. Long Beach
        builds Rutherford and Archimedes engines and integrates spacecraft.`,
      sources: [
        ['Rocket Lab — contact / HQ address', 'https://rocketlabcorp.com/contact/'],
        ['Wikidata — 33°49′50.8″N 118°8′56.3″W', 'https://www.wikidata.org/wiki/Q116319'],
        ['OSM Nominatim — McGowen Street, Long Beach', 'https://nominatim.openstreetmap.org/ui/search.html?q=3881+McGowen+Street+Long+Beach'],
      ],
    }),
    site({
      id: 'rl-middle-river', cluster: 'middle_river', company: 'rocketlab', category: 'manufacturing',
      name: 'Rocket Lab Space Structures Complex',
      entity: 'Rocket Lab · former Lockheed Martin Vertical Launch Building',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [39.3321263, -76.4345494],
      size: '2323 Eastern Blvd · 113,000 sq ft · Neutron composites',
      detail: `Automated carbon-composite fiber placement for Neutron tanks,
        interstages and spacecraft structures. Ribbon-cut Nov 2023.`,
      sources: [
        ['Maryland Commerce — Middle River complex', 'https://commerce.maryland.gov/press-room/rocket-lab-open-manufacturing-facility-baltimore-county'],
        ['OSM Nominatim — 2323 Eastern Blvd', 'https://nominatim.openstreetmap.org/ui/search.html?q=2323+Eastern+Boulevard+Middle+River'],
      ],
    }),
    site({
      id: 'rl-stennis', cluster: 'anduril_south', company: 'rocketlab', category: 'launch',
      name: 'Rocket Lab Archimedes Test Complex — Stennis',
      entity: 'Rocket Lab · NASA Stennis A-3 Test Stand',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [30.361221, -89.594022],
      size: 'A Test Complex · Building 4130 · dual hot-fire cells',
      detail: `Archimedes qualification and hot-fire at the historic A-3 stand.
        Opened Nov 2022. MDEQ lists the site as Building 4130, Stennis Space
        Center.`,
      caveat: 'Pin is a published A-3 / Rocket Lab coordinate. Stennis campus centroid is farther north.',
      sources: [
        ['Rocket Lab — Archimedes stand opening', 'https://rocketlabcorp.com/updates/rocket-lab-opens-archimedes-engine-test-stand-at-stennis-space-center-in-mississippi/'],
        ['MDEQ — Stennis Archimedes Test Complex', 'https://opc.deq.state.ms.us/ai_info.aspx?ai=83472'],
      ],
    }),
    site({
      id: 'rl-solaero', cluster: 'rocketlab_west', company: 'rocketlab', category: 'manufacturing',
      name: 'Rocket Lab SolAero — Albuquerque',
      entity: 'Rocket Lab · former SolAero Technologies',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [35.0547481, -106.5308918],
      size: '10420 Research Road SE · ~160,000 sq ft',
      detail: `Space-grade solar cells, panels and arrays. Acquired Jan 2022.`,
      sources: [
        ['Rocket Lab — contact, Space Solar Cells', 'https://rocketlabcorp.com/contact/'],
        ['IPC directory — SolAero Albuquerque', 'https://www.electronics.org/member-directory/500370/company-details'],
      ],
    }),
    site({
      id: 'rl-littleton', cluster: 'rocketlab_west', company: 'rocketlab', category: 'hq',
      name: 'Rocket Lab Space Systems — Littleton, CO',
      entity: 'ASI by Rocket Lab',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [39.57469, -105.13231],
      size: '7810 Shaffer Pkwy, Suite 100',
      detail: `Flight software, simulators, and guidance, navigation and control.
        Former Advanced Solutions Inc., acquired 2021.`,
      caveat: 'Pin is the published building coordinate for 7810 Shaffer Parkway.',
      sources: [
        ['Rocket Lab — contact, Space Software', 'https://rocketlabcorp.com/contact/'],
        ['ASI / Rocket Lab support page', 'https://max.rocketlabusa.com/support'],
      ],
    }),
    site({
      id: 'rl-toronto', cluster: 'intl', company: 'rocketlab', category: 'manufacturing',
      intl: true,
      name: 'Rocket Lab Space Systems — Toronto',
      entity: 'Rocket Lab · former Sinclair Interplanetary',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [43.6429775, -79.3992610],
      size: '517A Wellington Street West, Suite 100',
      detail: `Reaction wheels, star trackers and related spacecraft components.
        Shown in Global view.`,
      sources: [
        ['Rocket Lab — contact, Satellite Components', 'https://rocketlabcorp.com/contact/'],
        ['OSM Nominatim — 517 Wellington Street West', 'https://nominatim.openstreetmap.org/ui/search.html?q=517+Wellington+Street+West+Toronto'],
      ],
    }),
    site({
      id: 'rl-auckland', cluster: 'intl', company: 'rocketlab', category: 'manufacturing',
      intl: true,
      name: 'Rocket Lab Auckland Production Complex',
      entity: 'Rocket Lab Ltd.',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [-36.9118113, 174.8521012],
      size: '25 Levene Place, Mount Wellington',
      detail: `Primary Electron production, composites, batteries and mission
        control support. Shown in Global view.`,
      sources: [
        ['Rocket Lab — New Zealand contact', 'https://rocketlabcorp.com/contact/'],
        ['OSM Nominatim — Rocket Lab Auckland Production Complex', 'https://nominatim.openstreetmap.org/ui/search.html?q=25+Levene+Place+Auckland'],
      ],
    }),
    site({
      id: 'rl-lc1', cluster: 'intl', company: 'rocketlab', category: 'launch',
      intl: true,
      name: 'Rocket Lab Launch Complex 1 — Māhia',
      entity: 'Rocket Lab',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [-39.26085, 177.86586],
      size: 'Dual-pad Electron orbital site · Pad A / Pad B',
      detail: `Private orbital launch site on the Māhia Peninsula. Wikipedia:
        39°15′39″S 177°51′57″E. Shown in Global view.`,
      sources: [
        ['Wikipedia — Rocket Lab Launch Complex 1', 'https://en.wikipedia.org/wiki/Rocket_Lab_Launch_Complex_1'],
      ],
    }),

    // =====================================================================
    // TESLA FACTORIES BEYOND GIGA TEXAS
    // =====================================================================
    site({
      id: 'tesla-fremont', cluster: 'fremont', company: 'tesla', category: 'manufacturing',
      name: 'Tesla Fremont Factory',
      entity: 'Tesla, Inc. · former NUMMI',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [37.4926897, -121.9415083],
      size: '45500 Fremont Blvd · ~5.5M sq ft · Model 3/Y + Optimus',
      detail: `Original Tesla vehicle plant. Model S and Model X lines ended
        <b>May 2026</b>; the floor was torn out and converted toward Tesla’s
        first high-volume <b>Optimus</b> line (1M/year rated capacity, still
        ramping). Model 3 and Model Y continue.`,
      sources: [
        ['Wikipedia — Tesla Fremont Factory', 'https://en.wikipedia.org/wiki/Tesla_Fremont_Factory'],
        ['OSM — Tesla Factory, 45500 Fremont Blvd', 'https://www.openstreetmap.org/search?query=Tesla%20Factory%20Fremont'],
        ['InsideEVs — last Model S/X, May 2026', 'https://insideevs.com/news/tesla//news/tesla//news/tesla//news//news/795519/tesla-model-s-x-production/'],
      ],
    }),
    site({
      id: 'tesla-kato', cluster: 'fremont', company: 'tesla', category: 'energy',
      name: 'Tesla Kato Road battery facility',
      entity: 'Tesla, Inc.',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [37.4692914, -121.9276750],
      size: '47700 Kato Road · ~210,000 sq ft class battery plant',
      detail: `Fremont battery / cell manufacturing site listed by EPA TRI at
        47700 Kato Road. OSM names the works “Tesla R&amp;D (Cell manufacturing).”`,
      sources: [
        ['EPA TRI — Tesla, 47700 Kato Road', 'https://data.epa.gov/efservice/tri_facility/tri_facility_id/9453WSLYND477KA/HTML'],
        ['OSM Nominatim — Tesla R&D Cell manufacturing', 'https://nominatim.openstreetmap.org/ui/search.html?q=47700+Kato+Road+Fremont'],
      ],
    }),
    site({
      id: 'tesla-nevada', cluster: 'nevada', company: 'tesla', category: 'energy',
      name: 'Gigafactory Nevada',
      entity: 'Tesla, Inc. · Panasonic cells on site',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [39.5403926, -119.4390524],
      size: 'Electric Avenue, Storey County · cells, powertrains, energy products',
      detail: `First Tesla gigafactory. Builds 2170/4680-class cells, drive units
        and energy products. Adjacent Semi factory is mapped separately.`,
      sources: [
        ['Wikipedia — Gigafactory Nevada', 'https://en.wikipedia.org/wiki/Gigafactory_Nevada'],
        ['OSM Nominatim — Tesla Gigafactory 1', 'https://nominatim.openstreetmap.org/ui/search.html?q=Gigafactory+Nevada'],
      ],
    }),
    site({
      id: 'tesla-semi', cluster: 'nevada', company: 'tesla', category: 'manufacturing',
      name: 'Tesla Semi factory — Nevada',
      entity: 'Tesla, Inc.',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [39.5469307, -119.4452751],
      size: '1 Semi Drive · ~1.7M sq ft · 50,000 trucks/year design capacity',
      detail: `Dedicated Semi plant beside Gigafactory Nevada. First high-volume
        truck rolled off <b>29 Apr 2026</b>. Nevada FY26 abatement filings list
        385 &amp; 550 Milan Drive and 1 Semi Drive as the project sites.`,
      caveat: `A separate second Semi factory in Reno was not confirmed. Volume
        production is at this TRIC / Storey County plant next to Giga Nevada.`,
      sources: [
        ['Electrek — first high-volume Semi, 29 Apr 2026', 'https://electrek.co/2026/04/29/tesla-semi-first-truck-high-volume-production-line/'],
        ['Nevada GOED — FY26 Tesla project sites', 'https://goed.nv.gov/wp-content/uploads/2026/10/NRS-360.975-3.5B-Tesla-2-Annual-Report-FY26.pdf'],
        ['OSM Nominatim — Tesla Semi Factory', 'https://nominatim.openstreetmap.org/ui/search.html?q=Semi+Drive+Storey+County+Nevada'],
      ],
    }),
    site({
      id: 'tesla-buffalo', cluster: 'buffalo', company: 'tesla', category: 'energy',
      name: 'Gigafactory New York — Buffalo',
      entity: 'Tesla, Inc.',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [42.8592023, -78.8400646],
      size: '1339 South Park Ave · ~1.2M sq ft',
      detail: `Supercharger cabinets, solar products, Autopilot data labeling, and
        a planned large supercomputer investment reported in 2026 coverage.`,
      sources: [
        ['Tesla — contact, Gigafactory New York', 'https://www.tesla.com/gigafactory'],
        ['OSM Nominatim — Tesla Gigafactory 2', 'https://nominatim.openstreetmap.org/ui/search.html?q=Gigafactory+New+York+Buffalo'],
      ],
    }),
    site({
      id: 'tesla-lathrop', cluster: 'lathrop', company: 'tesla', category: 'energy',
      name: 'Megafactory California — Lathrop',
      entity: 'Tesla, Inc.',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [37.7999693, -121.2871929],
      size: '700 D’Arcy Pkwy · 40 GWh/year · 10,000 Megapack 2 XL/year',
      detail: `Built its <b>30,000th Megapack 2 XL</b> in December 2026, more than
        117 GWh cumulative over four years.`,
      sources: [
        ['Tesla Megapack — 30,000th unit, 17 Dec 2026', 'https://teslanorth.com/2026/12/17/tesla-lathrop-30000-megapack-california/'],
        ['OSM Nominatim — Tesla Megafactory, Lathrop', 'https://nominatim.openstreetmap.org/ui/search.html?q=Tesla+Megafactory+Lathrop'],
      ],
    }),
    site({
      id: 'tesla-brookshire', cluster: 'brookshire', company: 'tesla', category: 'energy',
      name: 'Megafactory Texas — Brookshire',
      entity: 'Tesla, Inc. · Empire West Business Park',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [29.7797802, -95.9320239],
      size: '111 Empire Blvd · ~1.6M sq ft · 50 GWh/year Megapack 3 / Megablock',
      detail: `West of Houston in Waller County. Designed for up to 200 Megapack 3
        units/week (~50 GWh/year). Tesla showed Megapack 3 rolling off the line
        in December 2026. FTZ subzone approved July 2026.`,
      caveat: 'Pin is a published facility coordinate for 111 Empire Blvd; OSM street geocoding missed this address.',
      sources: [
        ['Tesla Megapack — Brookshire production, Dec 2026', 'https://teslanorth.com/2026/12/01/tesla-megapack-3-brookshire-factory-200-week/'],
        ['Brookshire EDC — Tesla / Empire West', 'https://www.brookshiretxedc.org/business-directory-listing/tesla-empire-west-business-park'],
        ['FTZ — 111 Empire Blvd, approved 16 Jul 2026', 'https://ofis.trade.gov/Site/Details/6284'],
      ],
    }),
    site({
      id: 'crystal-sun', cluster: 'crystal_sun', company: 'tesla', category: 'energy',
      name: 'Project Crystal Sun — solar factory',
      entity: 'Tesla Solar Fab LLC / Tesla, Inc.',
      status: 'construction', pos: 'approx', conf: 'verified', boundary: 'approx',
      latlng: [29.4300, -95.7350],
      size: '$10.1B · 1,345 acres purchased · ~15M sq ft planned · 100 GW/year target',
      detail: `Solar cell and module factory near FM 1994 and FM 762 in
        unincorporated Fort Bend County, southwest of Houston. Tesla bought
        1,345 acres in Oct 2026. Deep foundations / caissons were underway in
        late December 2026. County agreements cite ~9,700 jobs at full buildout.`,
      caveat: `<b>Approximate boundary.</b> The pin is west of the FM 1994 / FM 762
        junction, matching drone and permit descriptions. No public surveyed
        factory footprint is drawn.`,
      sources: [
        ['Houston Chronicle — 1,345-acre purchase, 9 Dec 2026', 'https://www.houstonchronicle.com/business/real-estate/article/tesla-solar-factory-land-purchase-fort-bend-county-22572586.php'],
        ['TeslaNorth — foundations, 24 Dec 2026', 'https://teslanorth.com/2026/12/24/tesla-crystal-sun-solar-factory-construction-december-2026/'],
        ['Fort Bend County Chapter 381 agreement', 'https://agendalink.fortbendcountytx.gov/docs/2026/CCTR/20261022_4148/69141_25B_-_Fort_Bend_County_-_Chapter_381_Incentive_Agreement_-_Project_Crystal_Sun(v7).pdf'],
      ],
    }),
    site({
      id: 'tesla-lithium', cluster: 'lithium', company: 'tesla', category: 'energy',
      name: 'Tesla Lithium Refinery — Robstown',
      entity: 'Tesla, Inc.',
      status: 'operating', pos: 'approx', conf: 'conflict',
      latlng: [27.71722, -97.72528],
      size: '4518 County Road 28 · ~1,200 acres · battery-grade lithium hydroxide',
      detail: `Gulf Coast spodumene-to-hydroxide refinery west of Corpus Christi.
        Ground broken 2023. Sources disagree on the start date: some say partial
        operations in December 2024, others January 2026. Capacity is widely
        described as supporting on the order of 50 GWh/year of batteries.`,
      caveat: `French Wikipedia gives 27°43′02″N 97°43′31″W. The city of Robstown
        itself is farther northeast; do not use the town centroid.`,
      sources: [
        ['Wikipedia FR — Raffinerie de Tesla', 'https://fr.wikipedia.org/wiki/Raffinerie_de_Tesla'],
        ['OSHA — 4518 County Road 28, Robstown', 'https://www.osha.gov/ords/imis/establishment.inspection_detail?id=1753547.015'],
        ['CCREDC — Tesla Texas Lithium', 'https://www.ccredc.com/membership/investors/tesla-texas-lithium/'],
      ],
    }),
    site({
      id: 'tesla-polysilicon', cluster: 'lithium', company: 'tesla', category: 'energy',
      name: 'Project Crystal Sun polysilicon — Nueces County',
      entity: 'Tesla, Inc.',
      status: 'permitted', pos: 'approx', conf: 'verified',
      latlng: [27.7830, -97.5900],
      size: '$3.1B · SH 44 between FM 1694 and CR 61 · 515 jobs planned',
      detail: `Proposed solar-grade polysilicon plant intended to feed Crystal Sun.
        JETI application filed late 2026; Tuloso-Midway ISD hearing scheduled
        for January 2027. Construction window cited as 2027–2030.`,
      caveat: 'Approximate pin along SH 44 east of the Callicoatte Road / FM 1694 interchange. No plant pad is published.',
      sources: [
        ['KRIS 6 — $3.1B Nueces polysilicon plant', 'https://www.kristv.com/news/local-news/in-your-neighborhood/nueces-county/tesla-seeks-tax-break-for-3-1-billion-plant-in-nueces-county'],
        ['TxDOT — SH 44 at FM 1694', 'https://en.wikipedia.org/wiki/Texas_State_Highway_44'],
      ],
    }),
    site({
      id: 'tesla-berlin', cluster: 'intl', company: 'tesla', category: 'manufacturing',
      intl: true,
      name: 'Gigafactory Berlin-Brandenburg',
      entity: 'Tesla Manufacturing Brandenburg SE',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [52.3972048, 13.7948327],
      size: '1 Tesla Straße, 15537 Grünheide',
      detail: 'European vehicle gigafactory. Shown in Global view.',
      sources: [
        ['Tesla — contact, Gigafactory Berlin-Brandenburg', 'https://www.tesla.com/gigafactory'],
        ['OSM Nominatim — Tesla Gigafactory Berlin-Brandenburg', 'https://nominatim.openstreetmap.org/ui/search.html?q=Gigafactory+Berlin-Brandenburg'],
      ],
    }),
    site({
      id: 'tesla-shanghai', cluster: 'intl', company: 'tesla', category: 'manufacturing',
      intl: true,
      name: 'Gigafactory Shanghai',
      entity: 'Tesla (Shanghai) Co., Ltd.',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [30.8739138, 121.7694138],
      size: 'Jiangshan Road / Lingang, Pudong',
      detail: 'China vehicle gigafactory. Shown in Global view.',
      sources: [
        ['OSM Nominatim — 特斯拉上海超级工厂', 'https://nominatim.openstreetmap.org/ui/search.html?q=Gigafactory+Shanghai'],
        ['Tesla China contact', 'https://www.tesla.cn/gigafactory'],
      ],
    }),
    site({
      id: 'tesla-shanghai-mega', cluster: 'intl', company: 'tesla', category: 'energy',
      intl: true,
      name: 'Megafactory Shanghai',
      entity: 'Tesla (Shanghai) Co., Ltd.',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [30.860222, 121.769816],
      size: '3888 Canghai Road · ~20 GWh/year class Megapack plant',
      detail: 'Shanghai energy-storage megafactory in Lingang. Shown in Global view.',
      sources: [
        ['Tesla Q3 2026 update — Shanghai Megapack capacity (via Brookshire coverage)', 'https://teslanorth.com/2026/12/01/tesla-megapack-3-brookshire-factory-200-week/'],
        ['Lingang planning notice — Canghai Road Megafactory', 'https://www.lingang.gov.cn/html/website/lg/index/government/gonggaogongshi/guihuagongshi/1823994511449210882.html'],
      ],
    }),
    site({
      id: 'tesla-prum', cluster: 'intl', company: 'tesla', category: 'manufacturing',
      intl: true,
      name: 'Tesla Automation — Prüm, Germany',
      entity: 'Tesla Automation SE & Co. KG · former Grohmann',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [50.2141293, 6.4480701],
      size: 'Rudolf-Diesel-Straße 14, 54595 Prüm',
      detail: 'Factory automation, robotics and special machines. Shown in Global view.',
      sources: [
        ['Tesla — contact, Tesla Automation', 'https://www.tesla.com/gigafactory'],
        ['OSM Nominatim — Tesla Automation GmbH, Prüm', 'https://nominatim.openstreetmap.org/ui/search.html?q=Tesla+Automation+Prum'],
      ],
    }),

    // =====================================================================
    // SPACEX BEYOND STARBASE / BASTROP
    // =====================================================================
    site({
      id: 'spacex-hawthorne', cluster: 'socal', company: 'spacex', category: 'manufacturing',
      name: 'SpaceX Hawthorne rocket factory',
      entity: 'SpaceX',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [33.9203632, -118.3280267],
      size: '1 Rocket Road · Falcon 9/Heavy, Dragon, Merlin/Raptor',
      detail: `Design and manufacturing campus for Falcon vehicles, Dragon, and
        Merlin/Raptor engines. Company HQ of record moved to Starbase; Hawthorne
        remains the Falcon/Dragon factory and a mission-control site.`,
      sources: [
        ['SpaceX — Sites', 'https://www.spacex.com/sites/'],
        ['OSM Nominatim — 1 Rocket Road, Hawthorne', 'https://nominatim.openstreetmap.org/ui/search.html?q=1+Rocket+Road+Hawthorne'],
      ],
    }),
    site({
      id: 'spacex-redmond', cluster: 'redmond', company: 'spacex', category: 'manufacturing',
      name: 'SpaceX Redmond Starlink factory',
      entity: 'SpaceX',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [47.6959082, -122.0381926],
      size: '22630 NE Marketplace Drive · satellite buses, arrays, lasers',
      detail: `Starlink satellite R&amp;D and manufacturing. King County permits
        cover this Redmond Ridge campus, including adjacent Marketplace Drive
        buildings.`,
      sources: [
        ['SpaceX — Sites, Redmond', 'https://www.spacex.com/sites/'],
        ['King County SEPA — 22630 / 22842 NE Marketplace Drive', 'https://cdn.kingcounty.gov/-/media/king-county/depts/local-services/permits/public-notices/cdup25-0004-sepa.pdf'],
        ['OSM Nominatim — 22630 NE Marketplace Drive', 'https://nominatim.openstreetmap.org/ui/search.html?q=22630+Northeast+Marketplace+Drive+Redmond'],
      ],
    }),
    site({
      id: 'spacex-mcgregor', cluster: 'mcgregor', company: 'spacex', category: 'launch',
      name: 'SpaceX McGregor Rocket Development Facility',
      entity: 'SpaceX',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [31.4036783, -97.4617649],
      size: '~4,000 acres · Raptor / Merlin / Draco test stands',
      detail: `Central Texas test site. Every flight Merlin, Raptor and Draco is
        acceptance-tested here, along with Falcon stage static fires. Not an
        orbital launch site.`,
      sources: [
        ['SpaceX — Sites, McGregor', 'https://www.spacex.com/sites/'],
        ['Wikipedia — SpaceX facilities', 'https://en.wikipedia.org/wiki/SpaceX_facilities'],
        ['OSM Nominatim — SpaceX Rocket Development and Test Facility', 'https://nominatim.openstreetmap.org/ui/search.html?q=SpaceX+McGregor'],
      ],
    }),
    site({
      id: 'lc-39a', cluster: 'florida', company: 'spacex', category: 'launch',
      name: 'Launch Complex 39A — Falcon pad',
      entity: 'SpaceX lease · NASA Kennedy Space Center',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [28.608389, -80.604333],
      size: 'Falcon 9 / Falcon Heavy · historic Apollo/Shuttle pad',
      detail: `Primary East Coast Falcon pad. Wikipedia: 28°36′30.2″N 80°36′15.6″W.`,
      sources: [
        ['Wikipedia — list of Cape Canaveral and Merritt Island launch sites', 'https://en.wikipedia.org/wiki/List_of_Cape_Canaveral_and_Merritt_Island_launch_sites'],
        ['Launch Library — LC-39A', 'https://ll.thespacedevs.com/2.2.0/pad/?name=Launch%20Complex%2039A'],
      ],
    }),
    site({
      id: 'lc-39a-starship', cluster: 'florida', company: 'spacex', category: 'launch',
      name: 'LC-39A Starship pad',
      entity: 'SpaceX · NASA Kennedy Space Center',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [28.60823, -80.60110],
      size: 'Starship orbital pad ~1,000 ft east of the Falcon pad',
      detail: `Starship pad inside the LC-39A perimeter. SpaceX said the pad was
        complete in December 2026. Booster 24 completed the first propellant
        load on 20 Dec 2026 and returned to the Florida Gigabay for engines.`,
      caveat: 'Pin is approximate, offset east of the published Falcon LC-39A coordinate. Launch Library currently lists the Starship pad at the same published 39A point.',
      sources: [
        ['SpaceX — Sites, KSC / Starship at 39A', 'https://www.spacex.com/sites/'],
        ['Spaceflight Now — Booster 24 at KSC, Dec 2026', 'https://spaceflightnow.com/2026/12/14/spacexs-starship-super-heavy-booster-arrives-in-florida-for-pre-launch-testing/'],
      ],
    }),
    site({
      id: 'roberts-road', cluster: 'florida', company: 'spacex', category: 'manufacturing',
      name: 'Roberts Road — HangarX',
      entity: 'SpaceX · Kennedy Space Center',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [28.542044, -80.664594],
      size: 'Roberts Road & SR 3 · Falcon refurbishment hangar',
      detail: `Falcon booster and Dragon refurbishment campus. Florida Gigabay was
        built immediately north of this site.`,
      caveat: 'Pin is the EPA / published Hangar X coordinate at Roberts Road.',
      sources: [
        ['EPA / FactoryRegistry — Hangar X', 'https://www.factoryregistry.com/facility/fl/merritt-island/hangar-x-110071370796'],
        ['OSM Nominatim — Roberts Road, Merritt Island', 'https://nominatim.openstreetmap.org/ui/search.html?q=Roberts+Road+Merritt+Island'],
      ],
    }),
    site({
      id: 'florida-gigabay', cluster: 'florida', company: 'spacex', category: 'manufacturing',
      name: 'Florida Gigabay',
      entity: 'SpaceX · Roberts Road / KSC',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [28.54380, -80.66380],
      size: '~380 ft tall · ~815,000 sq ft · 24 work cells',
      detail: `Starship integration hall north of HangarX. In use since
        <b>13 Dec 2026</b>, when Booster 24 rolled in from the Turn Basin. As of
        23 Dec 2026 the booster was receiving Raptor engines ahead of a planned
        January 2027 static fire. A Florida Starfactory is planned on the campus.`,
      caveat: 'Approximate pin just north of the Hangar X coordinate. OSM does not yet publish a Gigabay footprint.',
      sources: [
        ['Spaceflight Now — booster arrives at Gigabay, 14 Dec 2026', 'https://spaceflightnow.com/2026/12/14/spacexs-starship-super-heavy-booster-arrives-in-florida-for-pre-launch-testing/'],
        ['Florida Today — Gigabay proposal, 2025', 'https://www.floridatoday.com/story/tech/science/space/2025/02/18/spacex-starship-gigabay-proposed-for-rocket-cape-canaveral-florida-kennedy-space-center/78972784007/'],
      ],
    }),
    site({
      id: 'slc-37', cluster: 'florida', company: 'spacex', category: 'launch',
      name: 'SLC-37 — Starship launch complex',
      entity: 'SpaceX tenant · Cape Canaveral SFS',
      status: 'construction', pos: 'exact', conf: 'verified',
      latlng: [28.531986, -80.566821],
      size: 'Two planned Starship pads · former Delta IV Heavy complex',
      detail: `SpaceX is rebuilding SLC-37 for Starship. By Sep 2026 the 37A tower
        was stacked; 37B piles were in. Wikipedia: 28°31′55″N 80°34′01″W.`,
      sources: [
        ['Wikipedia — SLC-37', 'https://en.wikipedia.org/wiki/Cape_Canaveral_Space_Launch_Complex_37'],
        ['NASASpaceflight — SLC-37 progress, Sep 2026', 'https://www.nasaspaceflight.com/2026/09/launch-site-facility-progress-east-coast-starship/'],
        ['SpaceX — Sites, SLC-37', 'https://www.spacex.com/sites/'],
      ],
    }),
    site({
      id: 'slc-40', cluster: 'florida', company: 'spacex', category: 'launch',
      name: 'SLC-40',
      entity: 'SpaceX · Cape Canaveral SFS',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [28.56194122, -80.57735736],
      size: 'High-cadence Falcon 9 pad',
      detail: 'Workhorse East Coast Falcon 9 pad. Launch Library lists 400+ launches.',
      sources: [
        ['Launch Library — SLC-40', 'https://ll.thespacedevs.com/2.2.0/pad/80/'],
        ['SpaceX — Sites, SLC-40', 'https://www.spacex.com/sites/'],
      ],
    }),
    site({
      id: 'lz-1-2', cluster: 'florida', company: 'spacex', category: 'launch',
      name: 'Landing Zones 1 & 2',
      entity: 'SpaceX · former LC-13',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [28.48583, -80.54444],
      size: 'LZ-1 retired Aug 2025 · LZ-2 still active',
      detail: `RTLS landing pads for Falcon 9 and Falcon Heavy side boosters.
        Wikipedia: LZ-1 decommissioned 1 Aug 2025; LZ-2 remains in use. Last
        listed dual landing 2 Oct 2026.`,
      sources: [
        ['Wikipedia — Landing Zones 1 and 2', 'https://en.wikipedia.org/wiki/Landing_Zones_1_and_2'],
      ],
    }),
    site({
      id: 'ksc-turn-basin', cluster: 'florida', company: 'spacex', category: 'logistics',
      name: 'KSC Turn Basin',
      entity: 'NASA Kennedy Space Center · SpaceX barge ops',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [28.5828, -80.6428],
      size: 'Saturn / Shuttle barge basin east of the VAB',
      detail: `Booster 24 arrived here by barge from Texas in December 2026 and
        rolled to the Florida Gigabay. Also used for drone-ship and large
        hardware offload via Port Canaveral.`,
      caveat: 'Wikimapia / NASA photo coordinates for the basin. Not a surveyed dock face.',
      sources: [
        ['NASA photo metadata — Turn Basin', 'https://nasa.getarchive.net/media/ksc00pp0190-054069'],
        ['Spaceflight Now — Booster 24 at the Turn Basin', 'https://spaceflightnow.com/2026/12/14/spacexs-starship-super-heavy-booster-arrives-in-florida-for-pre-launch-testing/'],
      ],
    }),
    site({
      id: 'port-canaveral', cluster: 'florida', company: 'spacex', category: 'logistics',
      name: 'Port Canaveral — SpaceX recovery / logistics',
      entity: 'Canaveral Port Authority · SpaceX tenant ops',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [28.4160560, -80.6078268],
      size: 'Drone-ship berths · fairing recovery · East Coast seaport',
      detail: `Primary Florida seaport for Falcon drone ships, fairing recovery and
        Starship barge traffic connecting to the KSC Turn Basin.`,
      caveat: 'Pin is the OSM Port Canaveral centroid, not a specific SpaceX berth.',
      sources: [
        ['OSM Nominatim — Port Canaveral', 'https://nominatim.openstreetmap.org/ui/search.html?q=Port+Canaveral'],
        ['FAA LC-39A Starship EIS — barge / Turn Basin logistics', 'https://www.faa.gov/sites/faa.gov/files/SpaceX-SSH-LC-39A-Final-EIS_Executive-Summary.pdf'],
      ],
    }),
    site({
      id: 'slc-4e', cluster: 'vandenberg', company: 'spacex', category: 'launch',
      name: 'SLC-4E — Vandenberg',
      entity: 'SpaceX · Vandenberg SFB',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [34.63200, -120.61100],
      size: 'Polar / sun-synchronous Falcon 9 pad',
      detail: 'West Coast Falcon 9 pad. LZ-4 sits immediately west at former SLC-4W.',
      sources: [
        ['Launch Library — SLC-4E', 'https://ll.thespacedevs.com/2.2.0/pad/16/'],
        ['SpaceX — Sites, Vandenberg', 'https://www.spacex.com/sites/'],
      ],
    }),
    site({
      id: 'lz-4', cluster: 'vandenberg', company: 'spacex', category: 'launch',
      name: 'Landing Zone 4',
      entity: 'SpaceX · former SLC-4W',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [34.632994, -120.615193],
      size: 'RTLS pad for Vandenberg Falcon 9',
      detail: 'Converted from SLC-4W. Launch Library landing location LZ-4.',
      sources: [
        ['Wikidata — Landing Zone 4', 'https://www.wikidata.org/wiki/Q57316730'],
        ['Launch Library — LZ-4', 'https://ll.thespacedevs.com/2.3.0/config/landing_locations/'],
      ],
    }),
    site({
      id: 'slc-6', cluster: 'vandenberg', company: 'spacex', category: 'launch',
      name: 'SLC-6 — Vandenberg',
      entity: 'SpaceX lease · former Delta IV / Shuttle pad',
      status: 'construction', pos: 'exact', conf: 'verified',
      latlng: [34.5815, -120.6262],
      size: 'Leased 2023 for Falcon 9 / Falcon Heavy',
      detail: `SpaceX is converting SLC-6 for West Coast Falcon Heavy and higher
        cadence. Legacy towers were being demolished in 2026; first launch is
        expected late 2026 or 2027.`,
      sources: [
        ['Wikipedia — SpaceX facilities, SLC-6', 'https://en.wikipedia.org/wiki/SpaceX_facilities'],
        ['Launch Library — SLC-6', 'https://ll.thespacedevs.com/2.2.0/pad/?name=Space%20Launch%20Complex%206'],
      ],
    }),

    // =====================================================================
    // GRANULAR SUB-SITES — sourced from parent records + OSM centroids
    // =====================================================================
    site({
      id: 'port-alpha-quay', cluster: 'starbase_tx', company: 'saronic', category: 'shipyard',
      sub: true, parent: 'port-alpha',
      name: 'Port Alpha — Deepwater Quay & Shiplift Zone',
      entity: 'Saronic Technologies · Port of Brownsville',
      status: 'construction', pos: 'approx', conf: 'verified',
      latlng: [26.0018, -97.2265],
      size: '>2,500 ft deepwater quay · Syncrolift / 67,000-tonne-class shiplift',
      detail: `Phase 1 waterfront of Port Alpha: deepwater quay and shiplift zone on the
        south bank of the Brownsville Ship Channel. Operations targeted 2028.`,
      caveat: 'Approximate pin along the south-bank waterfront locator. Not a surveyed quay alignment.',
      sources: [
        ['Port of Brownsville — groundbreaking, 30 Sep 2026', 'https://www.portofbrownsville.com/saronic-breaks-ground-on-port-alpha-a-new-model-for-american-shipbuilding/'],
        ['Saronic — Port Alpha', 'https://www.saronic.com/portalpha'],
      ],
    }),
    site({
      id: 'port-alpha-halls', cluster: 'starbase_tx', company: 'saronic', category: 'shipyard',
      sub: true, parent: 'port-alpha',
      name: 'Port Alpha — Enclosed Hull / Pemamek Panel Halls',
      entity: 'Saronic Technologies · Port of Brownsville',
      status: 'construction', pos: 'approx', conf: 'verified',
      latlng: [25.9938, -97.2305],
      size: '1.2M sq ft enclosed production · 2.5M sq ft activity area · 8–10 buildings',
      detail: `Enclosed hull halls and Pemamek robotic panel line described in the
        Port Alpha groundbreaking materials. Initial capacity 150,000 gross tons/year.`,
      caveat: 'Approximate pin inland of the quay locator. Individual hall pads are not published.',
      sources: [
        ['Port of Brownsville — groundbreaking, 30 Sep 2026', 'https://www.portofbrownsville.com/saronic-breaks-ground-on-port-alpha-a-new-model-for-american-shipbuilding/'],
        ['Governor Abbott — Port Alpha groundbreaking', 'https://gov.texas.gov/news/post/governor-abbott-breaks-ground-on-saronics-3-billion-port-alpha-shipyard'],
      ],
    }),
    site({
      id: 'port-alpha-expansion', cluster: 'starbase_tx', company: 'saronic', category: 'shipyard',
      sub: true, parent: 'port-alpha',
      name: 'Port Alpha — Future 4,400-Acre Expansion Corridor',
      entity: 'Saronic Technologies · Port of Brownsville option',
      status: 'announced', pos: 'cluster', conf: 'verified', boundary: 'approx',
      latlng: [25.9865, -97.2460],
      size: 'Option to ~4,400 acres beyond the 835-acre Phase 1 lease',
      detail: `Later expansion corridor described with the Port Alpha lease. Capacity
        is described as scalable above 2M gross tons/year and vessels beyond 1,200 ft.`,
      caveat: 'Placeholder. Only the expansion option is published; the corridor is not surveyed.',
      sources: [
        ['Saronic — Port Alpha', 'https://www.saronic.com/portalpha'],
        ['RGV Business Journal — south side of ship channel', 'https://www.rgvbusinessjournal.com/news/10/03/2026/point-isabel-saronic-shipyard-incentive-deal/'],
      ],
    }),
    site({
      id: 'franklin-gulfcraft', cluster: 'franklin', company: 'saronic', category: 'shipyard',
      sub: true, parent: 'saronic-franklin',
      name: 'Franklin — Original Gulf Craft Yard',
      entity: 'Saronic Technologies · former Gulf Craft yard',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [29.819455, -91.543091],
      osm: 'saronic-franklin',
      size: '320 Boro Lane · original yard acquired April 2025',
      detail: `The acquired Gulf Craft industrial yard on the Charenton Canal, mapped
        here on the OSM industrial polygon at the Franklin shipyard.`,
      caveat: 'Pin is the OSM industrial-land centroid, not a surveyed building.',
      sources: [
        ['Louisiana Economic Development — Franklin expansion', 'https://www.opportunitylouisiana.gov/news/saronic-technologies-investing-300-million-to-expand-franklin-shipyard-creating-3200-jobs-in-louisianas-bayou-region'],
        ['OpenStreetMap industrial land at the Franklin yard', 'https://www.openstreetmap.org/way/851522278'],
      ],
    }),
    site({
      id: 'franklin-marauder', cluster: 'franklin', company: 'saronic', category: 'shipyard',
      sub: true, parent: 'saronic-franklin',
      name: 'Franklin — $300M Marauder Production Expansion Hall',
      entity: 'Saronic Technologies',
      status: 'construction', pos: 'approx', conf: 'verified',
      latlng: [29.816618, -91.545957],
      size: '+300,000 sq ft · Marauder line · topping-out Aug 2026',
      detail: `Expansion hall for the 180-ft Marauder. First launch May 2026; up to
        20/year after expansion. Completion targeted early 2027.`,
      caveat: 'Approximate pin on the second OSM industrial polygon at the yard. Hall outline is not separately named in OSM.',
      sources: [
        ['WorkBoat — topping out, Aug 2026', 'https://www.workboat.com/saronic-tops-out-300-million-louisiana-shipyard-expansion'],
        ['Saronic Progress 2026', 'https://www.saronic.com/assets/docs/Saronic-Progress-2026.pdf'],
      ],
    }),
    site({
      id: 'franklin-slips', cluster: 'franklin', company: 'saronic', category: 'shipyard',
      sub: true, parent: 'saronic-franklin',
      name: 'Franklin — Three New Launch Slips on Charenton Canal',
      entity: 'Saronic Technologies',
      status: 'construction', pos: 'approx', conf: 'verified',
      latlng: [29.81855, -91.54185],
      size: 'Three new slips · part of the $300M expansion',
      detail: `LED and WorkBoat describe three new launch slips added with the
        Marauder expansion, opening to the Charenton Drainage and Navigation Canal.`,
      caveat: 'Approximate pin on the canal edge of the yard. Individual slip faces are not surveyed here.',
      sources: [
        ['Louisiana Economic Development — Franklin expansion', 'https://www.opportunitylouisiana.gov/news/saronic-technologies-investing-300-million-to-expand-franklin-shipyard-creating-3200-jobs-in-louisianas-bayou-region'],
        ['WorkBoat — topping out, Aug 2026', 'https://www.workboat.com/saronic-tops-out-300-million-louisiana-shipyard-expansion'],
      ],
    }),
    site({
      id: 'arsenal-b1', cluster: 'arsenal', company: 'anduril', category: 'manufacturing',
      sub: true, parent: 'arsenal-1',
      name: 'Arsenal-1 — Building 1 (YFQ-44A Fury & ALTIUS 600)',
      entity: 'Anduril Industries',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [39.780294, -82.925100],
      osm: 'arsenal-1',
      size: '775,000 sq ft · Fury line rated up to 150 aircraft/year',
      detail: `Building 1 is producing the USAF CCA YFQ-44A / FQ-44A Fury. First
        Ohio-built aircraft rolled out 27 Jul 2026. ALTIUS 600 production is being added.`,
      caveat: 'OSM maps several Arsenal-1 warehouses without official building numbers. This pin sits on the warehouse nearest the published 4641 Elizabeth Ave coordinate.',
      sources: [
        ['JobsOhio — first Ohio-built Fury, 27 Jul 2026', 'https://www.jobsohio.com/newsroom/news-press/first-ohio-built-fury-rolls-off-andurils-arsenal-1-production-line'],
        ['OpenStreetMap warehouse near 4641 Elizabeth Ave', 'https://www.openstreetmap.org/way/1422161527'],
      ],
    }),
    site({
      id: 'arsenal-b2', cluster: 'arsenal', company: 'anduril', category: 'manufacturing',
      sub: true, parent: 'arsenal-1',
      name: 'Arsenal-1 — Building 2 (under construction)',
      entity: 'Anduril Industries',
      status: 'construction', pos: 'approx', conf: 'verified',
      latlng: [39.779927, -82.931973],
      size: '924,000+ sq ft · still being fitted out in 2026',
      detail: `Building 2 is the next large hall on the Arsenal-1 campus. Full campus
        target remains ~12 buildings / 5M sq ft.`,
      caveat: 'Approximate. OSM warehouse outlines are real; the Building 2 label is assigned from published size reporting, not an OSM name tag.',
      sources: [
        ['WOSU — Arsenal-1 first Fury', 'https://www.wosu.org/2026-07-27/anduril-celebrates-first-military-drone-to-come-off-the-production-line-in-pickaway-county'],
        ['OpenStreetMap Arsenal-1 warehouse', 'https://www.openstreetmap.org/way/1124721815'],
      ],
    }),
    site({
      id: 'arsenal-rickenbacker', cluster: 'arsenal', company: 'anduril', category: 'launch',
      sub: true, parent: 'arsenal-1',
      name: 'Arsenal-1 — Rickenbacker Runway Test Access',
      entity: 'Anduril Industries · Rickenbacker International Airport',
      status: 'operating', pos: 'approx', conf: 'verified',
      latlng: [39.8130, -82.9280],
      size: 'Campus sits south of Rickenbacker International Airport',
      detail: `Arsenal-1 is sited immediately south of Rickenbacker, giving the
        factory runway access for aircraft test and delivery.`,
      caveat: 'Approximate pin toward the Rickenbacker airfield north of the factory. Not a surveyed taxiway connection.',
      sources: [
        ['JobsOhio — first Ohio-built Fury, 27 Jul 2026', 'https://www.jobsohio.com/newsroom/news-press/first-ohio-built-fury-rolls-off-andurils-arsenal-1-production-line'],
      ],
    }),
    site({
      id: 'mcgregor-raptor-v', cluster: 'mcgregor', company: 'spacex', category: 'launch',
      sub: true, parent: 'spacex-mcgregor',
      name: 'McGregor — Raptor Vertical Test Stand',
      entity: 'SpaceX',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [31.406719, -97.463055],
      osm: 'spacex-mcgregor__926002314',
      size: 'OSM-mapped Raptor vertical stand',
      detail: 'Vertical Raptor acceptance-test stand on the McGregor campus, from OpenStreetMap geometry.',
      sources: [
        ['OpenStreetMap — Raptor vertical test stand', 'https://www.openstreetmap.org/way/926002314'],
        ['SpaceX — Sites, McGregor', 'https://www.spacex.com/sites/'],
      ],
    }),
    site({
      id: 'mcgregor-raptor-h', cluster: 'mcgregor', company: 'spacex', category: 'launch',
      sub: true, parent: 'spacex-mcgregor',
      name: 'McGregor — Raptor Horizontal Stands',
      entity: 'SpaceX',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [31.407809, -97.463035],
      osm: 'spacex-mcgregor__926002320',
      size: 'OSM-mapped Raptor horizontal stand',
      detail: 'Horizontal Raptor test stand immediately north of the vertical stand.',
      sources: [
        ['OpenStreetMap — Raptor horizontal test stand', 'https://www.openstreetmap.org/way/926002320'],
        ['Wikipedia — SpaceX facilities', 'https://en.wikipedia.org/wiki/SpaceX_facilities'],
      ],
    }),
    site({
      id: 'mcgregor-falcon', cluster: 'mcgregor', company: 'spacex', category: 'launch',
      sub: true, parent: 'spacex-mcgregor',
      name: 'McGregor — Falcon Stage Static-Fire Stand',
      entity: 'SpaceX',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [31.398612, -97.463479],
      osm: 'spacex-mcgregor__925966263',
      size: 'OSM-mapped Falcon 9 first-stage stand',
      detail: 'Falcon first-stage static-fire stand. McGregor is a test site, not an orbital launch site.',
      sources: [
        ['OpenStreetMap — Falcon 9 first stage test stand', 'https://www.openstreetmap.org/way/925966263'],
        ['SpaceX — Sites, McGregor', 'https://www.spacex.com/sites/'],
      ],
    }),
    site({
      id: 'mcgregor-merlin', cluster: 'mcgregor', company: 'spacex', category: 'launch',
      sub: true, parent: 'spacex-mcgregor',
      name: 'McGregor — Merlin / Dragon Test Area',
      entity: 'SpaceX',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [31.392142, -97.456343],
      osm: 'spacex-mcgregor__233583231',
      size: 'Merlin Engine Dual Test Stand · Super Draco nearby',
      detail: `Merlin dual test stand on the south campus. Super Draco testing is
        mapped separately at OSM way/925915307.`,
      sources: [
        ['OpenStreetMap — Merlin Engine Dual Test Stand', 'https://www.openstreetmap.org/way/233583231'],
        ['Wikipedia — SpaceX facilities', 'https://en.wikipedia.org/wiki/SpaceX_facilities'],
      ],
    }),
    site({
      id: 'fremont-assembly', cluster: 'fremont', company: 'tesla', category: 'manufacturing',
      sub: true, parent: 'tesla-fremont',
      name: 'Fremont — Main Vehicle Assembly (Model 3/Y)',
      entity: 'Tesla, Inc.',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [37.494709, -121.943898],
      osm: 'tesla-fremont__38080585',
      size: 'Body / general assembly hall inside the Fremont factory',
      detail: 'OSM names this hall Tesla Fremont Factory Body/General Assembly. Model 3 and Model Y continue here.',
      sources: [
        ['OpenStreetMap — Body/General Assembly', 'https://www.openstreetmap.org/way/38080585'],
        ['Wikipedia — Tesla Fremont Factory', 'https://en.wikipedia.org/wiki/Tesla_Fremont_Factory'],
      ],
    }),
    site({
      id: 'fremont-optimus', cluster: 'fremont', company: 'tesla', category: 'manufacturing',
      sub: true, parent: 'tesla-fremont',
      name: 'Fremont — Optimus Robot Line',
      entity: 'Tesla, Inc.',
      status: 'construction', pos: 'approx', conf: 'verified',
      latlng: [37.492690, -121.941508],
      size: 'Converted former Model S/X hall · 1M/year rated capacity, still ramping',
      detail: `Model S and Model X lines ended May 2026; the floor was torn out and
        converted toward Tesla’s first high-volume Optimus line.`,
      caveat: 'Approximate pin on the factory campus. The converted hall is not separately named in OSM.',
      sources: [
        ['InsideEVs — last Model S/X, May 2026', 'https://insideevs.com/news/tesla//news/tesla//news/tesla//news//news/795519/tesla-model-s-x-production/'],
        ['Wikipedia — Tesla Fremont Factory', 'https://en.wikipedia.org/wiki/Tesla_Fremont_Factory'],
      ],
    }),
    site({
      id: 'fremont-battery', cluster: 'fremont', company: 'tesla', category: 'energy',
      sub: true, parent: 'tesla-fremont',
      name: 'Fremont Battery Factory — Kato Road cells',
      entity: 'Tesla, Inc.',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [37.469119, -121.927561],
      osm: 'tesla-kato',
      size: '47700 Kato Road · OSM “Tesla R&D (Cell manufacturing)”',
      detail: 'Fremont battery / cell manufacturing building mapped by OSM at Kato Road.',
      sources: [
        ['EPA TRI — Tesla, 47700 Kato Road', 'https://data.epa.gov/efservice/tri_facility/tri_facility_id/9453WSLYND477KA/HTML'],
        ['OpenStreetMap — Tesla R&D (Cell manufacturing)', 'https://www.openstreetmap.org/way/267915993'],
      ],
    }),
    site({
      id: 'kato-4680', cluster: 'fremont', company: 'tesla', category: 'energy',
      sub: true, parent: 'tesla-kato',
      name: 'Kato Road — 4680 Pilot',
      entity: 'Tesla, Inc.',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [37.469336, -121.926580],
      osm: 'tesla-kato__267915992',
      size: 'Adjacent Kato Road R&D / cell building',
      detail: 'OSM maps a second Kato Road hall as Tesla R&D beside the cell-manufacturing building. Treated here as the 4680 / cell pilot campus.',
      caveat: 'OSM names the building Tesla R&D; the 4680 pilot label follows Tesla’s published Kato Road cell work, not an OSM name tag.',
      sources: [
        ['OpenStreetMap — Tesla R&D, Kato Road', 'https://www.openstreetmap.org/way/267915992'],
        ['EPA TRI — Tesla, 47700 Kato Road', 'https://data.epa.gov/efservice/tri_facility/tri_facility_id/9453WSLYND477KA/HTML'],
      ],
    }),
    site({
      id: 'nevada-main', cluster: 'nevada', company: 'tesla', category: 'energy',
      sub: true, parent: 'tesla-nevada',
      name: 'Gigafactory Nevada — Cells & Powertrains',
      entity: 'Tesla, Inc. · Panasonic cells on site',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [39.538528, -119.439927],
      osm: 'tesla-nevada',
      size: 'OSM Tesla Gigafactory 1 main building',
      detail: 'Main Giga Nevada hall for cells, drive units and energy products.',
      sources: [
        ['Wikipedia — Gigafactory Nevada', 'https://en.wikipedia.org/wiki/Gigafactory_Nevada'],
        ['OpenStreetMap — Tesla Gigafactory 1', 'https://www.openstreetmap.org/way/422015619'],
      ],
    }),
    site({
      id: 'nevada-semi', cluster: 'nevada', company: 'tesla', category: 'manufacturing',
      sub: true, parent: 'tesla-semi',
      name: 'Gigafactory Nevada — Dedicated Semi Factory',
      entity: 'Tesla, Inc.',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [39.546255, -119.445317],
      osm: 'tesla-semi',
      size: '~1.7M sq ft · 50,000 trucks/year design capacity',
      detail: 'First high-volume Semi rolled off 29 Apr 2026 at the TRIC / Storey County plant.',
      caveat: 'A separate second Semi factory in Reno was not confirmed in the sources used for this map.',
      sources: [
        ['Electrek — first high-volume Semi, 29 Apr 2026', 'https://electrek.co/2026/04/29/tesla-semi-first-truck-high-volume-production-line/'],
        ['OpenStreetMap — Tesla Semi Factory', 'https://www.openstreetmap.org/way/1494498034'],
      ],
    }),
    site({
      id: 'rl-lb-hq', cluster: 'socal', company: 'rocketlab', category: 'hq',
      sub: true, parent: 'rl-hq',
      name: 'Long Beach — Global HQ & Spacecraft Production',
      entity: 'Rocket Lab Corporation',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [33.830722, -118.148969],
      osm: 'rl-hq',
      size: 'OSM Rocket Lab USA building',
      detail: 'Global headquarters and spacecraft production complex in Long Beach.',
      sources: [
        ['Rocket Lab — contact / HQ address', 'https://rocketlabcorp.com/contact/'],
        ['OpenStreetMap — Rocket Lab USA', 'https://www.openstreetmap.org/way/717841194'],
      ],
    }),
    site({
      id: 'rl-lb-engines', cluster: 'socal', company: 'rocketlab', category: 'manufacturing',
      sub: true, parent: 'rl-hq',
      name: 'Long Beach — Engine Development Complex',
      entity: 'Rocket Lab Corporation',
      status: 'operating', pos: 'exact', conf: 'verified',
      latlng: [33.829016, -118.142100],
      osm: 'rl-hq__441479899',
      size: 'Archimedes & Rutherford 3D-printed engines',
      detail: 'Long Beach engine development and industrial buildings mapped by OSM near McGowen Street.',
      sources: [
        ['Rocket Lab — contact / HQ address', 'https://rocketlabcorp.com/contact/'],
        ['OpenStreetMap — Rocket Lab Long Beach industrial building', 'https://www.openstreetmap.org/way/441479899'],
      ],
    }),
  ];

  window.APPROX_BOUNDARIES.features.push(
    {
      type: 'Feature',
      properties: {
        id: 'port-alpha',
        label: 'Approximate boundary — Saronic Port Alpha locator, south bank of the Brownsville Ship Channel',
        cluster: 'starbase_tx',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-97.255, 26.008],
          [-97.200, 26.012],
          [-97.198, 25.982],
          [-97.252, 25.978],
          [-97.255, 26.008],
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'arsenal-1',
        label: 'Approximate boundary — Anduril Arsenal-1 500-acre locator',
        cluster: 'arsenal',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-82.940, 39.772],
          [-82.910, 39.772],
          [-82.910, 39.790],
          [-82.940, 39.790],
          [-82.940, 39.772],
        ]],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'crystal-sun',
        label: 'Approximate boundary — Project Crystal Sun locator west of FM 1994 / FM 762',
        cluster: 'crystal_sun',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [[
          [-95.760, 29.445],
          [-95.710, 29.445],
          [-95.710, 29.415],
          [-95.760, 29.415],
          [-95.760, 29.445],
        ]],
      },
    }
  );
})();
