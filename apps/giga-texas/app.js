/* ------------------------------------------------------------------------
   Leaflet app: Musk-entity development, Travis + Bastrop counties, TX.
   Data lives in data.js (curated) and osm.js (OpenStreetMap footprints).
   ------------------------------------------------------------------------ */

(function () {
  'use strict';

  var CLUSTERS = window.CLUSTERS;
  var STATUS = window.STATUS;
  var SITES = window.SITES;

  // ---------------------------------------------------------------- basemaps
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
    center: [30.188, -97.512],
    zoom: 11,
    layers: [imagery, labels],
    zoomControl: true,
  });

  L.control.scale({ imperial: true, metric: true }).addTo(map);

  // ------------------------------------------------------- CAD parcel layers
  // Two tiers, because the honesty problem differs between them:
  //   site    - parcel demonstrably underlies a known built footprint
  //   context - nearby land, ownership completely unknown. Off by default,
  //             because showing it on by default would imply Musk ownership.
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

  // ------------------------------------------------------- OSM footprints
  var footprintLayer = L.geoJSON(window.OSM_FOOTPRINTS, {
    style: function (f) {
      var isLine = f.geometry.type === 'LineString';
      return {
        color: isLine ? '#ffd479' : '#4c9ffe',
        weight: isLine ? 3 : 2,
        opacity: 0.95,
        fill: !isLine,
        fillColor: '#4c9ffe',
        fillOpacity: 0.16,
      };
    },
    onEachFeature: function (f, layer) {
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
    },
  }).addTo(map);

  // Index footprints by our own key so a site can highlight its own geometry.
  var byKey = {};
  footprintLayer.eachLayer(function (l) {
    var k = l.feature && l.feature.properties && l.feature.properties.key;
    if (k) byKey[k] = l;
  });

  // ---------------------------------------------------- Austin <-> Bastrop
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
  L.marker([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], {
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

  // -------------------------------------------------------------- markers
  var markerLayer = L.layerGroup().addTo(map);
  var markers = {};

  function radiusFor(site) {
    if (site.context) return 6;
    return site.pos === 'exact' ? 9 : 8;
  }

  function buildMarker(site) {
    var color = STATUS[site.status].color;
    var r = radiusFor(site);
    var cls = 'mk ' + site.pos;

    var icon = L.divIcon({
      className: '',
      html:
        '<div class="' + cls + '" style="width:' + r * 2 + 'px;height:' + r * 2 +
        'px;background:' + color + ';"></div>',
      iconSize: [r * 2, r * 2],
      iconAnchor: [r, r],
    });

    var m = L.marker(site.latlng, { icon: icon, title: site.name, riseOnHover: true });
    m.bindPopup(popupHtml(site), {
      maxWidth: 350,
      minWidth: 320,
      autoPanPadding: [24, 24],
    });

    // Highlight the site's own OSM footprint on hover, if it has one.
    var keys = site.osm ? [].concat(site.osm) : [];
    m.on('mouseover', function () {
      keys.forEach(function (k) {
        if (byKey[k]) byKey[k].setStyle({ weight: 4, opacity: 1, fillOpacity: 0.3, color: '#ffd479' });
      });
    });
    m.on('mouseout', function () {
      keys.forEach(function (k) {
        if (byKey[k]) footprintLayer.resetStyle(byKey[k]);
      });
    });

    if (!site.context) {
      m.bindTooltip(site.name, {
        permanent: true,
        direction: 'right',
        offset: [r + 3, 0],
        className: 'lbl',
        opacity: 1,
      });
    }
    return m;
  }

  function popupHtml(s) {
    var st = STATUS[s.status];
    var h = '<div class="pop"><h3>' + esc(s.name) + '</h3>';
    h += '<div class="ent">' + esc(s.entity) + '</div>';

    h += '<div class="tags">';
    h += '<span class="stat" style="background:' + st.color + '">' + st.label + '</span>';
    if (s.conf === 'conflict') h += '<span class="pill conflict">sources conflict</span>';
    if (s.conf === 'thin') h += '<span class="pill thin">thin sourcing</span>';
    if (s.conf === 'unverified') h += '<span class="pill unverified">unverified</span>';
    if (s.pos === 'cluster') h += '<span class="pill ph">placeholder position</span>';
    h += '</div>';

    if (s.size) h += '<div class="sz">' + esc(s.size) + '</div>';
    if (s.detail) h += '<div class="body">' + s.detail + '</div>';
    if (s.caveat) h += '<div class="cav"><b>Caveat.</b> ' + s.caveat + '</div>';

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
    h += '</div>';
    return h;
  }

  // ------------------------------------------------------------- sidebar
  var legend = document.getElementById('legend-status');
  Object.keys(STATUS).forEach(function (k) {
    var d = document.createElement('div');
    d.className = 'row';
    d.innerHTML =
      '<span class="swatch" style="background:' + STATUS[k].color +
      ';border-color:#fff"></span><span>' + STATUS[k].label + '</span>';
    legend.appendChild(d);
  });

  var listEl = document.getElementById('site-list');
  var countEl = document.getElementById('count');

  function render() {
    var showCtx = document.getElementById('f-context').checked;
    var showPh = document.getElementById('f-placeholder').checked;
    var showThin = document.getElementById('f-thin').checked;

    markerLayer.clearLayers();
    listEl.innerHTML = '';
    var n = 0;

    // group by cluster for readability
    Object.keys(CLUSTERS).forEach(function (ck) {
      var group = SITES.filter(function (s) { return s.cluster === ck; })
        .filter(function (s) {
          if (s.context && !showCtx) return false;
          if (s.pos === 'cluster' && !showPh) return false;
          if ((s.conf === 'thin' || s.conf === 'unverified') && !showThin) return false;
          return true;
        });
      if (!group.length) return;

      var head = document.createElement('h2');
      head.textContent = CLUSTERS[ck].name;
      head.style.marginTop = '14px';
      listEl.appendChild(head);

      group.forEach(function (s) {
        n++;
        if (!markers[s.id]) markers[s.id] = buildMarker(s);
        markerLayer.addLayer(markers[s.id]);

        var st = STATUS[s.status];
        var row = document.createElement('div');
        row.className = 'site' + (s.context ? ' ctx' : '');
        row.style.borderLeftColor = st.color;

        var pills = '';
        if (s.conf === 'conflict') pills += ' <span class="pill conflict">conflict</span>';
        if (s.conf === 'thin') pills += ' <span class="pill thin">thin</span>';
        if (s.conf === 'unverified') pills += ' <span class="pill unverified">unverified</span>';
        if (s.pos === 'cluster') pills += ' <span class="pill ph">placeholder</span>';

        row.innerHTML =
          '<div class="nm">' + esc(s.name) + pills + '</div>' +
          '<div class="meta">' + st.label +
          (s.size ? ' &middot; ' + esc(s.size) : '') + '</div>';

        row.addEventListener('click', function () {
          map.flyTo(s.latlng, s.context ? 14 : 16, { duration: 0.7 });
          map.once('moveend', function () {
            markers[s.id].openPopup();
          });
        });
        listEl.appendChild(row);
      });
    });

    countEl.textContent = '(' + n + ')';
  }

  ['f-context', 'f-placeholder', 'f-thin'].forEach(function (id) {
    document.getElementById(id).addEventListener('change', render);
  });

  // note lists
  fillNotes('elsewhere', window.ELSEWHERE);
  fillNotes('debunked', window.DEBUNKED);

  // parcel findings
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

  // jump buttons + hash deep-linking (#giga, #bastrop, #both)
  var bothBounds = L.latLngBounds([A, B]).pad(0.35);

  function goto(target, setHash) {
    if (target === 'both' || !CLUSTERS[target]) {
      map.flyToBounds(bothBounds, { duration: 0.8 });
      target = 'both';
    } else {
      map.flyTo(CLUSTERS[target].center, CLUSTERS[target].zoom, { duration: 0.8 });
    }
    if (setHash) history.replaceState(null, '', '#' + target);
  }

  document.querySelectorAll('[data-jump]').forEach(function (b) {
    b.addEventListener('click', function () {
      goto(b.getAttribute('data-jump'), true);
    });
  });

  window.addEventListener('hashchange', function () {
    goto((location.hash || '').replace('#', ''), false);
  });

  // Permanent labels only make sense when zoomed into a cluster; at the
  // overview zoom they pile on top of each other and hide the map.
  var LABEL_MIN_ZOOM = 13;
  function syncLabels() {
    var c = map.getContainer();
    if (map.getZoom() < LABEL_MIN_ZOOM) c.classList.add('hide-labels');
    else c.classList.remove('hide-labels');
  }
  map.on('zoomend', syncLabels);
  syncLabels();

  // basemap switcher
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
    'Austin\u2013Bastrop link': link,
  };
  overlays['CAD parcels under sites (' + siteN + ', ' + ac(siteAc) + ' ac)'] = siteParcels;
  overlays['Nearby parcels \u2014 owner unknown (' + ctxN + ')'] = ctxParcels;

  L.control.layers(
    { 'Satellite': imagery, 'Street map': streets },
    overlays,
    { position: 'topright', collapsed: window.matchMedia('(max-width: 860px)').matches }
  ).addTo(map);

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  render();

  // Honour a deep link on load, otherwise show both clusters.
  var initial = (location.hash || '').replace('#', '');
  if (CLUSTERS[initial]) {
    map.setView(CLUSTERS[initial].center, CLUSTERS[initial].zoom);
  } else {
    map.fitBounds(bothBounds);
  }
  syncLabels();
})();
