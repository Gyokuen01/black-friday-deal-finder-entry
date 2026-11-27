// DealBeacon rendering: turns deals into page HTML.
// All text that comes from the data file is escaped before it is placed
// in the page, so a stray character in a product name can never break
// the markup. Store links open in a new tab with rel="noopener".

import { discountPercent, dollarsSaved } from "./filters.js";

export function formatPrice(value) {
  const rounded = Math.round(value * 100) / 100;
  if (Number.isInteger(rounded)) {
    return "$" + rounded.toLocaleString("en-US");
  }
  return (
    "$" +
    rounded.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })
  );
}

export function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function verdictClass(verdict) {
  return "verdict-" + verdict.toLowerCase().replace(/ /g, "-");
}

function verdictLabel(verdict) {
  if (verdict === "NEW LOW") return "New low";
  if (verdict === "STRONG DEAL") return "Strong deal";
  if (verdict === "ROUTINE") return "Routine";
  return "Inflated";
}

export function dealCard(deal, checkedAt) {
  const off = discountPercent(deal);
  return (
    '<article class="card">' +
    '<div class="card-top"><span class="store">' +
    escapeHtml(deal.store) +
    '</span><span class="category">' +
    escapeHtml(deal.category) +
    "</span></div>" +
    '<h3><button type="button" class="deal-title" data-deal="' +
    escapeHtml(deal.id) +
    '">' +
    escapeHtml(deal.name) +
    "</button></h3>" +
    '<div class="price-row"><span class="sale">' +
    formatPrice(deal.sale) +
    '</span><span class="usual">' +
    formatPrice(deal.usual) +
    '</span><span class="off">' +
    off +
    "% off</span></div>" +
    '<p class="save">You save ' +
    formatPrice(dollarsSaved(deal)) +
    "</p>" +
    '<span class="verdict ' +
    verdictClass(deal.verdict) +
    '">' +
    verdictLabel(deal.verdict) +
    "</span>" +
    '<p class="evidence">' +
    escapeHtml(deal.evidence) +
    "</p>" +
    '<p class="meta">Checked ' +
    escapeHtml(checkedAt) +
    " &middot; " +
    escapeHtml(deal.source) +
    "</p>" +
    '<a class="store-link" href="' +
    escapeHtml(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    escapeHtml(deal.store) +
    " &rarr;</a>" +
    "</article>"
  );
}

export function renderDeals(deals, grid, checkedAt) {
  grid.innerHTML = deals.map((deal) => dealCard(deal, checkedAt)).join("");
}

export function renderStats(shown, total, grid) {
  const newLows = total.filter((deal) => deal.verdict === "NEW LOW").length;
  const biggest = total.reduce(
    (best, deal) => Math.max(best, discountPercent(deal)),
    0,
  );
  const stores = new Set(total.map((deal) => deal.store)).size;
  grid.textContent =
    "Showing " +
    shown.length +
    " of " +
    total.length +
    " deals · " +
    stores +
    " stores · " +
    newLows +
    " new lows · biggest discount " +
    biggest +
    "%";
}

export function renderCompare(groups, section) {
  section.innerHTML =
    "<h2>Same product, compared across stores</h2>" +
    groups
      .map((group) => {
        const rows = group.rows
          .map((row) => {
            const price = formatPrice(row.sale);
            const label = row.label ? " (" + escapeHtml(row.label) + ")" : "";
            if (row.url) {
              return (
                '<span><a href="' +
                escapeHtml(row.url) +
                '" target="_blank" rel="noopener">' +
                escapeHtml(row.store) +
                "</a>: <strong>" +
                price +
                "</strong>" +
                label +
                "</span>"
              );
            }
            return (
              "<span>" +
              escapeHtml(row.store) +
              ": <strong>" +
              price +
              "</strong>" +
              label +
              "</span>"
            );
          })
          .join("");
        return (
          '<div class="compare-card"><h3>' +
          escapeHtml(group.product) +
          '</h3><div class="compare-rows">' +
          rows +
          '</div><p class="compare-note">' +
          escapeHtml(group.note) +
          "</p></div>"
        );
      })
      .join("");
}

export function renderDetail(deal, group, checkedAt) {
  const off = discountPercent(deal);
  let compareHtml = "";
  if (group) {
    const rows = group.rows
      .map((row) => {
        const price = formatPrice(row.sale);
        const label = row.label ? " (" + escapeHtml(row.label) + ")" : "";
        if (row.url) {
          return (
            '<span><a href="' +
            escapeHtml(row.url) +
            '" target="_blank" rel="noopener">' +
            escapeHtml(row.store) +
            "</a>: <strong>" +
            price +
            "</strong>" +
            label +
            "</span>"
          );
        }
        return (
          "<span>" +
          escapeHtml(row.store) +
          ": <strong>" +
          price +
          "</strong>" +
          label +
          "</span>"
        );
      })
      .join("");
    compareHtml =
      '<h3>Compared across stores</h3><div class="compare-rows">' +
      rows +
      '</div><p class="compare-note">' +
      escapeHtml(group.note) +
      "</p>";
  }
  return (
    '<button type="button" class="back">&larr; Back to all deals</button>' +
    "<h2>" +
    escapeHtml(deal.name) +
    "</h2>" +
    '<p class="meta">' +
    escapeHtml(deal.store) +
    " &middot; " +
    escapeHtml(deal.category) +
    "</p>" +
    '<div class="price-row"><span class="sale">' +
    formatPrice(deal.sale) +
    '</span><span class="usual">' +
    formatPrice(deal.usual) +
    '</span><span class="off">' +
    off +
    "% off</span></div>" +
    '<p class="save">You save ' +
    formatPrice(dollarsSaved(deal)) +
    "</p>" +
    '<span class="verdict ' +
    verdictClass(deal.verdict) +
    '">' +
    verdictLabel(deal.verdict) +
    "</span>" +
    '<p class="evidence">' +
    escapeHtml(deal.evidence) +
    "</p>" +
    '<p class="meta">Price checked ' +
    escapeHtml(checkedAt) +
    " &middot; Source: " +
    escapeHtml(deal.source) +
    "</p>" +
    compareHtml +
    '<a class="store-link" href="' +
    escapeHtml(deal.url) +
    '" target="_blank" rel="noopener">View at ' +
    escapeHtml(deal.store) +
    " &rarr;</a>"
  );
}
