import fs from "node:fs";
import path from "node:path";
import { sql } from "drizzle-orm";
import { db, schema } from "../lib/db/index";

type Spec = { label: string; value: string };

type CsProduct = {
  slug: string;
  name: string;
  sku: string;
  collection: string;
  category: string;
  brand: string;
  price: number;
  description: string;
  images: string[];
  specs: Spec[];
  features: string[];
  relatedSlugs: string[];
};

const allProducts: CsProduct[] = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), "scripts/cs-luxury-vinyl.json"), "utf8"),
);

const EXCLUDED_BRANDS = ["mohawk", "mannington", "next floor", "beaulieu", "torlys", "dal tile"];

function isExcludedBrand(brand: string) {
  const normalized = (brand || "").trim().toLowerCase();
  return EXCLUDED_BRANDS.some(
    (excluded) => normalized === excluded || normalized.startsWith(`${excluded} `),
  );
}

const products = allProducts.filter((product) => !isExcludedBrand(product.brand));

type NewProduct = typeof schema.products.$inferInsert;

function isBusyError(error: unknown) {
  const e = error as {
    code?: string;
    message?: string;
    cause?: { code?: string; message?: string };
  };
  return [e?.code, e?.message, e?.cause?.code, e?.cause?.message].some(
    (value) => value?.includes("SQLITE_BUSY") || value?.includes("database is locked"),
  );
}

async function upsertWithRetry(values: NewProduct) {
  for (let attempt = 1; ; attempt++) {
    try {
      await db.insert(schema.products)
        .values(values)
        .onConflictDoUpdate({
          target: schema.products.slug,
          set: {
            name: values.name,
            collection: values.collection,
            category: values.category,
            price: values.price,
            was: values.was,
            images: values.images,
            badge: values.badge,
            rating: values.rating,
            reviewCount: values.reviewCount,
            description: values.description,
            longDescription: values.longDescription,
            features: values.features,
            specs: values.specs,
            variants: values.variants,
            relatedSlugs: values.relatedSlugs,
          },
        })
        .run();
      return;
    } catch (error) {
      if (attempt >= 12 || !isBusyError(error)) throw error;
      await new Promise((resolve) => setTimeout(resolve, attempt * 500));
    }
  }
}

async function seed() {
  await db.run(sql`PRAGMA busy_timeout = 15000`);

  const existingRows = await db
    .select({ slug: schema.products.slug })
    .from(schema.products)
    .all();
  const existing = new Set(existingRows.map((row) => row.slug));

  console.log(`Seeding ${products.length} CS Flooring luxury vinyl products...`);
  console.log(`${existing.size} products already exist and will be refreshed.`);

  let upserted = 0;
  for (const product of products) {
    await upsertWithRetry({
      slug: product.slug,
      name: product.name,
      collection: product.collection,
      category: product.category,
      price: product.price,
      was: null,
      images: JSON.stringify(product.images),
      badge: null,
      rating: 4.5,
      reviewCount: 0,
      description: product.description,
      longDescription: product.description,
      features: JSON.stringify(product.features),
      specs: JSON.stringify(product.specs),
      variants: JSON.stringify([]),
      relatedSlugs: JSON.stringify(product.relatedSlugs),
    });

    upserted++;
    if (upserted % 100 === 0 || upserted === products.length) {
      console.log(`  Upserted ${upserted} / ${products.length}`);
    }
  }

  console.log(`Done! Upserted ${upserted} products.`);
}

seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
