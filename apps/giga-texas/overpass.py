#!/usr/bin/env python3
"""Pull real footprints for Musk-entity sites from OSM Overpass -> GeoJSON."""
import json
import urllib.parse
import urllib.request

UA = "giga-texas-map-research/1.0 (personal research)"
OVERPASS = "https://overpass-api.de/api/interpreter"

# Two areas of interest: Giga Texas (Travis Co) and the Bastrop cluster.
QUERY = """
[out:json][timeout:120];
(
  // --- Giga Texas / Del Valle area ---
  nwr["name"~"Tesla",i](30.19,-97.68,30.26,-97.58);
  // --- Bastrop cluster: SpaceX, Boring Co, Snailbrook, Hyperloop Plaza ---
  nwr["name"~"SpaceX|Boring Company|Snailbrook|Hyperloop|Starlink",i](30.10,-97.46,30.20,-97.35);
);
out geom tags;
"""


def run(q):
    data = urllib.parse.urlencode({"data": q}).encode()
    req = urllib.request.Request(OVERPASS, data=data, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=180) as r:
        return json.load(r)


res = run(QUERY)
print(f"elements: {len(res['elements'])}")

features = []
for el in res["elements"]:
    tags = el.get("tags", {})
    name = tags.get("name", "(unnamed)")
    etype = el["type"]

    geom = None
    if etype == "node":
        geom = {"type": "Point", "coordinates": [el["lon"], el["lat"]]}
    elif etype == "way" and el.get("geometry"):
        coords = [[p["lon"], p["lat"]] for p in el["geometry"]]
        if len(coords) > 3 and coords[0] == coords[-1]:
            geom = {"type": "Polygon", "coordinates": [coords]}
        else:
            geom = {"type": "LineString", "coordinates": coords}
    elif etype == "relation":
        outers = [
            [[p["lon"], p["lat"]] for p in m["geometry"]]
            for m in el.get("members", [])
            if m.get("role") == "outer" and m.get("geometry")
        ]
        if outers:
            geom = {"type": "MultiPolygon", "coordinates": [[o] for o in outers]}

    if not geom:
        continue

    features.append({
        "type": "Feature",
        "properties": {"osm_id": f'{etype}/{el["id"]}', "name": name, **tags},
        "geometry": geom,
    })
    kind = geom["type"]
    keys = ",".join(k for k in ("landuse", "building", "industrial", "operator", "place") if k in tags)
    print(f"  {name[:48]:<50} {kind:<14} {etype}/{el['id']}  [{keys}]")

fc = {"type": "FeatureCollection", "features": features}
with open("osm_sites.geojson", "w") as f:
    json.dump(fc, f)
print(f"\nwrote osm_sites.geojson  ({len(features)} features)")
