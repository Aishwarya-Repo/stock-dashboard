import { useState } from "react";
import { downloadCsv } from "../utils/csv";

export default function TransfersTable({ rows }) {
  const [sort, setSort] = useState({ key: "costValueInr", dir: "desc" });
  const [showAll, setShowAll] = useState(false);

  const sorted = [...rows].sort((a, b) =>
    sort.dir === "asc" ? a[sort.key] - b[sort.key] : b[sort.key] - a[sort.key]
  );
  const visible = showAll ? sorted : sorted.slice(0, 10);

  function toggleSort(key) {
    const dir = sort.key === key && sort.dir === "desc" ? "asc" : "desc";
    setSort({ key, dir });
  }

  function sortHeader(label, key) {
    const active = sort.key === key;
    return (
      <th aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
        <button type="button" onClick={() => toggleSort(key)}>
          {label} {active ? (sort.dir === "asc" ? "▲" : "▼") : ""}
        </button>
      </th>
    );
  }

  if (rows.length === 0) return null;

  return (
    <section>
      <h2>Suggested transfers</h2>
      <button type="button" onClick={() => downloadCsv(sorted)}>Download CSV</button>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Design</th>
              <th>Product group</th>
              <th>From</th>
              <th>To</th>
              {sortHeader("Units", "units")}
              {sortHeader("Cost value", "costValueInr")}
              <th>Confidence</th>
              <th>Why</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.design}>
                <td>{r.design}</td>
                <td>{r.productGroup}</td>
                <td>{r.from}</td>
                <td>{r.to}</td>
                <td>{r.units}</td>
                <td>₹{r.costValueInr.toLocaleString("en-IN")}</td>
                <td>
                  <span className={`tag ${r.confidence.split(" ")[0].toLowerCase()}`}>
                    {r.confidence}
                  </span>
                </td>
                <td>{r.why}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>Showing {visible.length} of {rows.length}</p>
      {!showAll && rows.length > 10 && (
        <button type="button" onClick={() => setShowAll(true)}>Show more</button>
      )}
    </section>
  );
}