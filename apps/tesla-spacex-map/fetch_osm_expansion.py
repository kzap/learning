#!/usr/bin/env python3
"""Fetch real OSM building/campus footprints for nationwide expansion sites.

Uses the OpenStreetMap map API (bbox) and writes osm_expansion.js.
Geometry is OSM, not hand-drawn. ODbL.
"""
from __future__ import annotations

import json
import math
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

UA = "learning-map-research/1.0 (educational; https://github.com/kzap/learning)"
OSM_MAP = "https://api.openstreetmap.org/api/0.6/map?bbox={bbox}"

# Tight bboxes: west,south,east,north
SITES = [
    # Tesla
    {"id": "tesla-fremont", "label": "Tesla Fremont Factory", "bbox": (-121.949, 37.484, -121.932, 37.501),
     "match": ("tesla", "fremont factory", "paint shop", "stamping", "plastics", "end-of-line", "model 3")},
    {"id": "tesla-kato", "label": "Tesla Kato Road", "bbox": (-121.934, 37.464, -121.920, 37.475),
     "match": ("tesla", "kato", "cell")},
    {"id": "tesla-nevada", "label": "Gigafactory Nevada", "bbox": (-119.462, 39.528, -119.428, 39.556),
     "match": ("tesla", "gigafactory", "semi", "panasonic", "lfp")},
    {"id": "tesla-buffalo", "label": "Gigafactory New York", "bbox": (-78.852, 42.852, -78.828, 42.868),
     "match": ("tesla", "gigafactory", "riverbend", "solar")},
    {"id": "tesla-lathrop", "label": "Megafactory California — Lathrop", "bbox": (-121.298, 37.792, -121.276, 37.808),
     "match": ("tesla", "megafactory", "megapack")},
    {"id": "tesla-brookshire", "label": "Megafactory Texas — Brookshire", "bbox": (-95.948, 29.770, -95.916, 29.790),
     "match": ("tesla", "megapack", "empire")},
    {"id": "tesla-lithium", "label": "Tesla Lithium Refinery — Robstown", "bbox": (-97.742, 27.705, -97.708, 27.732),
     "match": ("tesla", "lithium")},
    # SpaceX
    {"id": "spacex-hawthorne", "label": "SpaceX Hawthorne", "bbox": (-118.338, 33.914, -118.316, 33.928),
     "match": ("spacex", "rocket road")},
    {"id": "spacex-redmond", "label": "SpaceX Redmond Starlink", "bbox": (-122.048, 47.690, -122.026, 47.704),
     "match": ("spacex", "starlink", "marketplace")},
    {"id": "spacex-mcgregor", "label": "SpaceX McGregor", "bbox": (-97.495, 31.385, -97.430, 31.425),
     "match": ("spacex", "rocket", "test", "raptor", "merlin")},
    {"id": "lc-39a", "label": "KSC LC-39A", "bbox": (-80.612, 28.600, -80.592, 28.616),
     "match": ("39a", "launch", "spacex", "pad")},
    {"id": "roberts-road", "label": "Roberts Road / HangarX / Gigabay", "bbox": (-80.675, 28.534, -80.652, 28.552),
     "match": ("spacex", "hangar", "roberts", "gigabay")},
    {"id": "slc-40", "label": "SLC-40", "bbox": (-80.586, 28.554, -80.568, 28.570),
     "match": ("40", "launch", "spacex", "slc")},
    {"id": "slc-37", "label": "SLC-37", "bbox": (-80.578, 28.524, -80.556, 28.540),
     "match": ("37", "launch", "spacex", "slc", "delta")},
    {"id": "slc-4e", "label": "Vandenberg SLC-4E", "bbox": (-120.622, 34.624, -120.602, 34.640),
     "match": ("4e", "4w", "launch", "spacex", "slc", "landing")},
    {"id": "slc-6", "label": "Vandenberg SLC-6", "bbox": (-120.638, 34.572, -120.614, 34.592),
     "match": ("6", "launch", "spacex", "slc", "delta")},
    # Rocket Lab / Wallops
    {"id": "wallops-main", "label": "Wallops Main Base", "bbox": (-75.482, 37.928, -75.450, 37.952),
     "match": ("wallops", "nasa", "kwal")},
    {"id": "mars-pads", "label": "MARS / Rocket Lab pads", "bbox": (-75.500, 37.824, -75.478, 37.842),
     "match": ("launch", "pad", "mars", "rocket lab", "0a", "0b", "lc-2", "lc-3", "neutron")},
    {"id": "rl-aic", "label": "Rocket Lab Neutron AIC", "bbox": (-75.524, 37.862, -75.504, 37.878),
     "match": ("rocket lab", "neutron", "wallops")},
    {"id": "rl-hq", "label": "Rocket Lab Long Beach", "bbox": (-118.152, 33.824, -118.132, 33.838),
     "match": ("rocket lab", "mcgowen")},
    {"id": "rl-middle-river", "label": "Rocket Lab Middle River", "bbox": (-76.446, 39.324, -76.422, 39.340),
     "match": ("rocket lab", "eastern", "lockheed", "vertical")},
    {"id": "rl-stennis", "label": "Stennis Archimedes stand", "bbox": (-89.610, 30.350, -89.578, 30.374),
     "match": ("stennis", "rocket lab", "a-3", "archimedes", "test")},
    {"id": "rl-solaero", "label": "Rocket Lab SolAero Albuquerque", "bbox": (-106.540, 35.048, -106.522, 35.062),
     "match": ("solaero", "rocket lab", "research")},
    # Anduril
    {"id": "anduril-hq", "label": "Anduril HQ — The Press", "bbox": (-117.928, 33.688, -117.910, 33.700),
     "match": ("anduril", "press", "times")},
    {"id": "arsenal-1", "label": "Anduril Arsenal-1", "bbox": (-82.940, 39.772, -82.910, 39.790),
     "match": ("anduril", "arsenal", "rickenbacker", "elizabeth")},
    {"id": "anduril-mchenry", "label": "Anduril McHenry SRM", "bbox": (-89.112, 30.690, -89.078, 30.716),
     "match": ("anduril", "rocket", "mchenry", "motor")},
    {"id": "anduril-quonset", "label": "Anduril Quonset UUV", "bbox": (-71.440, 41.604, -71.416, 41.620),
     "match": ("anduril", "quonset", "jones")},
    {"id": "anduril-atlanta", "label": "Anduril Atlanta", "bbox": (-84.444, 33.806, -84.426, 33.820),
     "match": ("anduril", "altius", "hills")},
    # Saronic
    {"id": "saronic-franklin", "label": "Saronic Franklin Shipyard", "bbox": (-91.556, 29.812, -91.534, 29.828),
     "match": ("saronic", "gulf craft", "boro", "shipyard")},
    {"id": "saronic-hq", "label": "Saronic Austin HQ", "bbox": (-97.768, 30.214, -97.754, 30.224),
     "match": ("saronic", "industrial")},
]

KEEP_BUILDING = {
    "yes", "industrial", "manufacture", "warehouse", "hangar", "factory",
    "commercial", "office", "roof",
}
SKIP_NAME = (
    "marriott", "laquinta", "extended stay", "hotel", "inn", "starbucks",
    "mcdonald", "walmart", "church", "school", "apartment",
)


def fetch_map(bbox):
    west, south, east, north = bbox
    url = OSM_MAP.format(bbox=f"{west},{south},{east},{north}")
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except Exception as e:
            wait = 2 ** attempt
            print(f"  retry {attempt+1} after {e} (sleep {wait}s)")
            time.sleep(wait)
    raise RuntimeError(f"failed to fetch {url}")


def tags_of(el):
    return {t.get("k"): t.get("v") for t in el.findall("tag")}


def ring_area(coords):
    if len(coords) < 4:
        return 0.0
    a = 0.0
    for i in range(len(coords) - 1):
        x1, y1 = coords[i]
        x2, y2 = coords[i + 1]
        a += x1 * y2 - x2 * y1
    return abs(a) / 2.0


def round_coords(coords):
    return [[round(x, 6), round(y, 6)] for x, y in coords]


def way_coords(way, nodes):
    coords = []
    for nd in way.findall("nd"):
        n = nodes.get(nd.get("ref"))
        if n:
            coords.append([n[0], n[1]])
    return coords


def name_blob(tags):
    parts = [
        tags.get("name", ""),
        tags.get("official_name", ""),
        tags.get("operator", ""),
        tags.get("brand", ""),
        tags.get("alt_name", ""),
        tags.get("old_name", ""),
        tags.get("industrial", ""),
        tags.get("aeroway", ""),
        tags.get("man_made", ""),
    ]
    return " ".join(parts).lower()


def relevant(tags, match, area):
    blob = name_blob(tags)
    if any(s in blob for s in SKIP_NAME):
        return False
    named_hit = any(m in blob for m in match)
    building = tags.get("building")
    landuse = tags.get("landuse")
    aeroway = tags.get("aeroway")
    man_made = tags.get("man_made")
    industrial = tags.get("industrial")

    if named_hit and (building or landuse or aeroway or man_made or industrial or tags.get("amenity") == "ferry_terminal"):
        return True
    if aeroway in {"launchpad", "launch_complex", "apron", "hangar"}:
        return True
    if man_made in {"works", "launch_pad"}:
        return True
    if landuse == "industrial" and (named_hit or area > 2e-7):
        return True
    if building in KEEP_BUILDING and named_hit:
        return True
    # Large industrial buildings inside a tight campus bbox
    if building in {"industrial", "manufacture", "hangar", "warehouse"} and area > 8e-8:
        return True
    if building in {"industrial", "manufacture", "hangar"} and area > 3e-8:
        return True
    return False


def feature_from_way(way, nodes, site, tags):
    coords = way_coords(way, nodes)
    if len(coords) < 2:
        return None
    closed = len(coords) > 3 and coords[0] == coords[-1]
    geom = (
        {"type": "Polygon", "coordinates": [round_coords(coords)]}
        if closed
        else {"type": "LineString", "coordinates": round_coords(coords)}
    )
    osm_id = f"way/{way.get('id')}"
    label = tags.get("name") or site["label"]
    key = f"{site['id']}__{way.get('id')}"
    return {
        "type": "Feature",
        "properties": {
            "osm_id": osm_id,
            "key": key,
            "site": site["id"],
            "label": label,
            "name": tags.get("name") or "",
            "building": tags.get("building") or "",
            "landuse": tags.get("landuse") or "",
        },
        "geometry": geom,
        "_area": ring_area(coords) if closed else 0.0,
        "_named": bool(tags.get("name")),
    }


def feature_from_relation(rel, ways, nodes, site, tags):
    outers = []
    for m in rel.findall("member"):
        if m.get("type") != "way" or m.get("role") not in ("outer", ""):
            continue
        way = ways.get(m.get("ref"))
        if not way:
            continue
        coords = way_coords(way, nodes)
        if len(coords) >= 4:
            if coords[0] != coords[-1]:
                coords.append(coords[0])
            outers.append(round_coords(coords))
    if not outers:
        return None
    geom = (
        {"type": "Polygon", "coordinates": [outers[0]]}
        if len(outers) == 1
        else {"type": "MultiPolygon", "coordinates": [[o] for o in outers]}
    )
    osm_id = f"relation/{rel.get('id')}"
    label = tags.get("name") or site["label"]
    key = f"{site['id']}__r{rel.get('id')}"
    area = sum(ring_area(o) for o in outers)
    return {
        "type": "Feature",
        "properties": {
            "osm_id": osm_id,
            "key": key,
            "site": site["id"],
            "label": label,
            "name": tags.get("name") or "",
            "building": tags.get("building") or "",
            "landuse": tags.get("landuse") or "",
        },
        "geometry": geom,
        "_area": area,
        "_named": bool(tags.get("name")),
    }


def extract(xml_bytes, site):
    root = ET.fromstring(xml_bytes)
    nodes = {}
    for n in root.findall("node"):
        nodes[n.get("id")] = (float(n.get("lon")), float(n.get("lat")))
    ways = {w.get("id"): w for w in root.findall("way")}
    feats = []
    used_ways = set()

    for rel in root.findall("relation"):
        tags = tags_of(rel)
        # estimate area later
        feat = feature_from_relation(rel, ways, nodes, site, tags)
        if not feat:
            continue
        if relevant(tags, site["match"], feat["_area"]):
            feats.append(feat)
            for m in rel.findall("member"):
                if m.get("type") == "way":
                    used_ways.add(m.get("ref"))

    for way in root.findall("way"):
        if way.get("id") in used_ways:
            continue
        tags = tags_of(way)
        coords = way_coords(way, nodes)
        closed = len(coords) > 3 and coords[0] == coords[-1]
        area = ring_area(coords) if closed else 0.0
        if not relevant(tags, site["match"], area):
            continue
        feat = feature_from_way(way, nodes, site, tags)
        if feat:
            feats.append(feat)

    # Prefer named + larger footprints; cap unnamed clutter.
    feats.sort(key=lambda f: (f["_named"], f["_area"]), reverse=True)
    kept = []
    unnamed = 0
    for f in feats:
        if not f["_named"]:
            unnamed += 1
            if unnamed > 18:
                continue
        kept.append(f)
        if len(kept) >= 28:
            break
    for f in kept:
        f.pop("_area", None)
        f.pop("_named", None)
    return kept


def main():
    all_feats = []
    summary = []
    for i, site in enumerate(SITES):
        print(f"[{i+1}/{len(SITES)}] {site['id']} {site['bbox']}")
        xml_bytes = fetch_map(site["bbox"])
        feats = extract(xml_bytes, site)
        print(f"  kept {len(feats)}")
        for f in feats[:8]:
            p = f["properties"]
            print(f"    {p['osm_id']:<22} {p['label'][:50]}")
        all_feats.extend(feats)
        summary.append((site["id"], len(feats)))
        time.sleep(0.6)

    # Dedup by osm_id, keep first
    seen = set()
    uniq = []
    for f in all_feats:
        oid = f["properties"]["osm_id"]
        if oid in seen:
            continue
        seen.add(oid)
        uniq.append(f)

    fc = {"type": "FeatureCollection", "features": uniq}
    out = (
        "// Footprints from OpenStreetMap (ODbL). Fetched 2026-12-29 via OSM map API.\n"
        "// Nationwide expansion sites: Tesla, SpaceX, Anduril, Rocket Lab, Saronic, Wallops.\n"
        "window.OSM_EXPANSION = "
        + json.dumps(fc, separators=(",", ":"))
        + ";\n"
    )
    with open("osm_expansion.js", "w") as fh:
        fh.write(out)
    print(f"\nwrote osm_expansion.js  ({len(uniq)} features)")
    for sid, n in summary:
        print(f"  {sid:<22} {n}")


if __name__ == "__main__":
    main()
