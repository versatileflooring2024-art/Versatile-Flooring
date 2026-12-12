"use server";

import { and, eq, inArray, ne } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { detectColourGroups } from "@/lib/colors";
import type { ProductDetail } from "@/lib/products";
import { melangeProducts } from "@/lib/melange-products";

type ProductSpec = { label: string; value: string };

function parseArray<T>(value: string | null | undefined): T[] {
  try {
    const parsed: unknown = JSON.parse(value || "[]");
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function deserializeProduct(
  row: typeof schema.products.$inferSelect,
  includeColourGroups = true,
): ProductDetail {
  const specs = parseArray<ProductSpec>(row.specs);
  return {
    ...row,
    was: row.was ?? undefined,
    badge: row.badge ?? undefined,
    images: parseArray<string>(row.images),
    features: parseArray<string>(row.features),
    specs,
    ...(includeColourGroups
      ? {
          colourGroups: detectColourGroups({
            name: row.name,
            collection: row.collection,
            specs,
          }),
        }
      : {}),
    variants: parseArray<{ label: string; price: number }>(row.variants),
    relatedSlugs: parseArray<string>(row.relatedSlugs),
  };
}


export async function getPublicCatalogueProducts(
  includeColourGroups = false,
): Promise<ProductDetail[]> {
  try {
    const rows = await db
      .select()
      .from(schema.products)
      .orderBy(schema.products.createdAt)
      .all();
    if (rows.length > 0) {
      const products = rows.map((row) => deserializeProduct(row, includeColourGroups));
      const bySlug = new Map(products.map((product) => [product.slug, product]));
      for (const product of melangeProducts) {
        if (!bySlug.has(product.slug)) bySlug.set(product.slug, product);
      }
      return [...bySlug.values()];
    }
  } catch {
    // Use the full bundled catalogue when the database is unavailable.
  }

  const { listProducts } = await import("@/lib/api/products.functions");
  return (await listProducts()) as ProductDetail[];
}

export async function getPublicProduct(
  slug: string,
): Promise<ProductDetail | null> {
  try {
    const row = await db
      .select()
      .from(schema.products)
      .where(eq(schema.products.slug, slug))
      .get();
    if (row) return deserializeProduct(row, false);
  } catch {
    // Use the bundled catalogue when the database is unavailable.
  }

  try {
    const { getProduct } = await import("@/lib/api/products.functions");
    return (await getProduct({ data: { slug } })) as ProductDetail;
  } catch {
    const { getProductBySlug } = await import("@/lib/products");
    return getProductBySlug(slug) ?? null;
  }
}


export async function getPublicProductsByCategory(
  category: string,
): Promise<ProductDetail[]> {
  try {
    const rows = await db
      .select()
      .from(schema.products)
      .where(eq(schema.products.category, category))
      .all();
    if (rows.length > 0) {
      const products = rows.map((row) => deserializeProduct(row, false));
      const bySlug = new Map(products.map((product) => [product.slug, product]));
      for (const product of melangeProducts) {
        if (product.category === category && !bySlug.has(product.slug)) {
          bySlug.set(product.slug, product);
        }
      }
      return [...bySlug.values()];
    }
  } catch {
    // Use the bundled catalogue when the database is unavailable.
  }

  try {
    const { getProductsByCategory } = await import("@/lib/api/products.functions");
    return (await getProductsByCategory({ data: { category } })) as ProductDetail[];
  } catch {
    return [];
  }
}

export async function getPublicCollectionProducts(args: {
  collection: string;
  excludeSlug?: string;
  limit?: number;
}): Promise<ProductDetail[]> {
  const { collection, excludeSlug, limit } = args;
  try {
    const whereClause = excludeSlug
      ? and(
          eq(schema.products.collection, collection),
          ne(schema.products.slug, excludeSlug),
        )
      : eq(schema.products.collection, collection);
    const query = db
      .select()
      .from(schema.products)
      .where(whereClause);
    const rows = await (limit ? query.limit(limit).all() : query.all());
    if (rows.length > 0) {
      const items = rows.map((row) => deserializeProduct(row, false));
      const bySlug = new Map(items.map((product) => [product.slug, product]));
      for (const product of melangeProducts) {
        if (
          product.collection === collection &&
          product.slug !== excludeSlug &&
          !bySlug.has(product.slug)
        ) {
          bySlug.set(product.slug, product);
        }
      }
      const merged = [...bySlug.values()];
      return limit ? merged.slice(0, limit) : merged;
    }
  } catch {
    // Use the bundled catalogue when the database is unavailable.
  }

  try {
    const { getProductsByCollection } = await import("@/lib/api/products.functions");
    return (await getProductsByCollection({
      data: { collection, excludeSlug, limit },
    })) as ProductDetail[];
  } catch {
    return [];
  }
}

export async function getPublicProductsBySlugs(
  slugs: string[],
): Promise<ProductDetail[]> {
  if (slugs.length === 0) return [];

  try {
    const rows = await db
      .select()
      .from(schema.products)
      .where(inArray(schema.products.slug, slugs))
      .all();
    if (rows.length > 0) {
      const bySlug = new Map<string, ProductDetail>(
        rows.map((row) => deserializeProduct(row, false)).map((product) => [product.slug, product]),
      );
      for (const product of melangeProducts) {
        if (slugs.includes(product.slug) && !bySlug.has(product.slug)) {
          bySlug.set(product.slug, product);
        }
      }
      return slugs
        .map((slug) => bySlug.get(slug))
        .filter((product): product is ProductDetail => product !== undefined);
    }
  } catch {
    // Use the bundled catalogue when the database is unavailable.
  }

  try {
    const { getProductsBySlugs } = await import("@/lib/api/products.functions");
    return (await getProductsBySlugs({ data: { slugs } })) as ProductDetail[];
  } catch {
    const { getProductBySlug } = await import("@/lib/products");
    return slugs
      .map((slug) => getProductBySlug(slug))
      .filter((product): product is ProductDetail => product !== undefined);
  }
}
