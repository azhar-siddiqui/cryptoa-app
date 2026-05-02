// hooks/useTicker.ts
import { useEffect } from "react";
import type { CryptoAsset } from "../types/crypto";

type SetData = React.Dispatch<React.SetStateAction<CryptoAsset[]>>;

export const useTicker = (setData: SetData) => {
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => {
        if (!prev.length) return prev;

        const index = Math.floor(Math.random() * prev.length);
        const updated = [...prev];

        updated[index] = {
          ...updated[index],
          current_price:
            updated[index].current_price * (1 + (Math.random() - 0.5) / 100),
        };

        return updated;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [setData]);
};
