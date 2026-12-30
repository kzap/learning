# Atlas source registry

This file is the human-readable companion to `data/sources.json`. Use it when refreshing the map.

## How to refresh

1. Re-run footprint matching: `python3 scripts/rebuild_footprints.py`
2. Re-apply verified site details and primary citations: `python3 scripts/apply_atlas_updates.py`
3. Validate: `python3 scripts/audit_atlas.py`
4. Spot-check the map in a browser, especially Relativity Long Beach and a few newly outlined data centers.

Never invent acreage, square footage, or MW. If a source does not publish the figure, leave the field unpublished.

## US & Canada data centers

| Source | URL | Fields | Cadence |
| --- | --- | --- | --- |
| OpenStreetMap | https://overpass.kumi.systems/api/interpreter | footprints, `telecom=data_center`, operator | monthly |
| Meta US locations | https://datacenters.atmeta.com/us-locations/ | investment, jobs, groundbreaking year | monthly |
| Google Data Centers | https://datacenters.google/locations/ | location, status | monthly |
| Microsoft datacenters | https://datacenters.microsoft.com/globe/explore | region, status | monthly |
| QTS campus pages | https://q.com/data-centers/ | acres, sq ft, MW | quarterly |
| Equinix IBX pages | https://www.equinix.com/data-centers | address, colocation sq ft | quarterly |
| Digital Realty NoVA | https://www.digitalrealty.com/data-centers/americas/northern-virginia | building sq ft | quarterly |
| eStruxture markets | https://www.estruxture.com/data-centers | address, sq ft, MW | quarterly |
| Loudoun GIS | https://unitedloudoun.org/data/data-centers/equinix | acres, sq ft, owner | quarterly |
| DCD | https://www.datacenterdynamics.com/ | status, MW, timeline | weekly |
| Baxtel | https://baxtel.com/ | acres, sq ft, status | monthly |

## Space launch & satellites

| Source | URL | Fields | Cadence |
| --- | --- | --- | --- |
| Launch Library 2 | https://ll.thespacedevs.com/2.2.0/swagger | pads, operators | weekly |
| FAA AST licenses | https://www.faa.gov/space/licenses | licensed sites | monthly |
| Operator facility pages | see `data/sources.json` | HQ, factory, pad | quarterly |
| OpenStreetMap | Overpass / OSM way links | hangars, pads, campuses | monthly |

## EV, energy & chips

| Source | URL | Fields | Cadence |
| --- | --- | --- | --- |
| Tesla Gigafactory | https://www.tesla.com/gigafactory | facilities, products | quarterly |
| County CAD / OSM | existing parcel scripts | Austin–Bastrop parcels | as needed |

## Defense & autonomy

| Source | URL | Fields | Cadence |
| --- | --- | --- | --- |
| Anduril | https://www.anduril.com/ | facilities, programs | quarterly |
| Company filings / local economic-development pages | per site dossier | investment, jobs | quarterly |

## Shipbuilding & maritime

| Source | URL | Fields | Cadence |
| --- | --- | --- | --- |
| Saronic Port Alpha | https://www.saronic.com/portalpha | acres, investment, timeline | monthly |
| Port / shipyard announcements | per site dossier | slips, jobs, status | monthly |

## Citation rule

A citation is acceptable when it points at a facility page, press release, filing, OSM object, or article about that site. Root homepages and generic contact pages are not acceptable.
