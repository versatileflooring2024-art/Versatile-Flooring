import fs from "node:fs/promises";
import path from "node:path";

const BASE = "https://oakelcity.com";
const COLLECTION_URL = `${BASE}/collections/engineered-hardwood`;
const IMAGE_DIR = path.resolve(process.cwd(), "public/images/products/oakel-city-6-inch");
const OUTPUT = path.resolve(process.cwd(), "scripts/oakel-city-6-inch.json");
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
  return name.replace(/\s*6\s*[″"]\s*$/i, "").trim();
}

function mappedSpecs(name, sku, colour) {
  return [
    { label: "Brand", value: "Oakel City" },
    { label: "Product", value: name },
    { label: "Product Code", value: sku },
    { label: "Product Type", value: "Engineered Hardwood" },
    { label: "Collection", value: 'Oakel City 6"' },
    { label: "Category", value: "Engineered Wood" },
    { label: "Construction", value: "Multi-ply plywood" },
    { label: "Species", value: "European White Oak" },
    { label: "Colour", value: colour },
    { label: "Thickness", value: "18mm (¾ inch)" },
    { label: "Wear Layer", value: "2mm genuine European White Oak" },
    { label: "Width", value: "6 inches (150mm)" },
    { label: "Length", value: "Random lengths, up to 74.8 inches (1900mm)" },
    { label: "Planks per Pack", value: "6" },
    { label: "Pack Coverage", value: "18.41 sq. ft." },
    { label: "Surface", value: "Light brushed / Wire Brushed" },
    { label: "Finish", value: "UV lacquered" },
    { label: "Edge Detail", value: "Micro-bevel" },
    { label: "Joining Method", value: "Tongue & Groove" },
    { label: "Installation Method", value: "Glue-down or floating" },
    { label: "Warranty", value: "25 years residential structural warranty" },
  ];
}

async function main() {
  const html = await fetchWithRetry(COLLECTION_URL);
  const rows = [
    ...html.toString("utf8").matchAll(/href="(\/products\/[^"]+)"\s+aria-label="([^"]+)"/g),
  ].map((match) => ({ handle: match[1].replace("/products/", ""), title: match[2] }));
  const start = rows.findIndex((row) => row.title.startsWith("Harrison 6"));
  const end = rows.findIndex((row) => row.title.startsWith("Snow Grey"));
  if (start === -1 || end === -1 || end < start)
    throw new Error("Could not find product range in collection");

  const selected = rows.slice(start, end + 1);
  console.log(
    `Found ${selected.length} products from ${selected[0].title} to ${selected[selected.length - 1].title}`,
  );

  await fs.rm(IMAGE_DIR, { recursive: true, force: true });
  await fs.mkdir(IMAGE_DIR, { recursive: true });

  const baseSlugs = selected.map((row) => `oakel-city-6-${row.handle}`);
  const products = [];

  for (const [index, row] of selected.entries()) {
    const product = await fetchWithRetry(`${BASE}/products/${row.handle}.js`, true);
    const slug = baseSlugs[index];
    const sku = String(product.variants?.[0]?.sku || row.handle).trim();
    const colour = colourFromName(row.title);
    const description = `${row.title} engineered hardwood with European White Oak, 18mm total thickness and a 2mm genuine European White Oak wear layer.`;
    const longDescription = [
      description,
      "Multi-ply plywood construction with a 6 inch (150 mm) plank width and random lengths up to 74.8 inches (1900 mm).",
      "Light brushed / wire-brushed surface texture, UV lacquered finish, micro-bevel edges and Tongue & Groove locking system.",
      "Suitable for glue-down or floating installation. 6 planks per box with 18.41 sq. ft. coverage per box.",
      "25-year residential structural warranty. Wood colour and natural character vary between planks; images are for general reference only.",
    ].join("\n\n");

    const images = [];
    const remoteImages = [...new Set((product.images ?? []).map(normalizeUrl))];
    for (const [imageIndex, remote] of remoteImages.entries()) {
      const url = new URL(remote);
      const ext = path.extname(url.pathname).toLowerCase() || ".jpg";
      const filename = `${slug}-${imageIndex + 1}${ext}`;
      let buffer;
      try {
        buffer = await fetchWithRetry(imageUrl(remote));
      } catch (firstError) {
        try {
          buffer = await fetchWithRetry(remote);
        } catch {
          console.warn(`  image failed for ${slug}-${imageIndex + 1}: ${firstError.message}`);
          await sleep(150);
          continue;
        }
      }
      await fs.writeFile(path.join(IMAGE_DIR, filename), buffer);
      images.push(`/images/products/oakel-city-6-inch/${filename}`);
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
        "18mm (¾ inch) total thickness",
        "2mm genuine European White Oak wear layer",
        "Multi-ply plywood construction",
        "Glue-down or floating installation",
        "25-year residential structural warranty",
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
