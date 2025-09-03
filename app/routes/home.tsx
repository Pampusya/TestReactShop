import { useMemo, useState } from "react";
import { Link } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store";
import { addProduct, deleteProduct, updateProduct, selectAllProducts } from "../store/productSlice";
import { sortProducts, defaultSort } from "../lib/sort";
import type {SortOption} from "../lib/sort";
import { uid } from "../lib/id";
import { ProductCard } from "../components/ProductCard";
import Modal from "../components/Modal";
import { ConfirmDialog } from "../components/ConfirmDialog";
import ProductForm from "../components/ProductForm";
import type { ProductDraft } from "../components/ProductForm";
import "../styles/home_style.scss";

export default function Home() {
  const items = useSelector(selectAllProducts);
  const dispatch = useDispatch();
  const [sort, setSort] = useState<SortOption>(defaultSort);

  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState<null | string>(null);
  const [toDelete, setToDelete] = useState<null | string>(null);

  const sorted = useMemo(() => sortProducts(items, sort), [items, sort]);

  function handleAdd(d: ProductDraft) {
    dispatch(
      addProduct({
        id: uid(),
        imageUrl: d.imageUrl,
        name: d.name,
        count: d.count,
        size: d.size,
        weight: d.weight,
        comments: [],
      })
    );
    setAddOpen(false);
  }

  function handleUpdate(id: string, d: ProductDraft) {
    dispatch(
      updateProduct({
        id,
        imageUrl: d.imageUrl,
        name: d.name,
        count: d.count,
        size: d.size,
        weight: d.weight,
        comments: items.find(p => p.id === id)?.comments ?? [],
      })
    );
    setEditOpen(null);
  }

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <header className="flex items-center justify-between mb-4">
        <h1 className="text-xl font-semibold">Products</h1>
        <div className="flex items-center gap-3">
          <select
            className="border rounded px-3 py-2"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
          >
            <option value="name-asc">Name ↑ (default)</option>
            <option value="name-desc">Name ↓</option>
            <option value="count-asc">Count ↑</option>
            <option value="count-desc">Count ↓</option>
          </select>
          <div className="fab-add">
            <span className="fab-label">Add product</span>
            <button
              type="button"
              className="fab-plus"
              aria-label="Add product"
              onClick={() => setAddOpen(true)}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path fill="currentColor" d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className="grid gap-3">
        {sorted.map(p => (
          <div key={p.id} className="group">
            <Link to={`/product/${p.id}`}>
              <ProductCard
                product={p}
                onDelete={() => setToDelete(p.id)}
              />
            </Link>
            <div className="actions-row">
              <button className="btn btn-light" onClick={() => setEditOpen(p.id)}>
                Edit
              </button>
              <button className="btn btn-dark" onClick={() => setToDelete(p.id)}>
                Delete
              </button>
            </div>

          </div>
        ))}
        {sorted.length === 0 && <div className="text-neutral-500">No products yet.</div>}
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add Product">
        <ProductForm onSubmit={handleAdd} onCancel={() => setAddOpen(false)} />
      </Modal>

      <Modal open={!!editOpen} onClose={() => setEditOpen(null)} title="Edit Product">
        {editOpen && (
          <ProductForm
            initial={(() => {
              const p = items.find(x => x.id === editOpen)!;
              return {
                id: p.id,
                imageUrl: p.imageUrl,
                name: p.name,
                count: p.count,
                size: p.size,
                weight: p.weight,
              };
            })()}
            onSubmit={(d) => handleUpdate(editOpen, d)}
            onCancel={() => setEditOpen(null)}
          />
        )}
      </Modal>

      <ConfirmDialog
        open={!!toDelete}
        message="Delete this product? This cannot be undone."
        onCancel={() => setToDelete(null)}
        onConfirm={() => {
          if (toDelete) dispatch(deleteProduct(toDelete));
          setToDelete(null);
        }}
      />
    </main>
  );
}
