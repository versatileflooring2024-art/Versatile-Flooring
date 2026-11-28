import fs from "node:fs";
import path from "node:path";
import { db, schema } from "../lib/db/index";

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

const products: WodenSource[] = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), "scripts/woden-engineered.json"), "utf8"),
);

const slugs = products.map((product) => product.slug);

function buildSpecs(product: WodenSource) {
  const s = product.specs;
  return [
    { label: "Length", value: s.length ?? "" },
    { label: "Width", value: s.width ?? "" },
    { label: "Thickness", value: s.thickness ?? "" },
    { label: "Wear Layer", value: s.wearLayer ?? "" },
    { label: "Product Code", value: product.sku ?? "" },
    { label: "Finish", value: s.finish ?? "" },
    { label: "Surface", value: s.surface ?? "" },
    { label: "Species", value: s.species ?? "" },
    { label: "Grade", value: s.grade ?? "" },
    { label: "Plank Style", value: s.plankStyle ?? "" },
    { label: "Colour", value: s.colour ?? "" },
    { label: "Material", value: s.material ?? "" },
    { label: "Room Suitability", value: s.roomSuitability ?? "" },
    { label: "Coverage", value: s.coverage ?? "" },
    { label: "Brand", value: "Woden" },
    { label: "Collection", value: product.collection },
    { label: "Category", value: product.category },
  ].filter((spec) => spec.value.trim().length > 0);
}

function buildFeatures(product: WodenSource) {
  const s = product.specs;
  const features = [`Engineered hardwood plank in colour ${String(s.colour ?? product.name)}`];
  if (s.width && s.length) features.push(`${s.width} wide planks in ${s.length.toLowerCase()}`);
  else if (s.width) features.push(`${s.width} wide planks`);
  if (s.thickness) features.push(`${s.thickness} engineered hardwood construction`);
  if (s.wearLayer) features.push(`${s.wearLayer} wear layer`);
  if (s.surface) features.push(`${s.surface} surface texture`);
  if (s.species) features.push(`${s.grade ? `${s.grade} grade ` : ""}${s.species} veneer`);
  if (s.plankStyle) features.push(s.plankStyle);
  if (s.coverage) features.push(`${s.coverage} per box`);
  features.push("Stable engineered core for lasting performance");
  features.push("Ideal for living rooms, dining rooms and bedrooms");
  return features;
}

function isUniqueError(error: unknown) {
  const e = error as {
    code?: string;
    message?: string;
    cause?: { code?: string; message?: string };
  };
  return [e?.code, e?.message, e?.cause?.code, e?.cause?.message].some(
    (value) => value?.includes("UNIQUE") || value?.includes("SQLITE_CONSTRAINT"),
  );
}

async function seed() {
  console.log(`Seeding ${products.length} Woden engineered products...`);
  let inserted = 0;

  for (let i = 0; i < products.length; i++) {
    const product = products[i];
    const relatedSlugs = [1, 2, 3].map((offset) => slugs[(i + offset) % slugs.length]);

    try {
      await db.insert(schema.products)
        .values({
          slug: product.slug,
          name: product.name,
          collection: product.collection,
          category: product.category,
          price: product.price,
          was: null,
          images: JSON.stringify(product.images),
          badge: "New",
          rating: 4.5,
          reviewCount: 0,
          description: product.description,
          longDescription: product.description,
          features: JSON.stringify(buildFeatures(product)),
          specs: JSON.stringify(buildSpecs(product)),
          variants: JSON.stringify([]),
          relatedSlugs: JSON.stringify(relatedSlugs),
        })
        .run();
      console.log(`  Inserted ${product.slug}`);
      inserted++;
    } catch (e) {
      if (isUniqueError(e)) {
        console.log(`  Skipped ${product.slug} (already exists)`);
      } else {
        throw e;
      }
    }
  }
  console.log(`Done! Inserted ${inserted} new products.`);
}

seed().catch(console.error);
