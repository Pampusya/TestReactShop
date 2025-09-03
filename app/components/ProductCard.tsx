import { Link } from "react-router";
import type { Product } from "../types";

export function ProductCard({
  product,
  onDelete,
}: {
  product: Product;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="border rounded p-3 flex gap-3">
      <img
        src={product.imageUrl}
        alt={product.name}
        className="w-24 h-16 object-cover rounded"
      />
      <div className="flex-1">
        <div className="font-semibold">
          {product.name}
        </div>
        <div className="text-sm text-neutral-600">Count: {product.count}</div>
        <div className="text-sm text-neutral-600">
          Size: {product.size.width}×{product.size.height}, Weight: {product.weight}
        </div>
      </div>

    </div>
  );
}
