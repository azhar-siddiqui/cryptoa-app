// pages/Dashboard.tsx
import { useMemo, useState } from "react";
import { CryptoTable } from "../components/CryptoTable";
import { SearchBar } from "../components/SearchBar";
import { useCryptoData } from "../hooks/useCryptoData";
import { useDebounce } from "../hooks/useDebounce";
import { useTicker } from "../hooks/useTicker";
import { type CryptoAsset } from "../types/crypto";

export default function Dashboard() {
  const { data, setData, loading } = useCryptoData();
  useTicker(setData);

  const [search, setSearch] = useState<string>("");
  const debouncedSearch = useDebounce(search);

  const [selected, setSelected] = useState<CryptoAsset | null>(null);

  const filtered = useMemo(() => {
    return data.filter((coin) =>
      coin.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );
  }, [data, debouncedSearch]);

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <SearchBar search={search} setSearch={setSearch} />
      <CryptoTable data={filtered} onSelect={setSelected} />

      {selected && (
        <div>
          Selected: {selected.name} (${selected.current_price.toFixed(2)})
        </div>
      )}
    </div>
  );
}
