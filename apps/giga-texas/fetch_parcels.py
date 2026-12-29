#!/usr/bin/env python3
"""
Pull REAL parcel geometry from the Travis (TCAD) and Bastrop (BCAD) appraisal
district ArcGIS feature services.

=============================== LIMITATIONS ===============================
1. NEITHER service publishes an owner-name field. Verified empirically:
      UPPER(OWNER) LIKE '%GAPPED%'  ->  "Invalid field: OWNER"
   Parcels here are therefore selected GEOGRAPHICALLY, by spatial intersect
   with the known site footprints. A parcel in the "site" tier means
   "this parcel underlies or touches the known built footprint" --
   it does NOT mean "a Musk entity owns this". PROP_ID is emitted so that
   ownership can be confirmed by hand at the county CAD property search.

2. TCAD returns NULL for every attribute except PROP_ID (no SITUS, no
   LAND_VALUE, no area). Acreage for Travis parcels is therefore computed
   geodesically from the returned geometry, not read from the CAD.
   BCAD does publish CALC_ACRE, so for Bastrop we keep both and can compare.
===========================================================================

Outputs parcels.js -> window.PARCELS
"""
import json
import math
import urllib.parse
import urllib.request

UA = {"User-Agent": "giga-texas-map-research/1.0"}

TCAD = "https://services.arcgis.com/0L95CJ0VTaxqcmED/arcgis/rest/services/EXTERNAL_tcad_parcel/FeatureServer/0/query"
BCAD = "https://services.arcgis.com/0L95CJ0VTaxqcmED/arcgis/rest/services/EXTERNAL_bcad_parcels/FeatureServer/0/query"

R_AUTHALIC = 6371007.181  # m, WGS84 authalic radius
SQM_PER_ACRE = 4046.8564224

# Context-tier parcels below this size are dropped. The sweeps otherwise pull
# in ~800 suburban house lots around Del Valle, which say nothing about
# industrial land assembly and bloat the payload.
CONTEXT_MIN_ACRES = 5.0


# ----------------------------------------------------------------- geometry
def ring_area_m2(ring):
    """Spherical excess on the authalic sphere. Well under 0.1% error at
    parcel scale. Returns signed area in m^2."""
    if len(ring) < 4:
        return 0.0
    total = 0.0
    for i in range(len(ring) - 1):
        lon1, lat1 = math.radians(ring[i][0]), math.radians(ring[i][1])
        lon2, lat2 = math.radians(ring[i + 1][0]), math.radians(ring[i + 1][1])
        total += (lon2 - lon1) * (2 + math.sin(lat1) + math.sin(lat2))
    return total * R_AUTHALIC * R_AUTHALIC / 2.0


def geom_acres(geom):
    """Outer rings minus holes, in acres."""
    if not geom:
        return None
    t = geom.get("type")
    polys = []
    if t == "Polygon":
        polys = [geom["coordinates"]]
    elif t == "MultiPolygon":
        polys = geom["coordinates"]
    else:
        return None
    m2 = 0.0
    for poly in polys:
        for i, ring in enumerate(poly):
            a = abs(ring_area_m2(ring))
            m2 += a if i == 0 else -a
    return round(m2 / SQM_PER_ACRE, 2)


# -------------------------------------------------------------------- http
def post(url, params):
    req = urllib.request.Request(url, data=urllib.parse.urlencode(params).encode(), headers=UA)
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.load(r)


def query_by_polygon(url, rings, fields):
    geom = {"rings": rings, "spatialReference": {"wkid": 4326}}
    return post(url, {
        "geometry": json.dumps(geom),
        "geometryType": "esriGeometryPolygon",
        "inSR": "4326",
        "outSR": "4326",
        "spatialRel": "esriSpatialRelIntersects",
        "outFields": ",".join(fields),
        "returnGeometry": "true",
        "f": "geojson",
    })


def envelope(cx, cy, half):
    return [[[cx - half, cy - half], [cx + half, cy - half],
             [cx + half, cy + half], [cx - half, cy + half],
             [cx - half, cy - half]]]


# ------------------------------------------------------ selection geometry
osm_txt = open("osm.js").read()
osm = json.loads(osm_txt[osm_txt.index("{"): osm_txt.rindex("}") + 1])
foot = {f["properties"]["key"]: f for f in osm["features"]}


def rings_of(key):
    g = foot[key]["geometry"]
    assert g["type"] == "Polygon", key
    return g["coordinates"]


TCAD_FIELDS = ["PROP_ID"]  # everything else is NULL in this service
BCAD_FIELDS = ["PROP_ID", "CALC_ACRE", "ABST_NAME", "SUB_NAME", "CITY", "DEED"]

# tier "site"    = intersects a known built footprint -> shown by default
# tier "context" = nearby land, ownership entirely unknown -> off by default
JOBS = [
    ("Giga Texas parcel",     TCAD, TCAD_FIELDS, rings_of("giga_main"),        "travis",  "site"),
    ("Giga Texas substation", TCAD, TCAD_FIELDS, rings_of("giga_substation"),  "travis",  "site"),
    ("SpaceX Bastrop land",   BCAD, BCAD_FIELDS, rings_of("spacex_landuse"),   "bastrop", "site"),
    ("Starlink factory",      BCAD, BCAD_FIELDS, rings_of("starlink_factory"), "bastrop", "site"),
    ("Boring Co / Snailbrook", BCAD, BCAD_FIELDS, rings_of("boring_landuse"),  "bastrop", "site"),
    # Context sweeps: land AROUND the known sites. Ownership entirely unknown.
    # Included so the parcel fabric / assembly pattern is visible, and so the
    # published "2,000-2,500 ac" Giga Texas figures can be sanity-checked
    # against how much adjacent land actually exists.
    ("Nearby parcel",         BCAD, BCAD_FIELDS, envelope(-97.4050, 30.1550, 0.014), "bastrop", "context"),
    ("Nearby parcel",         TCAD, TCAD_FIELDS, envelope(-97.6187, 30.2209, 0.020), "travis",  "context"),
]

uniq = {}
print(f"{'selection':<24}{'parcels':>8}{'CAD acres':>12}{'geo acres':>12}")
print("-" * 56)

for label, url, fields, rings, county, tier in JOBS:
    try:
        res = query_by_polygon(url, rings, fields)
    except Exception as e:  # noqa: BLE001
        print(f"{label:<24}  ERROR {e}")
        continue

    feats = res.get("features") or []
    cad_ac = geo_ac = 0.0
    for ft in feats:
        p = ft.setdefault("properties", {})
        pid = p.get("PROP_ID")
        key = f"{county}:{pid}"

        ga = geom_acres(ft.get("geometry"))
        ca = p.get("CALC_ACRE")
        p["_county"] = county
        p["_geo_acres"] = ga
        p["_cad_acres"] = round(ca, 2) if isinstance(ca, (int, float)) else None
        p["_acres"] = p["_cad_acres"] if p["_cad_acres"] else ga
        p["_cad_url"] = (
            f"https://travis.prodigycad.com/property-detail/{pid}"
            if county == "travis"
            else f"https://esearch.bastropcad.org/Property/View/{pid}"
        )
        if ga:
            geo_ac += ga
        if p["_cad_acres"]:
            cad_ac += p["_cad_acres"]

        # site tier always wins over context tier on collision
        if key not in uniq:
            # Context sweeps drag in hundreds of small residential lots that
            # tell us nothing about industrial land assembly. Keep only
            # meaningful tracts in the context tier.
            if tier == "context" and (ga or 0) < CONTEXT_MIN_ACRES:
                continue
            p["_site"] = label
            p["_tier"] = tier
            uniq[key] = ft
        elif uniq[key]["properties"]["_tier"] == "context" and tier == "site":
            uniq[key]["properties"]["_site"] = label
            uniq[key]["properties"]["_tier"] = "site"

    print(f"{label:<24}{len(feats):>8}{cad_ac:>12.1f}{geo_ac:>12.1f}")

feats = list(uniq.values())
fc = {"type": "FeatureCollection", "features": feats}

with open("parcels.js", "w") as f:
    f.write("// REAL parcel geometry: Travis CAD + Bastrop CAD ArcGIS feature services.\n")
    f.write("// Selected GEOGRAPHICALLY (spatial intersect), NOT by ownership --\n")
    f.write("// neither service publishes an owner field. A parcel here means\n")
    f.write("// 'underlies/touches the known site', NOT 'a Musk entity owns it'.\n")
    f.write("// _tier: 'site' = under a known footprint | 'context' = nearby, owner unknown\n")
    f.write("// _geo_acres computed geodesically from geometry; TCAD publishes no acreage.\n")
    f.write("window.PARCELS = ")
    json.dump(fc, f, separators=(",", ":"))
    f.write(";\n")

print("-" * 56)
site = [f for f in feats if f["properties"]["_tier"] == "site"]
ctx = [f for f in feats if f["properties"]["_tier"] == "context"]


def tot(rows, k):
    return sum(r["properties"].get(k) or 0 for r in rows)


print(f"site parcels    : {len(site):>4}   geo {tot(site,'_geo_acres'):>9,.1f} ac")
print(f"context parcels : {len(ctx):>4}   geo {tot(ctx,'_geo_acres'):>9,.1f} ac")
print(f"wrote parcels.js ({len(feats)} unique parcels)")

print("\nSite parcels in detail:")
for ft in sorted(site, key=lambda x: -(x["properties"].get("_geo_acres") or 0)):
    p = ft["properties"]
    print(f"  {p['_county']:<8} PROP_ID {str(p['PROP_ID']):<8} "
          f"geo {str(p['_geo_acres']):>9} ac  cad {str(p['_cad_acres']):>8} ac  {p['_site']}")
