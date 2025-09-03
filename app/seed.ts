import type { Product } from "./types";
import { uid } from "./lib/id";

export const seedProducts: Product[] = [
  {
    id: uid(),
    imageUrl: "https://picsum.photos/seed/a/300/200",
    name: "Apple",
    count: 5,
    size: { width: 200, height: 200 },
    weight: "200g",
    comments: [],
  },
  {
    id: uid(),
    imageUrl: "https://picsum.photos/seed/b/300/200",
    name: "Banana",
    count: 2,
    size: { width: 150, height: 150 },
    weight: "150g",
    comments: [],
  },
];

export function toDict(arr: Product[]): Record<string, Product> {
  return Object.fromEntries(arr.map(p => [p.id, p]));
}

export const seedProductsById: Record<string, Product> = toDict(seedProducts);
