// components/CryptoRow.tsx
import React from "react";
import type { CryptoAsset } from "../types/crypto";

type Props = {
  coin: CryptoAsset;
  onSelect: (coin: CryptoAsset) => void;
};

export const CryptoRow = React.memo(({ coin, onSelect }: Props) => {
  return (
    <tr onClick={() => onSelect(coin)}>
      <td>{coin.name}</td>
      <td>${coin.current_price.toFixed(2)}</td>
    </tr>
  );
});
