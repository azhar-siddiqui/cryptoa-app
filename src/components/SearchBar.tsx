// components/SearchBar.tsx

import { Input } from "./ui/input";

type Props = {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
};

export const SearchBar = ({ search, setSearch }: Props) => {
  return (
    <Input
      placeholder="Search crypto..."
      value={search}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
        setSearch(e.target.value)
      }
    />
  );
};
