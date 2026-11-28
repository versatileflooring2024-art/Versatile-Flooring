import fs from "node:fs/promises";
import path from "node:path";

const BASE = "https://oakelcity.com";
const COLLECTION_URL = `${BASE}/collections/engineered-hardwood`;
const IMAGE_DIR = path.resolve(process.cwd(), "public/images/products/oakel-city-engineered");
const OUTPUT = path.resolve(process.cwd(), "scripts/oakel-city-engineered.json");
const HEADERS = {
  "user-agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  "accept-language": "en-US,en;q=0.9",
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(url, asJson = false) {
  let lastError;
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const response = await fetch(url, { headers: HEADERS });
      if (!response.ok) throw new Error(`${response.status} ${response.statusText} ${url}`);
      return asJson ? await response.json() : Buffer.from(await response.arrayBuffer());
    } catch (error) {
      lastError = error;
      if (attempt < 5) await sleep(attempt * 700);
    }
  }
  throw lastError;
}

function normalizeUrl(value) {
  if (!value) return "";
  if (value.startsWith("//")) return `https:${value}`;
  if (value.startsWith("/")) return `${BASE}${value}`;
  return value;
}

function imageUrl(value) {
  const url = new URL(normalizeUrl(value));
  url.searchParams.set("width", "1200");
  return url.toString();
}

function colourFromName(name) {
  return name.replace(/\s*7-1\/2\s*[″"]\s*$/i, "").trim();
}

function mappedSpecs(name, sku, colour) {
  return [
    { label: "Brand", value: "Oakel City" },
    { label: "Product", value: name },
    { label: "Product Code", value: sku },
    { label: "Product Type", value: "Engineered hardwood" },
    { label: "Collection", value: 'Oakel City 7-1/2"' },
    { label: "Category", value: "Engineered Wood" },
    { label: "Construction", value: "3-ply" },
    { label: "Species", value: "European White Oak" },
    { label: "Colour", value: colour },
    { label: "Thickness", value: "14mm" },
    { label: "Wear Layer", value: "3 mm" },
    { label: "Width", value: "7.5 inches (190 mm)" },
    { label: "Length", value: "Random: 650–1900 mm (approx. 2–6.23 ft)" },
    { label: "Planks per Pack", value: "8" },
    { label: "Pack Coverage", value: "31.09 sq. ft." },
    { label: "Surface", value: "Light brushed / varies by colour" },
    { label: "Finish", value: "UV lacquered" },
    { label: "Edge Detail", value: "4-sided micro-bevel" },
    { label: "Joining Method", value: "Tongue & Groove" },
    { label: "Warranty", value: "25 years (some colours/collections may differ)" },
  ];
}

async function main() {
  const html = await fetchWithRetry(COLLECTION_URL);
  const rows = [
    ...html.toString("utf8").matchAll(/href="(\/products\/[^"]+)"\s+aria-label="([^"]+)"/g),
  ].map((match) => ({ handle: match[1].replace("/products/", ""), title: match[2] }));
  const start = rows.findIndex((row) => row.title.startsWith("Naked Oak 7-1/2"));
  const end = rows.findIndex((row) => row.title.startsWith("Erin Oak 7-1/2"));
  if (start === -1 || end === -1 || end < start)
    throw new Error("Could not find product range in collection");

  const selected = rows.slice(start, end + 1);
  console.log(
    `Found ${selected.length} products from ${selected[0].title} to ${selected[selected.length - 1].title}`,
  );

  await fs.rm(IMAGE_DIR, { recursive: true, force: true });
  await fs.mkdir(IMAGE_DIR, { recursive: true });

  const baseSlugs = selected.map((row) => `oakel-city-${row.handle}`);
  const products = [];

  for (const [index, row] of selected.entries()) {
    const product = await fetchWithRetry(`${BASE}/products/${row.handle}.js`, true);
    const slug = baseSlugs[index];
    const sku = String(product.variants?.[0]?.sku || row.handle).trim();
    const colour = colourFromName(row.title);
    const description = `${row.title} engineered hardwood with European White Oak, 14mm total thickness and a 3 mm real wood veneer.`;
    const longDescription = [
      description,
      "3-ply construction with a 7.5 inch (190 mm) plank width and random plank lengths from 650–1900 mm (approx. 2–6.23 ft).",
      "Light brushed surface that varies by colour, UV lacquered finish, 4-sided micro-bevel edges and Tongue & Groove joining system.",
      "8 planks per box with 31.09 sq. ft. coverage per box. 25-year structural warranty; some colours/collections may differ.",
      "Wood colour and natural character vary between planks. Product images are for general reference only.",
    ].join("\n\n");

    const images = [];
    const remoteImages = [...new Set((product.images ?? []).map(normalizeUrl))];
    for (const [imageIndex, remote] of remoteImages.entries()) {
      const url = new URL(remote);
      const ext = path.extname(url.pathname).toLowerCase() || ".jpg";
      const filename = `${slug}-${imageIndex + 1}${ext}`;
      try {
        const buffer = await fetchWithRetry(imageUrl(remote));
        await fs.writeFile(path.join(IMAGE_DIR, filename), buffer);
        images.push(`/images/products/oakel-city-engineered/${filename}`);
      } catch (error) {
        console.warn(`  image failed for ${slug}-${imageIndex + 1}: ${error.message}`);
      }
      await sleep(150);
    }

    products.push({
      slug,
      name: row.title,
      collection: "Oakel City",
      category: "Engineered Wood",
      price: 0,
      was: null,
      badge: null,
      description,
      longDescription,
      images,
      specs: mappedSpecs(row.title, sku, colour),
      features: [
        "European White Oak",
        "14mm total thickness",
        "3 mm real wood veneer",
        "3-ply construction",
        "Tongue & Groove joining system",
        "25-year structural warranty",
      ],
      relatedSlugs: baseSlugs.filter((candidate) => candidate !== slug),
    });

    console.log(`  ${index + 1}/${selected.length} ${slug} (${images.length} images)`);
    await sleep(200);
  }

  await fs.writeFile(OUTPUT, `${JSON.stringify(products, null, 2)}\n`, "utf8");
  console.log(`Wrote ${OUTPUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
