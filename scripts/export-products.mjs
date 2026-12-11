import { createClient } from "@libsql/client";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const databasePath = path.resolve(process.cwd(), "data/products.db");
const client = createClient({ url: `file:${databasePath}` });
const parse = (value, fallback = []) => {
  try {
    const result = JSON.parse(String(value ?? ""));
    return Array.isArray(result) ? result : fallback;
  } catch {
    return fallback;
  }
};

try {
  const result = await client.execute("SELECT * FROM products ORDER BY id ASC");
  const products = result.rows.map((row) => ({
    id: Number(row.id ?? 0),
    slug: String(row.slug ?? ""),
    name: String(row.name ?? ""),
    collection: String(row.collection ?? ""),
    category: String(row.category ?? ""),
    price: Number(row.price ?? 0),
    was: row.was == null ? null : Number(row.was),
    images: parse(row.images),
    badge: row.badge == null ? null : String(row.badge),
    rating: Number(row.rating ?? 4.5),
    reviewCount: Number(row.reviewCount ?? 0),
    description: String(row.description ?? ""),
    longDescription: String(row.longDescription ?? ""),
    features: parse(row.features),
    specs: parse(row.specs),
    variants: parse(row.variants),
    relatedSlugs: parse(row.relatedSlugs),
  })).filter((product) => product.slug);
  await mkdir(path.resolve("lib"), { recursive: true });
  await writeFile(path.resolve("lib/generated-products.json"), JSON.stringify(products));
  const vinyl = products.filter((product) => product.category === "Luxury Vinyl (LVT)");
  console.log(`Exported ${products.length} products; ${vinyl.length} in Luxury Vinyl (LVT); ${new Set(products.map(p => p.slug)).size} unique slugs.`);
  if (products.length === 0 || vinyl.length === 0) throw new Error("Product database export is empty; refusing to build.");
} finally {
  await client.close();
}
