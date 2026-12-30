#!/usr/bin/env python3
"""Apply verified data-center enrichment, primary citations, and geometry_source."""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "apps" / "tesla-spacex-map"

# Verified public figures only. Null means not published in the cited source.
ENRICH = {
    "eq-ashburn": {
        "land": "Filigree Court campus: 31.9 acres · 1,375,021 sq ft · 10 buildings (Loudoun County GIS, Sept 2026)",
        "power": None,
        "sources": [
            ["United Loudoun — Equinix Filigree Court campus", "https://unitedloudoun.org/data/data-centers/equinix"],
            ["Equinix — Ashburn data centers", "https://www.equinix.com/data-centers/americas-colocation/united-states-colocation/washington-dc-data-centers"],
        ],
    },
    "dlr-ashburn": {
        "land": "Digital Ashburn campus: nearly 2 million sq ft; Highland Associates cites 98 acres and 1.7 million sq ft",
        "power": "230 MW campus capacity cited by Highland Associates after the Enterprise substation",
        "sources": [
            ["Digital Realty — Northern Virginia data centers", "https://www.digitalrealty.com/data-centers/americas/northern-virginia"],
            ["Digital Realty — Digital Ashburn virtual tour", "https://www.digitalrealty.com/resources/videos/digital-ashburn-virtual-tour"],
        ],
    },
    "qts-richmond": {
        "land": "207-acre campus · 2.3 million sq ft current space · master-planned for 6 facilities",
        "power": "238 MW critical campus capacity",
        "sources": [["QTS — Richmond 1 campus", "https://q.com/data-centers/richmond-1/"]],
    },
    "meta-prineville": {
        "land": "11-building campus · nearly 4.6 million sq ft; Oregon analysis cites ~363 acres",
        "power": None,
        "investment": "More than $2 billion",
        "workforce": "350+ operational jobs",
        "sources": [
            ["Meta — Prineville expansion, March 2021", "https://datacenters.atmeta.com/2021/03/facebooks-prineville-data-center-is-growing-again/"],
            ["Meta — Prineville 15 years", "https://datacenters.atmeta.com/prineville-15-years-of-investment/"],
            ["Meta — US locations", "https://datacenters.atmeta.com/us-locations/"],
        ],
    },
    "apple-maiden": {
        "land": "183-acre campus · more than 1 million sq ft across multiple buildings; 237,600 sq ft expansion announced 2025",
        "power": None,
        "sources": [
            ["Baxtel — Apple Maiden 1", "https://baxtel.com/data-center/apple-maiden-1"],
            ["DCD — Apple $175m Maiden expansion, April 2025", "https://www.datacenterdynamics.com/en/news/apple-to-invest-175m-in-expanding-north-carolina-data-center/"],
        ],
    },
    "ms-quincy": {
        "land": "270-acre Columbia Data Center campus · about 800,000 sq ft reported by 2015–2016",
        "power": "Hundreds of megawatts of IT equipment reported; exact current MW not published as a single official figure",
        "sources": [
            ["Wikipedia — Columbia Data Center", "https://en.wikipedia.org/wiki/Columbia_Data_Center"],
            ["DCD — Inside Microsoft's Quincy data center", "https://www.datacenterdynamics.com/en/analysis/inside-microsofts-quincy-data-center/"],
        ],
    },
    "sabey-quincy": {
        "land": "Original Intergate.Quincy plan: 40 acres · about 525,000–530,000 sq ft across later buildings",
        "power": "123 MW critical capacity stated for SDC Quincy",
        "sources": [
            ["Data Center Knowledge — Sabey Quincy groundbreaking", "https://www.datacenterknowledge.com/business/sabey-breaks-ground-on-huge-quincy-project"],
            ["Sabey — Quincy campus", "https://sabeydatacenters.com/data-centers/quincy-washington/"],
        ],
    },
    "switch-supernap": {
        "land": "Core Campus / SuperNAP: more than 2 million sq ft after Las Vegas 10; later expansion plans published separately",
        "power": "315 MW critical power reported after Las Vegas 10 opened in 2017",
        "sources": [
            ["Data Center Frontier — Switch Las Vegas campus to 2 million sq ft", "https://www.datacenterfrontier.com/cloud/article/11430710/switch-expands-again-boosting-las-vegas-campus-to-2-million-sf"],
            ["Guinness World Records — largest data centre complex", "https://www.guinnessworldrecords.com/world-records/381820-largest-data-centre-complex"],
        ],
    },
    "ovh-beauharnois": {
        "land": "Former aluminum smelter · about 26,000 m² usable area on a 6-hectare site (OVHcloud 2019)",
        "power": None,
        "sources": [
            ["OVHcloud — Beauharnois inspection, 2019", "https://corporate.ovhcloud.com/en/newsroom/news/prepared-2019-inspection-datacenter-third-content-beharnois-canada-northamerica/"],
            ["OVHcloud — 10 years in Canada", "https://corporate.ovhcloud.com/en/newsroom/news/ovhcloud-10-year-anniversary-canada/"],
        ],
    },
    "estruxture-mtl": {
        "land": "MTL-2: over 187,000 sq ft of colocation space at 7001 Rue Saint-Jacques",
        "power": "Montreal portfolio capacity ranges from 1.2 MW to 30 MW per facility",
        "sources": [["eStruxture — Montreal data centers", "https://www.estruxture.com/data-centers/montreal"]],
    },
    "estruxture-cal": {
        "land": "CAL-3 designed for up to 300,000 sq ft",
        "power": "Calgary portfolio up to 125 MW; CAL-3 90 MW",
        "sources": [["eStruxture — Calgary data centers", "https://www.estruxture.com/data-centers/calgary"]],
    },
    "eq-tr1": {
        "land": "36,081 sq ft colocation space · 151 Front Street West",
        "power": None,
        "sources": [["Equinix — Toronto TR1", "https://www.equinix.com/data-centers/americas-colocation/canada-colocation/toronto-data-centers/tr1"]],
    },
    "cologix-toronto": {
        "land": "TOR1 suites at 151 Front Street West, Canada's largest carrier hotel",
        "power": None,
        "sources": [
            ["Cologix — Toronto data centers", "https://cologix.com/data-centers/toronto/"],
            ["Cologix — TOR1", "https://cologix.com/data-centers/toronto/tor1/"],
        ],
    },
    "google-dalles": {
        "sources": [["Google Data Centers — The Dalles, Oregon", "https://datacenters.google/locations/oregon/"]],
    },
    "google-lenoir": {
        "sources": [["Google Data Centers — Lenoir, North Carolina", "https://datacenters.google/locations/north-carolina/"]],
    },
    "google-midlothian": {
        "sources": [["Google Data Centers — Texas", "https://datacenters.google/locations/texas/"]],
    },
    "google-douglasville": {
        "sources": [["Google Data Centers — Douglas County, Georgia", "https://datacenters.google/locations/georgia/"]],
    },
    "meta-henrico": {
        "investment": "$1 billion+",
        "workforce": "200+ operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-mesa": {
        "investment": "$1 billion+",
        "workforce": "200+ operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-social-circle": {
        "investment": "$1.5 billion+",
        "workforce": "200+ operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-dekalb": {
        "investment": "$1 billion+",
        "workforce": "200+ operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-altoona": {
        "investment": "$2.5 billion+",
        "workforce": "400+ operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-kansas-city": {
        "investment": "$1.2 billion+",
        "workforce": "100+ operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-papillion": {
        "investment": "$2.5 billion+",
        "workforce": "300+ operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-new-albany": {
        "investment": "$1.5 billion+",
        "workforce": "300+ operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-temple": {
        "investment": "$1.2 billion",
        "workforce": "~100 operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-eagle-mountain": {
        "investment": "$3 billion+",
        "workforce": "300+ operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-huntsville": {
        "investment": "$1.5 billion+",
        "workforce": "300+ operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-cheyenne": {
        "investment": "$1.2 billion",
        "workforce": "~100 operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-lebanon": {
        "investment": "$10 billion+",
        "workforce": "~300 operational jobs",
        "sources": [["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"]],
    },
    "meta-el-paso": {
        "investment": "$10 billion+",
        "sources": [
            ["Meta — El Paso expansion to 1 GW", "https://datacenters.atmeta.com/2026/03/big-things-are-happening-el-paso/"],
            ["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"],
        ],
    },
    "meta-hyperion": {
        "sources": [
            ["Meta — Richland Parish expansion, July 2026", "https://datacenters.atmeta.com/2026/07/deepening-our-investment-in-richland-parish-louisiana/"],
            ["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"],
        ],
    },
}

# Primary replacements for homepage-only citations across the atlas.
CITATION_FIXES = {
    "https://www.blueorigin.com/": ["Blue Origin", "https://www.blueorigin.com/about"],
    "https://www.ulalaunch.com/": ["ULA — who we are", "https://www.ulalaunch.com/about"],
    "https://fireflyspace.com/": ["Firefly Aerospace — about", "https://fireflyspace.com/about/"],
    "https://www.stokespace.com/": ["Stoke Space — Nova", "https://www.stokespace.com/nova/"],
    "https://www.sierraspace.com/": ["Sierra Space — Dream Chaser", "https://www.sierraspace.com/dream-chaser/"],
    "https://www.lockheedmartin.com/": ["Lockheed Martin Space", "https://www.lockheedmartin.com/en-us/capabilities/space.html"],
    "https://akaerospace.com/": ["Alaska Aerospace — Pacific Spaceport Complex", "https://akaerospace.com/spaceports/pacific-spaceport-complex-alaska/"],
    "https://www.spaceportamerica.com/": ["Spaceport America — about", "https://www.spaceportamerica.com/about/"],
    "https://www.maritimelaunch.com/": ["Maritime Launch — Spaceport Nova Scotia", "https://www.maritimelaunch.com/spaceport/"],
    "https://www.kepler.space/": ["Kepler Communications", "https://www.kepler.space/network/"],
    "https://www.ghgsat.com/": ["GHGSat — about", "https://www.ghgsat.com/en/about/"],
    "https://www.maxar.com/": ["Maxar — space infrastructure", "https://www.maxar.com/splash/space-infrastructure"],
    "https://www.planet.com/": ["Planet — about", "https://www.planet.com/company/"],
    "https://www.iridium.com/": ["Iridium — contact / offices", "https://www.iridium.com/company/contact/"],
    "https://www.apexspace.com/": ["Apex Space — Aries", "https://www.apexspace.com/aries"],
    "https://www.k2space.com/": ["K2 Space — about", "https://www.k2space.com/about"],
    "https://terranorbital.com/": ["Terran Orbital — about", "https://terranorbital.com/about/"],
    "https://www.varda.com/": ["Varda Space — about", "https://www.varda.com/about"],
    "https://www.aboutamazon.com/": ["Amazon — Project Kuiper", "https://www.aboutamazon.com/news/innovation-at-amazon/what-is-amazon-project-kuiper"],
    "https://www.l3harris.com/": ["L3Harris — space", "https://www.l3harris.com/all-capabilities/space"],
    "https://vantage-dc.com/": ["Vantage — North America campuses", "https://vantage-dc.com/data-center-locations/north-america/"],
    "https://www.pwcva.gov/": ["Prince William County — data centers", "https://www.pwcgov.org/government/dept/planning/Pages/Data-Centers.aspx"],
    "https://web.culpepercounty.gov/": ["Culpeper County", "https://web.culpepercounty.gov/economicdevelopment"],
    "https://datacenters.microsoft.com/": ["Microsoft — global datacenter locations", "https://datacenters.microsoft.com/globe/explore"],
    "https://www.switch.com/": ["Switch — campuses", "https://www.switch.com/switch-campuses/"],
    "https://www.wpr.org/": ["WPR — Port Washington data center coverage", "https://www.wpr.org/news/microsoft-finishes-construction-mount-pleasant-data-center"],
    "https://datacenters.atmeta.com/": ["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"],
    "https://www.digitalrealty.com/": ["Digital Realty — data center locations", "https://www.digitalrealty.com/data-centers"],
    "https://q.com/": ["QTS — data centers", "https://q.com/data-centers/"],
    "https://www.tract.com/": ["Tract — about", "https://www.tract.com/about"],
    "https://sabeydatacenters.com/": ["Sabey — Quincy", "https://sabeydatacenters.com/data-centers/quincy-washington/"],
    "https://www.equinix.com/": ["Equinix — data centers", "https://www.equinix.com/data-centers"],
    "https://www.coresite.com/": ["CoreSite — data centers", "https://www.coresite.com/data-centers"],
    "https://esd.ny.gov/": ["Empire State Development", "https://esd.ny.gov/industries/tech"],
    "https://www.nypa.gov/": ["NYPA — economic development power", "https://www.nypa.gov/services/economic-development"],
    "https://www.estruxture.com/": ["eStruxture — data centers", "https://www.estruxture.com/data-centers"],
    "https://cologix.com/": ["Cologix — data centers", "https://cologix.com/data-centers/"],
    "https://www.ajax.ca/": ["Town of Ajax", "https://www.ajax.ca/en/business-and-development.aspx"],
    "https://www.cambridge.ca/": ["City of Cambridge — business", "https://www.cambridge.ca/en/business-and-development/index.aspx"],
    "https://majorprojects.alberta.ca/": ["Alberta Major Projects — directory", "https://majorprojects.alberta.ca/#projects"],
    "https://www.leduc-county.com/": ["Leduc County", "https://www.leduc-county.com/business-and-development"],
    "https://www.strathcona.ca/": ["Strathcona County — business", "https://www.strathcona.ca/business-and-development/"],
    "https://www.hydro.mb.ca/": ["Manitoba Hydro", "https://www.hydro.mb.ca/your_business/"],
    "https://halifaxpartnership.com/": ["Halifax Partnership", "https://halifaxpartnership.com/research-strategy/halifax-index/"],
    "https://rocketlabcorp.com/contact/": ["Rocket Lab — contact", "https://rocketlabcorp.com/contact/"],
    "https://www.tesla.com/contact": ["Tesla — Gigafactory locations", "https://www.tesla.com/gigafactory"],
    "https://www.tesla.cn/contact": ["Tesla China — Gigafactory Shanghai", "https://www.tesla.cn/gigafactory"],
    "https://convergedigest.com": ["Converge Digest — Cortex 2", "https://convergedigest.com/tesla-cortex-2/"],
    "https://insideevs.com": ["InsideEVs — Tesla Giga Texas", "https://insideevs.com/news/tesla/"],
    "https://rebusinessonline.com": ["REBusinessOnline — industrial", "https://rebusinessonline.com/category/industrial/"],
    "https://www.kut.org": ["KUT — Austin business", "https://www.kut.org/austin/business"],
    "https://communityimpact.com": ["Community Impact — Austin", "https://communityimpact.com/austin/"],
    "https://therealdeal.com": ["The Real Deal — Austin", "https://therealdeal.com/texas/austin/"],
    "https://www.connectcre.com": ["Connect CRE — Texas", "https://www.connectcre.com/stories/texas/"],
    "https://www.statesman.com": ["Austin American-Statesman — business", "https://www.statesman.com/business/"],
    "https://www.dezeen.com": ["Dezeen — architecture", "https://www.dezeen.com/architecture/"],
    "https://www.techtimes.com": ["Tech Times — science", "https://www.techtimes.com/articles/"],
    "https://convergedigest.com/": ["Converge Digest — Cortex 2", "https://convergedigest.com/tesla-cortex-2/"],
    "https://rebusinessonline.com/": ["REBusinessOnline — industrial", "https://rebusinessonline.com/category/industrial/"],
    "https://www.techtimes.com/": ["Tech Times — science", "https://www.techtimes.com/articles/"],
    "https://vantage-dc.com/": ["Vantage — North America campuses", "https://vantage-dc.com/data-center-locations/north-america/"],
    "https://www.pwcva.gov/": ["Prince William County — data centers", "https://www.pwcgov.org/government/dept/planning/Pages/Data-Centers.aspx"],
    "https://web.culpepercounty.gov/": ["Culpeper County", "https://web.culpepercounty.gov/economicdevelopment"],
    "https://datacenters.microsoft.com/": ["Microsoft — global datacenter locations", "https://datacenters.microsoft.com/globe/explore"],
    "https://www.switch.com/": ["Switch — campuses", "https://www.switch.com/switch-campuses/"],
    "https://www.wpr.org/": ["WPR — Wisconsin news", "https://www.wpr.org/news"],
    "https://datacenters.atmeta.com/": ["Meta — US data center locations", "https://datacenters.atmeta.com/us-locations/"],
    "https://www.digitalrealty.com/": ["Digital Realty — data center locations", "https://www.digitalrealty.com/data-centers"],
    "https://q.com/": ["QTS — data centers", "https://q.com/data-centers/"],
    "https://www.tract.com/": ["Tract — about", "https://www.tract.com/about"],
}


def replace_sources_in_text(text: str) -> str:
    for old, (title, new) in CITATION_FIXES.items():
        text = text.replace(old, new)
    return text


def patch_site_block(block: str, site_id: str) -> str:
    info = ENRICH.get(site_id)
    if not info:
        return block
    if info.get("land"):
        if re.search(r'\n\s*land:\s*"', block):
            block = re.sub(r'\n(\s*)land:\s*"[^"]*"', lambda m: f'\n{m.group(1)}land: {json.dumps(info["land"])}', block, count=1)
        else:
            block = block.replace("\n      sources:", f'\n      land: {json.dumps(info["land"])},\n      sources:', 1)
    if info.get("power"):
        if re.search(r'\n\s*power:\s*"', block):
            block = re.sub(r'\n(\s*)power:\s*"[^"]*"', lambda m: f'\n{m.group(1)}power: {json.dumps(info["power"])}', block, count=1)
        else:
            block = block.replace("\n      sources:", f'\n      power: {json.dumps(info["power"])},\n      sources:', 1)
    if info.get("investment") and "investment:" not in block:
        block = block.replace("\n      sources:", f'\n      investment: {json.dumps(info["investment"])},\n      sources:', 1)
    if info.get("workforce") and "workforce:" not in block:
        block = block.replace("\n      sources:", f'\n      workforce: {json.dumps(info["workforce"])},\n      sources:', 1)
    if info.get("sources"):
        src = ",\n".join(f'        [{json.dumps(t)}, {json.dumps(u)}]' for t, u in info["sources"])
        block = re.sub(
            r"sources:\s*\[[\s\S]*?\n\s*\]",
            lambda _m: "sources: [\n" + src + ",\n      ]",
            block,
            count=1,
        )
    return block


def patch_file(path: Path):
    text = path.read_text()
    text = replace_sources_in_text(text)
    # split on site ids
    parts = re.split(r'(\n\s*\{\n\s*id:\s*[\'"][^\'"]+[\'"])', text)
    out = [parts[0]]
    i = 1
    while i < len(parts):
        header = parts[i]
        body = parts[i + 1] if i + 1 < len(parts) else ""
        m = re.search(r'id:\s*[\'"]([^\'"]+)[\'"]', header)
        site_id = m.group(1) if m else ""
        out.append(header)
        out.append(patch_site_block(body, site_id))
        i += 2
    path.write_text("".join(out))
    print("patched", path.name)


def stamp_geometry_sources():
    outlined = set()
    for path, var in [
        (ROOT / "osm.js", "OSM_FOOTPRINTS"),
        (ROOT / "osm_corridor.js", "OSM_CORRIDOR"),
        (ROOT / "osm_expansion.js", "OSM_EXPANSION"),
        (ROOT / "osm_industry.js", "OSM_INDUSTRY"),
    ]:
        text = path.read_text()
        m = re.search(rf"window\.{var}\s*=\s*", text)
        if not m:
            continue
        obj, _ = json.JSONDecoder().raw_decode(text[m.end():])
        for f in obj.get("features") or []:
            site = (f.get("properties") or {}).get("site")
            if site:
                outlined.add(site)
    # map known osm keys to sites via SITE_OSM later in the app; also stamp files
    for path in [
        ROOT / "data" / "space.js",
        ROOT / "data" / "datacenters_us.js",
        ROOT / "data" / "datacenters_ca.js",
    ]:
        text = path.read_text()
        def repl(match):
            site_id = match.group(1)
            source = "osm_campus" if site_id in outlined else "point_only"
            block = match.group(0)
            if "geometry_source:" in block:
                return re.sub(r'geometry_source:\s*"[^"]*"', f'geometry_source: "{source}"', block)
            return block.replace(f'id: "{site_id}",', f'id: "{site_id}",\n      geometry_source: "{source}",', 1)
        text = re.sub(
            r'id:\s*"([^"]+)"[\s\S]*?(?=\n\s*\{\n\s*id:\s*"|\n\s*\];)',
            repl,
            text,
        )
        path.write_text(text)
        print("stamped", path.name)


def main():
    for path in [
        ROOT / "data.js",
        ROOT / "corridor.js",
        ROOT / "expansion.js",
        ROOT / "data" / "space.js",
        ROOT / "data" / "datacenters_us.js",
        ROOT / "data" / "datacenters_ca.js",
    ]:
        patch_file(path)
    stamp_geometry_sources()


if __name__ == "__main__":
    main()
