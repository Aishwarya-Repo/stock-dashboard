import FilterBar from "./components/FilterBar";
import KpiCard from "./components/KpiCard";
import { useFilters } from "./hooks/useFilters";
import { useStockData } from "./hooks/useStockData";
import { filterTransfers, getSummary } from "./utils/transfers";
import TransfersTable from "./components/TransfersTable";

export default function App() {
  const { data, error, loading } = useStockData();
  const { filters, setFilter, clearFilters } = useFilters();

  if (loading) return <p role="status">Loading...</p>;
  if (error) return <p role="alert">{error}</p>;

  const rows = filterTransfers(data.transfers, filters);

  return (
    <main>
      <h1>Stock, price and supplier decisions</h1>
      <p className="banner">This page uses sample data.</p>

      <FilterBar
        groups={data.productGroups.map((g) => g.name)}
        stores={data.stores}
        filters={filters}
        setFilter={setFilter}
        clearFilters={clearFilters}
      />

      <section className="kpis">
        {data.kpis.map((kpi) => (
          <KpiCard key={kpi.label} {...kpi} />
        ))}
      </section>

      <p aria-live="polite">{getSummary(rows)}</p>
      <TransfersTable rows={rows} />
    </main>
  );
}