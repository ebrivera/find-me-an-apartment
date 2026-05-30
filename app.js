const listings = [
  {
    id: "sofa-district",
    name: "SoFA two-bedroom with garage space",
    neighborhood: "SoFA",
    address: "Near South First Street, San Jose",
    rent: 3425,
    beds: 2,
    baths: 2,
    sqft: 980,
    parking: true,
    parkingNote: "1 assigned garage spot",
    minutesToCenter: 6,
    bedrooms: [168, 142],
    moveIn: "Available now",
    detail:
      "Strong central location and the bedrooms are both workable. The total rent is close to the ceiling, so the split matters.",
    source: "https://www.zillow.com/homes/for_rent/San-Jose,-CA_rb/",
  },
  {
    id: "willow-glen",
    name: "Willow Glen duplex with driveway",
    neighborhood: "Willow Glen",
    address: "Near Lincoln Avenue, San Jose",
    rent: 3350,
    beds: 2,
    baths: 1.5,
    sqft: 1080,
    parking: true,
    parkingNote: "Driveway plus street parking",
    minutesToCenter: 13,
    bedrooms: [176, 156],
    moveIn: "June 15",
    detail:
      "This is the shape to look for: not the cheapest, but the bedrooms are more balanced and parking is straightforward.",
    source: "https://www.zillow.com/homes/for_rent/San-Jose,-CA_rb/",
  },
  {
    id: "japantown",
    name: "Japantown apartment near light rail",
    neighborhood: "Japantown",
    address: "Near Jackson Street, San Jose",
    rent: 3195,
    beds: 2,
    baths: 2,
    sqft: 910,
    parking: false,
    parkingNote: "Waitlist only",
    minutesToCenter: 8,
    bedrooms: [151, 118],
    moveIn: "Available now",
    detail:
      "Location and rent are good, but parking is not solved. It should fall down the list if parking stays mandatory.",
    source: "https://www.zillow.com/homes/for_rent/San-Jose,-CA_rb/",
  },
  {
    id: "berryessa",
    name: "Berryessa townhouse with larger rooms",
    neighborhood: "Berryessa",
    address: "Near Lundy Avenue, San Jose",
    rent: 3495,
    beds: 2,
    baths: 2.5,
    sqft: 1210,
    parking: true,
    parkingNote: "2-car tandem garage",
    minutesToCenter: 19,
    bedrooms: [188, 171],
    moveIn: "July 1",
    detail:
      "Bigger rooms and excellent parking, but it is farther from the center and almost maxes out the budget.",
    source: "https://www.zillow.com/homes/for_rent/San-Jose,-CA_rb/",
  },
  {
    id: "campbell-edge",
    name: "Campbell edge apartment with big primary",
    neighborhood: "West San Jose",
    address: "Near San Tomas Expressway, San Jose",
    rent: 3290,
    beds: 2,
    baths: 2,
    sqft: 1025,
    parking: true,
    parkingNote: "1 covered space",
    minutesToCenter: 24,
    bedrooms: [184, 126],
    moveIn: "June 21",
    detail:
      "The larger room justifies an uneven split, but the smaller bedroom may feel tight and the centrality is weaker.",
    source: "https://www.zillow.com/homes/for_rent/San-Jose,-CA_rb/",
  },
];

const state = {
  budget: 3500,
  shareTarget: 1800,
  parkingRequired: true,
  saved: new Set(),
};

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const cardsRoot = document.querySelector("#cards");
const template = document.querySelector("#listingCardTemplate");
const budgetRange = document.querySelector("#budgetRange");
const shareRange = document.querySelector("#shareRange");
const parkingRequired = document.querySelector("#parkingRequired");
const budgetOutput = document.querySelector("#budgetOutput");
const shareOutput = document.querySelector("#shareOutput");
const savedCount = document.querySelector("#savedCount");
const matchSummary = document.querySelector("#matchSummary");
const resultsMeta = document.querySelector("#resultsMeta");
const resetButton = document.querySelector("#resetButton");

function fairSplit(listing) {
  const [roomA, roomB] = listing.bedrooms;
  const sharedRent = listing.rent * 0.55;
  const bedroomRent = listing.rent * 0.45;
  const roomTotal = roomA + roomB;

  const aShare = sharedRent / 2 + bedroomRent * (roomA / roomTotal);
  const bShare = sharedRent / 2 + bedroomRent * (roomB / roomTotal);

  return [Math.round(aShare), Math.round(bShare)].sort((a, b) => b - a);
}

function scoreListing(listing) {
  const [largerShare, smallerShare] = fairSplit(listing);
  const smallestBedroom = Math.min(...listing.bedrooms);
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
    score -= Math.min(70, (listing.rent - state.budget) / 10 + 30);
    warnings.push(`${money.format(listing.rent - state.budget)} over budget`);
  } else {
    reasons.push(`${money.format(state.budget - listing.rent)} under budget`);
  }

  if (state.parkingRequired && !listing.parking) {
    score -= 45;
    warnings.push("Parking not solved");
  } else if (listing.parking) {
    reasons.push(listing.parkingNote);
  }

  if (listing.minutesToCenter <= 12) {
    reasons.push("Very central");
  } else if (listing.minutesToCenter <= 20) {
    reasons.push("Still close to center");
    score -= 5;
  } else {
    score -= 16;
    warnings.push("Farther from center");
  }

  if (smallestBedroom >= 145) {
    reasons.push("Both rooms feel usable");
  } else if (smallestBedroom >= 125) {
    score -= 8;
    warnings.push("One room is modest");
  } else {
    score -= 18;
    warnings.push("Small second bedroom");
  }

  if (smallerShare <= state.shareTarget) {
    reasons.push(`Smaller room near ${money.format(smallerShare)}`);
  } else {
    score -= Math.min(25, (smallerShare - state.shareTarget) / 5);
    warnings.push("Split may miss share target");
  }

  score = Math.max(0, Math.round(score));

  let label = "Strong";
  if (score < 78) label = "Maybe";
  if (score < 55) label = "Skip";

  return {
    label,
    score,
    reasons: reasons.slice(0, 4),
    warnings: warnings.slice(0, 3),
    largerShare,
    smallerShare,
    tradeoff: warnings[0] || "No obvious blocker",
  };
}

function fact(text) {
  const element = document.createElement("span");
  element.className = "fact";
  element.textContent = text;
  return element;
}

function reason(text, tone = "") {
  const element = document.createElement("span");
  element.className = `reason ${tone}`.trim();
  element.textContent = text;
  return element;
}

function render() {
  budgetOutput.textContent = money.format(state.budget);
  shareOutput.textContent = money.format(state.shareTarget);
  savedCount.textContent = `${state.saved.size} saved`;

  const ranked = listings
    .map((listing) => ({ listing, fit: scoreListing(listing) }))
    .sort((a, b) => b.fit.score - a.fit.score);

  const strongCount = ranked.filter(({ fit }) => fit.label === "Strong").length;
  matchSummary.textContent = `${strongCount} strong matches from ${ranked.length} sample listings`;
  resultsMeta.textContent =
    "Showing the shortlist shape with placeholder listings, not live inventory.";

  cardsRoot.replaceChildren();

  ranked.forEach(({ listing, fit }) => {
    const fragment = template.content.cloneNode(true);
    const card = fragment.querySelector(".listing-card");
    const badge = fragment.querySelector(".score-badge");
    const saveButton = fragment.querySelector(".save-button");
    const facts = fragment.querySelector(".facts-row");
    const reasonGrid = fragment.querySelector(".reason-grid");
    const source = fragment.querySelector(".source-link");

    badge.textContent = `${fit.score}`;
    if (fit.label === "Maybe") badge.classList.add("maybe");
    if (fit.label === "Skip") badge.classList.add("skip");

    fragment.querySelector(".listing-kicker").textContent =
      `${fit.label} fit · ${listing.neighborhood}`;
    fragment.querySelector("h3").textContent = listing.name;
    fragment.querySelector(".listing-address").textContent = listing.address;

    facts.append(
      fact(`${money.format(listing.rent)}/mo`),
      fact(`${listing.beds} bed · ${listing.baths} bath`),
      fact(`${listing.sqft} sq ft`),
      fact(`${listing.minutesToCenter} min to center`),
    );

    fit.reasons.forEach((item) => reasonGrid.append(reason(item)));
    fit.warnings.forEach((item) => reasonGrid.append(reason(item, "warn")));

    fragment.querySelector(".split-copy").textContent =
      `${money.format(fit.largerShare)} / ${money.format(fit.smallerShare)}`;
    fragment.querySelector(".tradeoff-copy").textContent = fit.tradeoff;
    fragment.querySelector(".detail-copy").textContent = listing.detail;
    source.href = listing.source;

    saveButton.setAttribute("aria-pressed", String(state.saved.has(listing.id)));
    saveButton.textContent = state.saved.has(listing.id) ? "Saved" : "Save";
    saveButton.addEventListener("click", () => {
      if (state.saved.has(listing.id)) {
        state.saved.delete(listing.id);
      } else {
        state.saved.add(listing.id);
      }
      render();
    });

    card.dataset.id = listing.id;
    cardsRoot.append(fragment);
  });
}

budgetRange.addEventListener("input", (event) => {
  state.budget = Number(event.target.value);
  render();
});

shareRange.addEventListener("input", (event) => {
  state.shareTarget = Number(event.target.value);
  render();
});

parkingRequired.addEventListener("change", (event) => {
  state.parkingRequired = event.target.checked;
  render();
});

resetButton.addEventListener("click", () => {
  state.budget = 3500;
  state.shareTarget = 1800;
  state.parkingRequired = true;
  state.saved.clear();
  budgetRange.value = state.budget;
  shareRange.value = state.shareTarget;
  parkingRequired.checked = state.parkingRequired;
  render();
});

render();
