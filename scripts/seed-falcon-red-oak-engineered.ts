import { sql } from "drizzle-orm";
import { db, schema } from "../lib/db/index";
import { falconRedOakEngineeredProducts } from "./falcon-red-oak-engineered-products";

type NewProduct = typeof schema.products.$inferInsert;

function isBusyError(error: unknown) {
  const e = error as {
    code?: string;
    message?: string;
    cause?: { code?: string; message?: string };
  };
  return [e?.code, e?.message, e?.cause?.code, e?.cause?.message].some(
    (value) =>
      value?.includes("SQLITE_BUSY") || value?.includes("database is locked"),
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

  console.log(
    `Seeding ${falconRedOakEngineeredProducts.length} Falcon Red Oak engineered hardwood products...`,
  );

  for (const product of falconRedOakEngineeredProducts) {
    await upsertWithRetry({
      slug: product.slug,
      name: product.name,
      collection: product.collection,
      category: product.category,
      price: product.price,
      was: null,
      images: JSON.stringify(product.images),
      badge: product.badge,
      rating: 4.8,
      reviewCount: 0,
      description: product.description,
      longDescription: product.longDescription,
      features: JSON.stringify(product.features),
      specs: JSON.stringify(product.specs),
      variants: JSON.stringify(product.variants),
      relatedSlugs: JSON.stringify(product.relatedSlugs),
    });
  }

  console.log(
    `Done! Upserted ${falconRedOakEngineeredProducts.length} products.`,
  );
}

seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
