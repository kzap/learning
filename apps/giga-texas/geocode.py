#!/usr/bin/env python3
"""Throwaway research helper: geocode candidate sites via Nominatim + Overpass."""
import json
import sys
import time
import urllib.parse
import urllib.request

UA = "giga-texas-map-research/1.0 (personal research)"


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.load(r)


def search(q, limit=3):
    url = "https://nominatim.openstreetmap.org/search?" + urllib.parse.urlencode(
        {"q": q, "format": "json", "limit": limit, "addressdetails": 1,
         "extratags": 1, "polygon_geojson": 0}
    )
    try:
        return get(url)
    except Exception as e:  # noqa: BLE001
        print(f"    ERROR: {e}")
        return []


QUERIES = [
    "Tesla Gigafactory Texas",
    "13101 Harold Green Road, Austin, Texas",
    "Snailbrook, Bastrop County, Texas",
    "SpaceX Bastrop Texas",
    "The Boring Company Bastrop Texas",
    "Starbase, Cameron County, Texas",
    "SpaceX Starbase launch site Boca Chica",
    "Austin-Bergstrom International Airport",
    "Bastrop, Texas",
    "Del Valle, Texas",
    "Hyperloop Plaza Bastrop Texas",
    "Space Exploration Technologies, Bastrop County, Texas",
]

for q in QUERIES:
    print(f"=== {q}")
    for r in search(q):
        cls = f'{r.get("class")}/{r.get("type")}'
        print(f'    {float(r["lat"]):.5f}, {float(r["lon"]):.5f}  [{cls}]  {r["display_name"][:100]}')
    time.sleep(1.1)
