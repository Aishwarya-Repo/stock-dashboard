import { formatValue, formatChange } from "../utils/format";

export default function KpiCard({ label, value, format, change, changeUnit, note }) {
  return (
    <article className="card">
      <h2>{label}</h2>
      <p className="value">{formatValue(value, format)}</p>
      {change !== undefined && (
        <p className={change < 0 ? "down" : "up"}>
          {formatChange(change, changeUnit)}
        </p>
      )}
      {note && <p>{note}</p>}
    </article>
  );
}