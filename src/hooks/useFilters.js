import { useState } from "react";

const EMPTY = { group: "", store: "", confidence: "" };

function readFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return {
    group: params.get("group") || "",
    store: params.get("store") || "",
    confidence: params.get("confidence") || "",
  };
}

export function useFilters() {
  const [filters, setFilters] = useState(readFromUrl);

  function update(next) {
    const params = new URLSearchParams();
    Object.entries(next).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    const query = params.toString();
    window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
    setFilters(next);
  }

  return {
    filters,
    setFilter: (key, value) => update({ ...filters, [key]: value }),
    clearFilters: () => update(EMPTY),
  };
}