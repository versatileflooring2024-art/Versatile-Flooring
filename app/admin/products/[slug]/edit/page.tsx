"use client";

import { useRouter } from "next/navigation";
import { use, useEffect, useState } from "react";
import { getProduct } from "@/lib/api/products.functions";
import { ProductForm } from "@/components/AdminProductForm";
import type { ProductFormData } from "@/lib/api/products.functions";

function EditProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const router = useRouter();
  const [product, setProduct] = useState<ProductFormData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProduct({ data: { slug } }).then((p) => {
      setProduct({
        ...p,
        was: p.was ?? undefined,
        images: p.images ?? [],
        badge: p.badge ?? undefined,
        description: p.description ?? "",
        longDescription: p.longDescription ?? p.description ?? "",
        features: p.features ?? [],
        specs: p.specs ?? [],
        variants: p.variants ?? [],
        relatedSlugs: p.relatedSlugs ?? [],
      });
      setLoading(false);
    });
  }, [slug]);

  if (loading) return <div className="min-h-screen bg-gray-50 p-4 sm:p-8"><p className="text-gray-400">Loading...</p></div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 font-serif text-2xl font-semibold sm:mb-8 sm:text-3xl">Edit Product</h1>
        {product && (
          <ProductForm
            initial={product}
            isEditing
            onSuccess={() => router.push("/admin")}
            onCancel={() => router.push("/admin")}
          />
        )}
      </div>
    </div>
  );
}

export default EditProductPage;
