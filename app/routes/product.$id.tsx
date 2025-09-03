import { useParams, Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { addComment, deleteComment, updateProduct, selectProductById } from "../store/productSlice";
import { useMemo, useState } from "react";
import { uid } from "../lib/id";
import Modal from "../components/Modal";
import ProductForm from "../components/ProductForm";
import type { ProductDraft } from "../components/ProductForm"
import "../styles/product.$id_style.scss";
 
export default function ProductPage() {
  const { id = "" } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((s: RootState) => selectProductById(s, id));
  const [editOpen, setEditOpen] = useState(false);
  const [commentText, setCommentText] = useState("");

  const dateNow = useMemo(() => {
    const d = new Date();
    const pad = (n: number) => n.toString().padStart(2, "0");
    return `${pad(d.getHours())}:${pad(d.getMinutes())} ${pad(d.getDate())}.${pad(d.getMonth()+1)}.${d.getFullYear()}`;
  }, []);

  if (!product) {
    return (
      <main className="p-6 max-w-3xl mx-auto">
        <Link to="/" className="btn-dark">← Back</Link>
        <p className="mt-4">Product not found.</p>
      </main>
    );
  }

  function handleUpdate(d: ProductDraft) {
    dispatch(
      updateProduct({
        id: product.id,
        imageUrl: d.imageUrl,
        name: d.name,
        count: d.count,
        size: d.size,
        weight: d.weight,
        comments: product.comments,
      })
    );
    setEditOpen(false);
  }

  return (
    <main className="p-6 max-w-3xl mx-auto">
      <div className="mb-4">
        <Link to="/" className="btn-dark">← Back</Link>
      </div>

      <div className="flex gap-4">
        <img src={product.imageUrl} alt={product.name} className="w-64 h-40 object-cover rounded" />
        <div className="flex-1">
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <div className="text-neutral-700 mt-2">
            Count: {product.count}
            <br />
            Size: {product.size.width}×{product.size.height}
            <br />
            Weight: {product.weight}
          </div>
          <div className="mt-3">
            <button className="px-3 py-2 rounded border" onClick={() => setEditOpen(true)}>Edit</button>
          </div>
        </div>
      </div>

      <section className="mt-8">
        <h2 className="font-semibold mb-2">Comments</h2>

        <form
          className="mt-3 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            if (!commentText.trim()) return;
            dispatch(addComment({
              productId: product.id,
              comment: { id: uid(), productId: product.id, description: commentText.trim(), date: dateNow }
            }));
            setCommentText("");
          }}
        >
          <input
            className="border rounded px-3 py-2 flex-1"
            placeholder="Add a comment…"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button className="btn-dark rounded">Add</button>
        </form>

        <div className="mt-3 grid gap-2">
          {product.comments.map(c => (
            <div key={c.id} className="border rounded p-2 flex justify-between">
              <div>
                <div className="text-sm">{c.description}</div>
                <div className="text-xs text-neutral-500">{c.date}</div>
              </div>
              <button
                className="text-red-600 text-sm"
                onClick={() => dispatch(deleteComment({ productId: product.id, commentId: c.id }))}
              >
                Delete
              </button>
            </div>
          ))}
          {product.comments.length === 0 && (
            <div className="text-neutral-500 text-sm">No comments yet.</div>
          )}
        </div>
      </section>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Product">
        <ProductForm
          initial={{
            id: product.id,
            imageUrl: product.imageUrl,
            name: product.name,
            count: product.count,
            size: product.size,
            weight: product.weight,
          }}
          onSubmit={handleUpdate}
          onCancel={() => setEditOpen(false)}
        />
      </Modal>
    </main>
  );
}
