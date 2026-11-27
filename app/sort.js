// DealBeacon sorting: the pure orderings a shopper can pick.
// Each returns a new array; the deal list itself is never reordered.

import { discountPercent, dollarsSaved } from "./filters.js";

const VERDICT_RANK = {
  "NEW LOW": 0,
  "STRONG DEAL": 1,
  ROUTINE: 2,
  INFLATED: 3,
};

export function sortDeals(deals, key) {
  const list = [...deals];
  switch (key) {
    case "savings":
      list.sort((a, b) => dollarsSaved(b) - dollarsSaved(a));
      break;
    case "priceAsc":
      list.sort((a, b) => a.sale - b.sale);
      break;
    case "priceDesc":
      list.sort((a, b) => b.sale - a.sale);
      break;
    case "verdict":
      list.sort(
        (a, b) =>
          VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] ||
          discountPercent(b) - discountPercent(a),
      );
      break;
    case "discount":
    default:
      list.sort(
        (a, b) =>
          discountPercent(b) - discountPercent(a) ||
          dollarsSaved(b) - dollarsSaved(a),
      );
      break;
  }
  return list;
}
