import fs from "node:fs";
import path from "node:path";
import { db, schema } from "../lib/db/index";

const SQFT_PER_SQM = 10.7639;

type TileSource = {
  slug: string;
  name: string;
  sku: string;
  price: number;
  boxPrice: number | null;
  boxCoverage: number;
  unitType: string;
  specs: Record<string, string | number>;
  description: string;
  images: string[];
};

const tiles: TileSource[] = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), "scripts/tiles.json"), "utf8"),
);

function stripHtml(html: string): string {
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

function parseSize(specs: Record<string, string | number>) {
  const nominal = String(specs.nominal_size ?? "");
  const metric = String(specs.metric_size ?? "");

  const nParts = nominal.match(/(\d+(?:\.\d+)?)\s*"\s*x\s*(\d+(?:\.\d+)?)/i);
  const mParts = metric
    .replace(/cm/i, "")
    .split(/x/i)
    .map((part) => Number(part.trim()));

  const widthIn = nParts ? nParts[1] : "";
  const lengthIn = nParts ? nParts[2] : "";
  const widthCm = mParts[0];
  const lengthCm = mParts[1];

  const fmt = (inches: string, cm: number) => {
    const inch = inches ? `${inches} in.` : "";
    if (!Number.isFinite(cm)) return inch;
    return inch ? `${inch} (${cm} cm)` : `${cm} cm`;
  };

  return {
    width: fmt(widthIn, widthCm),
    length: fmt(lengthIn, lengthCm),
  };
}

function buildSpecs(t: TileSource) {
  const s = t.specs;
  const { width, length } = parseSize(s);
  const sqft = Number(s.sqft_per_box ?? t.boxCoverage);
  const pei = String(s.pei_abrasion_rating ?? "").trim();
  const absorb = String(s["water_absorption_(iso_10545-3)"] ?? "").trim();
  const frost = String(s["frost_resistance_(iso_10545-12)"] ?? "").trim();
  const pieces = String(s.pieces_per_box ?? "").trim();

  const specs = [
    { label: "Length", value: length },
    { label: "Width", value: width },
    { label: "Thickness", value: String(s.thickness ?? "") },
    { label: "Wear Layer", value: pei ? `PEI ${pei}` : "" },
    {
      label: "Pack Size",
      value: `${
        Number.isFinite(sqft) ? `${sqft} sq.ft/box` : `${t.boxCoverage} sq.ft/box`
      }${pieces ? ` (${pieces} pieces)` : ""}`,
    },
    { label: "Pack Weight", value: String(s.weight_per_box ?? "") },
    {
      label: "Pack Coverage",
      value: Number.isFinite(sqft) ? `${(sqft / SQFT_PER_SQM).toFixed(2)} m²` : "",
    },
    { label: "Product Code", value: t.sku },
    { label: "Water Absorption", value: absorb },
    { label: "Frost Resistance", value: frost },
    { label: "Finish", value: String(s.finish ?? "") },
    { label: "Surface", value: String(s.design_look ?? "") },
    { label: "Species", value: String(s.material ?? "") },
    { label: "Grade", value: pei ? `PEI ${pei}` : "" },
    { label: "Plank Style", value: String(s.shape ?? "") },
    { label: "Colour", value: String(s.colour ?? "") },
    { label: "Joining Method", value: "Grout" },
    { label: "Installation Method", value: "Thin-set adhesive" },
    { label: "Room Suitability", value: String(s.suitable_for ?? "") },
    { label: "Brand", value: String(s.brand ?? "1867 Floors") },
    { label: "Collection", value: String(s.collection ?? "") },
    { label: "Category", value: "Tile" },
    { label: "Material", value: String(s.material ?? "") },
    { label: "Size", value: String(s.nominal_size ?? "") },
    { label: "Country Of Origin", value: String(s.country_of_origin ?? "") },
    { label: "SQFT Per Box", value: Number.isFinite(sqft) ? String(sqft) : "" },
  ];

  return specs.filter((spec) => spec.value.trim().length > 0);
}

function buildFeatures(t: TileSource) {
  const s = t.specs;
  const features: string[] = [];
  const size = String(s.nominal_size ?? "");
  const material = String(s.material ?? "Tile");
  features.push(`${size} ${material.toLowerCase()} tile in the ${String(s.collection ?? "")} collection`);
  if (s.finish) features.push(`${String(s.finish)} finish with ${String(s.design_look ?? "tile").toLowerCase()} styling`);
  if (s.pei_abrasion_rating) {
    features.push(`PEI ${String(s.pei_abrasion_rating)} abrasion rating for ${String(s.suitable_for ?? "").toLowerCase()} use`);
  }
  if (s.sqft_per_box && s.pieces_per_box) {
    features.push(`${String(s.pieces_per_box)} pieces per box covering ${String(s.sqft_per_box)} sq ft`);
  }
  const absorb = String(s["water_absorption_(iso_10545-3)"] ?? "").trim();
  if (absorb) features.push(`Water absorption ${absorb}`);
  const frost = String(s["frost_resistance_(iso_10545-12)"] ?? "").trim();
  if (frost) features.push(`${frost === "Resistant" ? "Frost resistant" : frost}`);
  if (s.country_of_origin) features.push(`Made in ${String(s.country_of_origin)}`);
  return features;
}

const slugs = tiles.map((t) => t.slug);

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
  console.log(`Seeding ${tiles.length} tile products...`);
  let inserted = 0;

  for (let i = 0; i < tiles.length; i++) {
    const t = tiles[i];
    const relatedSlugs = [1, 2, 3].map((offset) => slugs[(i + offset) % slugs.length]);
    const description = stripHtml(t.description);
    const pricePerSqm = Number((t.price * SQFT_PER_SQM).toFixed(2));

    try {
      await db.insert(schema.products)
        .values({
          slug: t.slug,
          name: t.name,
          collection: String(t.specs.collection ?? "1867 Floors"),
          category: "Tile",
          price: pricePerSqm,
          was: null,
          images: JSON.stringify(t.images),
          badge: "Clearance",
          rating: 4.5,
          reviewCount: 0,
          description,
          longDescription: description,
          features: JSON.stringify(buildFeatures(t)),
          specs: JSON.stringify(buildSpecs(t)),
          variants: JSON.stringify([]),
          relatedSlugs: JSON.stringify(relatedSlugs),
        })
        .run();
      console.log(`  Inserted ${t.slug}`);
      inserted++;
    } catch (e) {
      if (isUniqueError(e)) {
        console.log(`  Skipped ${t.slug} (already exists)`);
      } else {
        throw e;
      }
    }
  }
  console.log(`Done! Inserted ${inserted} new products.`);
}

seed().catch(console.error);
