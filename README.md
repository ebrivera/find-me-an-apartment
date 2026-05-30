# find-me-an-apartment

A small apartment-finding assistant for the San Jose roommate search.

The goal is not to recreate Zillow with more tables. The goal is to turn rental listings into a short, explainable list of places that actually match the way we decide:

- 2 bedrooms in San Jose
- total rent under $3,500
- parking required
- close enough to central San Jose for the roommate
- rooms large enough to feel livable
- fair rent split, with a personal target of staying under $1,800

## What This Looks Like

The app should feel more like a calm shortlist than a search engine.

Instead of showing twenty columns, each listing gets a plain-language match card:

- **Fit:** strong, maybe, or skip
- **Why:** the three reasons it ranked that way
- **Tradeoff:** the one thing to watch
- **Room split:** what each roommate might pay if one bedroom is bigger
- **Next action:** save, reject, or open the original listing

The first version uses a tiny local data model and sample listings. Once the product shape feels right, the data source can be swapped behind it.

## Zillow API Reality

As of May 30, 2026, Zillow's official developer options do not look like a simple public rental search API for individual projects:

- **MLS Listings** are available through Zillow Group's Bridge Listing Output platform, but it is invite-only and access depends on MLS partners.
- **Rental Lead API** sends lead data to CRMs/property systems; it is not a renter-facing listing search API.
- **Rental Feed Integrations** are for property managers who want to syndicate their listings into Zillow.
- **Zillow Research data** is useful for market-level rent context, but it is aggregate CSV data rather than live listing inventory.

So the app should be built with a provider boundary from the start:

```text
listing source -> normalized listing -> scoring engine -> shortlist UI
```

That lets us start with manual entry, CSV import, or a paid/approved provider without rewriting the user experience.

## MVP

1. Add listings manually or from a small JSON/CSV file.
2. Score every listing against the roommate criteria.
3. Show a shortlist first, not an infinite feed.
4. Explain every score in human terms.
5. Track saved/rejected places locally.

## Scoring Draft

Hard filters:

- reject if not 2 bedrooms
- reject if total rent is over the selected budget
- reject if parking is missing when required

Soft ranking:

- closer to downtown San Jose ranks higher
- larger bedrooms rank higher
- lower total rent ranks higher
- fairer rent split ranks higher
- listings with obvious unknowns rank lower

## Local Prototype

Run the local server:

```bash
npm run dev
```

Then open <http://127.0.0.1:4173/>. It has no build step and uses placeholder listings only.

The local server is intentionally tiny: it uses Node's built-in HTTP server, serves files with no-cache headers, and tries the next port if `4173` is already busy. You can also set a specific port:

```bash
PORT=4200 npm run dev
```

## City Profiles

San Jose is the first profile, not a hard-coded limit. The UI is organized around a city profile with:

- default budget and move-in timing
- local map anchors
- profile notes
- imported/manual listings tagged to that profile

There is also a blank "New city template" profile to show how another city would plug into the same scoring and shortlist workflow.
