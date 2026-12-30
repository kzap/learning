#!/usr/bin/env python3
"""Validate atlas footprints, citations, and data-center completeness."""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parents[1]
MAP = ROOT / "apps" / "tesla-spacex-map"

RETAIL = (
    "office depot", "fedex", "walmart", "starbucks", "mcdonald", "hotel",
    "showroom", "rental car", "costco", "home depot",
)


def load_var(path: Path, var: str):
    text = path.read_text()
    m = re.search(rf"window\.{var}\s*=\s*", text)
    if not m:
        return None
    obj, _ = json.JSONDecoder().raw_decode(text[m.end():])
    return obj


def load_sites():
    script = r"""
const fs=require('fs'); const vm=require('vm');
const ctx={window:{}}; ctx.window.window=ctx.window;
const files=['data.js','corridor.js','expansion.js','specs.js','data/taxonomy.js','data/space.js','data/datacenters_us.js','data/datacenters_ca.js'];
for (const f of files) vm.runInNewContext(fs.readFileSync('apps/tesla-spacex-map/'+f,'utf8'), ctx);
const sites=[...(ctx.window.SITES||[]), ...(ctx.window.CORRIDOR_SITES||[]), ...(ctx.window.EXPANSION_SITES||[]), ...(ctx.window.SPACE_SITES||[]), ...(ctx.window.DATACENTER_US_SITES||[]), ...(ctx.window.DATACENTER_CA_SITES||[])];
const INDUSTRY_BY_COMPANY=ctx.window.INDUSTRY_BY_COMPANY||{};
console.log(JSON.stringify(sites.map(s=>{
  const meta=(ctx.window.SITE_META||{})[s.id]||{};
  const company=s.company||meta.company||'other';
  return {id:s.id, industry:s.industry||INDUSTRY_BY_COMPANY[company]||'ev', land:s.land||'', power:s.power||'', size:s.size||'', sources:s.sources||[], geometry_source:s.geometry_source||null};
})));
"""
    return json.loads(subprocess.check_output(["node", "-e", script], cwd=str(ROOT)))


def homepage(url: str) -> bool:
    path = (urlparse(url).path or "/").rstrip("/")
    return path == ""


def has_area(site) -> bool:
    blob = " ".join([site.get("land") or "", site.get("size") or ""]).lower()
    return any(tok in blob for tok in ("acre", "sq ft", "sqft", "square", "hectare", " ha", "m²", "m2"))


def has_power(site) -> bool:
    p = (site.get("power") or "").lower()
    return bool(p) and "not published" not in p and "not stated" not in p


def main():
    errors = []
    sites = load_sites()
    dcs = [s for s in sites if s["industry"] == "datacenters"]

    retail = []
    outlined = set()
    feature_count = 0
    for path, var in [
        (MAP / "osm.js", "OSM_FOOTPRINTS"),
        (MAP / "osm_corridor.js", "OSM_CORRIDOR"),
        (MAP / "osm_expansion.js", "OSM_EXPANSION"),
        (MAP / "osm_industry.js", "OSM_INDUSTRY"),
    ]:
        obj = load_var(path, var)
        if obj is None:
            errors.append(f"cannot parse {path.name} {var}")
            continue
        for f in obj.get("features") or []:
            feature_count += 1
            props = f.get("properties") or {}
            if props.get("site"):
                outlined.add(props["site"])
            blob = " ".join(str(props.get(k) or "") for k in ("label", "name", "operator")).lower()
            if any(r in blob for r in RETAIL) or props.get("building") == "retail" or props.get("shop"):
                retail.append((path.name, props.get("site"), props.get("label"), props.get("osm_id")))

    bounds = load_var(MAP / "osm_industry.js", "INDUSTRY_BOUNDARIES") or {"features": []}
    rects = [f for f in bounds.get("features") or [] if (f.get("properties") or {}).get("approx")]

    homepage_cites = []
    for s in sites:
        for title, url in s["sources"]:
            if homepage(url):
                homepage_cites.append((s["id"], url))

    dc_outlined = [s for s in dcs if s["id"] in outlined or s.get("geometry_source") in {"osm_building", "osm_campus", "parcel_boundary"}]
    report = {
        "sites": len(sites),
        "datacenters": len(dcs),
        "footprint_features": feature_count,
        "outlined_site_ids": len(outlined),
        "dc_with_area": sum(1 for s in dcs if has_area(s)),
        "dc_missing_area": sum(1 for s in dcs if not has_area(s)),
        "dc_with_power": sum(1 for s in dcs if has_power(s)),
        "dc_missing_power": sum(1 for s in dcs if not has_power(s)),
        "dc_outlined": len(dc_outlined),
        "retail_or_mislink_features": len(retail),
        "approx_rectangles": len(rects),
        "homepage_citations": len(homepage_cites),
        "retail_examples": retail[:20],
        "homepage_examples": homepage_cites[:20],
    }
    print(json.dumps(report, indent=2))

    # syntax check JS modules
    for path in MAP.rglob("*.js"):
        try:
            subprocess.check_output(["node", "--check", str(path)], stderr=subprocess.STDOUT)
        except subprocess.CalledProcessError as e:
            errors.append(f"syntax {path.name}: {e.output.decode()[:200]}")

    if retail:
        errors.append(f"{len(retail)} retail/mislinked footprint features remain")
    if rects:
        errors.append(f"{len(rects)} approximate rectangles remain")
    if homepage_cites:
        errors.append(f"{len(homepage_cites)} homepage-only citations remain")
    if errors:
        print("FAIL")
        for e in errors:
            print(" -", e)
        return 1
    print("PASS")
    return 0


if __name__ == "__main__":
    sys.exit(main())
