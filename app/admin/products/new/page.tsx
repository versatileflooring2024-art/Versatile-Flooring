"use client";

import { useRouter } from "next/navigation";
import { ProductForm } from "@/components/AdminProductForm";

function AddProductPage() {
  const router = useRouter();
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-6 font-serif text-2xl font-semibold sm:mb-8 sm:text-3xl">Add Product</h1>
        <ProductForm
          onSuccess={() => router.push("/admin")}
          onCancel={() => router.push("/admin")}
        />
      </div>
    </div>
  );
}

export default AddProductPage;
