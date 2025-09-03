import type { Product } from "../types";

export type SortOption = "name-asc" | "name-desc" | "count-asc" | "count-desc";

export const defaultSort: SortOption = "name-asc";

export function sortProducts(items: Product[], by: SortOption) {
  const copy = [...items];
  switch (by) {
    case "name-asc":
      copy.sort((a, b) => a.name.localeCompare(b.name) || a.count - b.count);
      break;
    case "name-desc":
      copy.sort((a, b) => b.name.localeCompare(a.name) || a.count - b.count);
      break;
    case "count-asc":
      copy.sort((a, b) => a.count - b.count || a.name.localeCompare(b.name));
      break;
    case "count-desc":
      copy.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
      break;
  }
  return copy;
}
