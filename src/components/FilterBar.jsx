function Select({ label, value, options, onChange }) {
  return (
    <label>
      {label}{" "}
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}

export default function FilterBar({ groups, stores, filters, setFilter, clearFilters }) {
  return (
    <div className="filters">
      <Select label="Product group" value={filters.group} options={groups} onChange={(v) => setFilter("group", v)} />
      <Select label="Store" value={filters.store} options={stores} onChange={(v) => setFilter("store", v)} />
      <Select label="Confidence" value={filters.confidence} options={["Move now", "Small trial", "Watch"]} onChange={(v) => setFilter("confidence", v)} />
      <button type="button" className="link" onClick={clearFilters}>Clear filters</button>
    </div>
  );
}