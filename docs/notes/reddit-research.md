# Reddit Research

Last updated: 2026-05-30

## Purpose

Track what renters complain about, praise, and work around on Zillow and apartment search sites. Use this to design a shortlist that catches the things listing sites often bury.

## Research Agent Brief

Search broadly across:

- `r/Zillow`
- `r/SanJose`
- `r/Apartmentliving`
- `r/RealEstate`
- `r/RealEstateAdvice`
- `r/Scams`
- local threads for specific apartments: The Julian, The Ascent, The Standard, Avalon Willow Glen, Avalon Campbell, Avana San Jose, Windy Hill

Extract:

- Pain point
- Example source
- Why it matters for Ernesto and roommate
- Product response
- Confidence level
- Follow-up needed

## Seed Findings

### Dedicated Reddit Agent Findings

- Zillow is useful as a discovery layer, not a booking/decision tool. People find a building there, then cross-check the property site, Google, Reddit, photos, and spreadsheets before acting.
- Filters are not trusted. Repeated complaints mention wrong property type, private rooms appearing as full apartments, ignored pet filters, move-in date issues, and missing/inconsistent parking or amenity fields.
- Hide/ignore is a major unmet workflow. People want to remove listings, label why, and stop seeing the same bad fit repeatedly.
- People recreate the real apartment-search product in spreadsheets, Trello/Jira, texts, and shared albums because they need statuses, tour notes, photos, links, and human annotations.
- Scam anxiety is constant: fake listings, suspicious self-tours/lockboxes, duplicate application fees, below-market bait, and stale availability.

Product response:

- Build a shortlist board with statuses like `New`, `Worth Calling`, `Tour Scheduled`, `Post-Tour`, `Rejected`, `Applied`, and `Finalists`.
- Add hide-with-reason: `too expensive`, `bad layout`, `parking unclear`, `private room`, `room too small`, `wrong move-in date`, `stale`, or `scam concern`.
- Add trust signals: official building site matched, price verified, move-in date known, parking cost known, fees known, recent check, and user-confirmed tour.
- Make roommate mode first-class: Ernesto share, Sean share, bigger-room split, downtown energy versus trail/work practicality.
- Treat Reddit notes as signals and questions to verify, not final truth.

Useful source threads from the dedicated scan:

- [r/SFBayHousing: Every website I used to find SF Bay Area housing](https://www.reddit.com/r/SFBayHousing/comments/1sn4dvb/every_website_i_used_to_find_sf_bay_area/)
- [r/RealEstate: tool for visualizing saved listings on a map](https://www.reddit.com/r/RealEstate/comments/1oxbyov/is_there_a_websitetool_that_i_can_use_as_an/)
- [r/Zillow: Zillow hide listing](https://www.reddit.com/r/Zillow/comments/lovc33/zillow_hide_listing/)
- [r/Zillow: Hide or ignore listing](https://www.reddit.com/r/Zillow/comments/p2hrp2)
- [r/RealEstate: Block certain properties from Zillow search](https://www.reddit.com/r/RealEstate/comments/chol4i)
- [r/Zillow: Filters are useless/ignored](https://www.reddit.com/r/Zillow/comments/uo7wxj)
- [r/Scams: Zillow rental scam](https://www.reddit.com/r/Scams/comments/1sav2jt/is_this_a_zillow_scam/)
- [r/ApartmentHacks: Organize my apartment search](https://www.reddit.com/r/ApartmentHacks/comments/1aib5t0/how_do_i_organize_my_apartment_search/)
- [r/Apartmentliving: Finding the best apartments](https://www.reddit.com/r/Apartmentliving/comments/1q9sz35/finding_the_best_apartments/)

### Zillow Pain Points

- Stale or wrong availability is a major trust problem. A `r/Zillow` thread about fake rental listings describes bait-and-switch behavior where a unit appears available even after someone is told it is rented. Product response: show "availability confidence", "last seen", "source age", and a reminder to verify before applying. Source: [Fake rental listings on Zillow and the like](https://www.reddit.com/r/Zillow/comments/t8brz8/fake_rental_listings_on_zillow_and_the_like/).
- Filters can feel unreliable or inconsistent across web and app. A `r/Zillow` app-filter thread reports irrelevant listings appearing despite a search working on desktop. Product response: make filters explainable and show why a listing passed. Source: [Filters - Issue Using the App](https://www.reddit.com/r/Zillow/comments/11zjuq8/filters_issue_using_the_app/).
- Zillow's own help center says rentals can be filtered by price, bedrooms, home type, pet policy, amenities, move-in date, and more. The product opportunity is not just more filters, but clearer prioritization and tradeoffs. Source: [How do I search for rentals?](https://zillow.zendesk.com/hc/en-us/articles/216505347-How-do-I-search-for-rentals).

### General Apartment-Hunt Pain Points

- Renters often cross-check Zillow/Apartments.com with Yelp, Google, and Reddit because reviews are noisy but recurring complaints matter. Product response: include a "common complaints to verify" section instead of pretending one rating is enough. Source: [How do you apartment hunt???](https://www.reddit.com/r/Apartmentliving/comments/1ijxdtf/how_do_you_apartment_hunt/).
- In-person tours matter. Online listings can miss smells, noise, hallway condition, package theft, management responsiveness, and room feel. Product response: add a tour checklist and post-tour notes to every shortlist item. Source: [How do you apartment hunt???](https://www.reddit.com/r/Apartmentliving/comments/1ijxdtf/how_do_you_apartment_hunt/).
- Application fees, promo-pricing, and discounts can make advertised rent misleading. Product response: normalize "effective rent" versus "real monthly rent after specials end". Source: [Where did you find your apartment?](https://www.reddit.com/r/Apartmentliving/comments/1pvjmn2/where_did_you_find_your_apartment/).

### San Jose-Specific Signals

- Local apartment threads are more useful for "what to verify" than final verdicts. Same complexes can have conflicting comments depending on building, floor, unit age, management changes, and timing. Product response: display Reddit notes as signals with confidence, not absolute labels. Source: [Apartment complexes to avoid in San Jose?](https://www.reddit.com/r/SanJose/comments/16i9b8v/apartment_complexes_to_avoid_in_san_jose/).
- Common San Jose apartment issues from local threads: package theft, hallway/trash smells, slow or indifferent management, broken gates/elevators, older "classic" units, parking rules, and noisy neighbors. Product response: make these first-class fields in tour notes. Source: [Apartment you like or dislike](https://www.reddit.com/r/SanJose/comments/1notb0o).
- For current San Jose recommendations, `r/SanJose` threads mention downtown, Willow Glen, Campbell, North San Jose, and specific complexes. Treat these as leads to investigate, not proof. Sources: [Apartment recs in or around San Jose / Bay Area?](https://www.reddit.com/r/SanJose/comments/1p9c7yw/apartment_recs_in_or_around_san_jose_bay_area/) and [Apartment recommendations](https://www.reddit.com/r/SanJose/comments/1p0gr05/apartment_recommendations/).
- A newer San Jose vetting thread says people bounce between Google reviews, Reddit, and address checks to build a fuller picture. Product response: make the app a "compare and verify" workspace, not just a listing feed. Source: [How do you actually vet apartments in San Jose?](https://www.reddit.com/r/SanJose/comments/1st1cii/how_do_you_actually_vet_apartments_in_san_jose/).

## Product Ideas From Reddit

- Add "trust badges" for verified availability, recent listing update, direct property website match, and user-confirmed tour.
- Add "red flag fields" for stale price, promo-only rent, missing parking price, missing move-in date, no floor plan, no room dimensions, no recent reviews, and mismatched photos.
- Add a "why this matched" explanation for every card.
- Add a "dealbreaker mismatch" section so the user can quickly see why something is risky.
- Add user-specific questions on each listing:
  - Can Ernesto stay under `$1,800`?
  - Is parking included or predictable?
  - Is one room clearly better, and does the split reflect that?
  - Does it support July move-in timing?
  - Is downtown access, trail access, or work access the main win?

## Follow-Up Searches

- Search each named apartment plus `reddit`, `noise`, `parking`, `package theft`, `management`, `move out`, `deposit`, `utilities`, and `room size`.
- Search `r/SanJose` for downtown living, The Julian, Ascent, Willow Glen, Cottle Light Rail, San Pedro Square, and SJSU proximity.
- Search `r/Apartmentliving` for two-roommate rent split, unequal bedrooms, attached bathroom split, and parking fees.
