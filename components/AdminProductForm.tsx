"use client";

import { useState } from "react";
import { createProduct, updateProduct } from "@/lib/api/products.functions";
import { uploadImage } from "@/lib/api/upload.functions";
import type { ProductFormData } from "@/lib/api/products.functions";

type Props = {
  initial?: ProductFormData;
  isEditing?: boolean;
  onSuccess: () => void;
  onCancel: () => void;
};

const defaultForm: ProductFormData = {
  slug: "",
  name: "",
  collection: "",
  category: "Luxury Vinyl (LVT)",
  price: 0,
  was: undefined,
  images: [],
  badge: "",
  rating: 4.5,
  reviewCount: 0,
  description: "",
  longDescription: "",
  features: [],
  specs: [],
  variants: [],
  relatedSlugs: [],
};

const CATEGORIES = ["Luxury Vinyl (LVT)", "Engineered Wood", "Solid Wood", "Parquet", "Laminate"];

const COLOUR_OPTIONS = [
  { name: "White", hex: "#ffffff" },
  { name: "Grey", hex: "#E0E0E0" },
  { name: "Light", hex: "#F6F5DD" },
  { name: "Natural", hex: "#D4B896" },
  { name: "Medium", hex: "#B49E87" },
  { name: "Dark", hex: "#4E4526" },
  { name: "Smoked", hex: "#8B7355" },
  { name: "Black", hex: "#333333" },
];

export function ProductForm({ initial, isEditing, onSuccess, onCancel }: Props) {
  const [form, setForm] = useState<ProductFormData>(initial ?? defaultForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function set<K extends keyof ProductFormData>(key: K, value: ProductFormData[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const base64 = (reader.result as string).split(",")[1];
        const result = await uploadImage({ data: { fileName: file.name, data: base64 } });
        set("images", [...form.images, result.url]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Upload failed");
      }
    };
    reader.readAsDataURL(file);
  }

  function removeImage(idx: number) {
    set(
      "images",
      form.images.filter((_, i) => i !== idx),
    );
  }

  function addFeature() {
    set("features", [...form.features, ""]);
  }
  function updateFeature(i: number, v: string) {
    const f = [...form.features];
    f[i] = v;
    set("features", f);
  }
  function removeFeature(i: number) {
    set(
      "features",
      form.features.filter((_, idx) => idx !== i),
    );
  }

  function addSpec() {
    set("specs", [...form.specs, { label: "", value: "" }]);
  }
  function updateSpec(i: number, k: "label" | "value", v: string) {
    const s = [...form.specs];
    s[i] = { ...s[i], [k]: v };
    set("specs", s);
  }
  function removeSpec(i: number) {
    set(
      "specs",
      form.specs.filter((_, idx) => idx !== i),
    );
  }

  function findSpec(label: string) {
    return form.specs.find((s) => s.label.toLowerCase() === label.toLowerCase())?.value ?? "";
  }
  function upsertSpec(label: string, value: string) {
    const idx = form.specs.findIndex((s) => s.label.toLowerCase() === label.toLowerCase());
    if (idx >= 0) {
      const s = [...form.specs];
      s[idx] = { ...s[idx], value };
      set("specs", s);
    } else {
      set("specs", [...form.specs, { label, value }]);
    }
  }

  function addVariant() {
    set("variants", [...form.variants, { label: "", price: 0 }]);
  }
  function updateVariant(i: number, k: "label" | "price", v: string | number) {
    const va = [...form.variants];
    va[i] = k === "label" ? { ...va[i], label: String(v) } : { ...va[i], price: Number(v) };
    set("variants", va);
  }
  function removeVariant(i: number) {
    set(
      "variants",
      form.variants.filter((_, idx) => idx !== i),
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      if (isEditing && initial) {
        await updateProduct({ data: { ...form, originalSlug: initial.slug } });
      } else {
        await createProduct({ data: form });
      }
      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save product");
    }
    setSaving(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Basic Info */}
      <section className="rounded-lg border bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-lg font-semibold">Basic Info</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Input label="Name" value={form.name} onChange={(v) => set("name", v)} required />
          <Input
            label="Slug"
            value={form.slug}
            onChange={(v) => set("slug", v.replace(/\s+/g, "-").toLowerCase())}
            required
          />
          <Input
            label="Collection"
            value={form.collection}
            onChange={(v) => set("collection", v)}
            required
          />
          <select
            value={form.category}
            onChange={(e) => set("category", e.target.value)}
            className="rounded border border-gray-300 px-3 py-2.5 text-sm"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          <Input
            label="Price ($)"
            type="number"
            step="0.01"
            value={String(form.price)}
            onChange={(v) => set("price", parseFloat(v) || 0)}
            required
          />
          <Input
            label="Was Price ($)"
            type="number"
            step="0.01"
            value={form.was ? String(form.was) : ""}
            onChange={(v) => set("was", v ? parseFloat(v) : undefined)}
          />
          <Input
            label="Badge"
            value={form.badge ?? ""}
            onChange={(v) => set("badge", v || undefined)}
          />
          <Input
            label="Rating (0–5)"
            type="number"
            step="0.1"
            min="0"
            max="5"
            value={String(form.rating)}
            onChange={(v) => set("rating", parseFloat(v) || 0)}
          />
          <Input
            label="Review Count"
            type="number"
            step="1"
            value={String(form.reviewCount)}
            onChange={(v) => set("reviewCount", parseInt(v) || 0)}
          />
        </div>
      </section>

      {/* Description */}
      <section className="rounded-lg border bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-lg font-semibold">Short Description</h2>
        <textarea
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          rows={4}
          className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm"
        />
        <p className="mt-1 text-xs text-gray-400">
          Used in the summary near the top of the product page.
        </p>
      </section>

      {/* Product Information */}
      <section className="rounded-lg border bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-lg font-semibold">Product Information</h2>
        <textarea
          value={form.longDescription}
          onChange={(e) => set("longDescription", e.target.value)}
          rows={10}
          className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm"
          placeholder="Enter the detailed product information shown in the Description section."
        />
        <p className="mt-1 text-xs text-gray-400">
          Shown in the Description section lower down the product page. Leave a blank line between
          paragraphs.
        </p>
      </section>

      {/* Images */}
      <section className="rounded-lg border bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-lg font-semibold">Images</h2>
        <div className="mb-3 flex flex-wrap gap-2">
          {form.images.map((img, i) => (
            <div key={i} className="relative h-20 w-20 overflow-hidden rounded border">
              <img src={img} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => removeImage(i)}
                className="absolute right-0 top-0 bg-red-600 px-1 text-xs text-white"
              >
                x
              </button>
            </div>
          ))}
        </div>
        <label className="cursor-pointer rounded bg-gray-100 px-4 py-2 text-sm hover:bg-gray-200">
          Upload Image
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={handleImageUpload}
            className="hidden"
          />
        </label>
        <p className="mt-1 text-xs text-gray-400">Or paste a URL directly in the field above.</p>
      </section>

      {/* Features */}
      <section className="rounded-lg border bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Features</h2>
          <button
            type="button"
            onClick={addFeature}
            className="rounded bg-gray-100 px-3 py-1 text-xs hover:bg-gray-200"
          >
            + Add
          </button>
        </div>
        <div className="space-y-2">
          {form.features.map((f, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={f}
                onChange={(e) => updateFeature(i, e.target.value)}
                className="flex-1 rounded border border-gray-300 px-3 py-2 text-sm"
                placeholder="Feature text"
              />
              <button
                type="button"
                onClick={() => removeFeature(i)}
                className="text-sm text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Specs */}
      <section className="rounded-lg border bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-lg font-semibold">Specifications</h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {/* Dimensions */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
              Dimensions
            </h3>
            <div className="space-y-3">
              {["Length", "Width", "Thickness", "Wear Layer", "Pack Size", "Pack Weight"].map(
                (label) => (
                  <div key={label}>
                    <label className="text-xs font-medium text-gray-400">{label}</label>
                    <input
                      value={findSpec(label)}
                      onChange={(e) => upsertSpec(label, e.target.value)}
                      className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                    />
                  </div>
                ),
              )}
            </div>
          </div>
          {/* Specifications */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
              Specifications
            </h3>
            <div className="space-y-3">
              {["Product Code", "Warranty"].map((label) => (
                <div key={label}>
                  <label className="text-xs font-medium text-gray-400">{label}</label>
                  <input
                    value={findSpec(label)}
                    onChange={(e) => upsertSpec(label, e.target.value)}
                    className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
          {/* Appearance */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
              Appearance
            </h3>
            <div className="space-y-3">
              {["Finish", "Surface", "Species", "Grade", "Plank Style"].map((label) => (
                <div key={label}>
                  <label className="text-xs font-medium text-gray-400">{label}</label>
                  <input
                    value={findSpec(label)}
                    onChange={(e) => upsertSpec(label, e.target.value)}
                    className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
              ))}
              <div>
                <label className="mb-2 block text-xs font-medium text-gray-400">Colour</label>
                <div className="flex flex-wrap gap-3">
                  {COLOUR_OPTIONS.map((c) => {
                    const selected = findSpec("Colour")
                      .split(",")
                      .map((s) => s.trim())
                      .filter(Boolean);
                    const checked = selected.includes(c.name);
                    return (
                      <label
                        key={c.name}
                        className="flex cursor-pointer items-center gap-1.5 text-sm"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            const next = checked
                              ? selected.filter((s) => s !== c.name)
                              : [...selected, c.name];
                            upsertSpec("Colour", next.join(", "));
                          }}
                          className="accent-gray-800"
                        />
                        <span className="colour-circle" style={{ background: c.hex }} />
                        {c.name}
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          {/* Installation */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-gray-500">
              Installation
            </h3>
            <div className="space-y-3">
              {["Joining Method", "Installation Method", "Room Suitability"].map((label) => (
                <div key={label}>
                  <label className="text-xs font-medium text-gray-400">{label}</label>
                  <input
                    value={findSpec(label)}
                    onChange={(e) => upsertSpec(label, e.target.value)}
                    className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Variants */}
      <section className="rounded-lg border bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Variants</h2>
          <button
            type="button"
            onClick={addVariant}
            className="rounded bg-gray-100 px-3 py-1 text-xs hover:bg-gray-200"
          >
            + Add
          </button>
        </div>
        <div className="space-y-2">
          {form.variants.map((v, i) => (
            <div key={i} className="flex flex-col gap-2 sm:flex-row">
              <input
                value={v.label}
                onChange={(e) => updateVariant(i, "label", e.target.value)}
                className="min-w-0 flex-1 rounded border border-gray-300 px-3 py-2 text-sm"
                placeholder="Label"
              />
              <input
                value={String(v.price)}
                onChange={(e) => updateVariant(i, "price", parseFloat(e.target.value) || 0)}
                type="number"
                step="0.01"
                className="w-full rounded border border-gray-300 px-3 py-2 text-sm sm:w-32"
                placeholder="Price"
              />
              <button
                type="button"
                onClick={() => removeVariant(i)}
                className="text-sm text-red-500 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Related Slugs */}
      <section className="rounded-lg border bg-white p-4 shadow-sm sm:p-6">
        <h2 className="mb-4 text-lg font-semibold">Related Products (slugs, comma-separated)</h2>
        <input
          value={form.relatedSlugs.join(", ")}
          onChange={(e) =>
            set(
              "relatedSlugs",
              e.target.value
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
            )
          }
          className="w-full rounded border border-gray-300 px-3 py-2.5 text-sm"
          placeholder="slug-1, slug-2, slug-3"
        />
      </section>

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={saving}
          className="rounded bg-foreground px-6 py-3 text-sm font-semibold text-white hover:bg-foreground/90 disabled:opacity-50"
        >
          {saving ? "Saving..." : isEditing ? "Update Product" : "Create Product"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded border border-gray-300 px-6 py-3 text-sm hover:bg-gray-100"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

function Input({
  label,
  value,
  onChange,
  ...props
}: { label: string; value: string; onChange: (v: string) => void } & Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "onChange" | "value"
>) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded border border-gray-300 px-3 py-2.5 text-sm"
        {...props}
      />
    </div>
  );
}
