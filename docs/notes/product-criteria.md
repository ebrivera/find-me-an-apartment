# Product Criteria

Last updated: 2026-05-30

## Core Goal

Build an apartment-finding tool that feels like a decision assistant, not another dense listing site. The app should help Ernesto and a roommate compare San Jose apartments around the details they actually care about: fair split, usable rooms, parking, location tradeoffs, move-in timing, photos, and confidence signals.

## Must-Haves

- Location: San Jose, with a preference for being close enough to downtown or central San Jose to feel connected.
- Layout: 2 bedrooms. 2 bathrooms is strongly preferred because the roommate explicitly called out "2 bed and 2 bath".
- Parking: required or close to required. Parking cost, included spaces, garage/carport details, guest parking, and credits should be visible.
- Budget: target total rent below $3,500 if possible.
- Ernesto share: ideally no more than $1,800/month.
- Room quality: bedrooms matter more than flashy amenities. Show room dimensions, closet type, attached bath, light/windows, carpet/hard floor, and whether one room is meaningfully larger.
- Laundry: in-unit laundry is a strong preference from the roommate.
- Move-in timing: track availability and move-in dates when a source has them.
- Pictures: include listing photos where possible, and support manual tour photos/videos from the roommate.

## Budget Notes

- Roommate asked whether $3,200-$3,900ish total was acceptable.
- Ernesto prefers the lower side due to down payment, Wi-Fi, utilities, and other costs, but is flexible.
- A fair uneven split is acceptable if one bedroom is larger or has an attached bathroom.
- The roommate floated a possible split around `$2,000 / $1,600` for The Julian if the higher-paying person takes the better room.
- Utilities were estimated in roommate notes around `$270-$300` total for utilities plus about `$60` internet, but this needs verification for every property.

## Location Preferences

- Roommate seems most drawn to downtown energy, young professionals, walkability, and being near restaurants/social areas.
- Ernesto is flexible on San Jose location, especially with a car, but wants parking and a reasonable personal rent share.
- Important anchor places to support on a map:
  - Downtown San Jose
  - San Pedro Square
  - Little Italy
  - SJSU
  - Willow Glen
  - Lincoln Ave
  - Campbell downtown
  - Los Gatos Creek Trail
  - Three Creeks Trail
  - Cottle Light Rail
  - IBM / work area, exact location still to confirm
  - Girlfriend location, if proximity matters, exact location still to confirm

## Apartments Mentioned

- The Julian: downtown, roommate's favorite, near San Pedro Square and Little Italy, modern/bright, rooftop lounge, 24/7 gym, possible higher rent around `$3,520-$3,810`, parking about `$100-$150/month`, one bedroom may be larger/different.
- The Ascent: South San Jose, near Cottle Light Rail, modern resort feel, cheaper than The Julian, close to work, but feels more isolated and farther from downtown.
- The Standard: Willow Glen, boutique vibe, walkable to Lincoln Ave, but potentially higher rent and bedroom carpet concerns.
- Avalon Willow Glen: garden-style, carport included, close to Three Creeks Trail, may look older.
- Avalon Campbell: direct access to Los Gatos Trail and walkable to downtown Campbell, not as modern.
- Avana San Jose: mentioned by Ernesto as nice, relatively cheap, in-unit laundry, somewhat close to SJSU.
- Windy Hill apartments: mentioned by Ernesto and checked out by roommate.

## UI Priorities

- A shortlist should answer "should we tour/apply?" before showing every detail.
- Show the top reasons a place is good or risky in plain language.
- Make cost realistic: rent plus parking plus estimated utilities plus internet.
- Make the room split explicit, including "Ernesto share" and "roommate share" scenarios.
- Surface uncertainty instead of hiding it: unknown parking, stale availability, missing room dimensions, unavailable photos, unclear move-in date.
- Map should support overlays/toggles for places that matter, not generic "nearby everything".
- Support manual notes from tours: photos, videos, smell/noise/package/security notes, management vibe, and neighborhood impression.

## Multi-City Direction

- San Jose should be treated as the first search profile, not as the whole product.
- A city profile should hold default budget, move-in assumptions, map anchors, and local notes.
- Listings should be associated with a profile so another city can reuse the same scoring and UI without rewriting the app.
- The scoring model should stay generic: price, move-in, parking, laundry, bathrooms, room fairness, commute, and proximity to user-defined anchors.
- Local "vibe" should be encoded through concrete anchors and notes, not broad demographic assumptions.

## Open Questions

- Exact work location and acceptable commute time.
- Whether being near the girlfriend's location matters and how to weight it.
- Absolute maximum total rent including parking and utilities.
- Whether 2 bed / 1 bath is acceptable if price/location is excellent.
- How much extra Ernesto would pay or save for the smaller/larger room.
- Whether apartment complexes are preferred over condos, or just easier to discover.
