"use client";

import Link from "next/link";
import { ProductPage } from "@/components/ProductPage";
import type { ProductDetail } from "@/lib/products";

export default function ProductClientPage({
  product,
  slug,
  isAdmin,
  collectionProducts,
  relatedProducts,
}: {
  product: ProductDetail;
  slug: string;
  isAdmin: boolean;
  collectionProducts?: ProductDetail[];
  relatedProducts?: ProductDetail[];
}) {
  return (
    <div className="relative">
      {isAdmin && (
        <Link
          href={`/admin/products/${slug}/edit`}
          className="fixed right-4 top-4 z-50 rounded bg-foreground px-4 py-2 text-sm font-semibold text-white shadow-lg hover:opacity-90"
        >
          Edit Product
        </Link>
      )}
      <ProductPage
        product={product}
        collectionProducts={collectionProducts}
        relatedProducts={relatedProducts}
      />
    </div>
  );
}
