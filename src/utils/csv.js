const COLUMNS = [
    ["Design", "design"],
    ["Product group", "productGroup"],
    ["From", "from"],
    ["To", "to"],
    ["Units", "units"],
    ["Cost value (INR)", "costValueInr"],
    ["Confidence", "confidence"],
    ["Why", "why"],
];

const escape = (v) => `"${String(v).replace(/"/g, '""')}"`;

export function downloadCsv(rows) {
    const lines = [
        COLUMNS.map(([title]) => escape(title)).join(","),
        ...rows.map((row) => COLUMNS.map(([, key]) => escape(row[key])).join(",")),
    ];
    const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "transfers.csv";
    link.click();
    URL.revokeObjectURL(link.href);
}