import fs from "node:fs";
import path from "node:path";
import { sql } from "drizzle-orm";
import { db, schema } from "../lib/db/index";

type Spec = { label: string; value: string };

type NorthernestProduct = {
  slug: string;
  name: string;
  sourceUrl: string;
  family: string;
  collection: string;
  category: string;
  brand: string;
  colour: string;
  species: string;
  price: number;
  badge: string | null;
  description: string;
  longDescription: string;
  images: string[];
  specs: Spec[];
  features: string[];
  relatedSlugs: string[];
};

const products: NorthernestProduct[] = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), "scripts/northernest-engineered.json"), "utf8"),
);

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
      await db
        .insert(schema.products)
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

  console.log(`Seeding ${products.length} Northernest engineered hardwood products...`);
  let upserted = 0;

  for (const product of products) {
    await upsertWithRetry({
      slug: product.slug,
      name: product.name,
      collection: product.collection,
      category: "Engineered Wood",
      price: product.price,
      was: null,
      images: JSON.stringify(product.images),
      badge: product.badge,
      rating: 4.8,
      reviewCount: 54,
      description: product.description,
      longDescription: product.longDescription,
      features: JSON.stringify(product.features),
      specs: JSON.stringify(product.specs),
      variants: JSON.stringify([]),
      relatedSlugs: JSON.stringify(product.relatedSlugs),
    });

    upserted++;
    if (upserted % 10 === 0 || upserted === products.length) {
      console.log(`  Upserted ${upserted} / ${products.length}`);
    }
  }

  console.log(`Done! Upserted ${upserted} products.`);
}

seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
