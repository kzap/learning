#!/usr/bin/env python3
"""Geocode industry-expansion sites via Nominatim. Cache to geocode_cache.json."""
from __future__ import annotations

import json
import time
import urllib.parse
import urllib.request
from pathlib import Path

UA = "learning-map-research/1.0 (educational; https://github.com/kzap/learning)"
CACHE = Path(__file__).with_name("geocode_cache.json")

QUERIES = {
    # Space
    "blue-kent": "21218 76th Avenue South, Kent, WA",
    "blue-huntsville": "1100 Explorer Boulevard Northwest, Huntsville, AL",
    "blue-merritt": "Blue Origin Exploration Park, Merritt Island, FL",
    "blue-lc36": "Space Launch Complex 36, Cape Canaveral",
    "blue-corn-ranch": "Corn Ranch, Van Horn, TX",
    "ula-centennial": "9501 East Panorama Circle, Centennial, CO",
    "ula-decatur": "1000 ULA Drive, Decatur, AL",
    "ula-slc41": "Space Launch Complex 41, Cape Canaveral",
    "ula-slc3e": "SLC-3E Vandenberg",
    "relativity-lb": "3500 East Burnett Street, Long Beach, CA",
    "relativity-stennis": "Relativity Space, Stennis Space Center, MS",
    "relativity-lc16": "Launch Complex 16, Cape Canaveral",
    "firefly-cedar-park": "Firefly Aerospace, Cedar Park, TX",
    "firefly-briggs": "Firefly Aerospace, Briggs, TX",
    "firefly-slc2w": "SLC-2W Vandenberg",
    "stoke-kent": "Stoke Space, Kent, WA",
    "stoke-moses-lake": "Stoke Space, Moses Lake, WA",
    "stoke-lc14": "Launch Complex 14, Cape Canaveral",
    "impulse-rb": "Impulse Space, Redondo Beach, CA",
    "sierra-louisville": "Sierra Space, Louisville, CO",
    "sierra-ksc": "Sierra Space, Kennedy Space Center, FL",
    "ng-promontory": "Northrop Grumman, Promontory, UT",
    "ng-gilbert": "Northrop Grumman, Gilbert, AZ",
    "ng-dulles": "Northrop Grumman, Dulles, VA",
    "boeing-michoud": "Michoud Assembly Facility, New Orleans",
    "boeing-el-segundo": "Boeing Satellite Systems, El Segundo, CA",
    "lm-waterton": "Lockheed Martin Space, Waterton Canyon, Littleton, CO",
    "lm-sunnyvale": "Lockheed Martin, Sunnyvale, CA",
    "kodiak": "Pacific Spaceport Complex Alaska, Kodiak",
    "spaceport-america": "Spaceport America, New Mexico",
    "mls-canso": "Maritime Launch Services, Canso, Nova Scotia",
    "mda-brampton": "MDA Space, Brampton, ON",
    "mda-ste-anne": "MDA, Sainte-Anne-de-Bellevue, QC",
    "telesat-ottawa": "Telesat, Ottawa, ON",
    "kepler-toronto": "Kepler Communications, Toronto, ON",
    "ghgsat-montreal": "GHGSat, Montreal, QC",
    "maxar-palo-alto": "Maxar, Palo Alto, CA",
    "maxar-westminster": "Maxar, Westminster, CO",
    "planet-sf": "Planet Labs, San Francisco, CA",
    "ast-midland": "AST SpaceMobile, Midland, TX",
    "viasat-carlsbad": "Viasat, Carlsbad, CA",
    "iridium-tempe": "Iridium, Tempe, AZ",
    "iridium-mclean": "Iridium, McLean, VA",
    "astranis-sf": "Astranis, San Francisco, CA",
    "york-denver": "York Space Systems, Denver, CO",
    "apex-la": "Apex Space, Los Angeles, CA",
    "k2-torrance": "K2 Space, Torrance, CA",
    "terran-irvine": "Terran Orbital, Irvine, CA",
    "vast-lb": "Vast Space, Long Beach, CA",
    "varda-el-segundo": "Varda Space Industries, El Segundo, CA",
    "kuiper-redmond": "Amazon Kuiper, Redmond, WA",
    "kuiper-kirkland": "Amazon Project Kuiper, Kirkland, WA",
    "kuiper-ksc": "Project Kuiper, Kennedy Space Center",
    "l3harris-palm-bay": "L3Harris, Palm Bay, FL",
    # Data centers US
    "eq-ashburn": "Equinix Ashburn, VA",
    "dlr-ashburn": "Digital Realty Ashburn, VA",
    "aws-ashburn": "Amazon data center Ashburn, VA",
    "qts-ashburn": "QTS Ashburn, VA",
    "vantage-ashburn": "Vantage Data Centers Ashburn, VA",
    "cloudhq-ashburn": "CloudHQ Ashburn, VA",
    "manassas-dc": "data center Manassas, VA",
    "pw-digital-gateway": "Pageland Lane, Gainesville, VA",
    "culpeper-dc": "data center Culpeper, VA",
    "meta-henrico": "Meta data center Henrico, VA",
    "qts-richmond": "QTS Richmond, VA",
    "stargate-abilene": "Lancium Clean Campus, Abilene, TX",
    "google-midlothian": "Google data center Midlothian, TX",
    "ms-dfw": "Microsoft data center Dallas, TX",
    "compass-red-oak": "Compass Datacenters Red Oak, TX",
    "qts-dfw": "QTS Dallas, TX",
    "eq-dallas": "Equinix Dallas, TX",
    "meta-temple": "Meta data center Temple, TX",
    "ms-san-antonio": "Microsoft data center San Antonio, TX",
    "cyrusone-sa": "CyrusOne San Antonio, TX",
    "meta-el-paso": "7001 Stan Roberts Sr Avenue, El Paso, TX",
    "vantage-frontier": "PR 1604, Shackelford County, TX",
    "matador-amarillo": "Project Matador, Carson County, TX",
    "colossus-memphis": "xAI Colossus, Memphis, TN",
    "colossus2-memphis": "Tulane Road, Memphis, TN",
    "meta-hyperion": "Meta data center Holly Ridge, LA",
    "google-douglasville": "Google data center Douglasville, GA",
    "meta-social-circle": "Meta data center Social Circle, GA",
    "stanton-springs": "Stanton Springs, GA",
    "qts-atlanta": "QTS Atlanta, GA",
    "switch-atlanta": "Switch Atlanta, GA",
    "ms-atlanta": "Microsoft data center Atlanta, GA",
    "aws-new-albany": "Amazon data center New Albany, OH",
    "meta-new-albany": "Meta data center New Albany, OH",
    "google-new-albany": "Google data center New Albany, OH",
    "ms-columbus": "Microsoft data center Columbus, OH",
    "meta-huntsville": "Meta data center Huntsville, AL",
    "apple-maiden": "Apple data center Maiden, NC",
    "google-lenoir": "Google data center Lenoir, NC",
    "ms-fairwater": "Microsoft data center Mount Pleasant, WI",
    "vantage-port-washington": "Vantage data center Port Washington, WI",
    "aws-new-carlisle": "Amazon data center New Carlisle, IN",
    "meta-lebanon": "Meta data center Lebanon, IN",
    "google-fort-wayne": "Google data center Fort Wayne, IN",
    "meta-altoona": "Meta data center Altoona, IA",
    "ms-west-des-moines": "Microsoft data center West Des Moines, IA",
    "apple-waukee": "Apple data center Waukee, IA",
    "google-papillion": "Google data center Papillion, NE",
    "meta-papillion": "Meta data center Papillion, NE",
    "meta-dekalb": "Meta data center DeKalb, IL",
    "dlr-chicago": "Digital Realty Chicago, IL",
    "eq-chicago": "Equinix Chicago, IL",
    "elk-grove-dc": "data center Elk Grove Village, IL",
    "meta-kansas-city": "Meta data center Kansas City, MO",
    "meta-mesa": "Meta data center Mesa, AZ",
    "apple-mesa": "Apple data center Mesa, AZ",
    "ms-goodyear": "Microsoft data center Goodyear, AZ",
    "vantage-phoenix": "Vantage Data Centers Phoenix, AZ",
    "qts-phoenix": "QTS Phoenix, AZ",
    "tract-buckeye": "Tract Buckeye, AZ",
    "switch-citadel": "Switch Citadel, Reno, NV",
    "google-reno": "Google data center Reno, NV",
    "apple-reno": "Apple data center Reno, NV",
    "tract-reno": "Tahoe Reno Industrial Center, NV",
    "switch-supernap": "Switch SuperNAP Las Vegas",
    "meta-eagle-mountain": "Meta data center Eagle Mountain, UT",
    "meta-hillsboro": "Meta data center Hillsboro, OR",
    "google-dalles": "Google data center The Dalles, OR",
    "meta-prineville": "Meta data center Prineville, OR",
    "dlr-hillsboro": "Digital Realty Hillsboro, OR",
    "qts-hillsboro": "QTS Hillsboro, OR",
    "ms-quincy": "Microsoft data center Quincy, WA",
    "sabey-quincy": "Sabey Quincy, WA",
    "eq-santa-clara": "Equinix Santa Clara, CA",
    "dlr-santa-clara": "Digital Realty Santa Clara, CA",
    "coresite-santa-clara": "CoreSite Santa Clara, CA",
    "ms-cheyenne": "Microsoft data center Cheyenne, WY",
    "meta-cheyenne": "Meta data center Cheyenne, WY",
    "aws-susquehanna": "1125 Electron Avenue, Berwick, PA",
    "homer-city": "1750 Powerplant Road, Homer City, PA",
    "secaucus-dc": "data center Secaucus, NJ",
    "weehawken-dc": "data center Weehawken, NJ",
    "buffalo-dc": "data center Buffalo, NY",
    "massena-dc": "data center Massena, NY",
    # Canada
    "eq-tr1": "151 Front Street West, Toronto",
    "eq-tr2": "45 Parliament Street, Toronto",
    "dlr-tor1": "Digital Realty TOR1, Toronto",
    "estruxture-tor1": "eStruxture TOR-1, Toronto",
    "cologix-toronto": "Cologix Toronto",
    "aws-canada-central": "AWS Canada Central",
    "vantage-vaughan": "Vantage Data Centers Vaughan, ON",
    "ajax-dc": "data center Ajax, ON",
    "cambridge-dc": "data center Cambridge, ON",
    "cologix-ottawa": "Cologix Ottawa",
    "ovh-beauharnois": "OVHcloud Beauharnois",
    "vantage-qc": "Vantage Data Centers Montreal",
    "estruxture-mtl": "eStruxture Montreal",
    "google-beauharnois": "Google data center Beauharnois",
    "aws-montreal": "AWS Montreal",
    "cologix-montreal": "Cologix Montreal",
    "qscale-q01": "2280 Albert-Dion Street, Levis, QC",
    "becancour-dc": "Bécancour, QC",
    "estruxture-cal": "eStruxture Calgary",
    "wonder-valley": "Greenview Industrial Gateway, Alberta",
    "edmonton-dc": "data center Edmonton, AB",
    "leduc-dc": "data center Leduc, AB",
    "estruxture-van": "eStruxture Vancouver",
    "eq-vancouver": "Equinix Vancouver",
    "cologix-vancouver": "Cologix Vancouver",
    "telus-kamloops": "TELUS data centre Kamloops",
    "winnipeg-dc": "data center Winnipeg, MB",
    "halifax-dc": "data center Halifax, NS",
}


def load_cache():
    if CACHE.exists():
        return json.loads(CACHE.read_text())
    return {}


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
    }


def main():
    cache = load_cache()
    for i, (sid, q) in enumerate(QUERIES.items(), 1):
        if sid in cache and cache[sid]:
            print(f"[{i}/{len(QUERIES)}] cached {sid}")
            continue
        print(f"[{i}/{len(QUERIES)}] {sid}: {q}")
        try:
            cache[sid] = geocode(q)
        except Exception as e:
            print("  error", e)
            cache[sid] = None
        print(" ", cache[sid])
        CACHE.write_text(json.dumps(cache, indent=2))
        time.sleep(1.05)
    missing = [k for k, v in cache.items() if not v]
    print("missing", missing)


if __name__ == "__main__":
    main()
