import fs from "node:fs/promises";
import path from "node:path";
import { sql } from "drizzle-orm";
import sharp from "sharp";
import { db, schema } from "../lib/db/index";
import { tescobsProducts } from "./tescobs-canadian-standard-products";

type NewProduct = typeof schema.products.$inferInsert;

const IMAGE_DIR = path.resolve(process.cwd(), "public/images/products/canadian-standard");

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
            updatedAt: values.updatedAt,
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

async function ensureImage(product: (typeof tescobsProducts)[number]) {
  await fs.mkdir(IMAGE_DIR, { recursive: true });
  const filename = path.basename(product.images[0]);
  const outputPath = path.join(IMAGE_DIR, filename);

  try {
    await fs.access(outputPath);
    return;
  } catch {
    const response = await fetch(product.imageUrl, {
      headers: { "User-Agent": "Mozilla/5.0" },
    });
    if (!response.ok) {
      throw new Error(`Failed to download image for ${product.slug}: ${response.status}`);
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    await sharp(buffer)
      .rotate()
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(outputPath);
  }
}

async function seed() {
  await db.run(sql`PRAGMA busy_timeout = 15000`);
  await fs.mkdir(IMAGE_DIR, { recursive: true });

  console.log(`Seeding ${tescobsProducts.length} TESCOBS Canadian Standard products...`);

  for (let index = 0; index < tescobsProducts.length; index++) {
    const product = tescobsProducts[index];
    await ensureImage(product);

    await upsertWithRetry({
      slug: product.slug,
      name: product.name,
      collection: product.collection,
      category: product.category,
      price: product.price,
      was: null,
      images: JSON.stringify(product.images),
      badge: null,
      rating: 4.8,
      reviewCount: 54,
      description: product.description,
      longDescription: product.longDescription,
      features: JSON.stringify(product.features),
      specs: JSON.stringify(product.specs),
      variants: JSON.stringify([]),
      relatedSlugs: JSON.stringify(product.relatedSlugs),
      updatedAt: new Date().toISOString(),
    });

    if ((index + 1) % 10 === 0 || index + 1 === tescobsProducts.length) {
      console.log(`  Upserted ${index + 1} / ${tescobsProducts.length}`);
    }
  }

  console.log(`Done! Upserted ${tescobsProducts.length} products.`);
}

seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
