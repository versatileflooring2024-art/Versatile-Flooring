import fs from "node:fs/promises";
import path from "node:path";

const COLLECTION_URL =
  "https://www.advancedflooring.net/collections/mont-royal-flooring/products.json?limit=250";
const OUTPUT = path.resolve(process.cwd(), "scripts/mont-royal-solid-wood.json");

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
      const number = entity[1].toLowerCase() === "x"
        ? Number.parseInt(entity.slice(2), 16)
        : Number.parseInt(entity.slice(1), 10);
      return Number.isFinite(number) ? String.fromCodePoint(number) : match;
    }
    return NAMED_ENTITIES[entity.toLowerCase()] ?? match;
  });
}

function normalizeText(value) {
  return decodeEntities(value)
    .replace(/\u00a0/g, " ")
    .replace(/[\u200b-\u200d\ufeff]/g, "")
    .replace(/[⁄∕]/g, "/")
    .replace(/[″”]/g, '"')
    .replace(/[′’]/g, "'")
    .replace(/\s+"/g, '"')
    .replace(/[×✕]/g, "x")
    .replace(/[–—]/g, "-")
    .replace(/(\d)\s+-\s*/g, "$1-")
    .replace(/(\d)mm\b/gi, "$1 mm")
    .replace(/¼/g, "1/4")
    .replace(/½/g, "1/2")
    .replace(/¾/g, "3/4")
    .replace(/⅓/g, "1/3")
    .replace(/⅔/g, "2/3")
    .replace(/⅛/g, "1/8")
    .replace(/⅜/g, "3/8")
    .replace(/⅝/g, "5/8")
    .replace(/⅞/g, "7/8")
    .replace(/·/g, ";")
    .replace(/[\u{1f000}-\u{1faff}\u{2600}-\u{27bf}\ufe0f]/gu, "")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(value) {
  return normalizeText(
    value
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/(p|div|h[1-6]|li|tr)>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  );
}

function htmlToParagraphs(value) {
  return stripTags(value)
    .split(/\n+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 1)
    .join("\n\n");
}

function normalizeSpecies(value) {
  const species = normalizeText(value).toLowerCase();
  const names = {
    "red oak": "Red Oak",
    "white oak": "White Oak",
    "yellow birch": "Yellow Birch",
    birch: "Birch",
    maple: "Maple",
    walnut: "Walnut",
    ash: "Ash",
    hickory: "Hickory",
  };
  return names[species] ?? normalizeText(value);
}

function normalizeCollection(value) {
  const collection = normalizeText(value);
  return collection.charAt(0).toUpperCase() + collection.slice(1);
}

function normalizeWidth(value) {
  return normalizeText(value)
    .split(/\s+\/\s+/)[0]
    .trim()
    .replace(/\s*"\s*$/, '"');
}

function normalizeThickness(value) {
  return normalizeText(value)
    .replace(/\s*x\s*/gi, " x ")
    .replace(/\s*\(\s*/g, " (")
    .replace(/\s*\)/g, ")")
    .replace(/(\d)mm\b/gi, "$1 mm");
}

function normalizeInstallation(value) {
  const text = normalizeText(value);
  if (/on,?\s*above,?\s*or\s*below/i.test(text)) return "Nailed down";
  return text;
}

function normalizeLevel(value) {
  const text = normalizeText(value);
  if (/^on,?\s*above,?\s*(or\s*)?below$/i.test(text)) {
    return "On, above or below grade";
  }
  return text;
}

function trimLeadingHeading(value) {
  const index = value.search(/[A-Z][a-z]/);
  return index > 0 ? value.slice(index) : value;
}

function extractSpecs(bodyHtml) {
  const specs = new Map();
  const rows = /<div style="display: flex;[^"]*">\s*<span[^>]*>([\s\S]*?)<\/span>\s*<span[^>]*>([\s\S]*?)<\/span>\s*<\/div>/gi;
  let match;
  while ((match = rows.exec(bodyHtml))) {
    const label = normalizeText(stripTags(match[1]));
    const value = normalizeText(stripTags(match[2]));
    if (!label || !value) continue;

    const normalizedLabel = (() => {
      switch (label.toLowerCase()) {
        case "brand name":
        case "brand":
          return "Brand";
        case "collection":
          return "Collection";
        case "construction":
          return "Construction";
        case "species":
          return "Species";
        case "grade":
          return "Grade";
        case "thickness":
          return "Thickness";
        case "edge details":
        case "edge detail":
          return "Edge Profile";
        case "installation":
          return "Installation Method";
        case "installation level":
          return "Room Suitability";
        case "packaging":
        case "coverage":
        case "coverage per box":
        case "coverage by width":
          return "Packaging";
        case "warranty":
          return "Warranty";
        case "availability":
          return "Availability";
        case "sold by":
          return "Sold By";
        case "colour":
        case "color":
          return "Colour";
        case "product":
          return "Product";
        default:
          return label;
      }
    })();

    let normalizedValue = value;
    if (normalizedLabel === "Species") normalizedValue = normalizeSpecies(value);
    if (normalizedLabel === "Collection") normalizedValue = normalizeCollection(value);
    if (normalizedLabel === "Thickness") normalizedValue = normalizeThickness(value);
    if (normalizedLabel === "Installation Method") normalizedValue = normalizeInstallation(value);
    if (normalizedLabel === "Room Suitability") normalizedValue = normalizeLevel(value);

    const existing = specs.get(normalizedLabel);
    if (!existing || normalizedValue.length > existing.length) {
      specs.set(normalizedLabel, normalizedValue);
    }
  }
  return specs;
}

function extractImages(product, bodyHtml) {
  const urls = new Set();
  for (const image of product.images ?? []) {
    if (image?.src) urls.add(normalizeText(image.src));
  }
  const imagePattern = /<img[^>]+src=["']([^"']+)["']/gi;
  let match;
  while ((match = imagePattern.exec(bodyHtml))) {
    const url = normalizeText(match[1]);
    if (/^https?:\/\//i.test(url)) urls.add(url);
  }
  return [...urls];
}

function firstSegment(title) {
  return normalizeText(title.split(" - ")[0]);
}

function buildName(color, species, collection) {
  const base = `${color} ${species} Solid Hardwood`;
  return base;
}

function joinList(items) {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function buildDescription(color, species, collection, specs) {
  const sentences = [
    `${color} is a solid ${species.toLowerCase()} floor from the Mont Royal ${collection} collection.`,
  ];

  const details = [];
  if (specs.get("Grade")) details.push(`${specs.get("Grade")} grade`);
  if (specs.get("Thickness")) details.push(`${specs.get("Thickness")} thick`);
  if (specs.get("Edge Profile")) details.push(`${specs.get("Edge Profile")} edges`);
  if (details.length) sentences.push(`It is ${joinList(details)}.`);

  if (specs.get("Installation Method")) {
    sentences.push(`Installation is ${specs.get("Installation Method").toLowerCase()}.`);
  }
  if (specs.get("Room Suitability")) {
    sentences.push(`Suitable for ${specs.get("Room Suitability").toLowerCase()}.`);
  }
  if (specs.get("Warranty")) {
    sentences.push(`Warranty: ${specs.get("Warranty")}.`);
  }

  const description = sentences.join(" ").replace(/\s+([.,])/g, "$1");
  return description.length > 420 ? `${description.slice(0, 417).trimEnd()}...` : description;
}

function buildFeatures(color, collection, specs, widths) {
  const features = [
    `${color} solid hardwood from the Mont Royal ${collection} collection`,
    specs.get("Species") ? `${specs.get("Species")} solid hardwood` : "Solid hardwood construction",
    specs.get("Thickness") ? `${specs.get("Thickness")} thickness` : "",
    specs.get("Edge Profile") ? `${specs.get("Edge Profile")}` : "",
    specs.get("Installation Method") ? `${specs.get("Installation Method")} installation` : "",
    specs.get("Room Suitability") ? `Suitable for ${specs.get("Room Suitability").toLowerCase()}` : "",
    specs.get("Warranty") ? `${specs.get("Warranty")}` : "",
    widths.length ? `Available widths: ${widths.join(", ")}` : "",
    specs.get("Packaging") ? `${specs.get("Packaging")}` : "",
    "Price available on request",
  ];
  return features.filter(Boolean);
}

async function main() {
  console.log("Fetching Mont Royal solid wood products...");
  const response = await fetch(COLLECTION_URL);
  if (!response.ok) throw new Error(`Request failed: ${response.status} ${response.statusText}`);
  const data = await response.json();
  const source = data.products ?? [];
  console.log(`Loaded ${source.length} products.`);

  const products = source.map((product) => {
    const bodyHtml = product.body_html ?? "";
    const specs = extractSpecs(bodyHtml);
    const widths = (product.variants ?? [])
      .map((variant) => normalizeWidth(variant.title ?? variant.option1 ?? ""))
      .filter(Boolean);
    const uniqueWidths = [...new Set(widths)];
    const color = specs.get("Product") || firstSegment(product.title);
    const collection = specs.get("Collection") || "Mont Royal";
    const species = specs.get("Species") || "Hardwood";
    const brand = specs.get("Brand") || "Mont Royal";

    const orderedSpecs = [
      ["Length", specs.get("Thickness")?.includes("RL") ? "Random Length (RL)" : "Random Length"],
      ["Width", uniqueWidths.join(", ")],
      ["Thickness", specs.get("Thickness") ?? ""],
      ["Packaging", specs.get("Packaging") ?? ""],
      ["Product", product.title],
      ["Product Type", normalizeText(product.product_type ?? "")],
      ["Brand", brand],
      ["Collection", `Mont Royal - ${collection}`],
      ["Construction", specs.get("Construction") ?? "Solid hardwood"],
      ["Species", species],
      ["Grade", specs.get("Grade") ?? ""],
      ["Edge Profile", specs.get("Edge Profile") ?? ""],
      ["Colour", specs.get("Colour") ?? color],
      ["Installation Method", specs.get("Installation Method") ?? ""],
      ["Room Suitability", specs.get("Room Suitability") ?? ""],
      ["Warranty", specs.get("Warranty") ?? ""],
      ["Availability", specs.get("Availability") ?? ""],
      ["Sold By", specs.get("Sold By") ?? ""],
      ["Category", "Solid Wood"],
    ]
      .filter(([, value]) => String(value ?? "").trim().length > 0)
      .map(([label, value]) => ({ label, value: String(value).trim() }));

    const images = extractImages(product, bodyHtml);
    const description = buildDescription(color, species, collection, specs);
    const longDescription = trimLeadingHeading(
      htmlToParagraphs(bodyHtml.split(/Tech Specs/i)[0] ?? bodyHtml),
    );

    return {
      slug: product.handle,
      name: buildName(color, species, collection),
      sourceTitle: normalizeText(product.title),
      collection: `Mont Royal - ${collection}`,
      collectionName: collection,
      category: "Solid Wood",
      brand,
      color,
      species,
      widths: uniqueWidths,
      price: Number(product.variants?.[0]?.price ?? 0),
      description,
      longDescription,
      images,
      specs: orderedSpecs,
      features: buildFeatures(color, collection, specs, uniqueWidths),
    };
  });

  const nameCounts = new Map();
  for (const product of products) {
    nameCounts.set(product.name, (nameCounts.get(product.name) ?? 0) + 1);
  }
  for (const product of products) {
    if ((nameCounts.get(product.name) ?? 0) > 1) {
      product.name = `${product.name} - ${product.collectionName}`;
    }
  }

  const byCollection = new Map();
  for (const product of products) {
    const list = byCollection.get(product.collection) ?? [];
    list.push(product);
    byCollection.set(product.collection, list);
  }
  for (const list of byCollection.values()) {
    list.forEach((product, index) => {
      product.relatedSlugs = [1, 2, 3].map(
        (offset) => list[(index + offset) % list.length].slug,
      );
    });
  }

  await fs.writeFile(OUTPUT, JSON.stringify(products, null, 2));
  console.log(`Wrote ${products.length} products to ${OUTPUT}`);
  console.log(`Collections: ${[...byCollection.keys()].join(", ")}`);
  console.log(
    `Missing images: ${products.filter((product) => product.images.length === 0).length}`,
  );
  console.log(
    `Missing specs: ${products.filter((product) => product.specs.length < 8).length}`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
