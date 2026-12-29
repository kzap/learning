#!/usr/bin/env python3
"""Filter the Overpass dump to the footprints we actually want, emit osm.js."""
import json

KEEP = {
    "way/990257143": ("giga_main", "Tesla Gigafactory Texas — main building"),
    "way/1217222658": ("giga_substation", "Tesla Battery Substation"),
    "way/1120074881": ("spacex_landuse", "SpaceX Bastrop — industrial land"),
    "way/1120074883": ("starlink_factory", "Starlink Factory building"),
    "way/1120074893": ("boring_landuse", "The Boring Company — industrial land"),
    "way/1120074889": ("snailbrook_rd_a", "Snailbrook street"),
    "way/1120074891": ("snailbrook_rd_b", "Snailbrook street"),
    "way/1254113997": ("hyperloop_plaza", "Hyperloop Plaza access"),
}

src = json.load(open("osm_sites.geojson"))
out = []
for f in src["features"]:
    oid = f["properties"]["osm_id"]
    if oid not in KEEP:
        continue
    key, label = KEEP[oid]
    props = {k: v for k, v in f["properties"].items()}
    props["key"] = key
    props["label"] = label
    out.append({"type": "Feature", "properties": props, "geometry": f["geometry"]})

fc = {"type": "FeatureCollection", "features": out}
with open("osm.js", "w") as fh:
    fh.write("// Footprints from OpenStreetMap via Overpass API. ODbL licensed.\n")
    fh.write("// Fetched for this map; not hand-drawn.\n")
    fh.write("window.OSM_FOOTPRINTS = ")
    json.dump(fc, fh, separators=(",", ":"))
    fh.write(";\n")

print(f"wrote osm.js with {len(out)} features")
for f in out:
    print("   ", f["properties"]["key"], f["geometry"]["type"])
