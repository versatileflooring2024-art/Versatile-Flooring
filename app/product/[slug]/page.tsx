import { cache } from "react";
import { notFound } from "next/navigation";
import type { ProductDetail } from "@/lib/products";
import {
  getPublicCollectionProducts,
  getPublicProduct,
  getPublicProductsBySlugs,
} from "@/lib/products/public-data";
import { checkAuth } from "@/lib/api/auth.functions";
import { getSeoMetadata } from "@/lib/seo";
import { ProductJsonLd } from "@/components/ProductJsonLd";
import ProductClientPage from "./ProductClientPage";

type Props = { params: Promise<{ slug: string }> };

const resolveProduct = cache(
  async (slug: string): Promise<ProductDetail | null> =>
    getPublicProduct(slug),
);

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
    description:
      product?.description ??
      "Explore flooring products from Versatile Flooring.",
    keywords,
    image: product?.images?.[0],
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const product = await resolveProduct(slug);
  if (!product) notFound();

  const [auth, collectionProducts, relatedProducts] = await Promise.all([
    checkAuth(),
    product.collection
      ? getPublicCollectionProducts({
          collection: product.collection,
          excludeSlug: slug,
          limit: 12,
        })
      : Promise.resolve([]),
    product.relatedSlugs?.length
      ? getPublicProductsBySlugs(product.relatedSlugs)
      : Promise.resolve([]),
  ]);

  return (
    <>
      <ProductJsonLd product={product} />
      <ProductClientPage
        product={product}
        slug={slug}
        isAdmin={auth.authenticated}
        collectionProducts={collectionProducts}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
