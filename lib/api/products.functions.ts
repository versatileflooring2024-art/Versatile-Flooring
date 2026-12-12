"use server";

import { z } from "zod";
import { and, eq, inArray, like, ne, or } from "drizzle-orm";
import { detectColourGroups } from "@/lib/colors";
import { db, schema } from "@/lib/db";
import { getAllProducts, type ProductDetail } from "@/lib/products";
import { requireAdmin } from "@/lib/api/auth.functions";
import { tescobsProducts } from "@/scripts/tescobs-canadian-standard-products";
import canadianStandardEngineered from "@/scripts/canadian-standard-engineered.json";
import northernestEngineered from "@/scripts/northernest-engineered.json";
import oakelCityEngineered from "@/scripts/oakel-city-engineered.json";
import oakelCitySixInch from "@/scripts/oakel-city-6-inch.json";
import tilesJson from "@/scripts/tiles.json";
import weissEngineered from "@/scripts/weiss-engineered.json";
import wodenEngineered from "@/scripts/woden-engineered.json";
import generatedProductsData from "@/lib/generated-products.json";
import { melangeProducts } from "@/lib/melange-products";

type Spec = { label: string; value: string };

type StaticProductInput = {
  slug: string;
  name: string;
  collection: string;
  category?: string;
  price: number;
  was?: number | null;
  images?: string[];
  badge?: string | null;
  rating?: number;
  reviewCount?: number;
  description?: string;
  longDescription?: string;
  features?: string[];
  specs?: Spec[];
  variants?: { label: string; price: number }[];
  relatedSlugs?: string[];
};

type ProductDefaults = {
  category?: string;
  rating?: number;
  reviewCount?: number;
  badge?: string;
};

type WodenSource = {
  slug: string;
  name: string;
  sku: string;
  collection: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  specs: Record<string, string>;
};

type TileSource = {
  slug: string;
  name: string;
  sku: string;
  price: number;
  specs: Record<string, string | number>;
  description: string;
  images: string[];
};

function normalizeProduct(
  product: StaticProductInput,
  fallback: ProductDefaults = {},
): ProductDetail {
  const specs = product.specs ?? [];
  return {
    slug: product.slug,
    name: product.name,
    collection: product.collection,
    category: product.category ?? fallback.category ?? "",
    price: product.price,
    was: product.was ?? undefined,
    images: product.images ?? [],
    badge: product.badge ?? fallback.badge ?? undefined,
    rating: product.rating ?? fallback.rating ?? 4.5,
    reviewCount: product.reviewCount ?? fallback.reviewCount ?? 0,
    description: product.description ?? "",
    longDescription: product.longDescription ?? product.description ?? "",
    features: product.features ?? [],
    specs,
    variants: product.variants ?? [],
    relatedSlugs: product.relatedSlugs ?? [],
    colourGroups: detectColourGroups({
      name: product.name,
      collection: product.collection,
      specs,
    }),
  };
}

function labelFromKey(key: string) {
  return key
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (character) => character.toUpperCase())
    .replace(/\bPei\b/i, "PEI");
}

function specsFromRecord(record: Record<string, string | number>) {
  return Object.entries(record)
    .filter(([, value]) => String(value).trim().length > 0)
    .map(([key, value]) => ({
      label: labelFromKey(key),
      value: String(value).trim(),
    }));
}

function relatedSlugsFor<T extends { slug: string }>(
  items: T[],
  index: number,
) {
  return [1, 2, 3].map((offset) => items[(index + offset) % items.length].slug);
}

function stripHtml(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

const eggerSource = [
  {
    slug: "lasken-oak-epl136-egger-pro-laminate-flooring",
    name: "Egger Pro EPL136 Lasken Oak Laminate Flooring",
    color: "Lasken Oak",
    species: "Oak",
    image: "egger-pro-epl136-lasken-oak.jpg",
    description:
      "Egger Pro EPL136 Lasken Oak is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "olchon-oak-honey-epl144-egger-pro-laminate-flooring",
    name: "Egger Pro EPL144 Olchon Oak Honey Laminate Flooring",
    color: "Olchon Oak Honey",
    species: "Oak",
    image: "egger-pro-epl144-olchon-oak-honey.jpg",
    description:
      "Egger Pro EPL144 Olchon Oak Honey is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "mansonia-walnut-epl109-egger-pro-laminate-flooring",
    name: "Egger Pro EPL109 Mansonia Walnut Laminate Flooring",
    color: "Mansonia Walnut",
    species: "Walnut",
    image: "egger-pro-epl109-mansonia-walnut.jpg",
    description:
      "Egger Pro EPL109 Mansonia Walnut is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "olchon-oak-white-epl141-egger-pro-laminate-flooring",
    name: "Egger Pro EPL141 Olchon Oak White Laminate Flooring",
    color: "Olchon Oak White",
    species: "Oak",
    image: "egger-pro-epl141-olchon-oak-white.jpg",
    description:
      "Egger Pro EPL141 Olchon Oak White is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "valley-oak-mocca-epl016-egger-pro-laminate-flooring",
    name: "Egger Pro EPL016 Valley Oak Mocca Laminate Flooring",
    color: "Valley Oak Mocca",
    species: "Oak",
    image: "egger-pro-epl016-valley-oak-mocca.jpg",
    description:
      "Egger Pro EPL016 Valley Oak Mocca is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "murom-oak-grey-epl138-egger-pro-laminate-flooring",
    name: "Egger Pro EPL138 Murom Oak Grey Laminate Flooring",
    color: "Murom Oak Grey",
    species: "Oak",
    image: "egger-pro-epl138-murom-oak-grey.jpg",
    description:
      "Egger Pro EPL138 Murom Oak Grey is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "sand-beige-olchon-oak-epl142-egger-pro-laminate-flooring",
    name: "Egger Pro EPL142 Sand Beige Olchon Oak Laminate Flooring",
    color: "Sand Beige Olchon Oak",
    species: "Oak",
    image: "egger-pro-epl142-sand-beige-olchon-oak.jpg",
    description:
      "Egger Pro EPL142 Sand Beige Olchon Oak is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "gray-sorgono-pine-epl160-egger-pro-laminate-flooring",
    name: "Egger Pro EPL160 Gray Sorgono Pine Laminate Flooring",
    color: "Gray Sorgono Pine",
    species: "Pine",
    image: "egger-pro-epl160-gray-sorgono-pine.jpg",
    description:
      "Egger Pro EPL160 Gray Sorgono Pine is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "light-nakina-oak-epl163-egger-pro-laminate-flooring",
    name: "Egger Pro EPL163 Light Nakina Oak Laminate Flooring",
    color: "Light Nakina Oak",
    species: "Oak",
    image: "egger-pro-epl163-light-nakina-oak.jpg",
    description:
      "Egger Pro EPL163 Light Nakina Oak is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "gray-leoma-walnut-epl161-egger-pro-laminate-flooring",
    name: "Egger Pro EPL161 Gray Leoma Walnut Laminate Flooring",
    color: "Gray Leoma Walnut",
    species: "Walnut",
    image: "egger-pro-epl161-gray-leoma-walnut.jpg",
    description:
      "Egger Pro EPL161 Gray Leoma Walnut is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
];

const eggerProducts = eggerSource.map((product, index) =>
  normalizeProduct(
    {
      slug: product.slug,
      name: product.name,
      collection: "Egger Pro",
      category: "Laminate",
      price: 3.49,
      images: [`/images/egger-pro/${product.image}`],
      badge: "Water Resistant",
      description: product.description,
      longDescription: product.description,
      features: [
        "Water resistant surface",
        "AC4 wear rating",
        "Click-lock installation",
        "12 mm boards",
        "Made in Germany",
      ],
      specs: [
        { label: "Thickness", value: "12 mm" },
        { label: "Wear Layer", value: "AC4" },
        { label: "Colour", value: product.color },
        { label: "Species", value: product.species },
        { label: "Collection", value: "Egger Pro" },
        { label: "Category", value: "Laminate" },
        { label: "Finish", value: "Water Resistant" },
      ],
      relatedSlugs: relatedSlugsFor(eggerSource, index),
    },
    { rating: 4.5 },
  ),
);

const wodenSources = wodenEngineered as unknown as WodenSource[];
const wodenProducts = wodenSources.map((product, index) => {
  const specs = specsFromRecord(product.specs);
  if (product.sku) specs.push({ label: "Product Code", value: product.sku });
  return normalizeProduct(
    {
      ...product,
      category: product.category || "Engineered Wood",
      badge: "New",
      features: specs.slice(0, 8).map((spec) => `${spec.label}: ${spec.value}`),
      specs,
      relatedSlugs: relatedSlugsFor(wodenSources, index),
    },
    { rating: 4.5 },
  );
});

const tileSources = tilesJson as unknown as TileSource[];
const tileProducts = tileSources.map((tile, index) => {
  const description = stripHtml(tile.description);
  const specs = specsFromRecord(tile.specs);
  return normalizeProduct(
    {
      slug: tile.slug,
      name: tile.name,
      collection: String(tile.specs.collection ?? "1867 Floors"),
      category: "Tile",
      price: Math.round(tile.price * 10.7639 * 100) / 100,
      images: tile.images,
      badge: "Clearance",
      description,
      longDescription: description,
      features: specs.slice(0, 8).map((spec) => `${spec.label}: ${spec.value}`),
      specs,
      relatedSlugs: relatedSlugsFor(tileSources, index),
    },
    { rating: 4.5 },
  );
});

const generatedProducts = generatedProductsData as unknown as StaticProductInput[];

const staticProductSources: StaticProductInput[] = [
  ...generatedProducts,
  ...getAllProducts(),
  ...(canadianStandardEngineered as unknown as StaticProductInput[]),
  ...(northernestEngineered as unknown as StaticProductInput[]),
  ...(oakelCityEngineered as unknown as StaticProductInput[]),
  ...(oakelCitySixInch as unknown as StaticProductInput[]),
  ...(weissEngineered as unknown as StaticProductInput[]),
  ...(tescobsProducts as unknown as StaticProductInput[]),
  ...wodenProducts,
  ...eggerProducts,
  ...tileProducts,
  ...melangeProducts,
];

const staticProductsBySlug = new Map<string, ProductDetail>();
for (const product of staticProductSources) {
  const normalized = product as ProductDetail;
  if (!staticProductsBySlug.has(normalized.slug)) {
    staticProductsBySlug.set(normalized.slug, normalized);
  }
}
const staticProducts = [...staticProductsBySlug.values()];

function withVerifiedProductContent(product: ProductDetail): ProductDetail {
  if (product.slug !== "versatile-belize" && product.slug !== "versatile-arizona") return product;
  const verified = staticProductsBySlug.get(product.slug);
  if (!verified) return product;
  return {
    ...product,
    collection: verified.collection,
    description: verified.description,
    longDescription: verified.longDescription,
    features: verified.features,
    specs: verified.specs,
  };
}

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
  const products =
    rows.length > 0
      ? rows.map(deserialize)
      : (staticProducts as unknown as ProductDetail[]);
  // Keep newly added Melange catalogue items visible even when D1 already
  // contains the rest of the product catalogue.
  const productsBySlug = new Map(products.map((product) => [product.slug, product]));
  for (const product of melangeProducts) {
    if (!productsBySlug.has(product.slug)) productsBySlug.set(product.slug, product);
  }
  return [...productsBySlug.values()].map(withVerifiedProductContent);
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
    const fallback = staticProductsBySlug.get(slug);
    if (fallback) return withVerifiedProductContent(fallback);
    throw new Error("Product not found");
  }
  return withVerifiedProductContent(deserialize(row));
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
    for (const slug of slugs) {
      const fallback = staticProductsBySlug.get(slug);
      if (fallback) bySlug.set(slug, fallback);
    }
  }
  return slugs
    .map((slug) => bySlug.get(slug))
    .filter((p): p is ProductDetail => p !== undefined)
    .map(withVerifiedProductContent);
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
  if (rows.length > 0) return rows.map(deserialize);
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
  if (rows.length > 0) return rows.map(deserialize);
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
      ? (rows.map(deserialize) as ProductDetail[])
      : staticProducts.filter(
          (product) =>
            product.collection === collection &&
            (!excludeSlug || product.slug !== excludeSlug),
        );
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
