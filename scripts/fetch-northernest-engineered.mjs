import fs from "node:fs/promises";
import path from "node:path";

const BASE_URL = "https://bbsflooring.ca";
const OUTPUT = path.resolve(process.cwd(), "scripts/northernest-engineered.json");

const SEEDS = [
  "/products/hazelnut-6-white-oak-northernest-engineered-hardwood-flooring",
  "/products/athena-7-1-2-european-oak-northernest-engineered-hardwood-flooring",
  "/products/grey-timber-1-2-oak-click-system-northernest-engineered-hardwood-flooring",
  "/products/african-hickory-6-1-2-hickory-northernest-engineered-hardwood-flooring",
  "/products/charcoal-1-2-maple-click-system-northernest-engineered-hardwood-flooring",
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
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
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

function familyFromTitle(title) {
  if (/European Oak/i.test(title)) return "European Oak";
  if (/White Oak/i.test(title)) return "White Oak";
  if (/Red Oak/i.test(title)) return "Red Oak";
  if (/Hickory/i.test(title)) return "Hickory";
  if (/Maple/i.test(title)) return "Maple Click System";
  if (/Oak \(Click System\)/i.test(title)) return "Oak Click System";
  if (/Oak/i.test(title)) return "Oak";
  return "Engineered Hardwood";
}

function parseJsonLdProduct(html) {
  for (const match of html.matchAll(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi,
  )) {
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
  const rows = section.matchAll(
    /<div class="flex justify-between items-center px-4 py-3 text-sm[^"]*">([\s\S]*?)<\/div>/gi,
  );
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

function getAdditionalProperty(product, name) {
  return (product.additionalProperty ?? []).find(
    (property) => normalizeText(property.name).toLowerCase() === name.toLowerCase(),
  )?.value;
}

function normalizeAvailability(value) {
  const text = normalizeText(value);
  if (/OutOfStock/i.test(text)) return "Out of Stock";
  if (/InStock/i.test(text)) return "In Stock";
  if (/PreOrder/i.test(text)) return "Pre-Order";
  return text.replace("https://schema.org/", "");
}

function buildDescription({
  colour,
  species,
  family,
  thickness,
  dimensions,
  finish,
  grade,
  installation,
  origin,
  warranty,
}) {
  const sentences = [
    `${colour} is a ${species} engineered hardwood floor from Northernest's ${family} collection.`,
  ];
  if (thickness && dimensions) {
    sentences.push(`It is ${thickness} thick with dimensions ${dimensions}.`);
  } else if (dimensions) {
    sentences.push(`Dimensions: ${dimensions}.`);
  } else if (thickness) {
    sentences.push(`It is ${thickness} thick.`);
  }
  if (finish) sentences.push(`Finish: ${finish}.`);
  if (grade) sentences.push(`Grade: ${grade}.`);
  if (installation) sentences.push(`Installation: ${installation}.`);
  if (origin) sentences.push(`Made in ${origin}.`);
  if (warranty) sentences.push(`Warranty: ${warranty}.`);

  const description = sentences.join(" ").replace(/\s+([.,])/g, "$1");
  return description.length > 480 ? `${description.slice(0, 477).trimEnd()}...` : description;
}

function buildFeatures({
  colour,
  species,
  construction,
  thickness,
  dimensions,
  finish,
  grade,
  janka,
  packCoverage,
  installation,
  origin,
  warranty,
  availability,
  price,
}) {
  const features = [
    `${colour} ${species} engineered hardwood from Northernest`,
    construction ? `${construction} construction` : "",
    thickness ? `${thickness} thick` : "",
    dimensions ? `Dimensions: ${dimensions}` : "",
    finish ? `${finish} finish` : "",
    grade ? `${grade} grade` : "",
    janka ? `Janka hardness: ${janka}` : "",
    packCoverage ? `${packCoverage}` : "",
    installation ? `${installation}` : "",
    origin ? `Made in ${origin}` : "",
    warranty ? `${warranty}` : "",
    availability ? `${availability}` : "",
    /Canada/i.test(origin) ? "Canadian-made" : "",
    price > 0 ? `C$${price.toFixed(2)} per sq.ft` : "Price available on request",
  ];
  return features.filter(Boolean);
}

async function fetchHtml(url) {
  let lastError;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const response = await fetch(url, {
        headers: {
          "user-agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122 Safari/537.36",
        },
      });
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status} ${response.statusText}`);
      }
      return await response.text();
    } catch (error) {
      lastError = error;
      if (attempt < 4) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
      }
    }
  }
  throw lastError;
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
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => worker()),
  );
  return results;
}

async function main() {
  console.log("Fetching Northernest engineered hardwood families...");
  const discovered = new Map();

  for (const seedPath of SEEDS) {
    const seedUrl = normalizeUrl(seedPath);
    const html = await fetchHtml(seedUrl);
    const product = parseJsonLdProduct(html);
    if (!product) throw new Error(`No Product JSON-LD found for ${seedUrl}`);
    const family = familyFromTitle(product.name);
    const urls = [seedUrl, ...(product.isSimilarTo ?? []).map((item) => item.url)];
    for (const url of urls.map(normalizeUrl)) {
      if (!discovered.has(url)) discovered.set(url, family);
    }
    console.log(`  ${family}: ${urls.length} colour options`);
  }

  const urls = [...discovered.keys()];
  console.log(`Loaded ${urls.length} unique engineered hardwood products.`);

  let completed = 0;
  const products = await mapLimit(urls, 5, async (url) => {
    const html = await fetchHtml(url);
    const product = parseJsonLdProduct(html);
    if (!product) throw new Error(`No Product JSON-LD found for ${url}`);
    const table = parseSpecRows(html);
    const about = parseAbout(html);
    const family = discovered.get(url) ?? familyFromTitle(product.name);
    const collection = `Northernest - ${family}`;

    const colour = normalizeText(
      table.get("Colour") ?? getAdditionalProperty(product, "Color") ?? product.color,
    );
    const species = normalizeText(
      table.get("Species") ?? getAdditionalProperty(product, "Species"),
    );
    const dimensions = normalizeText(table.get("Dimensions"));
    const thickness = normalizeText(table.get("Thickness"));
    const width =
      normalizeText(getAdditionalProperty(product, "Plank Width")) ||
      normalizeText(dimensions.split(/\s*x\s*/i)[0]);
    const finish = normalizeText(table.get("Finish"));
    const grade = normalizeText(
      table.get("Grade") ?? getAdditionalProperty(product, "Grade"),
    );
    const brand = normalizeText(product.brand?.name ?? table.get("Brand") ?? "Northernest");
    const construction = normalizeText(
      about.specs.get("Construction") ?? "Engineered Hardwood",
    );
    const janka = normalizeText(about.specs.get("Janka Hardness Rating"));
    const installation = normalizeText(about.specs.get("Installation"));
    const origin = normalizeText(about.specs.get("Made in"));
    const warranty = normalizeText(about.specs.get("Warranty"));
    const coverage = normalizeText(
      about.specs.get("Coverage") ?? table.get("Sqft/Box"),
    );
    const packCoverage = coverage
      ? /sq\.?\s*ft|sqft/i.test(coverage)
        ? coverage
        : `${coverage} sq.ft per box`
      : "";
    const offer = Array.isArray(product.offers) ? product.offers[0] : product.offers;
    const availability = normalizeAvailability(offer?.availability);
    const price = Number(offer?.price ?? 0);
    const image = Array.isArray(product.image) ? product.image[0] : product.image;
    const name = normalizeText(product.name);
    const sku = normalizeText(product.sku);
    const longDescription = about.paragraphs.join("\n\n");

    const specRows = [
      ["Width", width],
      ["Dimensions", dimensions],
      ["Thickness", thickness],
      ["Wear Layer", table.get("Wear Layer")],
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
      ["Country Of Origin", origin],
      ["Warranty", warranty],
      ["Availability", availability],
      ["Sold By", "Square foot"],
      ["Category", "Engineered Wood"],
    ];

    const mappedTableLabels = new Set([
      "species",
      "colour",
      "dimensions",
      "thickness",
      "finish",
      "grade",
      "wear layer",
      "sqft/box",
      "brand",
      "category",
    ]);
    const mappedAboutLabels = new Set([
      "construction",
      "janka hardness rating",
      "coverage",
      "installation",
      "made in",
      "warranty",
    ]);
    const presentLabels = new Set(specRows.map(([label]) => label.toLowerCase()));
    for (const [label, value] of table) {
      if (
        !mappedTableLabels.has(label.toLowerCase()) &&
        !presentLabels.has(label.toLowerCase())
      ) {
        specRows.push([label, value]);
        presentLabels.add(label.toLowerCase());
      }
    }
    for (const [label, value] of about.specs) {
      if (
        !mappedAboutLabels.has(label.toLowerCase()) &&
        !presentLabels.has(label.toLowerCase())
      ) {
        specRows.push([label, value]);
        presentLabels.add(label.toLowerCase());
      }
    }

    const orderedSpecs = specRows
      .filter(([, value]) => String(value ?? "").trim().length > 0)
      .map(([label, value]) => ({ label, value: String(value).trim() }));

    completed++;
    if (completed % 10 === 0 || completed === urls.length) {
      console.log(`  Parsed ${completed} / ${urls.length}`);
    }

    return {
      slug: slugFromUrl(url),
      name,
      sourceUrl: url,
      family,
      collection,
      category: "Engineered Wood",
      brand,
      colour,
      species,
      price,
      badge: availability === "Out of Stock" ? "Sold Out" : null,
      description: buildDescription({
        colour,
        species,
        family,
        thickness,
        dimensions,
        finish,
        grade,
        installation,
        origin,
        warranty,
      }),
      longDescription,
      images: image ? [normalizeUrl(image)] : [],
      specs: orderedSpecs,
      features: buildFeatures({
        colour,
        species,
        construction,
        thickness,
        dimensions,
        finish,
        grade,
        janka,
        packCoverage,
        installation,
        origin,
        warranty,
        availability,
        price,
      }),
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
      const others = [
        ...list.slice(index + 1),
        ...list.slice(0, index),
      ].filter((item) => item.slug !== product.slug);
      product.relatedSlugs = others.slice(0, Math.min(3, others.length)).map(
        (item) => item.slug,
      );
    });
  }

  await fs.writeFile(OUTPUT, JSON.stringify(products, null, 2));
  console.log(`Wrote ${products.length} products to ${OUTPUT}`);
  for (const [collection, list] of byFamily) {
    console.log(`  ${collection}: ${list.length}`);
  }
  console.log(`Missing images: ${products.filter((product) => product.images.length === 0).length}`);
  console.log(`Missing specs: ${products.filter((product) => product.specs.length < 10).length}`);
  console.log(`Price on request: ${products.filter((product) => product.price === 0).length}`);
  console.log(`Out of stock: ${products.filter((product) => product.badge === "Sold Out").length}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
