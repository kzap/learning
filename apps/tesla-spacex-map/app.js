/* ------------------------------------------------------------------------
   Leaflet app: unified US & Canada space, data-center and hard-tech map.
   Data in data.js, corridor.js, expansion.js, specs.js, data/*.js, osm*.js.
   ------------------------------------------------------------------------ */

(function () {
  'use strict';

  var CLUSTERS = window.CLUSTERS;
  var STATUS = window.STATUS;
  var COMPANIES = window.COMPANIES;
  var CATEGORIES = window.CATEGORIES;
  var COMPANY_COLORS = window.COMPANY_COLORS || {};
  var HEADLINE = window.HEADLINE_SITES || {};
  var SITE_OSM = window.SITE_OSM || {};
  var SITE_SPECS = window.SITE_SPECS || {};
  var INDUSTRIES = window.INDUSTRIES || {};
  var PHASES = window.PHASES || {};
  var INDUSTRY_BY_COMPANY = window.INDUSTRY_BY_COMPANY || {};
  var PHASE_BY_STATUS = window.PHASE_BY_STATUS || {};

  (window.CORRIDOR_SITES || []).forEach(function (s) {
    window.SITES.push(s);
  });
  (window.EXPANSION_SITES || []).forEach(function (s) {
    window.SITES.push(s);
  });
  (window.SPACE_SITES || []).forEach(function (s) {
    window.SITES.push(s);
  });
  (window.DATACENTER_US_SITES || []).forEach(function (s) {
    window.SITES.push(s);
  });
  (window.DATACENTER_CA_SITES || []).forEach(function (s) {
    window.SITES.push(s);
  });

  function inferCountry(s) {
    if (s.country) return s.country;
    if (s.id === 'rl-toronto') return 'canada';
    if (s.intl) return 'global';
    return 'us';
  }

  function inferRegion(s) {
    if (s.region) return s.region;
    var addr = (s.specs && s.specs.address) || s.size || s.name || '';
    return addr;
  }

  window.SITES.forEach(function (s) {
    var meta = (window.SITE_META || {})[s.id] || {};
    if (!s.company) s.company = meta.company || 'other';
    if (!s.category) s.category = meta.category || 'logistics';
    if (!s.osm && SITE_OSM[s.id]) s.osm = SITE_OSM[s.id];
    if (s.sub == null) {
      var dense = s.cluster === 'giga' || s.cluster === 'bastrop' ||
        s.cluster === 'starbase_tx' || s.cluster === 'starbase_la' ||
        s.cluster === 'terafab';
      s.sub = !!(dense && !HEADLINE[s.id] && !s.context);
    }
    if (!s.industry) s.industry = INDUSTRY_BY_COMPANY[s.company] || 'ev';
    if (!s.phase) s.phase = PHASE_BY_STATUS[s.status] || 'existing';
    s.country = inferCountry(s);
    if (s.country === 'canada' || s.country === 'global') s.intl = true;
    if (!s.operator) {
      s.operator = (COMPANIES[s.company] && COMPANIES[s.company].label) || s.entity || s.company;
    }
    var specs = SITE_SPECS[s.id] || s.specs || {};
    s.specs = {
      address: specs.address || s.city || s.size || '',
      size: specs.size || s.land || s.size || '',
      investment: specs.investment || s.investment || '',
      workforce: specs.workforce || s.workforce || '',
      products: specs.products || s.tenants || s.programs || '',
      operator: specs.operator || s.operator || '',
      industry: specs.industry || ((INDUSTRIES[s.industry] && INDUSTRIES[s.industry].label) || s.industry),
      phase: specs.phase || ((PHASES[s.phase] && PHASES[s.phase].label) || s.phase),
      location: specs.location || [s.city, s.region, (CLUSTERS[s.cluster] && CLUSTERS[s.cluster].name) || '', s.country === 'canada' ? 'Canada' : (s.country === 'global' ? 'Overseas' : 'United States')].filter(Boolean).join(', '),
      power: specs.power || s.power || '',
      land: specs.land || s.land || specs.size || s.size || '',
      tenants: specs.tenants || s.tenants || specs.products || '',
      grid: specs.grid || s.grid || '',
    };
    if (!s.city && s.specs.address) s.city = s.specs.address;
    s.region = inferRegion(s);
  });
  var SITES = window.SITES;

  var imagery = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    { maxZoom: 19, attribution: 'Imagery &copy; Esri, Maxar, Earthstar Geographics' }
  );

  var streets = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  });

  var labels = L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
    { maxZoom: 19, opacity: 0.9 }
  );

  var map = L.map('map', {
    center: [39.5, -98.3],
    zoom: 4,
    layers: [imagery, labels],
    zoomControl: true,
  });

  L.control.scale({ imperial: true, metric: true }).addTo(map);

  function parcelPopup(p) {
    var acres = p._acres ? Number(p._acres).toLocaleString(
      undefined, { maximumFractionDigits: 2 }) + ' ac' : 'unknown';
    var h = '<div class="pop"><h3>Parcel ' + esc(p.PROP_ID) + '</h3>';
    h += '<div class="ent">' + (p._county === 'travis' ? 'Travis' : 'Bastrop') +
         ' County Appraisal District</div>';

    h += '<div class="tags">';
    if (p._tier === 'site') {
      h += '<span class="stat" style="background:#3d7fd6">under known site</span>';
    } else {
      h += '<span class="stat" style="background:#8a8f98">nearby &mdash; owner unknown</span>';
    }
    h += '</div>';

    h += '<div class="sz">' + acres + '</div>';
    h += '<div class="body">';
    if (p._tier === 'site') h += 'Intersects: <b>' + esc(p._site) + '</b><br>';
    if (p._geo_acres) h += 'Measured from geometry: ' + p._geo_acres + ' ac<br>';
    if (p._cad_acres) h += 'CAD <code>CALC_ACRE</code>: ' + p._cad_acres + ' ac<br>';
    else if (p._county === 'travis') h += '<i>Travis CAD publishes no acreage field.</i><br>';
    if (p.ABST_NAME) h += 'Survey: ' + esc(p.ABST_NAME) + '<br>';
    if (p.SUB_NAME) h += 'Subdivision: ' + esc(p.SUB_NAME) + '<br>';
    if (p.DEED) h += 'Deed ref: ' + esc(p.DEED) + '<br>';
    h += '</div>';

    h += '<div class="cav"><b>Ownership is not in this data.</b> These services ' +
         'publish no owner field, so this parcel was selected by location only. ' +
         'Do not read it as a Musk holding without checking the county record.</div>';

    h += '<div class="src"><div><a href="' + esc(p._cad_url) +
         '" target="_blank" rel="noopener">Look up owner at the CAD &rarr;</a></div></div>';
    return h + '</div>';
  }

  function parcelLayer(tier, style) {
    return L.geoJSON(window.PARCELS, {
      filter: function (f) { return f.properties._tier === tier; },
      style: style,
      onEachFeature: function (f, l) {
        l.bindPopup(parcelPopup(f.properties), {
          maxWidth: 350,
          minWidth: 320,
          autoPanPadding: [24, 24],
        });
        l.on('mouseover', function () { l.setStyle({ weight: 3, fillOpacity: 0.35 }); });
        l.on('mouseout', function () { l.setStyle(style); });
      },
    });
  }

  var SITE_PARCEL_STYLE = {
    color: '#2ecc71', weight: 2, opacity: 0.95,
    fillColor: '#2ecc71', fillOpacity: 0.14,
  };
  var CTX_PARCEL_STYLE = {
    color: '#8a8f98', weight: 1, opacity: 0.5,
    fillColor: '#8a8f98', fillOpacity: 0.06, dashArray: '3,4',
  };

  var siteParcels = parcelLayer('site', SITE_PARCEL_STYLE).addTo(map);
  var ctxParcels = parcelLayer('context', CTX_PARCEL_STYLE);

  function footprintStyle(f) {
    var isLine = f.geometry.type === 'LineString';
    return {
      color: isLine ? '#ffd479' : '#4c9ffe',
      weight: isLine ? 3 : 2,
      opacity: 0.95,
      fill: !isLine,
      fillColor: '#4c9ffe',
      fillOpacity: 0.16,
    };
  }

  function bindFootprintPopup(f, layer) {
    var p = f.properties;
    var html =
      '<div class="pop"><h3>' + esc(p.label) + '</h3>' +
      '<div class="ent">OpenStreetMap ' + esc(p.osm_id) + ' &middot; real geometry, not estimated</div>';
    if (p.note) {
      html += '<div class="cav"><b>Mapper\u2019s note:</b> ' + esc(p.note) + '</div>';
    }
    html +=
      '<div class="src"><div><a href="https://www.openstreetmap.org/' +
      esc(p.osm_id) + '" target="_blank" rel="noopener">View on OpenStreetMap &rarr;</a></div></div></div>';
    layer.bindPopup(html);
  }

  var footprintLayer = L.geoJSON(window.OSM_FOOTPRINTS, {
    style: footprintStyle,
    onEachFeature: bindFootprintPopup,
  }).addTo(map);

  var corridorLayer = L.geoJSON(window.OSM_CORRIDOR, {
    style: footprintStyle,
    onEachFeature: bindFootprintPopup,
  }).addTo(map);

  var expansionLayer = L.geoJSON(window.OSM_EXPANSION || { type: 'FeatureCollection', features: [] }, {
    style: footprintStyle,
    onEachFeature: bindFootprintPopup,
  }).addTo(map);

  var industryLayer = L.geoJSON(window.OSM_INDUSTRY || { type: 'FeatureCollection', features: [] }, {
    style: footprintStyle,
    onEachFeature: bindFootprintPopup,
  }).addTo(map);

  var byKey = {};
  var bySite = {};
  function indexFootprints(layerGroup) {
    layerGroup.eachLayer(function (l) {
      var p = l.feature && l.feature.properties;
      if (!p) return;
      if (p.key) byKey[p.key] = l;
      if (p.site) {
        if (!bySite[p.site]) bySite[p.site] = [];
        bySite[p.site].push(l);
      }
    });
  }
  indexFootprints(footprintLayer);
  indexFootprints(corridorLayer);
  indexFootprints(expansionLayer);
  indexFootprints(industryLayer);

  function layersForSite(site) {
    var keys = site.osm ? [].concat(site.osm) : [];
    var found = [];
    keys.forEach(function (k) {
      if (byKey[k]) found.push(byKey[k]);
    });
    var alias = SITE_OSM[site.id] || site.id;
    (bySite[alias] || []).forEach(function (l) {
      if (found.indexOf(l) === -1) found.push(l);
    });
    (bySite[site.id] || []).forEach(function (l) {
      if (found.indexOf(l) === -1) found.push(l);
    });
    return found;
  }

  function highlightSite(site, on) {
    layersForSite(site).forEach(function (l) {
      if (on) l.setStyle({ weight: 4, opacity: 1, fillOpacity: 0.3, color: '#ffd479' });
      else resetFootprint(l);
    });
  }

  function resetFootprint(l) {
    var k = l.feature && l.feature.properties && l.feature.properties.key;
    var inCorridor = (window.OSM_CORRIDOR.features || []).some(function (f) {
      return f.properties.key === k;
    });
    var inExpansion = (window.OSM_EXPANSION && window.OSM_EXPANSION.features || []).some(function (f) {
      return f.properties.key === k || f.properties.osm_id === (l.feature.properties.osm_id);
    });
    var inIndustry = (window.OSM_INDUSTRY && window.OSM_INDUSTRY.features || []).some(function (f) {
      return f.properties.key === k || f.properties.osm_id === (l.feature.properties.osm_id);
    });
    if (inCorridor) corridorLayer.resetStyle(l);
    else if (inExpansion) expansionLayer.resetStyle(l);
    else if (inIndustry) industryLayer.resetStyle(l);
    else footprintLayer.resetStyle(l);
  }

  var industryBoundsLayer = L.geoJSON(window.INDUSTRY_BOUNDARIES || { type: 'FeatureCollection', features: [] }, {
    style: {
      color: '#f0b232',
      weight: 2,
      opacity: 0.95,
      fillColor: '#f0b232',
      fillOpacity: 0.08,
      dashArray: '8,6',
    },
    onEachFeature: function (f, layer) {
      layer.bindPopup(
        '<div class="pop"><h3>' + esc(f.properties.label) + '</h3>' +
        '<div class="cav"><b>Approximate campus / land boundary.</b> This dashed outline is a ' +
        'locator for education, not a surveyed parcel or official site plan.</div></div>'
      );
    },
  }).addTo(map);

  var approxLayer = L.geoJSON(window.APPROX_BOUNDARIES, {
    style: {
      color: '#f0b232',
      weight: 2,
      opacity: 0.95,
      fillColor: '#f0b232',
      fillOpacity: 0.08,
      dashArray: '8,6',
    },
    onEachFeature: function (f, layer) {
      layer.bindPopup(
        '<div class="pop"><h3>' + esc(f.properties.label) + '</h3>' +
        '<div class="cav"><b>Approximate boundary.</b> This dashed outline is a ' +
        'locator for education, not a surveyed parcel or official site plan.</div></div>'
      );
    },
  }).addTo(map);

  var A = CLUSTERS.giga.center;
  var B = CLUSTERS.bastrop.center;

  var link = L.polyline([A, B], {
    color: '#ffd479',
    weight: 1.5,
    opacity: 0.7,
    dashArray: '7,7',
  }).addTo(map);

  var km = (L.latLng(A).distanceTo(L.latLng(B)) / 1000);
  var mi = km * 0.621371;
  var distMarker = L.marker([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], {
    interactive: false,
    icon: L.divIcon({
      className: '',
      html: '<div class="dist">' + km.toFixed(1) + ' km / ' + mi.toFixed(1) + ' mi</div>',
      iconSize: [130, 16],
      iconAnchor: [65, 8],
    }),
  }).addTo(map);
  link.bindPopup(
    '<div class="pop"><h3>Giga Texas &rarr; Bastrop cluster</h3>' +
    '<div class="ent">Straight-line distance</div><div class="body"><b>' +
    km.toFixed(1) + ' km (' + mi.toFixed(1) + ' mi)</b>.<br><br>' +
    'Note Wikipedia gives this distance as both 13 mi and 25 mi in different ' +
    'articles. The measured straight line supports the 13 mi figure; 25 mi is ' +
    'closer to the driving distance.</div></div>'
  );

  var hubLayer = L.layerGroup().addTo(map);
  (window.HUBS || []).forEach(function (hub) {
    var m = L.marker(hub.latlng, {
      icon: L.divIcon({
        className: '',
        html: '<div class="hub">' + esc(hub.name) + '</div>',
        iconSize: [132, 26],
        iconAnchor: [66, 28],
      }),
      title: hub.name,
      riseOnHover: true,
    });
    m.on('click', function () { goto(hub.jump, true); });
    hubLayer.addLayer(m);
  });

  var markerLayer = (typeof L.markerClusterGroup === 'function')
    ? L.markerClusterGroup({
        showCoverageOnHover: false,
        maxClusterRadius: 46,
        disableClusteringAtZoom: 11,
        spiderfyOnMaxZoom: true,
        chunkedLoading: true,
      }).addTo(map)
    : L.layerGroup().addTo(map);
  var markers = {};
  var activeSiteId = null;
  var activeHub = null;
  var visibleOrder = [];
  var activeIndustry = 'all';
  var activePhase = 'all';
  var activeCompanyPill = 'all';

  function radiusFor(site) {
    if (site.context) return 6;
    return site.pos === 'exact' ? 9 : 8;
  }

  function buildMarker(site) {
    var industry = INDUSTRIES[site.industry] || {};
    var color = industry.color || (STATUS[site.status] && STATUS[site.status].color) || '#8a8f98';
    var r = radiusFor(site);
    var ring = COMPANY_COLORS[site.company] || industry.color || '#ffffff';
    var cls = 'mk ' + site.pos + ' phase-' + (site.phase || 'existing');

    var icon = L.divIcon({
      className: '',
      html:
        '<div class="' + cls + '" data-id="' + esc(site.id) + '" style="width:' + r * 2 + 'px;height:' + r * 2 +
        'px;background:' + color + ';--ring:' + ring + ';"></div>',
      iconSize: [r * 2, r * 2],
      iconAnchor: [r, r],
    });

    var m = L.marker(site.latlng, { icon: icon, title: site.name, riseOnHover: true });
    m.bindPopup(popupHtml(site), {
      maxWidth: 350,
      minWidth: 280,
      autoPanPadding: [28, 28],
      autoPanPaddingTopLeft: [28, 28],
      autoPanPaddingBottomRight: [28, 56],
    });

    m.on('mouseover', function () { highlightSite(site, true); });
    m.on('mouseout', function () { highlightSite(site, false); });
    m.on('click', function () { openDossier(site.id, false); });
    m.on('popupopen', function () {
      var btn = document.querySelector('.leaflet-popup .more');
      if (btn) btn.addEventListener('click', function () { openDossier(site.id, false); });
    });

    if (!site.context) {
      m.bindTooltip(site.name, {
        permanent: true,
        direction: 'right',
        offset: [r + 3, 0],
        className: 'lbl ' + (site.sub ? 'sub' : 'primary'),
        opacity: 1,
      });
    }
    return m;
  }

  function popupHtml(s) {
    var st = STATUS[s.status] || { label: s.status || 'Unknown', color: '#8a8f98' };
    var h = '<div class="pop"><h3>' + esc(s.name) + '</h3>';
    h += '<div class="ent">' + esc(s.entity) + '</div>';

    h += '<div class="tags">';
    h += '<span class="stat" style="background:' + st.color + '">' + st.label + '</span>';
    if (s.industry && INDUSTRIES[s.industry]) {
      h += '<span class="pill co">' + esc(INDUSTRIES[s.industry].short) + '</span>';
    }
    if (s.company && COMPANIES[s.company]) {
      h += '<span class="pill co">' + esc(COMPANIES[s.company].label) + '</span>';
    } else if (s.operator) {
      h += '<span class="pill co">' + esc(s.operator) + '</span>';
    }
    if (s.category && CATEGORIES[s.category]) {
      h += '<span class="pill cat">' + esc(CATEGORIES[s.category].label) + '</span>';
    }
    if (s.conf === 'conflict') h += '<span class="pill conflict">sources conflict</span>';
    if (s.conf === 'thin') h += '<span class="pill thin">thin sourcing</span>';
    if (s.conf === 'unverified') h += '<span class="pill unverified">unverified</span>';
    if (s.pos === 'cluster') h += '<span class="pill ph">placeholder position</span>';
    if (s.boundary === 'approx') {
      h += '<span class="pill approx">approximate boundary</span>';
    } else if (s.pos === 'approx') {
      h += '<span class="pill approx">approximate</span>';
    }
    h += '</div>';

    if (s.size) h += '<div class="sz">' + esc(s.size) + '</div>';
    if (s.detail) h += '<div class="body">' + s.detail + '</div>';
    h += '<button type="button" class="more">Open full site dossier &rarr;</button>';
    h += '</div>';
    return h;
  }

  var legend = document.getElementById('legend-status');
  Object.keys(STATUS).forEach(function (k) {
    var d = document.createElement('div');
    d.className = 'row';
    d.innerHTML =
      '<span class="swatch" style="background:' + STATUS[k].color +
      ';border-color:#fff"></span><span>' + STATUS[k].label + '</span>';
    legend.appendChild(d);
  });
  var industryLegend = document.getElementById('legend-industry');
  if (industryLegend) {
    Object.keys(INDUSTRIES).forEach(function (k) {
      var d = document.createElement('div');
      d.className = 'row';
      d.innerHTML =
        '<span class="swatch" style="background:' + INDUSTRIES[k].color +
        ';border-color:#fff"></span><span>' + INDUSTRIES[k].label + '</span>';
      industryLegend.appendChild(d);
    });
  }

  function selectedValues(attr) {
    return Array.prototype.map.call(
      document.querySelectorAll('input[' + attr + ']:checked'),
      function (el) { return el.value; }
    );
  }

  var listEl = document.getElementById('site-list');
  var countEl = document.getElementById('count');
  var searchEl = document.getElementById('site-search');
  var hubSummaryEl = document.getElementById('hub-summary');

  function searchBlob(s) {
    return [
      s.name, s.entity, s.size, s.company, s.category, s.cluster, s.operator,
      s.city, s.region, s.country, s.power, s.land, s.tenants, s.grid, s.industry, s.phase,
      (CLUSTERS[s.cluster] && CLUSTERS[s.cluster].name) || '',
      (COMPANIES[s.company] && COMPANIES[s.company].label) || '',
      (INDUSTRIES[s.industry] && INDUSTRIES[s.industry].label) || '',
      s.specs && s.specs.products, s.specs && s.specs.address, s.specs && s.specs.power,
      s.specs && s.specs.land, s.specs && s.specs.tenants, s.specs && s.specs.grid,
      s.detail,
    ].join(' ').toLowerCase();
  }

  function countryFilterValue() {
    var el = document.getElementById('country-filter');
    return (el && el.value) || 'all';
  }

  function operatorFilterValue() {
    var el = document.getElementById('operator-filter');
    return (el && el.value) || 'all';
  }

  function siteVisible(s) {
    var showCtx = document.getElementById('f-context').checked;
    var showPh = document.getElementById('f-placeholder').checked;
    var showThin = document.getElementById('f-thin').checked;
    var showIntl = document.getElementById('f-intl').checked;
    var companies = selectedValues('data-company');
    var categories = selectedValues('data-category');
    var q = (searchEl && searchEl.value || '').trim().toLowerCase();
    var country = countryFilterValue();
    var operator = operatorFilterValue();
    if (s.context && !showCtx) return false;
    if (s.pos === 'cluster' && !showPh) return false;
    if ((s.conf === 'thin' || s.conf === 'unverified') && !showThin) return false;
    if (country === 'us' && s.country !== 'us') return false;
    if (country === 'canada' && s.country !== 'canada') return false;
    if (country === 'global' && s.country !== 'global') return false;
    if (country === 'all' && s.country === 'global' && !showIntl) return false;
    if (activeIndustry !== 'all' && s.industry !== activeIndustry) return false;
    if (activePhase !== 'all' && s.phase !== activePhase) return false;
    if (operator !== 'all' && s.operator !== operator) return false;
    if (activeCompanyPill !== 'all' && s.company !== activeCompanyPill) return false;
    if (document.querySelector('input[data-company][value="' + s.company + '"]') &&
        companies.indexOf(s.company) === -1) return false;
    if (categories.indexOf(s.category) === -1) return false;
    if (q && searchBlob(s).indexOf(q) === -1) return false;
    return true;
  }

  function companyOrder() {
    var base = ['tesla', 'spacex', 'joint', 'anduril', 'rocketlab', 'saronic', 'nasa', 'other'];
    var extra = [];
    SITES.forEach(function (s) {
      if (s.company && base.indexOf(s.company) === -1 && extra.indexOf(s.company) === -1) extra.push(s.company);
    });
    extra.sort();
    return base.concat(extra);
  }

  function fillOperatorFilter() {
    var sel = document.getElementById('operator-filter');
    if (!sel) return;
    var current = sel.value || 'all';
    var ops = [];
    SITES.forEach(function (s) {
      if (s.operator && ops.indexOf(s.operator) === -1) ops.push(s.operator);
    });
    ops.sort(function (a, b) { return a.localeCompare(b); });
    sel.innerHTML = '<option value="all">All operators</option>';
    ops.forEach(function (op) {
      var o = document.createElement('option');
      o.value = op;
      o.textContent = op;
      sel.appendChild(o);
    });
    sel.value = ops.indexOf(current) !== -1 || current === 'all' ? current : 'all';
  }

  function updateIndustryCounts() {
    var counts = { all: 0, space: 0, datacenters: 0, defense: 0, ev: 0, shipbuilding: 0 };
    var savedIndustry = activeIndustry;
    activeIndustry = 'all';
    SITES.forEach(function (s) {
      if (!siteVisible(s)) return;
      counts.all += 1;
      if (counts[s.industry] != null) counts[s.industry] += 1;
    });
    activeIndustry = savedIndustry;
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var key = el.getAttribute('data-count');
      el.textContent = counts[key] != null ? '(' + counts[key] + ')' : '';
    });
  }

  function renderHubSummary(visible) {
    if (!activeHub) {
      hubSummaryEl.hidden = true;
      hubSummaryEl.innerHTML = '';
      return;
    }
    var hubSites = visible.filter(function (s) { return siteInHub(s, activeHub); });
    var companies = {};
    hubSites.forEach(function (s) {
      companies[s.company] = (COMPANIES[s.company] && COMPANIES[s.company].label) || s.company;
    });
    var title = hubTitle(activeHub);
    var html = '<h3>' + esc(title) + '</h3>';
    html += '<div class="meta">' + hubSites.length + ' sites in this view';
    var coNames = Object.keys(companies).map(function (k) { return companies[k]; });
    if (coNames.length) html += ' · ' + esc(coNames.join(', '));
    html += '</div><div class="links">';
    hubSites.slice(0, 12).forEach(function (s) {
      html += '<button type="button" data-site="' + esc(s.id) + '">' + esc(s.name) + '</button>';
    });
    html += '</div>';
    hubSummaryEl.hidden = false;
    hubSummaryEl.innerHTML = html;
    hubSummaryEl.querySelectorAll('button[data-site]').forEach(function (b) {
      b.addEventListener('click', function () { openDossier(b.getAttribute('data-site'), true); });
    });
  }

  function hubTitle(key) {
    var labels = {
      overview: 'US & Canada Overview', global: 'Global', texas: 'Texas / Gulf Coast',
      nova: 'Northern Virginia', canada: 'Canada',
      wallops: 'Wallops VA', florida: 'Florida Space Coast', california: 'California',
      ohio: 'Ohio / Arsenal-1', west_east: 'PNW / Nevada / NY', giga: 'Giga Texas',
      bastrop: 'Bastrop', terafab: 'Terafab', starbase_tx: 'Starbase TX / Port Alpha',
      starbase_la: 'Starbase LA', franklin: 'Saronic Franklin', mars: 'Wallops / MARS',
      ksc: 'KSC / Cape Canaveral', arsenal: 'Arsenal-1', fremont: 'Fremont',
      hawthorne: 'Hawthorne / Long Beach', mcgregor: 'McGregor', nevada: 'Giga Nevada',
      bay_socal: 'Fremont / Hawthorne / Long Beach',
    };
    return labels[key] || (CLUSTERS[key] && CLUSTERS[key].name) || key;
  }

  function siteInHub(s, hub) {
    var mapHub = {
      giga: ['giga'],
      bastrop: ['bastrop'],
      terafab: ['terafab'],
      starbase_tx: ['starbase_tx'],
      port_alpha: ['starbase_tx'],
      starbase_la: ['starbase_la'],
      franklin: ['franklin'],
      wallops: ['wallops'],
      mars: ['wallops'],
      florida: ['florida'],
      ksc: ['florida'],
      arsenal: ['arsenal'],
      ohio: ['arsenal'],
      fremont: ['fremont'],
      hawthorne: ['socal'],
      nevada: ['nevada'],
      mcgregor: ['mcgregor'],
      texas: ['giga', 'bastrop', 'terafab', 'starbase_tx', 'starbase_la', 'franklin', 'brookshire', 'crystal_sun', 'lithium', 'mcgregor', 'saronic_hq'],
      california: ['fremont', 'lathrop', 'socal', 'vandenberg'],
      west_east: ['redmond', 'nevada', 'buffalo', 'lathrop'],
      bay_socal: ['fremont', 'socal'],
    };
    var clusters = mapHub[hub];
    if (!clusters) return true;
    return clusters.indexOf(s.cluster) !== -1;
  }

  function render() {
    markerLayer.clearLayers();
    listEl.innerHTML = '';
    visibleOrder = [];
    var visible = SITES.filter(siteVisible);
    var n = visible.length;

    visible.forEach(function (s) {
      if (!markers[s.id]) markers[s.id] = buildMarker(s);
      markerLayer.addLayer(markers[s.id]);
    });

    renderHubSummary(visible);

    var grouped = {};
    visible.forEach(function (s) {
      var key = s.industry || 'ev';
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(s);
    });

    var hubFirst = [];
    if (activeHub) {
      hubFirst = visible.filter(function (s) { return siteInHub(s, activeHub); });
    }

    function addRow(s) {
      visibleOrder.push(s.id);
      var st = STATUS[s.status] || { label: s.status || 'Unknown', color: '#8a8f98' };
      var row = document.createElement('div');
      row.className = 'site' + (s.context ? ' ctx' : '') + (s.id === activeSiteId ? ' is-active' : '');
      row.setAttribute('data-site', s.id);
      row.style.borderLeftColor = st.color;
      var ring = COMPANY_COLORS[s.company] || '#8a8f98';

      var pills = '';
      if (s.conf === 'conflict') pills += ' <span class="pill conflict">conflict</span>';
      if (s.conf === 'thin') pills += ' <span class="pill thin">thin</span>';
      if (s.conf === 'unverified') pills += ' <span class="pill unverified">unverified</span>';
      if (s.pos === 'cluster') pills += ' <span class="pill ph">placeholder</span>';
      if (s.boundary === 'approx') pills += ' <span class="pill approx">approx. boundary</span>';
      if (s.sub) pills += ' <span class="pill cat">sub-site</span>';

      row.innerHTML =
        '<div class="nm"><span class="co" style="background:' + ring + '"></span>' +
        esc(s.name) + pills + '</div>' +
        '<div class="meta">' + ((PHASES[s.phase] && PHASES[s.phase].label) || st.label) +
        (s.operator ? ' &middot; ' + esc(s.operator) : '') +
        (s.power ? ' &middot; ' + esc(s.power) : (s.size ? ' &middot; ' + esc(s.size) : '')) + '</div>';

      row.addEventListener('click', function () {
        openDossier(s.id, true);
      });
      listEl.appendChild(row);
    }

    if (hubFirst.length) {
      var hh = document.createElement('div');
      hh.className = 'group-head';
      hh.innerHTML = '<span>In this view</span><span class="n">' + hubFirst.length + '</span>';
      listEl.appendChild(hh);
      hubFirst.forEach(addRow);
    }

    ['space', 'datacenters', 'defense', 'ev', 'shipbuilding'].forEach(function (ik) {
      var group = grouped[ik];
      if (!group || !group.length) return;
      var head = document.createElement('div');
      head.className = 'group-head';
      var label = (INDUSTRIES[ik] && INDUSTRIES[ik].label) || ik;
      head.innerHTML = '<span>' + esc(label) + '</span><span class="n">' + group.length + '</span>';
      listEl.appendChild(head);
      group.forEach(addRow);
    });

    countEl.textContent = '(' + n + ')';
    updateIndustryCounts();
    syncMarkerActive();
  }

  function syncMarkerActive() {
    Object.keys(markers).forEach(function (id) {
      var el = markers[id].getElement && markers[id].getElement();
      if (!el) return;
      var dot = el.querySelector('.mk');
      if (dot) dot.classList.toggle('is-active', id === activeSiteId);
    });
  }

  ['f-context', 'f-placeholder', 'f-thin', 'f-intl'].forEach(function (id) {
    document.getElementById(id).addEventListener('change', render);
  });
  document.querySelectorAll('input[data-company], input[data-category]').forEach(function (el) {
    el.addEventListener('change', function () {
      syncPillsFromChecks();
      render();
    });
  });
  if (searchEl) searchEl.addEventListener('input', render);

  function setCompanyChecks(only) {
    document.querySelectorAll('input[data-company]').forEach(function (el) {
      el.checked = !only || el.value === only;
    });
  }

  function syncPillsFromChecks() {
    var checked = selectedValues('data-company');
    var all = document.querySelectorAll('input[data-company]').length;
    var pill = checked.length === all ? 'all' : (checked.length === 1 ? checked[0] : '');
    document.querySelectorAll('#company-pills .pill-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-pill') === pill);
    });
  }

  document.querySelectorAll('#company-pills .pill-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      var pill = b.getAttribute('data-pill');
      activeCompanyPill = pill;
      setCompanyChecks(pill === 'all' ? null : pill);
      document.querySelectorAll('#company-pills .pill-btn').forEach(function (x) {
        x.classList.toggle('is-active', x === b);
      });
      render();
    });
  });

  document.querySelectorAll('#industry-pills .pill-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      activeIndustry = b.getAttribute('data-industry');
      document.querySelectorAll('#industry-pills .pill-btn').forEach(function (x) {
        x.classList.toggle('is-active', x === b);
      });
      writeFilterQuery();
      render();
    });
  });
  document.querySelectorAll('#status-pills .pill-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      activePhase = b.getAttribute('data-phase');
      document.querySelectorAll('#status-pills .pill-btn').forEach(function (x) {
        x.classList.toggle('is-active', x === b);
      });
      writeFilterQuery();
      render();
    });
  });
  ['country-filter', 'operator-filter'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', function () {
      if (id === 'country-filter') {
        var v = el.value;
        var intlBox = document.getElementById('f-intl');
        if (intlBox) intlBox.checked = (v === 'global');
        if (v === 'canada') map.flyToBounds(L.latLngBounds([[41.6, -141.0], [60.0, -52.0]]), { duration: 0.7 });
        if (v === 'us') map.flyToBounds(L.latLngBounds(window.US_BOUNDS || [[24.4, -124.8], [49.4, -66.8]]), { duration: 0.7 });
        if (v === 'global') map.flyToBounds(L.latLngBounds(window.GLOBAL_BOUNDS || [[-40.0, -125.0], [55.0, 178.0]]), { duration: 0.7 });
      }
      writeFilterQuery();
      render();
    });
  });

  document.querySelectorAll('.tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var id = tab.getAttribute('data-tab');
      document.querySelectorAll('.tab').forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      document.querySelectorAll('.tab-panel').forEach(function (p) {
        var on = p.id === 'tab-' + id;
        p.classList.toggle('is-active', on);
        p.hidden = !on;
      });
    });
  });

  fillNotes('elsewhere', window.ELSEWHERE);
  fillNotes('debunked', window.DEBUNKED);

  var pf = document.getElementById('parcel-findings');
  var pfNote = document.createElement('div');
  pfNote.className = 'panel warn';
  pfNote.style.marginBottom = '10px';
  pfNote.innerHTML = window.PARCEL_FINDINGS.note;
  pf.appendChild(pfNote);

  var pfList = document.createElement('div');
  pfList.className = 'notelist';
  window.PARCEL_FINDINGS.rows.forEach(function (r) {
    var d = document.createElement('div');
    d.className = 'n';
    d.innerHTML = '<b>' + esc(r[0]) + '</b><span>' + r[1] + '</span>';
    pfList.appendChild(d);
  });
  pf.appendChild(pfList);

  var pEl = document.getElementById('parcels');
  window.PARCEL_LINKS.forEach(function (p) {
    var d = document.createElement('div');
    d.className = 'n';
    d.innerHTML = '<a href="' + esc(p[1]) + '" target="_blank" rel="noopener">' +
                  esc(p[0]) + ' &rarr;</a>';
    pEl.appendChild(d);
  });

  function fillNotes(id, rows) {
    var el = document.getElementById(id);
    rows.forEach(function (r) {
      var d = document.createElement('div');
      d.className = 'n';
      d.innerHTML = '<b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span>';
      el.appendChild(d);
    });
  }

  var dossierEl = document.getElementById('dossier');
  var dossierBody = document.getElementById('dossier-body');

  function siteById(id) {
    for (var i = 0; i < SITES.length; i++) if (SITES[i].id === id) return SITES[i];
    return null;
  }

  function specCell(label, value) {
    return '<div class="cell"><span class="k">' + esc(label) + '</span><span class="v">' +
      (value ? esc(value) : 'Not published in cited sources') + '</span></div>';
  }

  function openDossier(id, fly) {
    var s = siteById(id);
    if (!s) return;
    activeSiteId = id;
    var st = STATUS[s.status] || { label: s.status || 'Unknown', color: '#8a8f98' };
    var specs = s.specs || {};
    var h = '<h2>' + esc(s.name) + '</h2>';
    h += '<div class="ent">' + esc(s.entity) + '</div>';
    h += '<div class="tags">';
    h += '<span class="stat" style="background:' + st.color + '">' + st.label + '</span>';
    if (s.industry && INDUSTRIES[s.industry]) h += '<span class="pill co">' + esc(INDUSTRIES[s.industry].label) + '</span>';
    if (s.phase && PHASES[s.phase]) h += '<span class="pill cat">' + esc(PHASES[s.phase].label) + '</span>';
    if (s.company && COMPANIES[s.company]) h += '<span class="pill co">' + esc(COMPANIES[s.company].label) + '</span>';
    if (s.category && CATEGORIES[s.category]) h += '<span class="pill cat">' + esc(CATEGORIES[s.category].label) + '</span>';
    if (s.conf === 'conflict') h += '<span class="pill conflict">sources conflict</span>';
    if (s.conf === 'thin') h += '<span class="pill thin">thin sourcing</span>';
    if (s.pos === 'approx' || s.boundary === 'approx') h += '<span class="pill approx">approximate</span>';
    h += '</div>';
    h += '<div class="specs">';
    h += specCell('Operator', specs.operator || s.operator);
    h += specCell('Industry', specs.industry);
    h += specCell('Lifecycle status', specs.phase);
    h += specCell('Location / address', specs.location || specs.address);
    h += specCell('Power capacity', specs.power);
    h += specCell('Land / acreage / sq ft', specs.land || specs.size);
    h += specCell('Investment / capex', specs.investment);
    h += specCell('Workforce / jobs', specs.workforce);
    h += specCell('Programs / tenants', specs.tenants || specs.products);
    h += specCell('Power / grid / water', specs.grid);
    h += specCell('Position', s.pos === 'exact' ? 'Exact' : (s.pos === 'approx' ? 'Approximate' : 'Placeholder'));
    h += specCell('Geometry source', s.geometry_source || (layersForSite(s).length ? 'osm_campus' : 'point_only'));
    h += '</div>';
    h += '<div class="actions">';
    h += '<button type="button" id="zoom-footprint">Zoom to footprint</button>';
    h += '</div>';
    if (s.detail) h += '<div class="body">' + s.detail + '</div>';
    h += '<div class="cav"><b>Sourcing.</b> Confidence: ' + esc(s.conf || 'unspecified') +
      '. Position: ' + esc(s.pos || 'unspecified') + '.';
    if (s.caveat) h += ' ' + s.caveat;
    h += '</div>';
    if (s.sources && s.sources.length) {
      h += '<div class="src">';
      s.sources.forEach(function (x) {
        h += '<div><a href="' + esc(x[1]) + '" target="_blank" rel="noopener">' +
             esc(x[0]) + ' &rarr;</a></div>';
      });
      h += '</div>';
    } else {
      h += '<div class="src"><div class="nosrc">No source located for this entry.</div></div>';
    }
    dossierBody.innerHTML = h;
    dossierEl.hidden = false;
    document.getElementById('zoom-footprint').addEventListener('click', function () {
      zoomToFootprint(s);
    });
    if (fly) {
      map.flyTo(s.latlng, s.sub || s.context ? 16 : 15, { duration: 0.7 });
    }
    render();
    setTimeout(function () { map.invalidateSize(); }, 80);
  }

  function closeDossier() {
    activeSiteId = null;
    dossierEl.hidden = true;
    dossierBody.innerHTML = '';
    render();
    setTimeout(function () { map.invalidateSize(); }, 80);
  }

  function zoomToFootprint(s) {
    var layers = layersForSite(s);
    if (layers.length) {
      var bounds = layers[0].getBounds ? layers[0].getBounds() : null;
      layers.forEach(function (l) {
        if (l.getBounds) {
          if (!bounds) bounds = l.getBounds();
          else bounds.extend(l.getBounds());
        }
      });
      if (bounds && bounds.isValid()) {
        map.flyToBounds(bounds.pad(0.25), { duration: 0.7 });
        return;
      }
    }
    map.flyTo(s.latlng, 17, { duration: 0.7 });
  }

  function stepSite(dir) {
    if (!visibleOrder.length) return;
    var pool = visibleOrder;
    if (activeSiteId) {
      var current = siteById(activeSiteId);
      if (current) {
        var same = visibleOrder.filter(function (id) {
          var s = siteById(id);
          return s && s.cluster === current.cluster;
        });
        if (same.length) pool = same;
      }
    }
    var idx = pool.indexOf(activeSiteId);
    if (idx === -1) idx = 0;
    else idx = (idx + dir + pool.length) % pool.length;
    openDossier(pool[idx], true);
  }

  document.getElementById('dossier-close').addEventListener('click', closeDossier);
  document.getElementById('dossier-prev').addEventListener('click', function () { stepSite(-1); });
  document.getElementById('dossier-next').addEventListener('click', function () { stepSite(1); });

  var overviewBounds = L.latLngBounds(window.NA_BOUNDS || [[24.4, -128.0], [56.0, -52.0]]);
  var globalBounds = L.latLngBounds(window.GLOBAL_BOUNDS || [[-40.0, -125.0], [55.0, 178.0]]);
  var bothBounds = L.latLngBounds([A, B]).pad(0.35);
  var VIEWS = window.VIEWS || {};

  function setActiveJump(target) {
    document.querySelectorAll('[data-jump]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-jump') === target);
    });
  }

  function setIntlVisible(on) {
    var box = document.getElementById('f-intl');
    if (box && box.checked !== on) {
      box.checked = on;
      render();
    }
  }

  function applyView(target, animate) {
    var view = VIEWS[target];
    var fly = animate ? { duration: 0.85 } : { animate: false };
    if (target === 'both') {
      map.flyToBounds(bothBounds, fly);
      return 'giga';
    }
    if (target === 'global') {
      setIntlVisible(true);
      map.flyToBounds(globalBounds, fly);
      return 'global';
    }
    if (!view || target === 'overview') {
      setIntlVisible(false);
      map.flyToBounds(overviewBounds, fly);
      return 'overview';
    }
    if (target === 'canada') {
      var countryEl = document.getElementById('country-filter');
      if (countryEl) countryEl.value = 'canada';
      map.flyToBounds(L.latLngBounds([[41.6, -141.0], [60.0, -52.0]]), fly);
      return 'canada';
    }
    if (target === 'nova') {
      map.flyToBounds(L.latLngBounds([[38.70, -77.70], [39.15, -77.20]]), fly);
      return 'nova';
    }
    if (view.type === 'bounds') {
      map.flyToBounds(L.latLngBounds(view.bounds).pad(0.08), fly);
      return target;
    }
    if (view.type === 'cluster' && CLUSTERS[view.cluster]) {
      map.flyTo(CLUSTERS[view.cluster].center, CLUSTERS[view.cluster].zoom, fly);
      return target;
    }
    if (CLUSTERS[target]) {
      map.flyTo(CLUSTERS[target].center, CLUSTERS[target].zoom, fly);
      return target;
    }
    map.flyToBounds(overviewBounds, fly);
    return 'overview';
  }

  function goto(target, setHash) {
    var active = applyView(target, true);
    activeHub = (active === 'overview' || active === 'global') ? null : active;
    activeSiteId = null;
    dossierEl.hidden = true;
    dossierBody.innerHTML = '';
    if (activeHub) {
      setCompanyChecks(null);
      document.querySelectorAll('#company-pills .pill-btn').forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-pill') === 'all');
      });
    }
    setActiveJump(active);
    document.querySelector('.tab[data-tab="sites"]').click();
    render();
    setTimeout(function () { map.invalidateSize(); }, 80);
    if (setHash) history.replaceState(null, '', '#' + active);
  }

  document.querySelectorAll('[data-jump]').forEach(function (b) {
    b.addEventListener('click', function () {
      goto(b.getAttribute('data-jump'), true);
    });
  });

  window.addEventListener('hashchange', function () {
    goto((location.hash || '').replace('#', '') || 'overview', false);
  });

  var PRIMARY_LABEL_MIN = 9;
  var SUB_LABEL_MIN = 14;
  var HUB_MAX_ZOOM = 8;
  var DIST_MIN_ZOOM = 11;
  function syncLabels() {
    var c = map.getContainer();
    var z = map.getZoom();
    if (z < PRIMARY_LABEL_MIN) c.classList.add('hide-primary-labels');
    else c.classList.remove('hide-primary-labels');
    if (z < SUB_LABEL_MIN) c.classList.add('hide-sub-labels');
    else c.classList.remove('hide-sub-labels');
    if (z > HUB_MAX_ZOOM) c.classList.add('hide-hubs');
    else c.classList.remove('hide-hubs');
    if (z < DIST_MIN_ZOOM) c.classList.add('hide-dist');
    else c.classList.remove('hide-dist');
  }
  map.on('zoomend moveend', syncLabels);
  syncLabels();

  var siteAc = 0, ctxAc = 0, siteN = 0, ctxN = 0;
  window.PARCELS.features.forEach(function (f) {
    var p = f.properties;
    if (p._tier === 'site') { siteN++; siteAc += p._geo_acres || 0; }
    else { ctxN++; ctxAc += p._geo_acres || 0; }
  });
  function ac(n) { return Math.round(n).toLocaleString(); }

  var overlays = {
    'Place labels': labels,
    'OSM footprints': footprintLayer,
    'Corridor OSM footprints': corridorLayer,
    'Expansion OSM footprints': expansionLayer,
    'Space / data-center OSM footprints': industryLayer,
    'Approximate boundaries': approxLayer,
    'Mega-site land boundaries': industryBoundsLayer,
    'Austin\u2013Bastrop link': link,
  };
  overlays['CAD parcels under sites (' + siteN + ', ' + ac(siteAc) + ' ac)'] = siteParcels;
  overlays['Nearby parcels \u2014 owner unknown (' + ctxN + ')'] = ctxParcels;

  L.control.layers(
    { 'Satellite': imagery, 'Street map': streets },
    overlays,
    { position: 'bottomright', collapsed: true }
  ).addTo(map);

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  var toggle = document.getElementById('sidebar-toggle');
  function syncToggle() {
    if (!toggle) return;
    var collapsed = document.body.classList.contains('sidebar-collapsed');
    toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
    toggle.textContent = collapsed ? 'Show directory' : 'Hide directory';
  }
  if (toggle) {
    if (window.matchMedia('(max-width: 860px)').matches) {
      document.body.classList.add('sidebar-collapsed');
    }
    syncToggle();
    toggle.addEventListener('click', function () {
      document.body.classList.toggle('sidebar-collapsed');
      syncToggle();
      setTimeout(function () { map.invalidateSize(); }, 220);
    });
  }

  function writeFilterQuery() {
    var params = new URLSearchParams(location.search);
    if (activeIndustry && activeIndustry !== 'all') params.set('industry', activeIndustry);
    else params.delete('industry');
    if (activePhase && activePhase !== 'all') params.set('status', activePhase === 'construction' ? 'construction' : activePhase);
    else params.delete('status');
    var country = countryFilterValue();
    if (country && country !== 'all') params.set('country', country);
    else params.delete('country');
    var q = (searchEl && searchEl.value || '').trim();
    if (q) params.set('q', q);
    else params.delete('q');
    var qs = params.toString();
    var next = location.pathname + (qs ? '?' + qs : '') + (location.hash || '');
    history.replaceState(null, '', next);
  }

  function applyQueryFilters() {
    var params = new URLSearchParams(location.search);
    var industry = (params.get('industry') || 'all').toLowerCase();
    if (industry === 'datacenter' || industry === 'data' || industry === 'dc') industry = 'datacenters';
    if (industry === 'satellite' || industry === 'satellites' || industry === 'launch') industry = 'space';
    if (INDUSTRIES[industry] || industry === 'all') activeIndustry = industry === 'all' ? 'all' : industry;
    var status = (params.get('status') || 'all').toLowerCase();
    if (status === 'under-construction' || status === 'under_construction' || status === 'uc') status = 'construction';
    if (status === 'operating' || status === 'live') status = 'existing';
    if (status === 'announced' || status === 'permitted') status = 'planned';
    if (PHASES[status] || status === 'all') activePhase = status;
    var country = (params.get('country') || 'all').toLowerCase();
    var countryEl = document.getElementById('country-filter');
    if (countryEl && (country === 'all' || country === 'us' || country === 'canada' || country === 'global')) {
      countryEl.value = country;
    }
    var q = params.get('q');
    if (q && searchEl) searchEl.value = q;
    document.querySelectorAll('#industry-pills .pill-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-industry') === activeIndustry);
    });
    document.querySelectorAll('#status-pills .pill-btn').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-phase') === activePhase);
    });
  }

  fillOperatorFilter();
  applyQueryFilters();
  if (searchEl) searchEl.addEventListener('input', writeFilterQuery);
  render();

  var initial = (location.hash || '').replace('#', '');
  if (initial === 'both') {
    map.fitBounds(bothBounds);
    setActiveJump('giga');
    activeHub = 'giga';
  } else if (initial === 'global') {
    setIntlVisible(true);
    map.fitBounds(globalBounds);
    setActiveJump('global');
  } else if (VIEWS[initial] || CLUSTERS[initial]) {
    applyView(initial, false);
    setActiveJump(initial);
    activeHub = initial;
  } else {
    map.fitBounds(overviewBounds);
    setActiveJump('overview');
  }
  render();
  syncLabels();
})();
