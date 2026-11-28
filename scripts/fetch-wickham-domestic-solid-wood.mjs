import fs from "node:fs/promises";
import path from "node:path";

const PRODUCT_URL =
  "https://rexwoodflooring.com/products/wickham-domestic-collection-red-oak-solid-hardwood";
const OUTPUT = path.resolve(process.cwd(), "scripts/wickham-domestic-solid-wood.json");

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
  return decodeEntities(value)
    .replace(/\u00a0/g, " ")
    .replace(/[\u200b-\u200d\ufeff]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function stripTags(value) {
  return normalizeText(
    value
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

function slugify(value) {
  return normalizeText(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function splitList(value) {
  return normalizeText(value)
    .split(/\s*,\s*/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function joinList(items) {
  if (items.length <= 1) return items[0] ?? "";
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

function extractSpecs(html) {
  const specs = new Map();
  const labelMap = {
    width: "Width",
    thickness: "Thickness",
    species: "Species",
    finish: "Finish",
    "surface texture": "Surface",
  };
  const rows = /<tr[^>]*>([\s\S]*?)<\/tr>/gi;
  let match;
  while ((match = rows.exec(html))) {
    const cells = [...match[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((cell) =>
      stripTags(cell[1]),
    );
    if (cells.length < 2) continue;
    const label = labelMap[cells[0].toLowerCase()];
    if (!label || !cells[1]) continue;
    specs.set(label, cells[1]);
  }
  return specs;
}

function variantImage(product, variant) {
  const image = (product.images ?? []).find((item) => item.id === variant.image_id);
  const src = image?.src ?? (product.images ?? [])[0]?.src;
  return src ? normalizeText(src).replace(/^\/\//, "https://") : null;
}

function buildName(color) {
  return `Wickham Domestic Red Oak Solid Hardwood - ${color}`;
}

function buildDescription(color, species, widths, thickness, finish, surface, installation, origin) {
  const sentences = [
    `${color} is a solid ${species.toLowerCase()} floor from the Wickham Domestic Collection.`,
  ];
  if (thickness) sentences.push(`It is ${thickness} thick.`);
  if (widths.length) sentences.push(`Available widths: ${widths.join(", ")}.`);
  if (finish) sentences.push(`Finish: ${finish}.`);
  if (surface) sentences.push(`Surface: ${surface}.`);
  if (installation) sentences.push(`Installation is ${installation.toLowerCase()}.`);
  if (origin) sentences.push(`Crafted in ${origin}.`);
  sentences.push("Price available on request.");

  const description = sentences.join(" ").replace(/\s+([.,])/g, "$1");
  return description.length > 420 ? `${description.slice(0, 417).trimEnd()}...` : description;
}

function buildFeatures(color, species, widths, thickness, finish, surface, installation, origin, rooms) {
  const features = [
    `${color} red oak solid hardwood from the Wickham Domestic Collection`,
    `Solid ${species.toLowerCase()} construction`,
    thickness ? `${thickness} thick` : "",
    widths.length ? `Available widths: ${joinList(widths)}` : "",
    finish ? `${finish} finish` : "",
    surface ? `${surface} surface` : "",
    installation ? `${installation} installation` : "",
    origin ? `Crafted in ${origin}` : "",
    rooms ? `Suitable for ${rooms.toLowerCase()}` : "",
    "Price available on request",
  ];
  return features.filter(Boolean);
}

async function main() {
  console.log("Fetching Wickham Domestic solid wood product...");
  const [jsonResponse, htmlResponse] = await Promise.all([
    fetch(`${PRODUCT_URL}.json`),
    fetch(PRODUCT_URL),
  ]);
  if (!jsonResponse.ok) {
    throw new Error(`Product JSON failed: ${jsonResponse.status} ${jsonResponse.statusText}`);
  }
  if (!htmlResponse.ok) {
    throw new Error(`Product page failed: ${htmlResponse.status} ${htmlResponse.statusText}`);
  }

  const { product } = await jsonResponse.json();
  const html = await htmlResponse.text();
  const specs = extractSpecs(html);
  const widths = splitList(specs.get("Width") ?? "");
  const thickness = normalizeText(specs.get("Thickness") ?? "").replace(
    /^(\d+\/\d+")$/,
    '$1 (19 mm)',
  );
  const species = normalizeText(specs.get("Species") ?? "Red Oak");
  const finish = normalizeText(specs.get("Finish") ?? "");
  const surface = normalizeText(specs.get("Surface") ?? "");
  const brand = normalizeText(product.vendor ?? "Wickham");
  const collectionName = "Domestic Collection";
  const collection = `Wickham - ${collectionName}`;
  const tags = String(product.tags ?? "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  const installationTag = tags.find((tag) => /installation$/i.test(tag));
  const installation = installationTag
    ? normalizeText(installationTag.replace(/\s*installation$/i, ""))
    : "Nail Down";
  const roomTags = tags.filter((tag) => /room floors$/i.test(tag));
  const rooms = roomTags.length
    ? joinList(
        roomTags.map((tag) =>
          `${normalizeText(tag.replace(/\s*floors$/i, "")).toLowerCase()}s`,
        ),
      )
    : "";
  const origin = /North America/i.test(product.body_html ?? "") ? "North America" : "";
  const longDescription = htmlToParagraphs(product.body_html ?? "");

  const products = (product.variants ?? []).map((variant, index) => {
    const color = normalizeText(variant.title || variant.option1 || `Color ${index + 1}`);
    const image = variantImage(product, variant);
    const title = `${normalizeText(product.title)} - ${color}`;
    const roomSuitability = rooms
      ? `${rooms.charAt(0).toUpperCase()}${rooms.slice(1)}`
      : "";

    const orderedSpecs = [
      ["Width", widths.join(", ")],
      ["Thickness", thickness],
      ["Product", title],
      ["Product Type", normalizeText(product.product_type ?? "")],
      ["Brand", brand],
      ["Collection", collection],
      ["Construction", "Solid Hardwood"],
      ["Species", species],
      ["Colour", color],
      ["Finish", finish],
      ["Surface", surface],
      ["Installation Method", installation],
      ["Room Suitability", roomSuitability],
      ["Origin", origin],
      ["Category", "Solid Wood"],
    ]
      .filter(([, value]) => String(value ?? "").trim().length > 0)
      .map(([label, value]) => ({ label, value: String(value).trim() }));

    return {
      slug: `${product.handle}-${slugify(color)}`,
      name: buildName(color),
      sourceTitle: title,
      collection,
      collectionName,
      category: "Solid Wood",
      brand,
      color,
      species,
      widths,
      price: Number(variant.price ?? 0),
      description: buildDescription(
        color,
        species,
        widths,
        thickness,
        finish,
        surface,
        installation,
        origin,
      ),
      longDescription,
      images: image ? [image] : [],
      specs: orderedSpecs,
      features: buildFeatures(
        color,
        species,
        widths,
        thickness,
        finish,
        surface,
        installation,
        origin,
        roomSuitability,
      ),
    };
  });

  products.forEach((product, index) => {
    product.relatedSlugs = [1, 2, 3].map(
      (offset) => products[(index + offset) % products.length].slug,
    );
  });

  await fs.writeFile(OUTPUT, JSON.stringify(products, null, 2));
  console.log(`Wrote ${products.length} products to ${OUTPUT}`);
  console.log(`Specs parsed: ${[...specs.keys()].join(", ")}`);
  console.log(`Missing images: ${products.filter((product) => product.images.length === 0).length}`);
  console.log(`Missing specs: ${products.filter((product) => product.specs.length < 8).length}`);
  console.log(`Collections: ${collection}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
