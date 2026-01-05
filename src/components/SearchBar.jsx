import { useEffect, useState } from "react";

export default function SearchBar({ onSearch }) {
  const [value, setValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(value);
    }, 500);

    return () => clearTimeout(timer);
  }, [onSearch, value]);

  return (
    <input
      className="w-full p-2 border rounded mb-4"
      placeholder="Search product..."
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}
