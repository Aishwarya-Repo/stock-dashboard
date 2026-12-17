export function filterTransfers(rows, { group, store, confidence }) {
  return rows.filter(
    (r) =>
      (!group || r.productGroup === group) &&
      (!store || r.from === store || r.to === store) &&
      (!confidence || r.confidence === confidence)
  );
}

export function getSummary(rows) {
  if (rows.length === 0) return "No transfers match these filters.";

  const units = rows.reduce((sum, r) => sum + r.units, 0);
  const designs = new Set(rows.map((r) => r.design)).size;
  const ready = rows.filter((r) => r.confidence === "Move now").length;

  return `The rules suggest moving ${units} units across ${designs} designs, of which ${ready} are ready to move now.`;
}