import { useEffect, useState } from "react";

export function useStockData() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/stock_dashboard.json")
      .then((res) => {
        if (!res.ok) throw new Error("File not found");
        return res.json();
      })
      .then(setData)
      .catch(() => setError("Could not load data. Please refresh."));
  }, []);

  return { data, error, loading: !data && !error };
}