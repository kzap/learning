#!/usr/bin/env python3
"""Inspect the TCAD / BCAD feature services: layers, fields, owner-name column."""
import json
import urllib.parse
import urllib.request

UA = "giga-texas-map-research/1.0"

SERVICES = {
    "TCAD (Travis)": "https://services.arcgis.com/0L95CJ0VTaxqcmED/arcgis/rest/services/EXTERNAL_tcad_parcel/FeatureServer",
    "BCAD (Bastrop)": "https://services.arcgis.com/0L95CJ0VTaxqcmED/arcgis/rest/services/EXTERNAL_bcad_parcels/FeatureServer",
}


def get(url, timeout=60):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.load(r)


for label, base in SERVICES.items():
    print(f"\n{'='*72}\n{label}\n{base}\n{'='*72}")
    try:
        meta = get(base + "?f=json")
    except Exception as e:  # noqa: BLE001
        print(f"  ERROR {e}")
        continue

    print(f'  name={meta.get("serviceDescription","") [:70]!r}')
    print(f'  capabilities={meta.get("capabilities")}')
    print(f'  maxRecordCount={meta.get("maxRecordCount")}')

    for lyr in meta.get("layers", []):
        lid, lname = lyr["id"], lyr["name"]
        print(f"\n  --- layer {lid}: {lname}")
        try:
            li = get(f"{base}/{lid}?f=json")
        except Exception as e:  # noqa: BLE001
            print(f"      ERROR {e}")
            continue
        print(f'      geometryType={li.get("geometryType")}  '
              f'srs={li.get("extent",{}).get("spatialReference",{}).get("wkid")}')

        try:
            cnt = get(f"{base}/{lid}/query?where=1%3D1&returnCountOnly=true&f=json")
            print(f'      featureCount={cnt.get("count")}')
        except Exception as e:  # noqa: BLE001
            print(f"      count ERROR {e}")

        fields = li.get("fields", [])
        print(f"      {len(fields)} fields:")
        for fl in fields:
            nm = fl["name"]
            flag = ""
            low = nm.lower()
            if any(k in low for k in ("own", "name", "acre", "addr", "situs", "legal", "prop", "geo")):
                flag = "  <<<"
            print(f'         {nm:<28} {fl["type"].replace("esriFieldType",""):<12}'
                  f'{str(fl.get("alias",""))[:26]:<28}{flag}')
