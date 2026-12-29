#!/usr/bin/env python3
"""Probe for live ArcGIS parcel services covering Travis + Bastrop counties, TX."""
import json
import urllib.parse
import urllib.request

UA = "giga-texas-map-research/1.0"


def get(url, timeout=40):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.load(r)


def agol_search(q, num=15):
    url = "https://www.arcgis.com/sharing/rest/search?" + urllib.parse.urlencode(
        {"q": q, "f": "json", "num": num,
         "sortField": "numviews", "sortOrder": "desc"}
    )
    try:
        return get(url).get("results", [])
    except Exception as e:  # noqa: BLE001
        print(f"   ERROR {e}")
        return []


QUERIES = [
    'Bastrop County parcels type:"Feature Service"',
    'Travis County parcels type:"Feature Service"',
    'TCAD parcels type:"Feature Service"',
    'Bastrop CAD type:"Feature Service"',
    'Texas parcels StratMap type:"Feature Service"',
    'title:parcels owner Texas type:"Feature Service"',
]

seen = set()
hits = []
for q in QUERIES:
    print(f"\n=== {q}")
    for r in agol_search(q):
        u = r.get("url") or ""
        if not u or u in seen:
            continue
        seen.add(u)
        print(f'   {r.get("type","?"):<16} {r.get("title","")[:56]}')
        print(f'      owner={r.get("owner")}  views={r.get("numViews")}')
        print(f'      {u}')
        hits.append({"title": r.get("title"), "url": u, "owner": r.get("owner")})

with open("agol_candidates.json", "w") as f:
    json.dump(hits, f, indent=2)
print(f"\n{len(hits)} candidate services -> agol_candidates.json")
