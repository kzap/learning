#!/usr/bin/env python3
"""Rebuild atlas footprints with strict operator matching.

Drops neighboring retail, warehouse, and unrelated industrial outlines that
loose bbox queries previously attached to a site. Adds Overpass
telecom=data_center / operator matches for data-center campuses.
Removes unverified approximate rectangles.
"""
from __future__ import annotations

import json
import math
import re
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "apps" / "tesla-spacex-map"
UA = "learning-map-research/1.0 (educational; https://github.com/kzap/learning)"
OVERPASS = "https://overpass.kumi.systems/api/interpreter"

DENY = (
    "office depot", "fedex", "walmart", "target", "costco", "starbucks",
    "mcdonald", "hotel", "marriott", "apartment", "church", "school",
    "home depot", "lowe", "cvs", "walgreens", "best buy", "showroom",
    "rental car", "copart", "folger", "buzzi", "univar", "indorama",
    "daikin", "nucor", "westlake", "kruger", "air products", "konami",
    "rebel party", "airbus", "ntt", "cloudhq", "powerhouse", "h5 ashburn",
    "cyrusone", "nautilus", "amazon dwa", "puget sound energy",
    "cdot maintenance", "harry reid", "willow wellness", "s&s fashion",
    "us air conditioning", "distribution now", "triangle design",
    "national emblem", "ismocars", "ses sovann", "ba moto", "lalonde",
    "ship & shore", "howard turner", "ahw", "o'neill", "johnson",
    "building a", "building b", "building d", "building e", "building f",
    "building g", "building h", "building n", "building s",
    "212 business park", "prologis", "greenriver corporate", "alderra",
    "west valley", "park kent", "valley freeway", "kent 72",
    "ryerson", "launch complex 12", "launch complex 11",
    "launch complex 1, 2, 3, 4", "bomarc", "central timing",
    "marine repair", "thomas h. allen", "cummings research park",
    "centrale de beauharnois", "morgan energy", "qts richmond",
    "ric2", "empire west",
)

# Tokens that must appear in the OSM name/operator for a feature to stay
# attached to a site. Fallback labels applied by the old fetcher are ignored
# unless the real OSM name also matches.
SITE_TOKENS = {
    "blue-kent": ("blue origin",),
    "blue-huntsville": ("blue origin",),
    "blue-lc36": ("launch complex 36", "slc-36", "lc-36", "new glenn"),
    "ula-decatur": ("ula", "united launch"),
    "ula-slc41": ("slc-41", "space launch complex 41", "flame trench slc-41"),
    "relativity-lb": ("relativity",),
    "boeing-michoud": ("michoud",),
    "lm-waterton": ("lockheed",),
    "spaceport-america": ("spaceport america", "space operations facility"),
    "mda-brampton": ("mda",),
    "stargate-abilene": ("lancium", "crusoe", "stargate"),
    "colossus-memphis": ("colossus", "xai", "x.ai"),
    "eq-ashburn": ("equinix",),
    "google-dalles": ("google",),
    "meta-henrico": ("meta henrico", "meta"),
    "ms-quincy": ("microsoft", "columbia data center"),
    "ovh-beauharnois": ("ovh",),
    "qscale-q01": ("qscale",),
    "aws-susquehanna": ("aws", "amazon", "susquehanna steam"),
    "switch-supernap": ("switch", "supernap"),
    "tesla-fremont": ("tesla", "stamping", "paint shop", "plastics", "die casting"),
    "tesla-kato": ("tesla", "kato"),
    "tesla-lathrop": ("tesla", "megafactory"),
    "tesla-brookshire": ("tesla", "megafactory"),
}


def load_js_var(path: Path, var: str):
    text = path.read_text()
    m = re.search(rf"window\.{var}\s*=\s*", text)
    if not m:
        raise SystemExit(f"missing {var} in {path}")
    obj, _ = json.JSONDecoder().raw_decode(text[m.end():])
    return obj


def blob(props: dict) -> str:
    return " ".join(
        str(props.get(k) or "")
        for k in ("name", "operator", "brand", "label")
    ).lower()


def denied(props: dict) -> bool:
    text = blob(props)
    if props.get("building") in {"retail", "commercial"} and "tesla" not in text and "spacex" not in text and "rocket lab" not in text:
        return True
    if props.get("shop"):
        return True
    return any(d in text for d in DENY)


def tokens_for(site_id: str, site: dict | None) -> tuple[str, ...]:
    if site_id in SITE_TOKENS:
        return SITE_TOKENS[site_id]
    tokens = []
    if site:
        for key in ("operator", "company", "name"):
            val = str(site.get(key) or "").lower()
            for part in re.split(r"[^a-z0-9]+", val):
                if len(part) >= 4 and part not in {"data", "center", "campus", "site", "space", "plant"}:
                    tokens.append(part)
    # always allow the site id stem
    tokens.append(site_id.replace("-", " "))
    return tuple(dict.fromkeys(tokens))


def named_match(props: dict, tokens: tuple[str, ...]) -> bool:
    # Prefer the real OSM name/operator. The old fetcher copied the site
    # label onto unnamed neighbors, so label alone is not evidence.
    text = " ".join(str(props.get(k) or "") for k in ("name", "operator", "brand")).lower()
    if not text.strip():
        return False
    return any(tok in text for tok in tokens)


def feature_kind(props: dict) -> str:
    if props.get("building") in {"data_center"} or props.get("telecom") == "data_center":
        return "osm_building"
    if props.get("building"):
        return "osm_building"
    if props.get("landuse") or props.get("aeroway"):
        return "osm_campus"
    return "osm_campus"


def centroid(geom: dict):
    coords = []
    if geom["type"] == "Polygon":
        coords = geom["coordinates"][0]
    elif geom["type"] == "MultiPolygon":
        coords = geom["coordinates"][0][0]
    elif geom["type"] == "LineString":
        coords = geom["coordinates"]
    if not coords:
        return None
    xs = [c[0] for c in coords]
    ys = [c[1] for c in coords]
    return (sum(xs) / len(xs), sum(ys) / len(ys))


def point_in_poly(pt, geom) -> bool:
    if not pt or geom["type"] not in {"Polygon", "MultiPolygon"}:
        return False
    rings = geom["coordinates"] if geom["type"] == "Polygon" else geom["coordinates"][0]
    ring = rings[0]
    x, y = pt
    inside = False
    j = len(ring) - 1
    for i in range(len(ring)):
        xi, yi = ring[i]
        xj, yj = ring[j]
        if ((yi > y) != (yj > y)) and (x < (xj - xi) * (y - yi) / ((yj - yi) or 1e-15) + xi):
            inside = not inside
        j = i
    return inside


def load_sites():
    import subprocess
    script = r"""
const fs=require('fs'); const vm=require('vm');
const ctx={window:{}}; ctx.window.window=ctx.window;
const files=['data.js','corridor.js','expansion.js','specs.js','data/taxonomy.js','data/space.js','data/datacenters_us.js','data/datacenters_ca.js'];
for (const f of files) vm.runInNewContext(fs.readFileSync(f,'utf8'), ctx);
const sites=[...(ctx.window.SITES||[]), ...(ctx.window.CORRIDOR_SITES||[]), ...(ctx.window.EXPANSION_SITES||[]), ...(ctx.window.SPACE_SITES||[]), ...(ctx.window.DATACENTER_US_SITES||[]), ...(ctx.window.DATACENTER_CA_SITES||[])];
console.log(JSON.stringify(sites.map(s=>({id:s.id,name:s.name,operator:s.operator||s.entity,company:s.company,industry:s.industry,latlng:s.latlng,category:s.category}))));
"""
    import subprocess
    raw = subprocess.check_output(["node", "-e", script], cwd=str(ROOT))
    return {s["id"]: s for s in json.loads(raw)}


def overpass(query: str):
    req = urllib.request.Request(OVERPASS, data=query.encode(), headers={"User-Agent": UA})
    last = None
    for attempt in range(3):
        try:
            with urllib.request.urlopen(req, timeout=35) as r:
                return json.loads(r.read().decode())
        except Exception as e:
            last = e
            time.sleep(1.5 * (attempt + 1))
    raise RuntimeError(last)


def geom_from_overpass(el):
    if el["type"] == "way" and el.get("geometry"):
        coords = [[round(p["lon"], 6), round(p["lat"], 6)] for p in el["geometry"]]
        if len(coords) >= 4 and coords[0] == coords[-1]:
            return {"type": "Polygon", "coordinates": [coords]}
        return None
    if el["type"] == "relation" and el.get("members"):
        outers = []
        for m in el["members"]:
            if m.get("role") not in {"outer", ""} or not m.get("geometry"):
                continue
            coords = [[round(p["lon"], 6), round(p["lat"], 6)] for p in m["geometry"]]
            if len(coords) >= 4:
                if coords[0] != coords[-1]:
                    coords.append(coords[0])
                outers.append(coords)
        if not outers:
            return None
        if len(outers) == 1:
            return {"type": "Polygon", "coordinates": [outers[0]]}
        return {"type": "MultiPolygon", "coordinates": [[o] for o in outers]}
    return None


def fetch_site_footprints(site: dict, tokens: tuple[str, ...]):
    lat, lon = site["latlng"]
    # ~700 m box
    dlat = 0.007
    dlon = 0.009
    south, north = lat - dlat, lat + dlat
    west, east = lon - dlon, lon + dlon
    name_re = "|".join(re.escape(tok) for tok in tokens if len(tok) >= 4) or "data.?center"
    query = f"""
[out:json][timeout:25];
(
  way["telecom"="data_center"]({south},{west},{north},{east});
  relation["telecom"="data_center"]({south},{west},{north},{east});
  way["building"="data_center"]({south},{west},{north},{east});
  way["name"~"{name_re}",i]({south},{west},{north},{east});
  relation["name"~"{name_re}",i]({south},{west},{north},{east});
  way["operator"~"{name_re}",i]({south},{west},{north},{east});
);
out geom tags;
"""
    data = overpass(query)
    feats = []
    for el in data.get("elements", []):
        tags = el.get("tags") or {}
        props = {
            "osm_id": f"{el['type']}/{el['id']}",
            "key": f"{site['id']}__{el['id']}",
            "site": site["id"],
            "label": tags.get("name") or site["name"],
            "name": tags.get("name") or "",
            "operator": tags.get("operator") or "",
            "building": tags.get("building") or "",
            "landuse": tags.get("landuse") or "",
            "telecom": tags.get("telecom") or "",
            "shop": tags.get("shop") or "",
        }
        if denied(props):
            continue
        dc_tag = tags.get("telecom") == "data_center" or tags.get("building") == "data_center"
        if not (named_match(props, tokens) or (dc_tag and named_match(props, tokens))):
            # unnamed data_center only if operator/name empty AND very close to pin
            if not (dc_tag and not (tags.get("name") or tags.get("operator"))):
                continue
            # still require closeness
        geom = geom_from_overpass(el)
        if not geom:
            continue
        c = centroid(geom)
        if c:
            # reject far outliers
            if abs(c[1] - lat) > 0.012 or abs(c[0] - lon) > 0.015:
                continue
        props["geometry_source"] = feature_kind(props)
        feats.append({"type": "Feature", "properties": props, "geometry": geom})
    return feats


def filter_existing(features, sites):
    kept = []
    campus = {}
    # first pass: named matches
    pending_unnamed = []
    for f in features:
        props = dict(f.get("properties") or {})
        site_id = props.get("site")
        site = sites.get(site_id)
        tokens = tokens_for(site_id, site)
        if denied(props):
            continue
        if named_match(props, tokens):
            props["geometry_source"] = feature_kind(props)
            kept.append({"type": "Feature", "properties": props, "geometry": f["geometry"]})
            if (props.get("landuse") or not props.get("building")) and f["geometry"]["type"] in {"Polygon", "MultiPolygon"}:
                campus.setdefault(site_id, []).append(f["geometry"])
        else:
            pending_unnamed.append(f)
    # second pass: unnamed buildings only if inside a kept campus polygon
    for f in pending_unnamed:
        props = dict(f.get("properties") or {})
        site_id = props.get("site")
        # real OSM name that failed token match is a neighbor
        if (props.get("name") or "").strip():
            continue
        c = centroid(f["geometry"])
        if any(point_in_poly(c, g) for g in campus.get(site_id, [])):
            props["geometry_source"] = feature_kind(props)
            props["label"] = props.get("label") or site_id
            kept.append({"type": "Feature", "properties": props, "geometry": f["geometry"]})
    return kept


def write_fc(path: Path, banner: str, var: str, features, extra: str = ""):
    fc = {"type": "FeatureCollection", "features": features}
    path.write_text(
        banner
        + f"window.{var} = "
        + json.dumps(fc, separators=(",", ":"))
        + ";\n"
        + extra
    )


def main():
    sites = load_sites()
    expansion = load_js_var(ROOT / "osm_expansion.js", "OSM_EXPANSION")["features"]
    industry = load_js_var(ROOT / "osm_industry.js", "OSM_INDUSTRY")["features"]

    filtered_exp = filter_existing(expansion, sites)
    filtered_ind = filter_existing(industry, sites)
    print(f"expansion {len(expansion)} -> {len(filtered_exp)}", flush=True)
    print(f"industry {len(industry)} -> {len(filtered_ind)}", flush=True)

    # Overpass for data centers and space sites that still lack a footprint
    have = {f["properties"].get("site") for f in filtered_ind + filtered_exp}
    targets = [
        s for s in sites.values()
        if s.get("industry") in {"datacenters", "space"} or s["id"] in SITE_TOKENS
    ]
    fetched = []
    for i, site in enumerate(targets, 1):
        tokens = tokens_for(site["id"], site)
        print(f"[{i}/{len(targets)}] overpass {site['id']}", flush=True)
        try:
            feats = fetch_site_footprints(site, tokens)
        except Exception as e:
            print("  error", e)
            feats = []
        print(f"  kept {len(feats)}", flush=True)
        fetched.extend(feats)
        time.sleep(1.1)

    # merge fetched into industry layer
    seen = {f["properties"]["osm_id"] for f in filtered_ind}
    for f in fetched:
        oid = f["properties"]["osm_id"]
        if oid in seen:
            continue
        # also skip if this osm id already kept on expansion
        seen.add(oid)
        filtered_ind.append(f)

    write_fc(
        ROOT / "osm_expansion.js",
        "// Footprints from OpenStreetMap (ODbL). Strict operator/name matching; unrelated neighbors removed 2026-12-30.\n",
        "OSM_EXPANSION",
        filtered_exp,
    )
    write_fc(
        ROOT / "osm_industry.js",
        "// Footprints from OpenStreetMap (ODbL). Strict operator/name/data_center matching; approximate rectangles removed 2026-12-30.\n",
        "OSM_INDUSTRY",
        filtered_ind,
        extra="window.INDUSTRY_BOUNDARIES = {\"type\":\"FeatureCollection\",\"features\":[]};\n",
    )

    outlined = sorted({f["properties"].get("site") for f in filtered_ind + filtered_exp})
    print("outlined sites", len(outlined))
    rel = [f["properties"]["label"] for f in filtered_ind if f["properties"].get("site") == "relativity-lb"]
    print("relativity labels", rel)


if __name__ == "__main__":
    main()
