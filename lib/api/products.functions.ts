"use server";

import { z } from "zod";
import { eq, inArray, like, or } from "drizzle-orm";
import { detectColourGroups } from "@/lib/colors";
import { db, schema } from "@/lib/db";
import { requireAdmin } from "@/lib/api/auth.functions";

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
  const rows = await db.select().from(schema.products).orderBy(schema.products.createdAt).all();
  return rows.map(deserialize);
}

export async function getProduct(args: { data: { slug: string } }) {
  const { slug } = z.object({ slug: z.string() }).parse(args.data);
  const row = await db.select().from(schema.products).where(eq(schema.products.slug, slug)).get();
  if (!row) throw new Error("Product not found");
  return deserialize(row);
}

export async function getProductsBySlugs(args: { data: { slugs: string[] } }) {
  const { slugs } = z.object({ slugs: z.array(z.string().max(300)).max(100) }).parse(args.data);
  if (slugs.length === 0) return [];
  const rows = await db
    .select()
    .from(schema.products)
    .where(inArray(schema.products.slug, slugs))
    .all();
  const bySlug = new Map(rows.map(deserialize).map((p) => [p.slug, p]));
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((p): p is ReturnType<typeof deserialize> => p !== undefined);
}

export async function createProduct(args: { data: z.infer<typeof productSchema> }) {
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
  const rows = await db
    .select()
    .from(schema.products)
    .where(or(like(schema.products.name, term), like(schema.products.collection, term)))
    .limit(10)
    .all();
  return rows.map(deserialize);
}

export async function getProductsByCategory(args: { data: { category: string } }) {
  const { category } = z.object({ category: z.string() }).parse(args.data);
  const rows = await db
    .select()
    .from(schema.products)
    .where(eq(schema.products.category, category))
    .all();
  return rows.map(deserialize);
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
  const rows = await db
    .select()
    .from(schema.products)
    .where(eq(schema.products.collection, collection))
    .all();
  let items = rows.map(deserialize);
  if (excludeSlug) items = items.filter((p) => p.slug !== excludeSlug);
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
    colourGroups: detectColourGroups({ name: row.name, collection: row.collection, specs }),
    variants: JSON.parse(row.variants || "[]"),
    relatedSlugs: JSON.parse(row.relatedSlugs || "[]"),
  };
}
