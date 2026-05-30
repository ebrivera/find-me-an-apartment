# API Research

Last updated: 2026-05-30

## Short Version

There does not appear to be a simple public Zillow rental-search API suitable for a personal apartment finder. Zillow's official developer surfaces are mostly partner, feed, lead, MLS, mortgage, public-data, and aggregate-research products. For MVP work, assume Zillow is a source to manually link/check, not the main API.

Best initial path:

1. Normalize our own listing model.
2. Use manual entry/imports first.
3. Evaluate RentCast for active rental listings.
4. Use map/context APIs for the part Zillow is bad at: "what is this place near and why should we care?"

## Dedicated API Agent Findings

As of 2026-05-30, there is no friendly public Zillow rental-search API for "show San Jose 2BR rentals with parking, move-in date, room size, commute, and vibe." The project should be structured around provider adapters, with Zillow treated as a linked/manual source unless official partner access becomes available.

Recommended adapter shape:

```text
manual_csv
rentcast
reso_mls_optional
zillow_manual_link
context_osm
context_511
context_mapbox
```

Build order:

1. Manual listing/import flow for actual apartment candidates.
2. Rich cards with photo, move-in, parking, utilities, room fairness, and "why it ranks here."
3. Map anchors for Downtown, San Pedro Square, Little Italy, Willow Glen, Campbell, SJSU, trails, work/IBM, and VTA.
4. Trial RentCast for active San Jose 2BR rentals, then compare coverage against manual Zillow/building-site finds.
5. Add OSM/Overpass and 511 SF Bay context layers.
6. Keep unofficial Zillow/scraper APIs as an explicit experimental personal-use connector, disabled by default.

Important constraints:

- Zillow Terms prohibit automated scraping/queries and republishing listing data/images without permission. Source: [Zillow Terms](https://www.zillow.com/corporate/terms-of-use/).
- Unofficial Zillow APIs are scraper layers with breakage, ToS, and photo-rights risk.
- MLS/RESO feeds are legitimate but gated by broker/MLS relationships and display rules.
- OSM requires attribution and public Overpass should not be production backend.
- If public, avoid protected-class proxies. Prefer concrete personal anchors: commute to work, walk to San Pedro, near trail, parking clarity.

## Zillow Official Surfaces

### Zillow Developers Overview

Zillow lists APIs/data sets across agents, MLS/broker listings, mortgage, public data, rentals, transactions, and Zestimate. This confirms Zillow has developer products, but not necessarily an open consumer rental-search API. Source: [Zillow Group Developers](https://www.zillowgroup.com/developers/).

### MLS Listings / Bridge

Bridge Listing Output allows brokers and developers to access MLS listing data through a RESTful API, normalized to RESO. Access is invite-only and at the discretion of individual MLS partners in the US and Canada. This is likely not a near-term path unless we have broker/MLS access. Source: [MLS Listings](https://www.zillowgroup.com/developers/api/mls-broker-data/mls-listings/).

### Rentals Lead API

The rentals Lead API delivers lead data to CRMs or property-management systems through POST callbacks. It is for parties receiving rental leads, not for searching listings. Source: [Lead API](https://www.zillowgroup.com/developers/api/rentals/lead-api/).

### Rentals Feed Integrations

The feed program is for property management companies or systems to syndicate listing data into the Zillow Rental Network. It can include photos, virtual tours, pricing, and availability data, but requires approval and a feed testing process. It is push-to-Zillow, not pull-from-Zillow. Source: [Rentals Feed Integrations](https://www.zillowgroup.com/developers/api/rentals/rentals-feed-integrations/).

### Zillow Research Data

Zillow Research provides aggregate datasets such as ZORI and ZORDI for rental markets by geographies like metro, ZIP, county, and city. Useful for market context, not individual available apartments. Source: [Zillow Research Housing Data](https://www.zillow.com/research/data/).

## Alternative Listing and Property Data Sources

### RentCast

RentCast has official endpoints for nationwide property sale and rental listings. Its long-term rental endpoint can search by address, city/state, ZIP, latitude/longitude/radius, property type, bedrooms, bathrooms, square footage, status, price, days old, limit, and offset. This is the strongest candidate to evaluate for active rental listings. Sources: [Property Listings](https://developers.rentcast.io/reference/property-listings) and [Rental Listings](https://developers.rentcast.io/reference/rental-listings-long-term).

Questions:

- Does the plan include enough San Jose rental coverage?
- Are photos included, licensed, and displayable in a consumer app?
- How often are listings refreshed?
- Can we cache results?
- What are pricing and rate limits for hobby/prototype use?

### ATTOM

ATTOM provides a broad real estate/property API with property, community, financial, school, parcel, neighborhood, demographic, crime, and Rental AVM data. This seems stronger for enrichment and property/neighborhood context than for live rental listing search. Sources: [ATTOM API overview](https://www.attomdata.com/solutions/property-data-api/how-it-works/) and [ATTOM API docs](https://api.developer.attomdata.com/docs).

Questions:

- Is Rental AVM useful for checking whether a rent is fair?
- Are neighborhood/crime/POI fields legally and ethically suitable for this product?
- What data can be shown to end users under their terms?

### MLS / RESO Route

Official MLS data usually requires brokerage, MLS, or partner approval. Zillow Bridge is one route, but there may be direct RESO Web API access depending on local MLS permissions. Treat as long-term or partner-dependent.

### Unofficial Zillow APIs

Avoid building on scraped or unofficial "Zillow API" wrappers unless we explicitly decide the legal/ToS risk is acceptable. They may break, may not permit photo/display use, and may conflict with the goal of a reliable personal tool.

## Map and Context Data

### Mapbox

Mapbox Search Box API supports interactive location search, text search, category search, reverse lookup, addresses, places, POIs, neighborhoods, and localities. Useful for the map, place search, and category overlays. Check terms before storing returned position data. Source: [Mapbox Search Box API](https://docs.mapbox.com/api/search/search-box/).

### Google Places

Google Places API supports searching for place information across establishments, prominent POIs, and geographic locations. Useful for restaurants, gyms, coffee, groceries, and "near San Pedro" style context. Pricing and field selection matter. Source: [Google Places API Place Search](https://developers.google.com/places/web-service/search).

### OpenStreetMap / Overpass

OpenStreetMap plus Overpass can answer custom geospatial questions such as trails, parks, rail stations, cafes, groceries, and named areas. Good for open map layers, but public Overpass instances have reliability/rate-limit concerns; use cached queries and consider hosted map services if this grows. Source: [Overpass API FAQ](https://wiki.openstreetmap.org/wiki/Overpass_API/FAQ).

### Transitland

Transitland can query transit stops and routes. The stops REST API supports geographic search with `lat`, `lon`, and `radius`, with a documented max radius of 10 km. Useful for light rail and transit overlays. Source: [Transitland REST API - Stops](https://www.transit.land/documentation/rest-api/stops).

## Proposed Normalized Listing Model

Minimum fields:

- `id`
- `name`
- `address`
- `source`
- `sourceUrl`
- `photos`
- `floorPlanImages`
- `priceMin`
- `priceMax`
- `beds`
- `baths`
- `squareFeet`
- `availableDate`
- `moveInWindow`
- `parkingIncluded`
- `parkingMonthlyCost`
- `laundry`
- `roomNotes`
- `roomSplitOptions`
- `utilitiesEstimate`
- `internetEstimate`
- `coordinates`
- `neighborhood`
- `distanceToAnchors`
- `commuteEstimates`
- `tourStatus`
- `manualNotes`
- `trustFlags`
- `lastCheckedAt`

## Data Quality Rules

- Always show when availability, price, parking, or move-in date is unknown.
- Treat source data as claims, not truth.
- Prefer direct property website data over aggregator data when both exist.
- Track `lastCheckedAt` separately for every source.
- Store manual roommate notes as first-class data.
- Do not show photos unless the source terms allow display or the user owns/provided them.

## Next API Research Tasks

- Test RentCast coverage for San Jose 2 bed rentals under and around `$3,500`.
- Check whether RentCast includes listing photos and display rights.
- Check direct property websites for The Julian, The Ascent, The Standard, Avalon Willow Glen, Avalon Campbell, Avana San Jose, and Windy Hill.
- Decide map provider: Mapbox for UI/map/search, Google Places for POIs, or OSM/Overpass for lower-cost open layers.
- Research whether VTA GTFS data can provide light rail and transit context directly.
- Build a source adapter boundary before committing to any provider.
