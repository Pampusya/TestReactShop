import type { SortOption } from "../lib/sort";

export function SortSelect({
  value,
  onChange,
}: {
  value: SortOption;
  onChange: (v: SortOption) => void;
}) {
  return (
    <select
      className="border rounded px-3 py-2"
      value={value}
      onChange={(e) => onChange(e.target.value as SortOption)}
    >
      <option value="name-asc">Name ↑ (default)</option>
      <option value="name-desc">Name ↓</option>
      <option value="count-asc">Count ↑</option>
      <option value="count-desc">Count ↓</option>
    </select>
  );
}
