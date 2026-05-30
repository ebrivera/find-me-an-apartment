const listings = [
  {
    id: "the-julian",
    profileId: "san-jose",
    name: "The Julian",
    neighborhood: "Downtown",
    address: "Downtown San Jose, near San Pedro Square",
    rent: 3520,
    beds: 2,
    baths: 2,
    sqft: 1040,
    parking: true,
    parkingCost: 125,
    parkingNote: "$100-150/mo garage parking",
    utilities: 285,
    internet: 60,
    bedrooms: [162, 136],
    roomNote: "One bedroom is a bit larger, which makes a $2,000 / $1,600 split plausible.",
    moveIn: "2026-07-06",
    availableLabel: "July 6 target",
    laundry: "In unit",
    floorplan: true,
    photos: 14,
    image:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    minutesToCenter: 4,
    commuteMinutes: 20,
    trailMinutes: 12,
    preferenceBoost: 20,
    map: { x: 54, y: 42 },
    tags: ["Rooftop lounge", "24/7 gym", "San Pedro walk", "Little Italy"],
    near: ["San Pedro Square", "Little Italy", "downtown food"],
    questions: [
      "Confirm which floorplans are actually available around July 6.",
      "Ask whether parking credits or leasing specials can offset the higher base rent.",
      "Get room photos for the exact unit, not only the model.",
    ],
    detail:
      "This matches Sean's downtown preference best and keeps the commute reasonable. The main risk is that the true all-in monthly cost can creep above the comfort zone.",
    source: "https://www.zillow.com/homes/for_rent/San-Jose,-CA_rb/",
  },
  {
    id: "the-ascent",
    profileId: "san-jose",
    name: "The Ascent",
    neighborhood: "South San Jose",
    address: "Near Cottle Light Rail, San Jose",
    rent: 3375,
    beds: 2,
    baths: 2,
    sqft: 1110,
    parking: true,
    parkingCost: 0,
    parkingNote: "Parking likely included",
    utilities: 285,
    internet: 60,
    bedrooms: [170, 151],
    roomNote: "Balanced rooms, easier equal-ish split.",
    moveIn: "2026-07-01",
    availableLabel: "Early July",
    laundry: "In unit",
    floorplan: true,
    photos: 9,
    image:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=80",
    minutesToCenter: 22,
    commuteMinutes: 10,
    trailMinutes: 9,
    preferenceBoost: 7,
    map: { x: 58, y: 78 },
    tags: ["Modern", "Resort feel", "Light rail", "Food nearby"],
    near: ["Cottle Light Rail", "South SJ food", "work"],
    questions: [
      "Confirm parking is included, not just advertised loosely.",
      "Check whether the neighborhood feels too isolated after dark.",
      "Ask for noise notes because larger complexes can vary by building.",
    ],
    detail:
      "Probably the practical value pick: cheaper, modern, and close to work. The tradeoff is weaker downtown energy.",
    source: "https://www.zillow.com/homes/for_rent/San-Jose,-CA_rb/",
  },
  {
    id: "avalon-willow-glen",
    profileId: "san-jose",
    name: "Avalon Willow Glen",
    neighborhood: "Willow Glen",
    address: "Near Three Creeks Trail, San Jose",
    rent: 3450,
    beds: 2,
    baths: 2,
    sqft: 980,
    parking: true,
    parkingCost: 0,
    parkingNote: "Carport included",
    utilities: 285,
    internet: 60,
    bedrooms: [145, 132],
    roomNote: "Second room may need a photo check before getting excited.",
    moveIn: "2026-06-25",
    availableLabel: "Late June",
    laundry: "In unit",
    floorplan: false,
    photos: 7,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    minutesToCenter: 14,
    commuteMinutes: 18,
    trailMinutes: 3,
    preferenceBoost: 4,
    map: { x: 36, y: 58 },
    tags: ["Trail access", "Garden style", "Carport", "Quieter"],
    near: ["Three Creeks Trail", "Willow Glen", "Lincoln Ave"],
    questions: [
      "Ask for exact bedroom dimensions and closet photos.",
      "Confirm whether in-unit laundry applies to the exact unit.",
      "Check if the older finishes feel fine in person.",
    ],
    detail:
      "A calmer option with strong trail access and included parking. It may not have the energy Sean liked downtown.",
    source: "https://www.zillow.com/homes/for_rent/San-Jose,-CA_rb/",
  },
  {
    id: "the-standard",
    profileId: "san-jose",
    name: "The Standard",
    neighborhood: "Willow Glen",
    address: "Near Lincoln Avenue, San Jose",
    rent: 3700,
    beds: 2,
    baths: 2,
    sqft: 1080,
    parking: true,
    parkingCost: 125,
    parkingNote: "$100-150/mo parking",
    utilities: 285,
    internet: 60,
    bedrooms: [158, 138],
    roomNote: "Carpeted bedrooms and slightly uneven room feel.",
    moveIn: "2026-07-12",
    availableLabel: "Mid July",
    laundry: "In unit",
    floorplan: true,
    photos: 11,
    image:
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80",
    minutesToCenter: 15,
    commuteMinutes: 18,
    trailMinutes: 8,
    preferenceBoost: 0,
    map: { x: 32, y: 50 },
    tags: ["Boutique vibe", "Lincoln Ave", "Carpet rooms"],
    near: ["Lincoln Ave", "coffee", "Willow Glen"],
    questions: [
      "Ask if there are leasing specials because base rent is above target.",
      "Confirm whether parking is one or two spaces.",
      "Get exact room photos because bedroom carpet was a concern.",
    ],
    detail:
      "Nice neighborhood and vibe, but it starts expensive and keeps adding fees.",
    source: "https://www.zillow.com/homes/for_rent/San-Jose,-CA_rb/",
  },
  {
    id: "avana-san-jose",
    profileId: "san-jose",
    name: "Avana San Jose",
    neighborhood: "East San Jose",
    address: "995 Tully Road, San Jose",
    rent: 3295,
    beds: 2,
    baths: 2,
    sqft: 1015,
    parking: true,
    parkingCost: 75,
    parkingNote: "Parking available",
    utilities: 285,
    internet: 60,
    bedrooms: [150, 130],
    roomNote: "Worth seeing if the smaller room feels too narrow.",
    moveIn: "2026-06-18",
    availableLabel: "Mid June",
    laundry: "In unit",
    floorplan: false,
    photos: 6,
    image:
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=80",
    minutesToCenter: 11,
    commuteMinutes: 17,
    trailMinutes: 16,
    preferenceBoost: -7,
    map: { x: 69, y: 53 },
    tags: ["Cheaper", "In-unit laundry", "Near SJSU"],
    near: ["SJSU", "Tully Road", "downtown edge"],
    questions: [
      "Confirm parking price and whether guest parking exists.",
      "Ask about street noise and building age.",
      "Get real unit photos, especially bedrooms and kitchen.",
    ],
    detail:
      "Looks affordable and has the practical boxes, but the neighborhood fit needs more confidence.",
    source: "https://www.zillow.com/homes/for_rent/San-Jose,-CA_rb/",
  },
  {
    id: "windy-hill",
    profileId: "san-jose",
    name: "Windy Hill Apartments",
    neighborhood: "Central San Jose",
    address: "Central San Jose",
    rent: 3200,
    beds: 2,
    baths: 1,
    sqft: 905,
    parking: true,
    parkingCost: 50,
    parkingNote: "Surface parking",
    utilities: 285,
    internet: 60,
    bedrooms: [142, 118],
    roomNote: "The smaller room may be the blocker.",
    moveIn: "2026-06-15",
    availableLabel: "Available soon",
    laundry: "Shared",
    floorplan: false,
    photos: 4,
    image:
      "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?auto=format&fit=crop&w=900&q=80",
    minutesToCenter: 12,
    commuteMinutes: 16,
    trailMinutes: 14,
    preferenceBoost: -6,
    map: { x: 62, y: 48 },
    tags: ["Lower rent", "Older building", "Photo check"],
    near: ["SJSU", "downtown edge"],
    questions: [
      "Ask if any 2 bed / 2 bath units are close in price.",
      "Measure the smaller bedroom against desk and bed needs.",
      "Confirm laundry setup and total monthly fees.",
    ],
    detail:
      "Good price, but the shared bathroom and room size make it more of a fallback.",
    source: "https://www.zillow.com/homes/for_rent/San-Jose,-CA_rb/",
  },
];

const cityProfiles = [
  {
    id: "san-jose",
    label: "San Jose roommate search",
    description: "Placeholder data shaped around the real San Jose search.",
    notes:
      "Sean liked downtown energy, 2 bed / 2 bath, in-unit laundry, a July 6 start, parking clarity, and photos of the rooms more than generic amenities.",
    defaults: {
      budget: 3500,
      shareTarget: 1800,
      moveInDate: "2026-07-06",
      layers: ["center", "food", "trail", "work"],
    },
    pointsOfInterest: [
      { id: "center", type: "center", label: "City center", x: 52, y: 46 },
      { id: "san-pedro", type: "food", label: "San Pedro Sq", x: 50, y: 39 },
      { id: "little-italy", type: "food", label: "Little Italy", x: 45, y: 37 },
      { id: "lincoln", type: "food", label: "Lincoln Ave", x: 29, y: 49 },
      { id: "three-creeks", type: "trail", label: "3 Creeks Trail", x: 34, y: 62 },
      { id: "los-gatos", type: "trail", label: "Los Gatos Trail", x: 25, y: 75 },
      { id: "ibm", type: "work", label: "IBM / South Bay work", x: 67, y: 86 },
    ],
  },
  {
    id: "custom-city",
    label: "New city template",
    description: "No imported listings yet. Use this profile shape for another city.",
    notes:
      "This profile keeps the same decision workflow but swaps in generic anchors. The next step is importing listings and replacing these anchors with that city's center, social areas, trails, transit, and work points.",
    defaults: {
      budget: 3500,
      shareTarget: 1800,
      moveInDate: "2026-07-06",
      layers: ["center", "food", "trail", "work"],
    },
    pointsOfInterest: [
      { id: "custom-center", type: "center", label: "City center", x: 52, y: 45 },
      { id: "custom-food", type: "food", label: "Food / nightlife", x: 42, y: 38 },
      { id: "custom-trail", type: "trail", label: "Trail / park", x: 32, y: 70 },
      { id: "custom-work", type: "work", label: "Work anchor", x: 68, y: 72 },
    ],
  },
];

const state = {
  profileId: "san-jose",
  budget: 3500,
  shareTarget: 1800,
  moveInDate: "2026-07-06",
  parkingRequired: true,
  bathPreference: true,
  laundryPreference: true,
  downtownPreference: true,
  trailPreference: false,
  showHidden: false,
  layers: new Set(["center", "food", "trail", "work"]),
  saved: new Set(),
  hidden: new Set(),
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function activeProfile() {
  return cityProfiles.find((profile) => profile.id === state.profileId) || cityProfiles[0];
}

function applyProfileDefaults(profile) {
  state.budget = profile.defaults.budget;
  state.shareTarget = profile.defaults.shareTarget;
  state.moveInDate = profile.defaults.moveInDate;
  state.layers = new Set(profile.defaults.layers);
  state.saved.clear();
  state.hidden.clear();
  state.showHidden = false;

  budgetRange.value = state.budget;
  shareRange.value = state.shareTarget;
  moveInDate.value = state.moveInDate;
  layerToggles.forEach((toggle) => {
    toggle.checked = state.layers.has(toggle.value);
  });
}

const cardsRoot = document.querySelector("#cards");
const template = document.querySelector("#listingCardTemplate");
const mapCanvas = document.querySelector("#mapCanvas");
const cityProfileSelect = document.querySelector("#cityProfile");
const profileNotes = document.querySelector("#profileNotes");
const budgetRange = document.querySelector("#budgetRange");
const shareRange = document.querySelector("#shareRange");
const moveInDate = document.querySelector("#moveInDate");
const parkingRequired = document.querySelector("#parkingRequired");
const bathPreference = document.querySelector("#bathPreference");
const laundryPreference = document.querySelector("#laundryPreference");
const downtownPreference = document.querySelector("#downtownPreference");
const trailPreference = document.querySelector("#trailPreference");
const budgetOutput = document.querySelector("#budgetOutput");
const shareOutput = document.querySelector("#shareOutput");
const savedCount = document.querySelector("#savedCount");
const matchSummary = document.querySelector("#matchSummary");
const resultsMeta = document.querySelector("#resultsMeta");
const resetButton = document.querySelector("#resetButton");
const showHiddenButton = document.querySelector("#showHiddenButton");
const layerToggles = document.querySelectorAll(".layer-toggle");

function allInCost(listing) {
  return listing.rent + listing.parkingCost + listing.utilities + listing.internet;
}

function fairSplit(listing) {
  const [roomA, roomB] = listing.bedrooms;
  const total = allInCost(listing);
  const sharedRent = total * 0.55;
  const bedroomRent = total * 0.45;
  const roomTotal = roomA + roomB;

  const aShare = sharedRent / 2 + bedroomRent * (roomA / roomTotal);
  const bShare = sharedRent / 2 + bedroomRent * (roomB / roomTotal);

  return [Math.round(aShare), Math.round(bShare)].sort((a, b) => b - a);
}

function daysFromTarget(date) {
  const target = new Date(`${state.moveInDate}T12:00:00`);
  const actual = new Date(`${date}T12:00:00`);
  return Math.round((actual - target) / 86400000);
}

function scoreListing(listing) {
  const [largerShare, smallerShare] = fairSplit(listing);
  const smallestBedroom = Math.min(...listing.bedrooms);
  const moveOffset = daysFromTarget(listing.moveIn);
  const reasons = [];
  const warnings = [];
  let score = 100;

  if (listing.beds !== 2) {
    score -= 80;
    warnings.push("Not a 2 bedroom");
  } else {
    reasons.push("2 bedrooms");
  }

  if (listing.rent > state.budget) {
    score -= Math.min(35, (listing.rent - state.budget) / 25 + 4);
    warnings.push(`${money.format(listing.rent - state.budget)} over base rent`);
  } else {
    reasons.push(`${money.format(state.budget - listing.rent)} under base rent`);
  }

  if (state.parkingRequired && !listing.parking) {
    score -= 45;
    warnings.push("Parking not solved");
  } else if (listing.parkingCost === 0) {
    reasons.push("Parking included");
  } else {
    reasons.push(`${money.format(listing.parkingCost)} parking`);
    score -= Math.min(8, listing.parkingCost / 25);
  }

  if (state.bathPreference && listing.baths < 2) {
    score -= 14;
    warnings.push("Only one bath");
  } else if (listing.baths >= 2) {
    reasons.push("2 baths");
  }

  if (state.laundryPreference && listing.laundry !== "In unit") {
    score -= 14;
    warnings.push("Laundry is not in unit");
  } else if (listing.laundry === "In unit") {
    reasons.push("In-unit laundry");
  }

  if (state.downtownPreference && listing.minutesToCenter <= 12) {
    reasons.push("Has downtown energy");
  } else if (state.downtownPreference && listing.minutesToCenter <= 18) {
    score -= 6;
    reasons.push("Close enough to downtown");
  } else if (state.downtownPreference) {
    score -= 18;
    warnings.push("Less downtown energy");
  }

  if (state.trailPreference && listing.trailMinutes <= 10) {
    reasons.push("Trail access");
  } else if (state.trailPreference) {
    score -= 8;
    warnings.push("Trail access is weaker");
  }

  if (smallestBedroom >= 145) {
    reasons.push("Both rooms feel usable");
  } else if (smallestBedroom >= 130) {
    score -= 7;
    warnings.push("One room needs a photo check");
  } else {
    score -= 17;
    warnings.push("Small second bedroom");
  }

  if (smallerShare <= state.shareTarget) {
    reasons.push(`Smaller share near ${money.format(smallerShare)}`);
  } else {
    score -= Math.min(24, (smallerShare - state.shareTarget) / 12);
    warnings.push("All-in split may run high");
  }

  if (Math.abs(moveOffset) <= 7) {
    reasons.push("Move-in timing works");
  } else if (moveOffset < -7) {
    score -= 5;
    warnings.push("Available earlier than ideal");
  } else {
    score -= 10;
    warnings.push("Move-in may be late");
  }

  if (listing.photos < 6) {
    score -= 5;
    warnings.push("Needs more photos");
  }

  if (listing.preferenceBoost > 0) {
    reasons.push("Matches roommate notes");
  } else if (listing.preferenceBoost < 0) {
    warnings.push("Needs more confidence");
  }
  score += listing.preferenceBoost;

  score = Math.min(100, Math.max(0, Math.round(score)));

  let label = "Strong";
  if (score < 78) label = "Maybe";
  if (score < 55) label = "Skip";

  return {
    label,
    score,
    reasons: reasons.slice(0, 5),
    warnings: warnings.slice(0, 4),
    largerShare,
    smallerShare,
    allIn: allInCost(listing),
    tradeoff: warnings[0] || "No obvious blocker",
  };
}

function matchCopy(listing, fit) {
  if (fit.label === "Strong") {
    return `${listing.name} is a strong match if the verification items check out.`;
  }

  if (fit.label === "Maybe") {
    return `${listing.name} could work, but it needs one or two checks before it deserves a tour.`;
  }

  return `${listing.name} is probably a pass unless the tradeoff is intentional.`;
}

function trustItems(listing) {
  const items = [];

  if (listing.floorplan) {
    items.push("floorplan");
  }
  if (listing.photos >= 8) {
    items.push("photos");
  }
  if (listing.moveIn) {
    items.push("move-in");
  }
  if (listing.parkingNote) {
    items.push("parking");
  }
  if (listing.laundry === "In unit") {
    items.push("laundry");
  }

  return items.length ? items.join(", ") : "needs source check";
}

function pill(text, className = "fact") {
  const element = document.createElement("span");
  element.className = className;
  element.textContent = text;
  return element;
}

function renderMap(ranked) {
  mapCanvas.replaceChildren();

  const grid = document.createElement("div");
  grid.className = "map-grid";
  mapCanvas.append(grid);

  activeProfile()
    .pointsOfInterest
    .filter((poi) => state.layers.has(poi.type))
    .forEach((poi) => {
      const marker = document.createElement("button");
      marker.className = `poi-marker ${poi.type}`;
      marker.type = "button";
      marker.style.left = `${poi.x}%`;
      marker.style.top = `${poi.y}%`;
      marker.textContent = poi.label;
      mapCanvas.append(marker);
    });

  ranked.forEach(({ listing, fit }) => {
    if (state.hidden.has(listing.id) && !state.showHidden) return;

    const marker = document.createElement("button");
    marker.className = `map-marker ${fit.label.toLowerCase()}`;
    marker.type = "button";
    marker.style.left = `${listing.map.x}%`;
    marker.style.top = `${listing.map.y}%`;
    marker.innerHTML = `<strong>${money.format(listing.rent)}</strong><span>${listing.name}</span>`;
    marker.addEventListener("click", () => {
      document.querySelector(`[data-id="${listing.id}"]`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
    mapCanvas.append(marker);
  });
}

function render() {
  const profile = activeProfile();
  cityProfileSelect.value = profile.id;
  profileNotes.textContent = profile.notes;
  mapCanvas.setAttribute("aria-label", `${profile.label} apartment map`);
  budgetOutput.textContent = money.format(state.budget);
  shareOutput.textContent = money.format(state.shareTarget);
  showHiddenButton.setAttribute("aria-pressed", String(state.showHidden));
  showHiddenButton.textContent = state.showHidden ? "Hide rejected" : "Show hidden";

  const profileListings = listings.filter((listing) => listing.profileId === profile.id);
  const ranked = profileListings
    .map((listing) => ({ listing, fit: scoreListing(listing) }))
    .sort((a, b) => b.fit.score - a.fit.score);

  const visible = ranked.filter(({ listing }) => state.showHidden || !state.hidden.has(listing.id));
  const strongCount = visible.filter(({ fit }) => fit.label === "Strong").length;
  savedCount.textContent = `${state.saved.size} saved · ${state.hidden.size} hidden`;
  matchSummary.textContent = `${strongCount} strong matches from ${visible.length} visible places`;
  resultsMeta.textContent =
    `${profile.description} Score includes base rent, parking, utilities, room split, move-in timing, and neighborhood fit.`;

  renderMap(ranked);
  cardsRoot.replaceChildren();

  if (!visible.length) {
    const empty = document.createElement("section");
    empty.className = "empty-state";
    empty.innerHTML = `
      <h3>No listings imported for this city yet.</h3>
      <p>That is okay: the app is profile-based now. Add listings by manual entry or CSV later, then reuse the same scoring, map anchors, and roommate decision workflow.</p>
    `;
    cardsRoot.append(empty);
    return;
  }

  visible.forEach(({ listing, fit }) => {
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector(".listing-card");
    const image = fragment.querySelector(".listing-image");
    const badge = fragment.querySelector(".score-badge");
    const saveButton = fragment.querySelector(".save-button");
    const hideButton = fragment.querySelector(".hide-button");
    const hideReason = fragment.querySelector(".hide-reason");
    const facts = fragment.querySelector(".facts-row");
    const reasonGrid = fragment.querySelector(".reason-grid");
    const mediaBadges = fragment.querySelector(".media-badges");
    const questions = fragment.querySelector(".question-list");
    const source = fragment.querySelector(".source-link");

    card.dataset.id = listing.id;
    if (state.hidden.has(listing.id)) card.classList.add("is-muted");

    image.src = listing.image;
    image.alt = `${listing.name} apartment interior`;

    badge.textContent = `${fit.score}`;
    if (fit.label === "Maybe") badge.classList.add("maybe");
    if (fit.label === "Skip") badge.classList.add("skip");

    mediaBadges.append(
      pill(`${listing.photos} photos`, "media-badge"),
      pill(listing.floorplan ? "floorplan" : "no floorplan yet", "media-badge"),
    );

    fragment.querySelector(".listing-kicker").textContent =
      `${fit.label} fit · ${listing.neighborhood}`;
    fragment.querySelector("h3").textContent = listing.name;
    fragment.querySelector(".listing-address").textContent = listing.address;
    fragment.querySelector(".match-copy").textContent = matchCopy(listing, fit);
    fragment.querySelector(".trust-copy").textContent = trustItems(listing);

    facts.append(
      pill(`${money.format(listing.rent)}/mo base`),
      pill(`${listing.beds} bed · ${listing.baths} bath`),
      pill(`${listing.sqft} sq ft`),
      pill(`${listing.laundry} laundry`),
      pill(`${listing.commuteMinutes} min commute`),
    );

    fit.reasons.forEach((item) => reasonGrid.append(pill(item, "reason")));
    fit.warnings.forEach((item) => reasonGrid.append(pill(item, "reason warn")));

    fragment.querySelector(".all-in-copy").textContent =
      `${money.format(fit.allIn)}/mo with fees`;
    fragment.querySelector(".split-copy").textContent =
      `${money.format(fit.largerShare)} / ${money.format(fit.smallerShare)}`;
    fragment.querySelector(".tradeoff-copy").textContent = fit.tradeoff;
    fragment.querySelector(".rooms-copy").textContent =
      `${listing.bedrooms[0]} / ${listing.bedrooms[1]} sq ft`;
    fragment.querySelector(".move-copy").textContent = listing.availableLabel;
    fragment.querySelector(".parking-copy").textContent = listing.parkingNote;
    fragment.querySelector(".near-copy").textContent = listing.near.slice(0, 2).join(", ");
    fragment.querySelector(".detail-copy").textContent = `${listing.detail} ${listing.roomNote}`;
    source.href = listing.source;

    listing.questions.forEach((question) => {
      const item = document.createElement("li");
      item.textContent = question;
      questions.append(item);
    });

    saveButton.setAttribute("aria-pressed", String(state.saved.has(listing.id)));
    saveButton.textContent = state.saved.has(listing.id) ? "Saved" : "Save";
    saveButton.addEventListener("click", () => {
      if (state.saved.has(listing.id)) {
        state.saved.delete(listing.id);
      } else {
        state.saved.add(listing.id);
        state.hidden.delete(listing.id);
      }
      render();
    });

    hideButton.setAttribute("aria-pressed", String(state.hidden.has(listing.id)));
    hideButton.textContent = state.hidden.has(listing.id) ? "Hidden" : "Hide";
    hideButton.addEventListener("click", () => {
      if (state.hidden.has(listing.id)) {
        state.hidden.delete(listing.id);
      } else {
        state.hidden.add(listing.id);
        state.saved.delete(listing.id);
      }
      render();
    });

    hideReason.addEventListener("change", () => {
      if (hideReason.value) {
        state.hidden.add(listing.id);
        state.saved.delete(listing.id);
        render();
      }
    });

    cardsRoot.append(fragment);
  });
}

cityProfiles.forEach((profile) => {
  const option = document.createElement("option");
  option.value = profile.id;
  option.textContent = profile.label;
  cityProfileSelect.append(option);
});

cityProfileSelect.addEventListener("change", (event) => {
  state.profileId = event.target.value;
  applyProfileDefaults(activeProfile());
  render();
});

budgetRange.addEventListener("input", (event) => {
  state.budget = Number(event.target.value);
  render();
});

shareRange.addEventListener("input", (event) => {
  state.shareTarget = Number(event.target.value);
  render();
});

moveInDate.addEventListener("change", (event) => {
  state.moveInDate = event.target.value;
  render();
});

parkingRequired.addEventListener("change", (event) => {
  state.parkingRequired = event.target.checked;
  render();
});

bathPreference.addEventListener("change", (event) => {
  state.bathPreference = event.target.checked;
  render();
});

laundryPreference.addEventListener("change", (event) => {
  state.laundryPreference = event.target.checked;
  render();
});

downtownPreference.addEventListener("change", (event) => {
  state.downtownPreference = event.target.checked;
  render();
});

trailPreference.addEventListener("change", (event) => {
  state.trailPreference = event.target.checked;
  render();
});

showHiddenButton.addEventListener("click", () => {
  state.showHidden = !state.showHidden;
  render();
});

layerToggles.forEach((toggle) => {
  toggle.addEventListener("change", (event) => {
    if (event.target.checked) {
      state.layers.add(event.target.value);
    } else {
      state.layers.delete(event.target.value);
    }
    render();
  });
});

resetButton.addEventListener("click", () => {
  applyProfileDefaults(activeProfile());
  state.parkingRequired = true;
  state.bathPreference = true;
  state.laundryPreference = true;
  state.downtownPreference = true;
  state.trailPreference = false;

  parkingRequired.checked = state.parkingRequired;
  bathPreference.checked = state.bathPreference;
  laundryPreference.checked = state.laundryPreference;
  downtownPreference.checked = state.downtownPreference;
  trailPreference.checked = state.trailPreference;
  render();
});

render();
