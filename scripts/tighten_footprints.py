#!/usr/bin/env python3
"""Drop city-name false positives from rebuilt industry footprints."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "apps" / "tesla-spacex-map"

WEAK = {
    "data", "center", "centre", "centers", "centres", "campus", "site", "sites",
    "plant", "space", "power", "powered", "hydro", "planned", "land", "area",
    "north", "south", "east", "west", "united", "states", "canada", "multiple",
    "operators", "operator", "cluster", "metro", "greater", "industrial",
    "ashburn", "winnipeg", "halifax", "calgary", "edmonton", "ajax", "cambridge",
    "leduc", "buffalo", "massena", "montreal", "toronto", "vancouver", "ottawa",
    "dallas", "chicago", "phoenix", "atlanta", "reno", "hillsboro", "quincy",
    "virginia", "texas", "ohio", "oregon", "iowa", "georgia", "arizona",
}

OPERATOR_TOKENS = {
    "eq-ashburn": ("equinix",),
    "eq-dallas": ("equinix",),
    "eq-chicago": ("equinix",),
    "eq-santa-clara": ("equinix",),
    "eq-tr1": ("equinix",),
    "eq-tr2": ("equinix",),
    "eq-vancouver": ("equinix",),
    "dlr-ashburn": ("digital realty", "digitalashburn"),
    "dlr-chicago": ("digital realty",),
    "dlr-hillsboro": ("digital realty",),
    "dlr-santa-clara": ("digital realty",),
    "dlr-tor1": ("digital realty",),
    "aws-ashburn": ("amazon", "aws"),
    "aws-new-albany": ("amazon", "aws"),
    "aws-new-carlisle": ("amazon", "aws"),
    "aws-susquehanna": ("amazon", "aws"),
    "aws-montreal": ("amazon", "aws"),
    "aws-canada-central": ("amazon", "aws"),
    "qts-ashburn": ("qts",),
    "qts-richmond": ("qts",),
    "qts-dfw": ("qts",),
    "qts-atlanta": ("qts",),
    "qts-phoenix": ("qts",),
    "qts-hillsboro": ("qts",),
    "vantage-ashburn": ("vantage",),
    "vantage-phoenix": ("vantage",),
    "vantage-frontier": ("vantage",),
    "vantage-port-washington": ("vantage",),
    "vantage-qc": ("vantage",),
    "vantage-vaughan": ("vantage",),
    "vantage-van": ("vantage",),
    "cloudhq-ashburn": ("cloudhq",),
    "meta-henrico": ("meta", "facebook"),
    "meta-temple": ("meta", "facebook"),
    "meta-el-paso": ("meta", "facebook"),
    "meta-hyperion": ("meta", "facebook"),
    "meta-social-circle": ("meta", "facebook"),
    "meta-new-albany": ("meta", "facebook"),
    "meta-huntsville": ("meta", "facebook"),
    "meta-lebanon": ("meta", "facebook"),
    "meta-altoona": ("meta", "facebook"),
    "meta-papillion": ("meta", "facebook"),
    "meta-dekalb": ("meta", "facebook"),
    "meta-kansas-city": ("meta", "facebook"),
    "meta-mesa": ("meta", "facebook"),
    "meta-eagle-mountain": ("meta", "facebook"),
    "meta-hillsboro": ("meta", "facebook"),
    "meta-prineville": ("meta", "facebook"),
    "meta-cheyenne": ("meta", "facebook"),
    "google-midlothian": ("google",),
    "google-douglasville": ("google",),
    "google-new-albany": ("google",),
    "google-lenoir": ("google",),
    "google-fort-wayne": ("google",),
    "google-papillion": ("google",),
    "google-reno": ("google",),
    "google-dalles": ("google",),
    "google-beauharnois": ("google",),
    "ms-dfw": ("microsoft",),
    "ms-san-antonio": ("microsoft",),
    "ms-atlanta": ("microsoft",),
    "ms-columbus": ("microsoft",),
    "ms-fairwater": ("microsoft", "fairwater"),
    "ms-west-des-moines": ("microsoft",),
    "ms-goodyear": ("microsoft",),
    "ms-quincy": ("microsoft", "columbia data"),
    "ms-cheyenne": ("microsoft",),
    "ms-canada-central": ("microsoft",),
    "apple-maiden": ("apple",),
    "apple-waukee": ("apple",),
    "apple-mesa": ("apple",),
    "apple-reno": ("apple",),
    "switch-atlanta": ("switch",),
    "switch-citadel": ("switch", "citadel"),
    "switch-supernap": ("switch", "supernap"),
    "cyrusone-sa": ("cyrusone",),
    "compass-red-oak": ("compass",),
    "sabey-quincy": ("sabey", "intergate"),
    "coresite-santa-clara": ("coresite",),
    "ovh-beauharnois": ("ovh",),
    "estruxture-mtl": ("estruxture",),
    "estruxture-cal": ("estruxture",),
    "estruxture-van": ("estruxture",),
    "estruxture-tor1": ("estruxture",),
    "cologix-toronto": ("cologix",),
    "cologix-ottawa": ("cologix",),
    "cologix-montreal": ("cologix",),
    "cologix-vancouver": ("cologix",),
    "qscale-q01": ("qscale",),
    "telus-kamloops": ("telus",),
    "colossus-memphis": ("colossus", "xai"),
    "colossus2-memphis": ("colossus", "xai"),
    "stargate-abilene": ("lancium", "crusoe", "stargate"),
}

CLUSTER_SITES = {
    "winnipeg-dc", "halifax-dc", "edmonton-dc", "ajax-dc", "cambridge-dc",
    "leduc-dc", "strathcona-dc", "buffalo-dc", "massena-dc", "manassas-dc",
    "culpeper-dc", "elk-grove-dc", "secaucus-dc", "weehawken-dc", "becancour-dc",
}


def load():
    text = (ROOT / "osm_industry.js").read_text()
    m = re.search(r"window\.OSM_INDUSTRY\s*=\s*", text)
    obj, _ = json.JSONDecoder().raw_decode(text[m.end():])
    return obj


def keep(props: dict) -> bool:
    site = props.get("site") or ""
    name = (props.get("name") or "").lower()
    operator = (props.get("operator") or "").lower()
    blob = f"{name} {operator}"
    dc = props.get("telecom") == "data_center" or props.get("building") == "data_center"
    if site in CLUSTER_SITES:
        return dc or "data center" in blob or "data centre" in blob
    tokens = OPERATOR_TOKENS.get(site)
    if tokens:
        if any(tok in blob for tok in tokens):
            return True
        # unnamed data-center building next to the pin is not enough without operator
        return False
    # space / other sites: require a non-weak token from the existing name match already applied
    if dc:
        return True
    words = [w for w in re.split(r"[^a-z0-9]+", site) if len(w) >= 4 and w not in WEAK]
    return any(w in blob for w in words) or bool(name)


def main():
    obj = load()
    before = len(obj["features"])
    kept = [f for f in obj["features"] if keep(f.get("properties") or {})]
    print(f"industry features {before} -> {len(kept)}")
    sites = sorted({f["properties"].get("site") for f in kept})
    print("sites", len(sites))
    (ROOT / "osm_industry.js").write_text(
        "// Footprints from OpenStreetMap (ODbL). Strict operator/name/data_center matching; approximate rectangles removed 2026-12-30.\n"
        "window.OSM_INDUSTRY = "
        + json.dumps({"type": "FeatureCollection", "features": kept}, separators=(",", ":"))
        + ";\n"
        "window.INDUSTRY_BOUNDARIES = {\"type\":\"FeatureCollection\",\"features\":[]};\n"
    )
    for site in ["winnipeg-dc", "halifax-dc", "estruxture-cal", "aws-ashburn", "eq-ashburn", "relativity-lb"]:
        feats = [f["properties"].get("name") for f in kept if f["properties"].get("site") == site]
        print(site, len(feats), feats[:8])


if __name__ == "__main__":
    main()
