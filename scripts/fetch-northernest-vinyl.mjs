import fs from "node:fs/promises";
import path from "node:path";

const BASE_URL = "https://northernestflooring.ca";
const API_URL = `${BASE_URL}/wp-json/wp/v2`;
const OUTPUT = path.resolve(process.cwd(), "scripts/northernest-vinyl.json");

const CATEGORY_ID = 49;
const COLLECTION_IDS = {
  50: "Northernest - 300 Series",
  76: "Northernest - Antique 9mm",
};

const COLLECTION_DESCRIPTIONS = {
  "Northernest - 300 Series":
    "The Northernest Vinyl 300 Series offers a stylish, durable flooring solution designed for modern living. With a rigid core construction, embossed-in-register finish, and painted beveled edges, it delivers the natural look of wood while providing the everyday performance of waterproof vinyl. Its drop-lock installation system, sound-reducing underpad, and compatibility for above- or below-grade spaces make it a practical and attractive choice for both residential and light commercial interiors.",
  "Northernest - Antique 9mm":
    "The Northernest Vinyl Antique Series blends timeless character with modern durability, offering a warm, natural wood-look finish for refined interior spaces. Built with a rigid core, enhanced wear layer, and embossed-in-register texture, it delivers dependable performance in busy residential and light commercial settings. With its waterproof construction, attached underpad, and easy drop-lock installation, Antique Series is a practical choice for creating elegant, comfortable spaces with lasting appeal.",
};

const SHARED_SPECS = [
  ["Brand", "Northernest"],
  ["Category", "Luxury Vinyl (LVT)"],
  ["Structure", "Rigid Core Vinyl with 1.5 mm IXPE"],
  ["Thickness", "9 mm / 3/8 in"],
  ["Length", "1524 mm / 60 in"],
  ["Width", "183 mm / 7.25 in"],
  ["Underpad", "1.5 mm IXPE"],
  ["Impact Sound Reduction (IC)", "78"],
  ["Sound Transmission Class (STC)", "73"],
  ["Carton Size", "17.84 sq.ft/box"],
  ["Carton Weight", "35.42 lbs"],
  ["Lock System", "5G Drop Lock"],
  ["Wear Layer", "0.56 mm / 22 mil"],
  ["Edge Detail", "Painted, 4-Sided Bevelled"],
  ["Finish", "Embossed in Register (EIR)"],
  ["Rating", "AC5"],
  ["Gloss Level", "5-6%"],
  ["Installation", "Float (No Nails)"],
  ["Suitable Location", "On, Above or Below Grade"],
  ["Radiant Heat", "Suitable for use with hydronic systems only"],
  ["Extreme Temperature Performance", "55°F to 95°F / 12°C to 35°C"],
  ["Certification", "FloorScore Certified"],
  ["Warranty", "35 Year Residential Ltd. / 10 Year Commercial Ltd."],
  ["Waterproof", "100% Waterproof"],
  ["Residential Warranty", "Lifetime Residential Ltd."],
  ["Commercial Warranty", "10 Year Commercial Ltd."],
];

const FEATURES = [
  "100% Waterproof",
  "5G Drop Lock system",
  "Rigid core vinyl with 1.5 mm IXPE underpad",
  "AC5 rated wear layer",
  "Embossed-in-Register (EIR) finish",
  "FloorScore certified",
  "Suitable for on, above or below grade",
  "Hydronic radiant heat compatible",
  "35 year residential / 10 year commercial warranty",
];

function decodeEntities(value) {
  return String(value ?? "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8211;/g, "-")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&hellip;/g, "...");
}

function stripHtml(value) {
  return decodeEntities(
    String(value ?? "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|h[1-6]|li)>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\u00a0/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function collectionFor(product) {
  for (const id of product.product_cat ?? []) {
    if (COLLECTION_IDS[id]) return COLLECTION_IDS[id];
  }
  return "Northernest - 300 Series";
}

async function getJson(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`);
  }
  return response.json();
}

async function getImages(productId, featuredId) {
  const media = await getJson(`${API_URL}/media?parent=${productId}&per_page=100`);
  const images = media
    .filter((item) => item.media_type === "image" && item.source_url)
    .sort((a, b) => {
      if (a.id === featuredId) return -1;
      if (b.id === featuredId) return 1;
      return a.id - b.id;
    })
    .map((item) => item.source_url);
  return [...new Set(images)];
}

async function main() {
  const products = await getJson(
    `${API_URL}/product?per_page=100&product_cat=${CATEGORY_ID}&orderby=date&order=desc`,
  );

  const records = [];
  for (const product of products) {
    const collection = collectionFor(product);
    const description = stripHtml(product.content?.rendered || product.excerpt?.rendered);
    const specs = SHARED_SPECS.map(([label, value]) => ({ label, value }));
    specs.push({ label: "Collection", value: collection });
    specs.push({ label: "Source", value: product.link });
    const images = await getImages(product.id, product.featured_media);

    records.push({
      slug: `northernest-vinyl-${product.slug}`,
      name: decodeEntities(product.title?.rendered || product.slug),
      sourceUrl: product.link,
      collection,
      category: "Luxury Vinyl (LVT)",
      price: 0,
      badge: "New",
      description,
      longDescription: `${description}\n\n${COLLECTION_DESCRIPTIONS[collection]}\n\nSpecifications:\n${specs
        .map(({ label, value }) => `- ${label}: ${value}`)
        .join("\n")}`,
      images,
      specs,
      features: FEATURES,
      relatedSlugs: [],
    });
  }

  for (const record of records) {
    record.relatedSlugs = records
      .filter((item) => item.slug !== record.slug && item.collection === record.collection)
      .slice(0, 3)
      .map((item) => item.slug);
  }

  await fs.writeFile(OUTPUT, JSON.stringify(records, null, 2));
  console.log(`Wrote ${records.length} Northernest vinyl products to ${OUTPUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
