import fs from "node:fs/promises";
import path from "node:path";

const BASE = "https://homedesignflooringinc.ca";
const COLLECTION_URLS = [
  `${BASE}/caproduct-category/engineered-hardwood/weiss-6-inch-engineered-hardwood/?per_row=4&per_page=18&shop_view=grid`,
  `${BASE}/caproduct-category/engineered-hardwood/weiss-6-inch-engineered-hardwood/page/2/?per_row=4&per_page=18&shop_view=grid`,
];
const IMAGE_DIR = path.resolve(process.cwd(), "public/images/products/weiss-engineered");
const OUTPUT = path.resolve(process.cwd(), "scripts/weiss-engineered.json");
const HEADERS = {
  "user-agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  "accept-language": "en-US,en;q=0.9",
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchWithRetry(url) {
  let lastError;
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const response = await fetch(url, { headers: HEADERS });
      if (!response.ok) throw new Error(`${response.status} ${response.statusText} ${url}`);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) {
      lastError = error;
      if (attempt < 5) await sleep(attempt * 700);
    }
  }
  throw lastError;
}

function decode(value) {
  return String(value ?? "")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, decimal) => String.fromCodePoint(Number(decimal)))
    .replace(/&ldquo;/gi, "“")
    .replace(/&rdquo;/gi, "”")
    .replace(/&lsquo;/gi, "‘")
    .replace(/&rsquo;/gi, "’")
    .replace(/&ndash;/gi, "–")
    .replace(/&mdash;/gi, "—")
    .replace(/&deg;/gi, "°")
    .replace(/&times;/gi, "×")
    .replace(/&nbsp;/gi, " ")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function parseCollection(html) {
  const rows = [];
  const chunks = html
    .split(/<div class="wd-product [^>]*data-loop="\d+" data-id="\d+"[^>]*>/)
    .slice(1);
  for (const chunk of chunks) {
    const sourceUrl = chunk.match(
      /<a href="(https:\/\/homedesignflooringinc\.ca\/product\/[^"]+\/)" class="product-image-link"/,
    )?.[1];
    if (!sourceUrl) continue;
    const h3 = chunk.match(/<h3 class="wd-entities-title"><a[^>]*>([\s\S]*?)<\/a><\/h3>/)?.[1];
    const aria = chunk.match(/class="product-image-link"[^>]*aria-label="([^"]+)"/)?.[1];
    const sku = decode(chunk.match(/data-product_sku="([^"]+)"/)?.[1] ?? "");
    const images = [
      ...new Set(
        [
          ...chunk.matchAll(
            /data-src="(https:\/\/homedesignflooringinc\.ca\/wp-content\/uploads\/[^"]+?\.(?:jpg|jpeg|png|webp))"/g,
          ),
        ].map((match) => match[1]),
      ),
    ].slice(0, 2);
    rows.push({
      sourceUrl,
      sourceSlug: sourceUrl.split("/").filter(Boolean).pop(),
      name: decode(h3 ?? aria ?? ""),
      sku,
      images,
    });
  }
  return rows;
}

function parseSourceSpecs(html) {
  const section = html.match(/Product Specifications<\/h3><ul>([\s\S]*?)<\/ul>/i)?.[1] ?? "";
  const specs = {};
  for (const match of section.matchAll(/<li><strong>([^<]+):<\/strong>\s*([^<]+)<\/li>/gi)) {
    specs[decode(match[1])] = decode(match[2]);
  }
  return specs;
}

function fullSizeImageUrl(url) {
  return url.replace(/-\d+x\d+(?=\.[^./]+$)/, "");
}

function speciesFrom(name, sourceSpecs) {
  const source = sourceSpecs["Wood species"];
  if (source) return source;
  if (/hickory/i.test(name)) return "Hickory";
  if (/maple/i.test(name)) return "Maple";
  return "Oak";
}

function gradeFrom(name, sourceSpecs) {
  const grade = sourceSpecs.Grade ?? (/2\.0mm/i.test(name) ? "ABC+" : "ABCD");
  if (/^ABCD\b/i.test(grade)) return "ABCD – Character Grade";
  if (/^ABC\+/i.test(grade)) return "ABC+";
  return grade;
}

function veneerFrom(name, sourceSpecs) {
  return sourceSpecs["Veneer thickness"] ?? (/2\.0mm/i.test(name) ? "2.0mm" : "1.2mm");
}

function colourFrom(name, sourceSpecs) {
  if (sourceSpecs.Colour) return sourceSpecs.Colour;
  return name
    .split("–")[0]
    .replace(/^Weiss\s+/i, "")
    .trim();
}

function mappedSpecs(name, sku, sourceSpecs) {
  const species = speciesFrom(name, sourceSpecs);
  const veneer = veneerFrom(name, sourceSpecs);
  const colour = colourFrom(name, sourceSpecs);
  return [
    { label: "Brand", value: "Weiss Flooring" },
    { label: "Product", value: name },
    { label: "Product Code", value: sku },
    { label: "Product Type", value: "Engineered Hardwood" },
    {
      label: "Collection",
      value: sourceSpecs.Collection ?? "Weiss 6½″ Engineered Hardwood",
    },
    { label: "Category", value: "Engineered Wood" },
    { label: "Construction", value: "Multi-layer plywood core" },
    { label: "Species", value: species },
    { label: "Colour", value: colour },
    { label: "Thickness", value: "¾ inch (19mm)" },
    { label: "Wear Layer", value: `${veneer} real ${species.toLowerCase()} veneer` },
    { label: "Width", value: "6½ inches (165mm)" },
    { label: "Length", value: "Random length: 15.7″–71.65″" },
    { label: "Grade", value: gradeFrom(name, sourceSpecs) },
    { label: "Surface", value: "Light Wire Brushed" },
    { label: "Finish", value: "UV Lacquered" },
    { label: "Gloss Level", value: "5°–10°" },
    { label: "Edge Detail", value: "Micro-bevel" },
    { label: "Joining Method", value: "Tongue & Groove" },
    { label: "Edge Profile", value: "Tongue & Groove with micro-bevel" },
    {
      label: "Installation Method",
      value: "Nail-down, staple-down, glue-assist or full glue-down; floating with glued joints",
    },
    { label: "Installation Grade", value: "Above, on or below grade" },
    {
      label: "Radiant Heat",
      value: "Compatible with approved floating or full glue-down installation",
    },
    { label: "Pack Coverage", value: "26.49 sq. ft." },
    { label: "Pack Weight", value: "Approximately 62 lbs" },
    { label: "Certifications", value: "FloorScore Certified" },
    { label: "Residential Warranty", value: "30-year limited residential warranty" },
  ];
}

async function main() {
  const rows = [];
  for (const url of COLLECTION_URLS) {
    const html = await fetchWithRetry(url);
    rows.push(...parseCollection(html.toString("utf8")));
  }
  const unique = [...new Map(rows.map((row) => [row.sourceSlug, row])).values()];
  if (unique.length !== 21) throw new Error(`Expected 21 Weiss products, parsed ${unique.length}`);
  console.log(`Parsed ${unique.length} products`);

  await fs.rm(IMAGE_DIR, { recursive: true, force: true });
  await fs.mkdir(IMAGE_DIR, { recursive: true });

  const products = [];
  const slugs = unique.map((row) => row.sourceSlug);

  for (const [index, row] of unique.entries()) {
    const productHtml = await fetchWithRetry(row.sourceUrl);
    const sourceSpecs = parseSourceSpecs(productHtml.toString("utf8"));
    const slug = row.sourceSlug;
    const species = speciesFrom(row.name, sourceSpecs);
    const veneer = veneerFrom(row.name, sourceSpecs);
    const colour = colourFrom(row.name, sourceSpecs);
    const description = `${row.name.replace(/ – Engineered Hardwood[\s\S]*$/, "")} engineered hardwood by Weiss Flooring with a ${veneer} real ${species.toLowerCase()} wear layer and ¾ inch (19mm) total thickness.`;
    const longDescription = [
      description,
      "Multi-layer plywood construction with a 6½ inch (165mm) plank width and random lengths from 15.7 to 71.65 inches.",
      `${gradeFrom(row.name, sourceSpecs)} grade with a light wire-brushed surface, UV lacquered finish and 5°–10° gloss level.`,
      "Tongue & Groove joining with micro-bevel edges. Suitable for nail-down, staple-down, glue-assist, full glue-down or approved floating installation.",
      "FloorScore certified. 26.49 sq. ft. per box, approximately 62 lbs per box, with a 30-year limited residential warranty.",
      "Wood colour and natural character vary between planks; images are for general reference only.",
    ].join("\n\n");

    const images = [];
    for (const [imageIndex, remote] of row.images.entries()) {
      const url = fullSizeImageUrl(remote);
      const ext = path.extname(new URL(url).pathname).toLowerCase() || ".jpg";
      const filename = `${slug}-${imageIndex + 1}${ext}`;
      let buffer;
      try {
        buffer = await fetchWithRetry(url);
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
      images.push(`/images/products/weiss-engineered/${filename}`);
      await sleep(150);
    }

    products.push({
      slug,
      name: row.name,
      collection: "Weiss",
      category: "Engineered Wood",
      price: 0,
      was: null,
      badge: null,
      description,
      longDescription,
      images,
      specs: mappedSpecs(row.name, row.sku, sourceSpecs),
      features: [
        "Weiss Flooring",
        `${species} species`,
        "19mm (¾ inch) total thickness",
        `${veneer} real ${species.toLowerCase()} veneer`,
        "Multi-layer plywood core",
        "Light Wire Brushed",
        "UV Lacquered",
        "FloorScore Certified",
        "30-year limited residential warranty",
      ],
      relatedSlugs: slugs.filter((candidate) => candidate !== slug),
    });

    console.log(`  ${index + 1}/${unique.length} ${slug} (${images.length} images)`);
    await sleep(200);
  }

  await fs.writeFile(OUTPUT, `${JSON.stringify(products, null, 2)}\n`, "utf8");
  console.log(`Wrote ${OUTPUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
