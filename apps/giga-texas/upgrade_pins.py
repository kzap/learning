#!/usr/bin/env python3
"""
Attempt to upgrade the 9 placeholder-position sites to real coordinates.

Two legitimate methods only:
  A) Nominatim geocode of an actual street address.
  B) Overpass name/brand search inside the cluster bboxes.

Anything not resolved by A or B STAYS a placeholder. Snapping a pin to a
parcel centroid just because the parcel is nearby would be fabrication --
we have no owner data, so we cannot attribute a parcel to a project.
"""
import json
import time
import urllib.parse
import urllib.request

UA = {"User-Agent": "giga-texas-map-research/1.0 (parcel+geocode verification)"}

NOMINATIM = "https://nominatim.openstreetmap.org/search?"
OVERPASS = "https://overpass-api.de/api/interpreter"


def nominatim(q, viewbox=None):
    p = {"q": q, "format": "jsonv2", "limit": 5, "addressdetails": 1}
    if viewbox:
        p["viewbox"] = viewbox
        p["bounded"] = 1
    req = urllib.request.Request(NOMINATIM + urllib.parse.urlencode(p), headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


def overpass(ql):
    req = urllib.request.Request(
        OVERPASS, data=urllib.parse.urlencode({"data": ql}).encode(), headers=UA)
    with urllib.request.urlopen(req, timeout=180) as r:
        return json.load(r)


# --------------------------------------------------------------- A) geocode
# Bastrop-area viewbox: W,N,E,S
BASTROP_VB = "-97.50,30.22,-97.31,30.08"

ADDRESS_TARGETS = [
    ("x-corp-hq", "865 FM 1209, Bastrop, TX 78602"),
    ("x-corp-hq", "865 Farm to Market Road 1209, Bastrop, Texas"),
]

print("=" * 70)
print("A) NOMINATIM ADDRESS GEOCODING")
print("=" * 70)
geocoded = {}
for key, q in ADDRESS_TARGETS:
    try:
        res = nominatim(q, BASTROP_VB)
    except Exception as e:  # noqa: BLE001
        print(f"  {q}\n     ERROR {e}")
        time.sleep(1.2)
        continue
    print(f"\n  query: {q}")
    if not res:
        print("     no result")
    for r in res:
        lat, lon = float(r["lat"]), float(r["lon"])
        print(f"     {lat:.6f}, {lon:.6f}  [{r.get('type')}/{r.get('category')}] "
              f"{r.get('display_name','')[:80]}")
        if key not in geocoded:
            geocoded[key] = {
                "lat": round(lat, 6), "lon": round(lon, 6),
                "matched": r.get("display_name"),
                "osm": f"{r.get('osm_type')}/{r.get('osm_id')}",
                "precision": r.get("type"),
                "query": q,
            }
    time.sleep(1.2)

# --------------------------------------------------------------- B) overpass
print("\n" + "=" * 70)
print("B) OVERPASS NAME SEARCH (Bastrop + Travis clusters)")
print("=" * 70)

NAMES = ["Neuralink", "Gigasat", "Giga ?[Ss]at", "Project Echo", "Project Amazing",
         "X Corp", "xAI", "SpaceXAI", "Terafab", "Cortex",
         "solar cell", "turbine", "cafeteria", "test track"]

# two bboxes: bastrop cluster, giga texas cluster  (S,W,N,E)
BBOXES = {
    "bastrop": "30.10,-97.47,30.21,-97.33",
    "giga": "30.18,-97.66,30.26,-97.58",
}

found = []
for label, bbox in BBOXES.items():
    parts = []
    for n in NAMES:
        for k in ("name", "operator", "brand", "short_name"):
            parts.append(f'nwr["{k}"~"{n}",i]({bbox});')
    ql = "[out:json][timeout:120];(" + "".join(parts) + ");out center tags;"
    try:
        res = overpass(ql)
    except Exception as e:  # noqa: BLE001
        print(f"\n  {label}: ERROR {e}")
        continue
    els = res.get("elements", [])
    print(f"\n  {label}: {len(els)} matching OSM objects")
    for el in els:
        t = el.get("tags", {})
        c = el.get("center") or {"lat": el.get("lat"), "lon": el.get("lon")}
        nm = t.get("name") or t.get("operator") or t.get("brand") or "(unnamed)"
        if c.get("lat") is None:
            continue
        print(f"     {el['type']}/{el['id']:<12} {c['lat']:.5f},{c['lon']:.5f}  "
              f"{nm[:44]:<46}{t.get('landuse') or t.get('building') or t.get('amenity') or ''}")
        found.append({
            "cluster": label, "osm": f"{el['type']}/{el['id']}",
            "lat": round(c["lat"], 6), "lon": round(c["lon"], 6),
            "name": nm, "tags": t,
        })

out = {"geocoded": geocoded, "osm_name_hits": found}
with open("upgrade_candidates.json", "w") as f:
    json.dump(out, f, indent=2)

print("\n" + "=" * 70)
print(f"geocoded addresses : {len(geocoded)}")
print(f"osm name hits      : {len(found)}")
print("wrote upgrade_candidates.json")
