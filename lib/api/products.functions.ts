"use server";

import { z } from "zod";
import { and, eq, inArray, like, ne, or } from "drizzle-orm";
import { detectColourGroups } from "@/lib/colors";
import { db, schema } from "@/lib/db";
import type { ProductDetail } from "@/lib/products";
import { requireAdmin } from "@/lib/api/auth.functions";

function matchesSearch(product: ProductDetail, search: string) {
  const term = search.toLowerCase();
  return (
    product.name.toLowerCase().includes(term) ||
    product.collection.toLowerCase().includes(term)
  );
}

async function safeRows<T>(query: () => Promise<T[]>) {
  try {
    return await query();
  } catch {
    return [] as T[];
  }
}

async function safeRow<T>(query: () => Promise<T | undefined>) {
  try {
    return await query();
  } catch {
    return undefined;
  }
}

async function applyVerifiedProductContent(products: ProductDetail[]) {
  if (!products.some((product) =>
    product.slug === "versatile-belize" || product.slug === "versatile-arizona"
  )) return products;
  const { withVerifiedProductContent } = await import("./static-products");
  return products.map(withVerifiedProductContent);
}

const productSchema = z.object({
  slug: z.string().min(1).max(300),
  name: z.string().min(1).max(300),
  collection: z.string().min(1).max(300),
  category: z.string().min(1).max(300),
  price: z.number().min(0),
  was: z.number().min(0).optional(),
  images: z.array(z.string().max(500)).max(100).default([]),
  badge: z.string().max(100).optional(),
  rating: z.number().min(0).max(5).default(4.5),
  reviewCount: z.number().int().min(0).default(0),
  description: z.string().max(20_000).default(""),
  longDescription: z.string().max(50_000).default(""),
  features: z.array(z.string().max(500)).max(100).default([]),
  specs: z
    .array(z.object({ label: z.string().max(200), value: z.string().max(500) }))
    .max(200)
    .default([]),
  variants: z
    .array(z.object({ label: z.string().max(200), price: z.number().min(0) }))
    .max(100)
    .default([]),
  relatedSlugs: z.array(z.string().max(300)).max(100).default([]),
});

export type ProductFormData = z.infer<typeof productSchema>;

export async function listProducts() {
  const rows = await safeRows(() =>
    db.select().from(schema.products).orderBy(schema.products.createdAt).all(),
  );
  if (rows.length > 0) return applyVerifiedProductContent(rows.map(deserialize));
  const { staticProducts } = await import("./static-products");
  return staticProducts as unknown as ProductDetail[];
}

export async function getProduct(args: { data: { slug: string } }) {
  const { slug } = z.object({ slug: z.string() }).parse(args.data);
  const row = await safeRow(() =>
    db
      .select()
      .from(schema.products)
      .where(eq(schema.products.slug, slug))
      .get(),
  );
  if (!row) {
    const { getProductBySlug } = await import("@/lib/products");
    const fallback = getProductBySlug(slug);
    if (fallback) return fallback;
    const { staticProductsBySlug } = await import("./static-products");
    const supplementalFallback = staticProductsBySlug.get(slug);
    if (supplementalFallback) return supplementalFallback;
    throw new Error("Product not found");
  }
  return (await applyVerifiedProductContent([deserialize(row)]))[0];
}

export async function getProductsBySlugs(args: { data: { slugs: string[] } }) {
  const { slugs } = z
    .object({ slugs: z.array(z.string().max(300)).max(100) })
    .parse(args.data);
  if (slugs.length === 0) return [];
  const rows = await safeRows(() =>
    db
      .select()
      .from(schema.products)
      .where(inArray(schema.products.slug, slugs))
      .all(),
  );
  const bySlug = new Map<string, ProductDetail>(
    rows.map(deserialize).map((p) => [p.slug, p as ProductDetail]),
  );
  if (bySlug.size === 0) {
    const { getProductBySlug } = await import("@/lib/products");
    for (const slug of slugs) {
      const fallback = getProductBySlug(slug);
      if (fallback) bySlug.set(slug, fallback);
    }
    if (bySlug.size === 0) {
      const { staticProductsBySlug } = await import("./static-products");
      for (const slug of slugs) {
        const fallback = staticProductsBySlug.get(slug);
        if (fallback) bySlug.set(slug, fallback);
      }
    }
  }
  return applyVerifiedProductContent(slugs
    .map((slug) => bySlug.get(slug))
    .filter((p): p is ProductDetail => p !== undefined));
}

export async function createProduct(args: {
  data: z.infer<typeof productSchema>;
}) {
  await requireAdmin();
  const data = productSchema.parse(args.data);
  await db
    .insert(schema.products)
    .values({
      slug: data.slug,
      name: data.name,
      collection: data.collection,
      category: data.category,
      price: data.price,
      was: data.was ?? null,
      images: JSON.stringify(data.images),
      badge: data.badge ?? null,
      rating: data.rating,
      reviewCount: data.reviewCount,
      description: data.description,
      longDescription: data.longDescription,
      features: JSON.stringify(data.features),
      specs: JSON.stringify(data.specs),
      variants: JSON.stringify(data.variants),
      relatedSlugs: JSON.stringify(data.relatedSlugs),
    })
    .run();
  return { success: true, slug: data.slug };
}

export async function updateProduct(args: {
  data: z.infer<typeof productSchema> & { originalSlug: string };
}) {
  await requireAdmin();
  const { originalSlug, ...rest } = productSchema
    .extend({ originalSlug: z.string() })
    .parse(args.data);
  await db
    .update(schema.products)
    .set({
      slug: rest.slug,
      name: rest.name,
      collection: rest.collection,
      category: rest.category,
      price: rest.price,
      was: rest.was ?? null,
      images: JSON.stringify(rest.images),
      badge: rest.badge ?? null,
      rating: rest.rating,
      reviewCount: rest.reviewCount,
      description: rest.description,
      longDescription: rest.longDescription,
      features: JSON.stringify(rest.features),
      specs: JSON.stringify(rest.specs),
      variants: JSON.stringify(rest.variants),
      relatedSlugs: JSON.stringify(rest.relatedSlugs),
    })
    .where(eq(schema.products.slug, originalSlug))
    .run();
  return { success: true, slug: rest.slug };
}

export async function deleteProduct(args: { data: { slug: string } }) {
  await requireAdmin();
  const { slug } = z.object({ slug: z.string() }).parse(args.data);
  await db.delete(schema.products).where(eq(schema.products.slug, slug)).run();
  return { success: true };
}

export async function searchProducts(args: { data: { q: string } }) {
  const { q } = z.object({ q: z.string().min(1) }).parse(args.data);
  const term = `%${q}%`;
  const rows = await safeRows(() =>
    db
      .select()
      .from(schema.products)
      .where(
        or(
          like(schema.products.name, term),
          like(schema.products.collection, term),
        ),
      )
      .limit(10)
      .all(),
  );
  if (rows.length > 0) return applyVerifiedProductContent(rows.map(deserialize));
  const { staticProducts } = await import("./static-products");
  return staticProducts
    .filter((product) => matchesSearch(product, q))
    .slice(0, 10);
}

export async function getProductsByCategory(args: {
  data: { category: string };
}) {
  const { category } = z.object({ category: z.string() }).parse(args.data);
  const rows = await safeRows(() =>
    db
      .select()
      .from(schema.products)
      .where(eq(schema.products.category, category))
      .all(),
  );
  if (rows.length > 0) return applyVerifiedProductContent(rows.map(deserialize));
  const { staticProducts } = await import("./static-products");
  return staticProducts.filter((product) => product.category === category);
}

export async function getProductsByCollection(args: {
  data: { collection: string; excludeSlug?: string; limit?: number };
}) {
  const { collection, excludeSlug, limit } = z
    .object({
      collection: z.string(),
      excludeSlug: z.string().optional(),
      limit: z.number().int().min(1).max(20).optional(),
    })
    .parse(args.data);
  const whereClause = excludeSlug
    ? and(
        eq(schema.products.collection, collection),
        ne(schema.products.slug, excludeSlug),
      )
    : eq(schema.products.collection, collection);
  const rows = await safeRows(() => {
    const query = db
      .select()
      .from(schema.products)
      .where(whereClause);
    return limit ? query.limit(limit).all() : query.all();
  });
  let items: ProductDetail[] =
    rows.length > 0
      ? await applyVerifiedProductContent(rows.map(deserialize) as ProductDetail[])
      : await (async () => {
          const { getAllProductsRaw, getProductBySlug } = await import("@/lib/products");
          return getAllProductsRaw()
            .filter(
              (product) =>
                product.collection === collection &&
                (!excludeSlug || product.slug !== excludeSlug),
            )
            .slice(0, limit ?? undefined)
            .map((product) => getProductBySlug(product.slug)!)
            .filter(Boolean);
        })();
  if (limit) items = items.slice(0, limit);
  return items;
}

function deserialize(row: typeof schema.products.$inferSelect) {
  const specs = JSON.parse(row.specs || "[]");
  return {
    ...row,
    was: row.was ?? undefined,
    badge: row.badge ?? undefined,
    images: JSON.parse(row.images || "[]"),
    features: JSON.parse(row.features || "[]"),
    specs,
    colourGroups: detectColourGroups({
      name: row.name,
      collection: row.collection,
      specs,
    }),
    variants: JSON.parse(row.variants || "[]"),
    relatedSlugs: JSON.parse(row.relatedSlugs || "[]"),
  };
}
