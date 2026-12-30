#!/usr/bin/env python3
"""Write modular space and data-center site JS from researched records + geocodes."""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CACHE = json.loads((ROOT / "geocode_cache.json").read_text()) if (ROOT / "geocode_cache.json").exists() else {}

# Published / OSM fallbacks used when Nominatim missed or returned a city centroid.
FALLBACK = {
    "blue-huntsville": (34.7246, -86.6784),
    "blue-merritt": (28.5234, -80.6816),
    "blue-lc36": (28.4719, -80.5394),
    "blue-corn-ranch": (31.4229, -104.7572),
    "ula-decatur": (34.6286, -87.0554),
    "ula-slc41": (28.5834, -80.5830),
    "ula-slc3e": (34.6403, -120.5895),
    "relativity-stennis": (30.3674, -89.6003),
    "relativity-lc16": (28.5016, -80.5544),
    "firefly-cedar-park": (30.5264, -97.8203),
    "firefly-slc2w": (34.7556, -120.6224),
    "stoke-moses-lake": (47.2076, -119.3196),
    "stoke-lc14": (28.4910, -80.5469),
    "sierra-ksc": (28.5241, -80.6508),
    "lm-waterton": (39.5624, -105.0753),
    "lm-sunnyvale": (37.4030, -122.0480),
    "spaceport-america": (32.9903, -106.9697),
    "mls-canso": (45.3054, -60.9856),
    "kepler-toronto": (43.6426, -79.3871),
    "ghgsat-montreal": (45.5019, -73.5674),
    "maxar-westminster": (39.8836, -105.0628),
    "planet-sf": (37.7764, -122.3920),
    "iridium-mclean": (38.9339, -77.2311),
    "apex-la": (33.9806, -118.3950),
    "k2-torrance": (33.8358, -118.3406),
    "terran-irvine": (33.6846, -117.8265),
    "varda-el-segundo": (33.9192, -118.3910),
    "kuiper-kirkland": (47.6769, -122.2060),
    "kuiper-ksc": (28.5230, -80.6480),
    "l3harris-palm-bay": (28.0345, -80.6200),
    "aws-ashburn": (39.0167, -77.4590),
    "vantage-ashburn": (39.0060, -77.4710),
    "manassas-dc": (38.7509, -77.4753),
    "culpeper-dc": (38.4732, -77.9961),
    "ms-dfw": (32.8998, -96.9600),
    "ms-san-antonio": (29.4241, -98.4936),
    "matador-amarillo": (35.3180, -101.6200),
    "meta-hyperion": (32.4180, -91.5480),
    "google-douglasville": (33.7515, -84.7477),
    "ms-atlanta": (33.7490, -84.3880),
    "aws-new-albany": (40.0810, -82.8080),
    "ms-columbus": (39.9612, -82.9988),
    "apple-maiden": (35.5757, -81.2118),
    "ms-fairwater": (42.7200, -87.8600),
    "vantage-port-washington": (43.3872, -87.8756),
    "aws-new-carlisle": (41.7000, -86.5200),
    "meta-lebanon": (40.0484, -86.4692),
    "google-fort-wayne": (41.0793, -85.1394),
    "ms-west-des-moines": (41.5772, -93.7113),
    "dlr-chicago": (41.8530, -87.6500),
    "vantage-phoenix": (33.4480, -112.0740),
    "qts-phoenix": (33.4150, -112.0100),
    "tract-buckeye": (33.3703, -112.5838),
    "switch-citadel": (39.5800, -119.4500),
    "google-reno": (39.5296, -119.8138),
    "apple-reno": (39.5400, -119.4500),
    "switch-supernap": (36.0700, -115.1700),
    "meta-hillsboro": (45.5229, -122.9898),
    "meta-prineville": (44.2998, -120.8345),
    "dlr-hillsboro": (45.5300, -122.9300),
    "ms-quincy": (47.2343, -119.8526),
    "sabey-quincy": (47.2330, -119.8530),
    "eq-santa-clara": (37.3830, -121.9800),
    "coresite-santa-clara": (37.3780, -121.9700),
    "meta-cheyenne": (41.1400, -104.8200),
    "aws-susquehanna": (41.0910, -76.1470),
    "homer-city": (40.5130, -79.1960),
    "secaucus-dc": (40.7895, -74.0565),
    "buffalo-dc": (42.8864, -78.8784),
    "massena-dc": (44.9281, -74.8919),
    "eq-tr1": (43.6465, -79.3830),
    "eq-tr2": (43.6440, -79.3680),
    "dlr-tor1": (43.6500, -79.3800),
    "estruxture-tor1": (43.7000, -79.4000),
    "cologix-toronto": (43.6480, -79.3800),
    "aws-canada-central": (45.5017, -73.5673),
    "vantage-vaughan": (43.8361, -79.4983),
    "ajax-dc": (43.8509, -79.0204),
    "cambridge-dc": (43.3616, -80.3144),
    "cologix-ottawa": (45.4215, -75.6972),
    "estruxture-mtl": (45.5017, -73.5673),
    "google-beauharnois": (45.3150, -73.8720),
    "aws-montreal": (45.5017, -73.5673),
    "qscale-q01": (46.7380, -71.2460),
    "becancour-dc": (46.3333, -72.4333),
    "estruxture-cal": (51.0447, -114.0719),
    "wonder-valley": (54.8500, -118.8000),
    "edmonton-dc": (53.5461, -113.4938),
    "leduc-dc": (53.2594, -113.5492),
    "estruxture-van": (49.2827, -123.1207),
    "eq-vancouver": (49.2827, -123.1207),
    "cologix-vancouver": (49.2600, -123.1100),
    "winnipeg-dc": (49.8951, -97.1384),
    "halifax-dc": (44.6488, -63.5752),
    "crusoe-abilene-ms": (32.5100, -99.7700),
    "ms-canada-central": (43.7000, -79.4000),
    "strathcona-dc": (53.5200, -113.3000),
    "vantage-van": (49.2500, -123.0000),
}

# Prefer these published campus pins over a city-level retry.
PREFER_FALLBACK = {
    "blue-corn-ranch", "blue-lc36", "ula-slc41", "ula-slc3e", "relativity-lc16",
    "firefly-slc2w", "stoke-lc14", "spaceport-america", "mls-canso",
    "matador-amarillo", "meta-hyperion", "aws-new-carlisle", "ms-fairwater",
    "aws-susquehanna", "homer-city", "qscale-q01", "wonder-valley",
    "switch-supernap", "switch-citadel", "google-beauharnois",
}


def coords(sid):
    hit = CACHE.get(sid)
    if sid in PREFER_FALLBACK and sid in FALLBACK:
        return FALLBACK[sid], "exact" if sid in {
            "blue-lc36", "ula-slc41", "ula-slc3e", "relativity-lc16",
            "firefly-slc2w", "stoke-lc14", "spaceport-america", "blue-corn-ranch",
        } else "approx"
    if hit:
        pos = "approx" if hit.get("retry") else "exact"
        return (hit["lat"], hit["lon"]), pos
    if sid in FALLBACK:
        return FALLBACK[sid], "approx"
    raise KeyError(sid)


def js_str(s):
    return json.dumps(s, ensure_ascii=False)


def emit_site(s):
    lat, lng = s["latlng"]
    lines = ["    {"]
    keys = [
        "id", "cluster", "company", "category", "industry", "phase", "country",
        "name", "entity", "operator", "status", "pos", "conf",
    ]
    for k in keys:
        if k in s and s[k] is not None:
            lines.append(f"      {k}: {js_str(s[k])},")
    lines.append(f"      latlng: [{lat:.6f}, {lng:.6f}],")
    for k in ["city", "region", "power", "land", "tenants", "grid", "size", "investment", "workforce"]:
        if s.get(k):
            lines.append(f"      {k}: {js_str(s[k])},")
    if s.get("boundary"):
        lines.append(f"      boundary: {js_str(s['boundary'])},")
    if s.get("intl"):
        lines.append("      intl: true,")
    lines.append(f"      detail: {js_str(s['detail'])},")
    if s.get("caveat"):
        lines.append(f"      caveat: {js_str(s['caveat'])},")
    lines.append("      sources: [")
    for title, url in s["sources"]:
        lines.append(f"        [{js_str(title)}, {js_str(url)}],")
    lines.append("      ],")
    lines.append("    },")
    return "\n".join(lines)


def write_module(path, banner, var, sites, extra=""):
    body = "\n".join(emit_site(s) for s in sites)
    text = (
        f"// {banner}\n"
        "// Research current as of 2026-12-29. Figures appear only when a public source published them.\n"
        "(function () {\n  'use strict';\n"
        + extra
        + f"  window.{var} = [\n{body}\n  ];\n}})();\n"
    )
    path.write_text(text)
    print(f"wrote {path.name} ({len(sites)} sites)")


def S(**kwargs):
    sid = kwargs["id"]
    latlng, pos = coords(sid)
    kwargs.setdefault("latlng", [latlng[0], latlng[1]])
    kwargs.setdefault("pos", pos)
    kwargs.setdefault("conf", "verified")
    kwargs.setdefault("industry", "space" if kwargs.get("category") != "datacenter" else "datacenters")
    return kwargs


# The site tables are imported from industry_records.py to keep this file small.
from industry_records import SPACE, DC_US, DC_CA, COMPANIES_EXTRA, CLUSTERS_EXTRA  # noqa: E402


def main():
    space = [S(**row) for row in SPACE]
    us = [S(**row) for row in DC_US]
    ca = [S(**row) for row in DC_CA]
    extra_space = (
        "  Object.assign(window.COMPANIES, " + json.dumps(COMPANIES_EXTRA, indent=2) + ");\n"
        "  Object.assign(window.CLUSTERS, " + json.dumps(CLUSTERS_EXTRA, indent=2) + ");\n"
        "  Object.assign(window.COMPANY_COLORS = window.COMPANY_COLORS || {}, "
        + json.dumps({k: "#6ea8ff" for k in COMPANIES_EXTRA}, indent=2) + ");\n"
    )
    write_module(ROOT / "data" / "space.js", "Space launch, spaceport and satellite company sites.", "SPACE_SITES", space, extra_space)
    write_module(ROOT / "data" / "datacenters_us.js", "US data-center campuses, hyperscale builds and land banks.", "DATACENTER_US_SITES", us)
    write_module(ROOT / "data" / "datacenters_ca.js", "Canadian data-center campuses, hydro-powered sites and planned mega-sites.", "DATACENTER_CA_SITES", ca)


if __name__ == "__main__":
    main()
