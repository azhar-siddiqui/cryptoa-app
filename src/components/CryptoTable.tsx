// components/CryptoTable.tsx
import type { CryptoAsset } from "../types/crypto";
import { CryptoRow } from "./CryptoRow";

type Props = {
  data: CryptoAsset[];
  onSelect: (coin: CryptoAsset) => void;
};

export const CryptoTable = ({ data, onSelect }: Props) => {
  return (
    <table>
      <tbody>
        {data.map((coin) => (
          <CryptoRow key={coin.id} coin={coin} onSelect={onSelect} />
        ))}
      </tbody>
    </table>
  );
};
