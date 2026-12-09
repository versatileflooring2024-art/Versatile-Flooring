"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { logout } from "@/lib/api/auth.functions";
import {
  listProducts,
  deleteProduct,
  getProduct,
  createProduct,
} from "@/lib/api/products.functions";
import type { ProductFormData } from "@/lib/api/products.functions";

function errorMessage(error: unknown, fallback: string) {
  return error instanceof Error ? error.message : fallback;
}

export default function AdminDashboard() {
  const [products, setProducts] = useState<(ProductFormData & { id: number })[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  async function load() {
    setLoading(true);
    setError("");
    try {
      const data = await listProducts();
      setProducts(data as (ProductFormData & { id: number })[]);
    } catch (error) {
      setError(errorMessage(error, "Failed to load products"));
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(slug: string) {
    if (!confirm(`Delete "${slug}"?`)) return;
    await deleteProduct({ data: { slug } });
    await load();
  }

  async function handleDuplicate(slug: string) {
    try {
      const product = await getProduct({ data: { slug } });
      let newSlug = `${slug}-copy`;
      let suffix = 2;
      while (products.some((p) => p.slug === newSlug)) {
        newSlug = `${slug}-copy-${suffix}`;
        suffix++;
      }
      await createProduct({
        data: {
          ...product,
          longDescription: product.longDescription ?? product.description ?? "",
          variants: product.variants ?? [],
          slug: newSlug,
          name: `Copy of ${product.name}`,
        },
      });
      await load();
    } catch (error) {
      alert(errorMessage(error, "Failed to duplicate product"));
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-serif text-2xl font-semibold sm:text-3xl">Admin Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">{products.length} products</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <Link
              href="/admin/visual-builder"
              className="rounded border border-[#a9b9ad] bg-[#eef4ef] px-4 py-2.5 text-sm font-semibold text-[#263b32] hover:bg-[#e4eee6]"
            >
              Visual Page Builder
            </Link>
            <Link
              href="/admin/orders"
              className="rounded border border-gray-300 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-100"
            >
              Orders
            </Link>
            <Link
              href="/admin/products/new"
              className="rounded bg-foreground px-5 py-2.5 text-sm font-semibold text-white hover:bg-foreground/90"
            >
              Add Product
            </Link>
            <Link
              href="/admin/seo"
              className="rounded border border-gray-300 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-100"
            >
              SEO Settings
            </Link>
            <button
              onClick={async () => {
                await logout();
                router.push("/");
              }}
              className="rounded border border-gray-300 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : error ? (
          <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-b bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Category</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Slug</th>
                  <th className="px-4 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {products.map((p) => (
                  <tr key={p.slug} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{p.name}</td>
                    <td className="px-4 py-3 text-gray-500">{p.category}</td>
                    <td className="px-4 py-3">Price on request</td>
                    <td className="px-4 py-3 font-mono text-xs text-gray-400">{p.slug}</td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/admin/products/${p.slug}/edit`}
                        className="mr-3 text-sm text-blue-600 hover:underline"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDuplicate(p.slug)}
                        className="mr-3 text-sm text-green-600 hover:underline"
                      >
                        Duplicate
                      </button>
                      <button
                        onClick={() => handleDelete(p.slug)}
                        className="text-sm text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
