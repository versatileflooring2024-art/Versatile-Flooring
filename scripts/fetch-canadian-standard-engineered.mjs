import fs from "node:fs/promises";
import path from "node:path";

const BASE_URL = "https://bbsflooring.ca";
const OUTPUT = path.resolve(process.cwd(), "scripts/canadian-standard-engineered.json");
const IMAGE_DIR = path.resolve(process.cwd(), "public/images/products/canadian-standard");

const SEEDS = [
  "/products/pure-lucid-canadian-standard-engineered-american-oak-hardwood-flooring",
  "/products/subtle-white-origins-canadian-standard-engineered-white-oak-hardwood-flooring",
  "/products/crafted-timber-brand-surfaces-canadian-standard-engineered-hickory-hardwood-flooring",
  "/products/austen-novella-canadian-standard-engineered-american-oak-hardwood-flooring",
];

const NAMED_ENTITIES = {
  amp: "&",
  apos: "'",
  gt: ">",
  hellip: "...",
  ldquo: '"',
  lsquo: "'",
  lt: "<",
  nbsp: " ",
  ndash: "-",
  mdash: "-",
  quot: '"',
  rdquo: '"',
  rsquo: "'",
  times: "x",
};

function decodeEntities(value) {
  return String(value ?? "").replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] === "#") {
      const number =
        entity[1].toLowerCase() === "x"
          ? Number.parseInt(entity.slice(2), 16)
          : Number.parseInt(entity.slice(1), 10);
      return Number.isFinite(number) ? String.fromCodePoint(number) : match;
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

function normalizeText(value) {
  return decodeEntities(String(value ?? ""))
    .replace(/\u00a0/g, " ")
    .replace(/[\u200b-\u200d\ufeff]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(value) {
  return normalizeText(
    String(value ?? "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|h[1-6]|li|tr|td)>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  );
}

function htmlToParagraphs(value) {
  return stripTags(value)
    .replace(/\s+([.,;:!?])/g, "$1")
    .split(/\n+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 1)
    .join("\n\n");
}

function normalizeUrl(value) {
  return new URL(value, BASE_URL).href.split("#")[0];
}

function slugFromUrl(value) {
  const pathname = new URL(value).pathname;
  return pathname.replace(/^\/products\//, "").replace(/\/$/, "");
}

function familyFromSlug(slug) {
  if (slug.includes("-lucid-")) return "Lucid";
  if (slug.includes("-origins-")) return "Origins";
  if (slug.includes("-brand-surfaces-")) return "Brand Surfaces";
  if (slug.includes("-novella-")) return "Novella";
  return "Canadian Standard";
}

function parseJsonLdProduct(html) {
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    try {
      const data = JSON.parse(match[1]);
      if (data?.["@type"] === "Product") return data;
    } catch {
      continue;
    }
  }
  return null;
}

function parseSpecRows(html) {
  const specs = new Map();
  const start = html.indexOf(">Specifications<");
  if (start < 0) return specs;
  const end = html.indexOf("</section>", start);
  const section = html.slice(start, end > start ? end : start + 12000);
  const rows = section.matchAll(/<div class="flex justify-between items-center px-4 py-3 text-sm[^"]*">([\s\S]*?)<\/div>/gi);
  for (const row of rows) {
    const labelMatch = row[1].match(/<span class="text-slate-600">([\s\S]*?)<\/span>/i);
    if (!labelMatch) continue;
    const label = stripTags(labelMatch[1]);
    const valueHtml = row[1].slice(labelMatch.index + labelMatch[0].length);
    const value = stripTags(valueHtml).replace(/—\s*see all\s*→/i, "").trim();
    if (label && value) specs.set(label, value);
  }
  return specs;
}

function parseAbout(html) {
  const specs = new Map();
  const start = html.indexOf("About This Product");
  if (start < 0) return { specs, paragraphs: [] };
  const end = html.indexOf(">Specifications<", start);
  const section = html.slice(start, end > start ? end : start + 14000);
  const items = section.matchAll(/<li><b>([\s\S]*?):<\/b>\s*([\s\S]*?)<\/li>/gi);
  for (const item of items) {
    const label = stripTags(item[1]);
    const value = stripTags(item[2]);
    if (label && value) specs.set(label, value);
  }
  const paragraphs = [...section.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((match) => htmlToParagraphs(match[1]))
    .filter(Boolean);
  return { specs, paragraphs };
}

function normalizeAvailability(value) {
  const text = normalizeText(value);
  if (/OutOfStock/i.test(text)) return "Out of Stock";
  if (/InStock/i.test(text)) return "In Stock";
  if (/PreOrder/i.test(text)) return "Pre-Order";
  return text.replace("https://schema.org/", "") || "In Stock";
}

function extractSiblingUrls(html) {
  const urls = new Set();
  const re = /href="(\/products\/[^"#]+canadian-standard[^"#]*)"/gi;
  let m;
  while ((m = re.exec(html))) urls.add(normalizeUrl(m[1]));
  return [...urls];
}

function buildDescription({ colour, species, family, thickness, dimensions, finish, grade, installation, warranty }) {
  const sentences = [
    `${colour} is a ${species} engineered hardwood floor from Canadian Standard's ${family} collection.`,
  ];
  if (thickness && dimensions) sentences.push(`It is ${thickness} thick with dimensions ${dimensions}.`);
  else if (dimensions) sentences.push(`Dimensions: ${dimensions}.`);
  else if (thickness) sentences.push(`It is ${thickness} thick.`);
  if (finish) sentences.push(`Finish: ${finish}.`);
  if (grade) sentences.push(`Grade: ${grade}.`);
  if (installation) sentences.push(`Installation: ${installation}.`);
  if (warranty) sentences.push(`Warranty: ${warranty}.`);
  const description = sentences.join(" ").replace(/\s+([.,])/g, "$1");
  return description.length > 480 ? `${description.slice(0, 477).trimEnd()}...` : description;
}

function buildFeatures({ colour, species, construction, thickness, dimensions, finish, grade, janka, packCoverage, installation, warranty, availability, price }) {
  return [
    `${colour} ${species} engineered hardwood from Canadian Standard`,
    construction ? `${construction} construction` : "",
    thickness ? `${thickness} thick` : "",
    dimensions ? `Dimensions: ${dimensions}` : "",
    finish ? `${finish} finish` : "",
    grade ? `${grade} grade` : "",
    janka ? `Janka hardness: ${janka}` : "",
    packCoverage ? `${packCoverage}` : "",
    installation ? `${installation}` : "",
    warranty ? `${warranty}` : "",
    availability ? `${availability}` : "",
    price > 0 ? `C$${price.toFixed(2)} per sq.ft` : "Price available on request",
  ].filter(Boolean);
}

async function fetchHtml(url) {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122 Safari/537.36",
        },
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status} ${response.statusText}`);
      return await response.text();
    } catch (error) {
      lastError = error;
      if (attempt < 4) await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
    }
  }
  throw lastError;
}

async function fetchBinary(url) {
  const response = await fetch(url, {
    headers: { "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122 Safari/537.36" },
  });
  if (!response.ok) throw new Error(`Image request failed: ${response.status} ${url}`);
  return Buffer.from(await response.arrayBuffer());
}

async function mapLimit(items, limit, mapper) {
  const results = new Array(items.length);
  let nextIndex = 0;
  async function worker() {
    while (true) {
      const index = nextIndex++;
      if (index >= items.length) return;
      results[index] = await mapper(items[index], index);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}

async function main() {
  await fs.mkdir(IMAGE_DIR, { recursive: true });
  console.log("Discovering Canadian Standard engineered hardwood products...");
  const discovered = new Set(SEEDS.map(normalizeUrl));

  for (const seedPath of SEEDS) {
    const html = await fetchHtml(normalizeUrl(seedPath));
    for (const url of extractSiblingUrls(html)) discovered.add(url);
    const product = parseJsonLdProduct(html);
    for (const url of (product?.isSimilarTo ?? []).map((x) => normalizeUrl(x.url || x)).filter(Boolean)) discovered.add(url);
  }

  const urls = [...discovered].sort();
  console.log(`Found ${urls.length} unique products.`);

  let completed = 0;
  const products = await mapLimit(urls, 4, async (url) => {
    const html = await fetchHtml(url);
    const product = parseJsonLdProduct(html);
    if (!product) throw new Error(`No Product JSON-LD found for ${url}`);
    const table = parseSpecRows(html);
    const about = parseAbout(html);
    const slug = slugFromUrl(url);
    const family = familyFromSlug(slug);
    const collection = `Canadian Standard - ${family}`;

    const colour = normalizeText(table.get("Colour") || about.specs.get("Colour") || product.color || "");
    const species = normalizeText(table.get("Species") || about.specs.get("Species") || "");
    const dimensions = normalizeText(table.get("Dimensions") || about.specs.get("Dimensions") || "");
    const thickness = normalizeText(table.get("Thickness") || about.specs.get("Thickness") || "");
    const width = normalizeText(dimensions.split(/\s*x\s*/i)[0] || "");
    const finish = normalizeText(table.get("Finish") || about.specs.get("Finish") || "");
    const grade = normalizeText(table.get("Grade") || about.specs.get("Grade") || "");
    const wearLayer = normalizeText(table.get("Wear Layer") || about.specs.get("Wear Layer") || "");
    const brand = normalizeText(product.brand?.name || table.get("Brand") || "Canadian Standard");
    const construction = normalizeText(about.specs.get("Construction") || "Engineered Hardwood");
    const janka = normalizeText(about.specs.get("Janka Hardness Rating") || "");
    const installation = normalizeText(about.specs.get("Installation") || "");
    const warranty = normalizeText(about.specs.get("Warranty") || "");
    const coverage = normalizeText(about.specs.get("Coverage") || table.get("Sqft/Box") || "");
    const packCoverage = coverage ? (/sq\.?\s*ft|sqft/i.test(coverage) ? coverage : `${coverage} sq.ft per box`) : "";
    const offer = Array.isArray(product.offers) ? product.offers[0] : product.offers;
    const availability = normalizeAvailability(offer?.availability);
    const image = Array.isArray(product.image) ? product.image[0] : product.image;

    const currentPriceText = html.match(/C\$([0-9.]+)\s*\/?\s*sq\.?ft/i)?.[1];
    const wasPriceText = html.match(/C\$([0-9.]+)\s*C\$([0-9.]+)\s*\/?\s*sq\.?ft/i);
    let price = Number(offer?.price ?? 0);
    let was = null;
    if (wasPriceText) {
      const a = Number(wasPriceText[1]);
      const b = Number(wasPriceText[2]);
      price = Math.min(a, b);
      was = Math.max(a, b);
    } else if (currentPriceText) {
      price = Number(currentPriceText);
    }
    if (!(price > 0)) price = Number(offer?.price ?? 0);

    const name = normalizeText(product.name);
    const sku = normalizeText(product.sku || slug.toUpperCase());
    const longDescription = about.paragraphs.join("\n\n");

    let localImage = "";
    if (image) {
      try {
        const imgUrl = normalizeUrl(image);
        const ext = path.extname(new URL(imgUrl).pathname) || ".webp";
        const filename = `${slug}${ext}`;
        const buf = await fetchBinary(imgUrl);
        await fs.writeFile(path.join(IMAGE_DIR, filename), buf);
        localImage = `/images/products/canadian-standard/${filename}`;
      } catch (e) {
        console.warn(`  image failed for ${slug}: ${e.message}`);
      }
    }

    const badge = availability === "Out of Stock" ? "Sold Out" : was ? "Sale" : null;

    const specRows = [
      ["Width", width],
      ["Dimensions", dimensions],
      ["Thickness", thickness],
      ["Wear Layer", wearLayer],
      ["Pack Coverage", packCoverage],
      ["Product", name],
      ["Product Code", sku],
      ["Product Type", "Engineered Hardwood"],
      ["Brand", brand],
      ["Collection", collection],
      ["Construction", construction],
      ["Species", species],
      ["Grade", grade],
      ["Colour", colour],
      ["Finish", finish],
      ["Janka Hardness", janka],
      ["Installation Method", installation],
      ["Warranty", warranty],
      ["Availability", availability],
      ["Sold By", "Square foot"],
      ["Category", "Engineered Wood"],
    ];

    const mapped = new Set(["species", "colour", "dimensions", "thickness", "finish", "grade", "wear layer", "sqft/box", "brand", "category"]);
    const present = new Set(specRows.map(([l]) => l.toLowerCase()));
    for (const [label, value] of table) {
      if (!mapped.has(label.toLowerCase()) && !present.has(label.toLowerCase())) {
        specRows.push([label, value]);
        present.add(label.toLowerCase());
      }
    }
    const orderedSpecs = specRows.filter(([, v]) => String(v ?? "").trim()).map(([label, value]) => ({ label, value: String(value).trim() }));

    completed++;
    if (completed % 5 === 0 || completed === urls.length) console.log(`  Parsed ${completed} / ${urls.length}`);

    return {
      slug,
      name,
      sourceUrl: url,
      family,
      collection,
      category: "Engineered Wood",
      brand,
      colour,
      species,
      price,
      was,
      badge,
      description: buildDescription({ colour, species, family, thickness, dimensions, finish, grade, installation, warranty }),
      longDescription,
      images: localImage ? [localImage] : [],
      specs: orderedSpecs,
      features: buildFeatures({ colour, species, construction, thickness, dimensions, finish, grade, janka, packCoverage, installation, warranty, availability, price }),
      relatedSlugs: [],
    };
  });

  const byFamily = new Map();
  for (const product of products) {
    const list = byFamily.get(product.collection) ?? [];
    list.push(product);
    byFamily.set(product.collection, list);
  }
  for (const list of byFamily.values()) {
    list.forEach((product, index) => {
      const others = [...list.slice(index + 1), ...list.slice(0, index)].filter((item) => item.slug !== product.slug);
      product.relatedSlugs = others.slice(0, Math.min(3, others.length)).map((item) => item.slug);
    });
  }

  await fs.writeFile(OUTPUT, JSON.stringify(products, null, 2));
  console.log(`Wrote ${products.length} products to ${OUTPUT}`);
  for (const [collection, list] of byFamily) console.log(`  ${collection}: ${list.length}`);
  console.log(`Missing images: ${products.filter((p) => p.images.length === 0).length}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
