import { cache } from "react";
import { notFound } from "next/navigation";
import { getProductBySlug, type ProductDetail } from "@/lib/products";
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
  } catch (error) {
    void error;
    return getProductBySlug(slug) ?? null;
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

  const { authenticated } = await checkAuth();
  let collectionProducts: ProductDetail[] = [];
  try {
    if (product.collection) {
      collectionProducts = await getProductsByCollection({
        data: { collection: product.collection, excludeSlug: slug, limit: 5 },
      });
    }
  } catch (error) {
    void error;
  }

  let relatedProducts: ProductDetail[] = [];
  try {
    if (product.relatedSlugs?.length) {
      relatedProducts = await getProductsBySlugs({ data: { slugs: product.relatedSlugs } });
    }
  } catch (error) {
    void error;
  }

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
