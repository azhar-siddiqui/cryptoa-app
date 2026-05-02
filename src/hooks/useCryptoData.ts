// hooks/useCryptoData.ts
import { useEffect, useState } from "react";
import { fetchCryptos } from "../api/crypto";
import type { CryptoAsset } from "../types/crypto";

export const useCryptoData = () => {
  const [data, setData] = useState<CryptoAsset[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    fetchCryptos()
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  return { data, setData, loading };
};
