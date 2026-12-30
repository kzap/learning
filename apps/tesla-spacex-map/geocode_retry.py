#!/usr/bin/env python3
"""Retry failed Nominatim lookups with simpler queries."""
from __future__ import annotations

import json
import time
import urllib.parse
import urllib.request
from pathlib import Path

UA = "learning-map-research/1.0 (educational; https://github.com/kzap/learning)"
CACHE = Path(__file__).with_name("geocode_cache.json")

RETRY = {
    "blue-huntsville": "Explorer Boulevard Northwest, Huntsville, Alabama",
    "blue-merritt": "Exploration Park, Merritt Island, Florida",
    "blue-lc36": "Launch Complex 36, Cape Canaveral, Florida",
    "blue-corn-ranch": "Van Horn, Texas",
    "ula-decatur": "Decatur, Alabama ULA",
    "ula-slc41": "SLC-41 Cape Canaveral",
    "ula-slc3e": "Vandenberg Space Launch Complex 3",
    "relativity-stennis": "Stennis Space Center, Mississippi",
    "relativity-lc16": "Launch Complex 16 Cape Canaveral",
    "firefly-cedar-park": "Cedar Park, Texas Firefly",
    "firefly-slc2w": "Vandenberg Space Launch Complex 2",
    "stoke-moses-lake": "Moses Lake, Washington",
    "stoke-lc14": "Launch Complex 14 Cape Canaveral",
    "sierra-ksc": "Kennedy Space Center, Florida",
    "lm-waterton": "Waterton Canyon, Littleton, Colorado",
    "lm-sunnyvale": "Sunnyvale, California Lockheed",
    "spaceport-america": "Spaceport America",
    "mls-canso": "Canso, Nova Scotia",
    "kepler-toronto": "Toronto, Ontario",
    "ghgsat-montreal": "Montreal, Quebec",
    "maxar-westminster": "Westminster, Colorado",
    "planet-sf": "San Francisco Planet Labs",
    "iridium-mclean": "McLean, Virginia",
    "apex-la": "Los Angeles Apex",
    "k2-torrance": "Torrance, California",
    "terran-irvine": "Irvine, California",
    "varda-el-segundo": "El Segundo, California",
    "kuiper-kirkland": "Kirkland, Washington",
    "kuiper-ksc": "Kennedy Space Center Visitor Complex",
    "l3harris-palm-bay": "Palm Bay, Florida",
    "aws-ashburn": "Ashburn, Virginia",
    "vantage-ashburn": "Ashburn, Virginia Vantage",
    "manassas-dc": "Manassas, Virginia",
    "culpeper-dc": "Culpeper, Virginia",
    "ms-dfw": "Dallas, Texas Microsoft",
    "ms-san-antonio": "San Antonio, Texas Microsoft",
    "matador-amarillo": "Amarillo, Texas",
    "meta-hyperion": "Holly Ridge, Louisiana",
    "google-douglasville": "Douglasville, Georgia",
    "ms-atlanta": "Atlanta, Georgia Microsoft",
    "aws-new-albany": "New Albany, Ohio",
    "ms-columbus": "Columbus, Ohio Microsoft",
    "apple-maiden": "Maiden, North Carolina",
    "ms-fairwater": "Mount Pleasant, Wisconsin",
    "vantage-port-washington": "Port Washington, Wisconsin",
    "aws-new-carlisle": "New Carlisle, Indiana",
    "meta-lebanon": "Lebanon, Indiana",
    "google-fort-wayne": "Fort Wayne, Indiana",
    "ms-west-des-moines": "West Des Moines, Iowa",
    "dlr-chicago": "Chicago Digital Realty",
    "vantage-phoenix": "Phoenix, Arizona Vantage",
    "qts-phoenix": "Phoenix, Arizona QTS",
    "tract-buckeye": "Buckeye, Arizona",
    "switch-citadel": "Reno, Nevada Switch",
    "google-reno": "Reno, Nevada Google",
    "apple-reno": "Reno, Nevada Apple",
    "switch-supernap": "Las Vegas Switch",
    "meta-hillsboro": "Hillsboro, Oregon Meta",
    "meta-prineville": "Prineville, Oregon",
    "dlr-hillsboro": "Hillsboro, Oregon Digital Realty",
    "ms-quincy": "Quincy, Washington",
    "sabey-quincy": "Quincy, Washington Sabey",
    "eq-santa-clara": "Santa Clara, California Equinix",
    "coresite-santa-clara": "Santa Clara, California CoreSite",
    "meta-cheyenne": "Cheyenne, Wyoming Meta",
    "aws-susquehanna": "Berwick, Pennsylvania",
    "homer-city": "Homer City, Pennsylvania",
    "secaucus-dc": "Secaucus, New Jersey",
    "buffalo-dc": "Buffalo, New York",
    "massena-dc": "Massena, New York",
    "eq-tr1": "151 Front Street West, Toronto",
    "eq-tr2": "45 Parliament Street, Toronto",
    "dlr-tor1": "Toronto Digital Realty",
    "estruxture-tor1": "Toronto eStruxture",
    "cologix-toronto": "Toronto Cologix",
    "aws-canada-central": "Montreal, Quebec",
    "vantage-vaughan": "Vaughan, Ontario",
    "ajax-dc": "Ajax, Ontario",
    "cambridge-dc": "Cambridge, Ontario",
    "cologix-ottawa": "Ottawa Cologix",
    "estruxture-mtl": "Montreal eStruxture",
    "google-beauharnois": "Beauharnois, Quebec",
    "aws-montreal": "Montreal AWS",
    "qscale-q01": "Levis, Quebec",
    "becancour-dc": "Becancour, Quebec",
    "estruxture-cal": "Calgary eStruxture",
    "wonder-valley": "Grande Prairie, Alberta",
    "edmonton-dc": "Edmonton, Alberta",
    "leduc-dc": "Leduc, Alberta",
    "estruxture-van": "Vancouver eStruxture",
    "eq-vancouver": "Vancouver Equinix",
    "cologix-vancouver": "Vancouver Cologix",
    "winnipeg-dc": "Winnipeg, Manitoba",
    "halifax-dc": "Halifax, Nova Scotia",
}


def geocode(q: str):
    url = "https://nominatim.openstreetmap.org/search?" + urllib.parse.urlencode(
        {"q": q, "format": "json", "limit": 1}
    )
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        data = json.loads(r.read().decode())
    if not data:
        return None
    hit = data[0]
    return {
        "lat": float(hit["lat"]),
        "lon": float(hit["lon"]),
        "display": hit.get("display_name"),
        "osm_type": hit.get("osm_type"),
        "osm_id": hit.get("osm_id"),
        "retry": True,
    }


def main():
    cache = json.loads(CACHE.read_text())
    for i, (sid, q) in enumerate(RETRY.items(), 1):
        if cache.get(sid):
            continue
        print(f"[{i}/{len(RETRY)}] {sid}: {q}")
        try:
            cache[sid] = geocode(q)
        except Exception as e:
            print("  error", e)
            cache[sid] = None
        print(" ", cache[sid])
        CACHE.write_text(json.dumps(cache, indent=2))
        time.sleep(1.05)
    print("still missing", [k for k, v in cache.items() if not v])


if __name__ == "__main__":
    main()
