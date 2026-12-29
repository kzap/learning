#!/usr/bin/env python3
"""Fetch OSM footprints for major space and data-center campuses."""
from __future__ import annotations

import json
import time
from pathlib import Path

from fetch_osm_expansion import extract, fetch_map

ROOT = Path(__file__).resolve().parent

SITES = [
    {"id": "blue-kent", "label": "Blue Origin Kent", "bbox": (-122.250, 47.405, -122.225, 47.420),
     "match": ("blue origin", "76th")},
    {"id": "blue-huntsville", "label": "Blue Origin Huntsville", "bbox": (-86.690, 34.718, -86.665, 34.732),
     "match": ("blue origin", "explorer")},
    {"id": "blue-lc36", "label": "LC-36", "bbox": (-80.550, 28.465, -80.528, 28.480),
     "match": ("36", "launch", "blue")},
    {"id": "ula-decatur", "label": "ULA Decatur", "bbox": (-87.070, 34.620, -87.040, 34.640),
     "match": ("ula", "united launch", "decatur")},
    {"id": "ula-slc41", "label": "SLC-41", "bbox": (-80.592, 28.576, -80.574, 28.590),
     "match": ("41", "launch", "atlas", "vulcan")},
    {"id": "relativity-lb", "label": "Relativity Long Beach", "bbox": (-118.160, 33.794, -118.142, 33.808),
     "match": ("relativity", "burnett")},
    {"id": "boeing-michoud", "label": "Michoud", "bbox": (-89.930, 30.015, -89.900, 30.035),
     "match": ("michoud", "nasa", "boeing")},
    {"id": "lm-waterton", "label": "Lockheed Waterton", "bbox": (-105.090, 39.550, -105.060, 39.575),
     "match": ("lockheed", "waterton")},
    {"id": "spaceport-america", "label": "Spaceport America", "bbox": (-106.985, 32.980, -106.955, 33.000),
     "match": ("spaceport", "virgin")},
    {"id": "mda-brampton", "label": "MDA Brampton", "bbox": (-79.770, 43.615, -79.748, 43.630),
     "match": ("mda", "financial")},
    {"id": "stargate-abilene", "label": "Stargate Abilene", "bbox": (-99.800, 32.490, -99.760, 32.520),
     "match": ("lancium", "crusoe", "data")},
    {"id": "colossus-memphis", "label": "Colossus Memphis", "bbox": (-90.170, 35.050, -90.145, 35.070),
     "match": ("xai", "colossus", "electrolux")},
    {"id": "eq-ashburn", "label": "Equinix Ashburn", "bbox": (-77.470, 39.005, -77.445, 39.025),
     "match": ("equinix", "data")},
    {"id": "meta-henrico", "label": "Meta Henrico", "bbox": (-77.240, 37.468, -77.210, 37.488),
     "match": ("meta", "facebook", "data")},
    {"id": "google-dalles", "label": "Google The Dalles", "bbox": (-121.220, 45.615, -121.190, 45.635),
     "match": ("google", "data")},
    {"id": "ms-quincy", "label": "Microsoft Quincy", "bbox": (-119.870, 47.225, -119.835, 47.245),
     "match": ("microsoft", "data")},
    {"id": "ovh-beauharnois", "label": "OVH Beauharnois", "bbox": (-73.910, 45.300, -73.875, 45.320),
     "match": ("ovh", "data")},
    {"id": "qscale-q01", "label": "QScale Q01", "bbox": (-71.260, 46.730, -71.230, 46.748),
     "match": ("qscale", "data")},
    {"id": "aws-susquehanna", "label": "AWS Susquehanna", "bbox": (-76.165, 41.080, -76.130, 41.105),
     "match": ("amazon", "aws", "cumulus", "data")},
    {"id": "switch-supernap", "label": "Switch SuperNAP", "bbox": (-115.190, 36.055, -115.150, 36.085),
     "match": ("switch", "supernap", "data")},
]


def main():
    all_feats = []
    for i, site in enumerate(SITES, 1):
        print(f"[{i}/{len(SITES)}] {site['id']}")
        try:
            xml_bytes = fetch_map(site["bbox"])
            feats = extract(xml_bytes, site)
        except Exception as e:
            print("  error", e)
            feats = []
        print(f"  kept {len(feats)}")
        all_feats.extend(feats)
        time.sleep(0.7)

    seen = set()
    uniq = []
    for f in all_feats:
        oid = f["properties"]["osm_id"]
        if oid in seen:
            continue
        seen.add(oid)
        uniq.append(f)

    fc = {"type": "FeatureCollection", "features": uniq}
    (ROOT / "osm_industry.js").write_text(
        "// Footprints from OpenStreetMap (ODbL). Fetched 2026-12-29 via OSM map API.\n"
        "// Space and data-center campuses.\n"
        "window.OSM_INDUSTRY = " + json.dumps(fc, separators=(",", ":")) + ";\n"
        "window.INDUSTRY_BOUNDARIES = " + json.dumps(boundaries(), separators=(",", ":")) + ";\n"
    )
    print("wrote osm_industry.js", len(uniq), "features")


def box(lon, lat, dlon, dlat):
    return [[
        [lon - dlon, lat - dlat],
        [lon + dlon, lat - dlat],
        [lon + dlon, lat + dlat],
        [lon - dlon, lat + dlat],
        [lon - dlon, lat - dlat],
    ]]


def boundaries():
    # Approximate campus locators, not surveys.
    items = [
        ("stargate-abilene", "Stargate Abilene campus locator", -99.78343, 32.50289, 0.012, 0.008),
        ("meta-hyperion", "Meta Hyperion campus locator", -91.5480, 32.4180, 0.025, 0.018),
        ("meta-el-paso", "Meta El Paso campus locator", -106.42602, 31.98684, 0.020, 0.014),
        ("vantage-frontier", "Vantage Frontier campus locator", -99.21827, 32.92578, 0.018, 0.012),
        ("matador-amarillo", "Project Matador land locator", -101.6200, 35.3180, 0.030, 0.020),
        ("wonder-valley", "Wonder Valley land locator", -118.8000, 54.8500, 0.080, 0.040),
        ("homer-city", "Homer City campus locator", -79.1960, 40.5130, 0.025, 0.016),
        ("aws-susquehanna", "AWS Susquehanna campus locator", -76.1470, 41.0910, 0.016, 0.012),
        ("aws-new-carlisle", "AWS New Carlisle campus locator", -86.5200, 41.7000, 0.018, 0.012),
        ("ms-fairwater", "Microsoft Fairwater campus locator", -87.8600, 42.7200, 0.012, 0.008),
        ("qscale-q01", "QScale Q01 campus locator", -71.2460, 46.7380, 0.006, 0.004),
        ("colossus2-memphis", "Colossus 2 campus locator", -90.04373, 35.02610, 0.012, 0.008),
    ]
    feats = []
    for sid, label, lon, lat, dlon, dlat in items:
        feats.append({
            "type": "Feature",
            "properties": {"site": sid, "label": label, "approx": True},
            "geometry": {"type": "Polygon", "coordinates": box(lon, lat, dlon, dlat)},
        })
    return {"type": "FeatureCollection", "features": feats}


if __name__ == "__main__":
    main()
