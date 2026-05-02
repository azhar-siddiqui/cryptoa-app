// api/crypto.ts
import axios from "axios";
import type { CryptoAsset } from "../types/crypto";

export const fetchCryptos = async (): Promise<CryptoAsset[]> => {
  const res = await axios.get<CryptoAsset[]>(
    "https://api.coingecko.com/api/v3/coins/markets",
    {
      params: {
        vs_currency: "usd",
        per_page: 20,
      },
    },
  );

  return res.data;
};
