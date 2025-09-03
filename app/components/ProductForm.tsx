import { useState } from "react";
import type { FormEvent } from "react";
import type { Product } from "../types";
import "../styles/product_form_style.scss"

export type ProductDraft = Omit<Product, "id" | "comments"> & { id?: string };

function isValidHttpUrl(value: string) {
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export default function ProductForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: ProductDraft;
  onSubmit: (draft: ProductDraft) => void;
  onCancel: () => void;
}) {
  const [imageUrl, setImageUrl] = useState(initial?.imageUrl ?? "");
  const [name, setName] = useState(initial?.name ?? "");
  const [count, setCount] = useState<number>(initial?.count ?? 0);
  const [width, setWidth] = useState<number>(initial?.size?.width ?? 0);
  const [height, setHeight] = useState<number>(initial?.size?.height ?? 0);
  const [weightNum, setWeightNum] = useState<number>(() => {
    const n = Number(String(initial?.weight ?? "").replace(/[^\d.]/g, ""));
    return Number.isFinite(n) ? n : 0;
    });

  const [errors, setErrors] = useState({
    imageUrl: false,
    name: false,
    count: false,
    width: false,
    height: false,
    weight: false,
  });

  function flashErrors(next: Partial<typeof errors>) {
    setErrors((prev) => ({ ...prev, ...next }));
    setTimeout(() => {
      setErrors((prev) => {
        const cleared = { ...prev };
        for (const k of Object.keys(next) as (keyof typeof next)[]) {
          cleared[k as keyof typeof errors] = false;
        }
        return cleared;
      });
    }, 1000);
  }

  function submit(e: FormEvent) {
    e.preventDefault();

    const eImage = !isValidHttpUrl(imageUrl.trim());
    const eName = name.trim().length === 0;
    const eCount = !Number.isFinite(count);
    const eWidth = !Number.isFinite(width) || width <= 0;
    const eHeight = !Number.isFinite(height) || height <= 0;
    const eWeight = !Number.isFinite(weightNum) || weightNum < 0;

    const anyErr = eImage || eName || eCount || eWidth || eHeight || eWeight;

    if (anyErr) {
      flashErrors({
        imageUrl: eImage,
        name: eName,
        count: eCount,
        width: eWidth,
        height: eHeight,
        weight: eWeight,
      });
      return; 
    }

    onSubmit({
      id: initial?.id,
      imageUrl: imageUrl.trim(),
      name: name.trim(),
      count: Number(count) || 0,
      size: {
        width: Number(width),
        height: Number(height),
      },
      weight: `${Number(weightNum)}g`,
    });
  }

  const inputBase = "border rounded px-3 py-2";
  const labelBase = "text-sm";

  return (
    <form onSubmit={submit} className="grid gap-3">
      <label className="grid gap-1">
        <span className={`${labelBase} ${errors.imageUrl ? "text-red-600" : ""}`}>
          Image URL
        </span>
        <input
          className={`${inputBase} ${errors.imageUrl ? "border-red-500" : ""}`}
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          placeholder="https://example.com/image.jpg"
        />
      </label>

      <label className="grid gap-1">
        <span className={`${labelBase} ${errors.name ? "text-red-600" : ""}`}>Name</span>
        <input
          className={`${inputBase} ${errors.name ? "border-red-500" : ""}`}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Product name"
        />
      </label>

      <label className="grid gap-1">
        <span className={`${labelBase} ${errors.count ? "text-red-600" : ""}`}>Count</span>
        <input
          type="number"
          className={`${inputBase} ${errors.count ? "border-red-500" : ""}`}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          min={0}
          step={1}
          placeholder="0"
        />
      </label>

      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-1">
          <span className={`${labelBase} ${errors.width ? "text-red-600" : ""}`}>Width</span>
          <input
            type="number"
            className={`${inputBase} ${errors.width ? "border-red-500" : ""}`}
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            min={1}
            step={1}
            placeholder="e.g. 150"
          />
        </label>
        <label className="grid gap-1">
          <span className={`${labelBase} ${errors.height ? "text-red-600" : ""}`}>Height</span>
          <input
            type="number"
            className={`${inputBase} ${errors.height ? "border-red-500" : ""}`}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            min={1}
            step={1}
            placeholder="e.g. 150"
          />
        </label>
      </div>

      <label className="grid gap-1">
        <span className={`${labelBase} ${errors.weight ? "text-red-600" : ""}`}>
          Weight (grams)
        </span>
        <input
          type="number"
          className={`${inputBase} ${errors.weight ? "border-red-500" : ""}`}
          value={weightNum}
          onChange={(e) => setWeightNum(Number(e.target.value))}
          min={0}
          step="any"
          placeholder="e.g. 200"
        />
      </label>

      <div className="mt-2 flex gap-2 justify-end">
        <button type="button" className="px-3 py-2 btn btn-light" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="px-3 py-2 btn btn-dark">
          Save
        </button>
      </div>
    </form>
  );
}
