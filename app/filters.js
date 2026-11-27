// DealBeacon filters: the pure rules that narrow the deal list.
// Nothing here touches the page; boot.js calls applyFilters with the
// shopper's current controls and renders what comes back.

// The discount is always computed from the two prices, never stored,
// so the percentage a card shows can never disagree with its prices.
export function discountPercent(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function dollarsSaved(deal) {
  return deal.usual - deal.sale;
}

export function applyFilters(deals, criteria) {
  const query = (criteria.query || "").trim().toLowerCase();
  const minDiscount = Number(criteria.minDiscount || 0);
  return deals.filter((deal) => {
    if (query) {
      const haystack =
        deal.name + " " + deal.store + " " + deal.category + " " + deal.verdict;
      if (!haystack.toLowerCase().includes(query)) {
        return false;
      }
    }
    if (criteria.category && deal.category !== criteria.category) {
      return false;
    }
    if (criteria.store && deal.store !== criteria.store) {
      return false;
    }
    if (criteria.verdict && deal.verdict !== criteria.verdict) {
      return false;
    }
    if (discountPercent(deal) < minDiscount) {
      return false;
    }
    return true;
  });
}
