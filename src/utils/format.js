export function formatValue(value, format) {
  if (format === "percent") return `${(value * 100).toFixed(1)}%`;

  if (format === "inr") {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)} L`;
    return `₹${value.toLocaleString("en-IN")}`;
  }

  return value;
}

export function formatChange(change, unit) {
  const sign = change < 0 ? "−" : "+";
  const suffix = unit === "percent" ? "%" : ` ${unit}`;
  return `${sign}${Math.abs(change)}${suffix}`;
}