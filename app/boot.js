// DealBeacon boot: wires the controls to the deal list and renders it.
// The page reads its starting filters from the address bar, so a filtered
// view can be shared as a link: ?q=tv&category=Audio&store=Amazon
// &minDiscount=50&verdict=NEW+LOW&sort=discount, and #deal-<id> opens a
// deal's detail view.

import { CHECKED_AT, COMPARE, DEALS } from "./data.js";
import { applyFilters } from "./filters.js";
import { sortDeals } from "./sort.js";
import {
  renderCompare,
  renderDeals,
  renderDetail,
  renderStats,
} from "./render.js";

const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const minDiscountSelect = document.getElementById("minDiscount");
const verdictSelect = document.getElementById("verdict");
const sortSelect = document.getElementById("sort");
const statsLine = document.getElementById("stats");
const compareSection = document.getElementById("compare");
const detailSection = document.getElementById("detail");
const grid = document.getElementById("grid");
const emptyNote = document.getElementById("empty");

function fillSelect(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}

fillSelect(
  categorySelect,
  [...new Set(DEALS.map((deal) => deal.category))].sort(),
);
fillSelect(
  storeSelect,
  [...new Set(DEALS.map((deal) => deal.store))].sort(),
);

function currentCriteria() {
  return {
    query: searchInput.value,
    category: categorySelect.value,
    store: storeSelect.value,
    minDiscount: minDiscountSelect.value,
    verdict: verdictSelect.value,
    sort: sortSelect.value,
  };
}

function render() {
  const criteria = currentCriteria();
  const shown = sortDeals(applyFilters(DEALS, criteria), criteria.sort);
  renderStats(shown, DEALS, statsLine);
  renderDeals(shown, grid, CHECKED_AT);
  emptyNote.hidden = shown.length !== 0;
}

function compareGroupFor(deal) {
  return COMPARE.find((group) =>
    group.rows.some(
      (row) => row.url === deal.url || group.product === deal.name,
    ),
  );
}

function showDetail(id, scroll) {
  const deal = DEALS.find((candidate) => candidate.id === id);
  if (!deal) {
    return;
  }
  detailSection.innerHTML = renderDetail(
    deal,
    compareGroupFor(deal),
    CHECKED_AT,
  );
  detailSection.hidden = false;
  grid.hidden = true;
  compareSection.hidden = true;
  emptyNote.hidden = true;
  // A shopper who clicks a card is taken to the detail view. A detail
  // opened straight from a link stays where it is, so the page top still
  // shows the header and the controls.
  if (scroll) {
    window.scrollTo(0, detailSection.offsetTop - 12);
  }
}

function hideDetail() {
  detailSection.hidden = true;
  detailSection.innerHTML = "";
  grid.hidden = false;
  compareSection.hidden = false;
  render();
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest(".deal-title");
  if (button) {
    location.hash = "deal-" + button.dataset.deal;
  }
});

detailSection.addEventListener("click", (event) => {
  if (event.target.closest(".back")) {
    location.hash = "";
    hideDetail();
  }
});

for (const control of [
  searchInput,
  categorySelect,
  storeSelect,
  minDiscountSelect,
  verdictSelect,
  sortSelect,
]) {
  control.addEventListener("input", () => {
    if (location.hash.startsWith("#deal-")) {
      location.hash = "";
      hideDetail();
    } else {
      render();
    }
  });
}

window.addEventListener("hashchange", () => {
  if (location.hash.startsWith("#deal-")) {
    showDetail(location.hash.slice("#deal-".length), true);
  } else if (!detailSection.hidden) {
    hideDetail();
  }
});

// Starting state from the address bar, for shareable filtered views.
const params = new URLSearchParams(location.search);
if (params.get("q")) searchInput.value = params.get("q");
if (params.get("category")) categorySelect.value = params.get("category");
if (params.get("store")) storeSelect.value = params.get("store");
if (params.get("minDiscount"))
  minDiscountSelect.value = params.get("minDiscount");
if (params.get("verdict")) verdictSelect.value = params.get("verdict");
if (params.get("sort")) sortSelect.value = params.get("sort");

renderCompare(COMPARE, compareSection);
render();

if (location.hash.startsWith("#deal-")) {
  showDetail(location.hash.slice("#deal-".length), false);
}
