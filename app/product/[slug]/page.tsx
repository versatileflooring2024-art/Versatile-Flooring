import { notFound } from "next/navigation";
import { cache } from "react";
import type { ProductDetail } from "@/lib/products";
import {
  getProduct,
  getProductsByCollection,
  getProductsBySlugs,
} from "@/lib/api/products.functions";
import { checkAuth } from "@/lib/api/auth.functions";
import { getSeoMetadata } from "@/lib/seo";
import { ProductJsonLd } from "@/components/ProductJsonLd";
import ProductClientPage from "./ProductClientPage";

type Props = { params: Promise<{ slug: string }> };

const resolveProduct = cache(async (slug: string): Promise<ProductDetail | null> => {
  try {
    return await getProduct({ data: { slug } });
  } catch {
    return null;
  }
});

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await resolveProduct(slug);
  const keywords = product
    ? [
        product.name,
        product.collection,
        product.category,
        ...(product.specs ?? []).map((spec) => `${spec.label} ${spec.value}`),
        ...(product.features ?? []),
      ]
        .filter(Boolean)
        .slice(0, 12)
    : [];

  return getSeoMetadata({
    path: `/product/${slug}`,
    title: product?.name ?? "Product",
    description: product?.description ?? "Explore flooring products from Versatile Flooring.",
    keywords,
    image: product?.images?.[0],
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const product = await resolveProduct(slug);
  if (!product) notFound();

  const [authResult, collectionResult, relatedResult] = await Promise.allSettled([
    checkAuth(),
    product.collection
      ? getProductsByCollection({
          data: { collection: product.collection, excludeSlug: slug, limit: 5 },
        })
      : Promise.resolve([] as ProductDetail[]),
    product.relatedSlugs?.length
      ? getProductsBySlugs({ data: { slugs: product.relatedSlugs } })
      : Promise.resolve([] as ProductDetail[]),
  ]);
  const authenticated =
    authResult.status === "fulfilled" && authResult.value.authenticated;
  const collectionProducts =
    collectionResult.status === "fulfilled" ? collectionResult.value : [];
  const relatedProducts =
    relatedResult.status === "fulfilled" ? relatedResult.value : [];

  return (
    <>
      <ProductJsonLd product={product} />
      <ProductClientPage
        product={product}
        slug={slug}
        isAdmin={authenticated}
        collectionProducts={collectionProducts}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
