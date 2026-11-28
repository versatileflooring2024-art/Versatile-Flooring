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
  fs.readFileSync(path.resolve(process.cwd(), "scripts/woden-vinyl.json"), "utf8"),
);

const slugs = products.map((product) => product.slug);

function buildSpecs(product: WodenSource) {
  const s = product.specs;
  return [
    { label: "Length", value: s.length ?? "" },
    { label: "Width", value: s.width ?? "" },
    { label: "Thickness", value: s.thickness ?? "" },
    { label: "Wear Layer", value: s.wearLayer ?? "" },
    { label: "Core", value: s.core ?? "" },
    { label: "Underpad", value: s.underpad ?? "" },
    { label: "Waterproof", value: s.waterproof ?? "" },
    { label: "Product Code", value: product.sku },
    { label: "Finish", value: s.finish ?? "" },
    { label: "Colour", value: s.colour ?? "" },
    { label: "Material", value: s.material ?? "" },
    { label: "Joining Method", value: s.joiningMethod ?? "" },
    { label: "Installation Method", value: s.installation ?? "" },
    { label: "Room Suitability", value: s.roomSuitability ?? s.installation ?? "" },
    { label: "Coverage", value: s.coverage ?? "" },
    { label: "Acoustic Rating", value: s.acoustic ?? "" },
    { label: "Brand", value: "Woden" },
    { label: "Collection", value: product.collection },
    { label: "Category", value: product.category },
  ].filter((spec) => spec.value.trim().length > 0);
}

function buildFeatures(product: WodenSource) {
  const s = product.specs;
  const features = [
    `${s.waterproof === "Yes" ? "100% waterproof " : ""}${String(s.material ?? "SPC vinyl")} plank in colour ${String(s.colour ?? product.sku)}`,
  ];
  if (s.width && s.length) features.push(`${s.width} x ${s.length} planks`);
  if (s.thickness) {
    const parts = [
      s.core ? `${s.core} core` : "",
      s.underpad ? `${s.underpad} underpad` : "",
    ].filter(Boolean);
    features.push(
      parts.length
        ? `${s.thickness} construction with ${parts.join(" and ")}`
        : `${s.thickness} construction`,
    );
  }
  if (s.wearLayer) features.push(`${s.wearLayer} wear layer for lasting durability`);
  if (s.finish) features.push(`${s.finish} wood-look finish`);
  if (s.joiningMethod) features.push(`Easy ${s.joiningMethod.toLowerCase()} floating installation`);
  if (s.acoustic) features.push(`${s.acoustic} acoustic rating`);
  if (s.roomSuitability) features.push(`Suitable for ${s.roomSuitability.toLowerCase()}`);
  if (s.underpad) features.push(`Comfort and sound insulation from the attached ${s.underpad} pad`);
  if (!s.roomSuitability && s.installation) features.push(`Suitable for ${s.installation.toLowerCase()} installations`);
  features.push("Ideal for homes, condos and light commercial spaces");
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
  console.log(`Seeding ${products.length} Woden vinyl products...`);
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
