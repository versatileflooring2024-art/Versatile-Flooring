import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const CATALOG_VERSION = "35307";
const ITEMS_URL = "https://api.cyncly-content.com/api/v1/items/search?lang=en-US&encode=false";
const GROUPS_URL = `https://api.cyncly-content.com/api/v1/groups?catalogVersionId=${CATALOG_VERSION}&type=items&lang=en-US&encode=false`;
const OUTPUT = path.resolve(process.cwd(), "scripts/cs-luxury-vinyl.json");
const CATEGORY = "Luxury Vinyl (LVT)";

function decodeResponse(input) {
  const bytes = Buffer.from(input);
  if (bytes.subarray(0, 4).toString("latin1") === "BTCA") {
    const version = bytes[4];
    const flag = bytes[5];
    if (version === 1 && flag === 1) {
      const start = bytes[6];
      const end = bytes[7];
      const key = bytes.subarray(8, 10);
      for (let i = start; i <= end; i++) {
        bytes[i] = bytes[i] ^ key[i % key.length];
      }
      Buffer.from([31, 139, 8, 0, 0, 0, 0, 0, 4, 10]).copy(bytes, 0, 0, 10);
      return zlib.gunzipSync(bytes);
    }
  }
  return bytes;
}

async function fetchJson(url, options) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "user-agent": "Mozilla/5.0",
      accept: "application/json",
      ...(options?.headers ?? {}),
    },
  });
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText} for ${url}`);
  }
  const raw = Buffer.from(await response.arrayBuffer());
  return JSON.parse(decodeResponse(raw).toString("utf8"));
}

function array(value) {
  if (value == null) return [];
  return Array.isArray(value) ? value : [value];
}

function first(value) {
  return array(value)[0] ?? "";
}

function characteristic(item, key) {
  return first(item.classification?.characteristics?.[key]);
}

function characteristicList(item, key) {
  return array(item.classification?.characteristics?.[key]).filter(Boolean);
}

function cleanText(value) {
  return String(value ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function titleCase(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

const LABELS = {
  rigidCore: "Rigid Core",
  renewablePolymerCore: "Renewable Polymer Core",
  WPC: "WPC",
  SPC: "SPC",
  glueDown: "Glue Down",
  clickLock: "Click Lock",
  floating: "Floating",
  paintedBevel: "Painted Bevel",
  microBevel: "Micro Bevel",
  squareEdge: "Square Edge",
  embossed: "Embossed",
  embossedInRegister: "Embossed In Register",
  waterproof: "Waterproof",
  waterResistant: "Water Resistant",
  above: "Above Grade",
  on: "On Grade",
  below: "Below Grade",
  residential: "Residential",
  commercial: "Commercial",
  wood: "Wood",
  stone: "Stone",
  tile: "Tile",
  maple: "Maple",
  oak: "Oak",
  elm: "Elm",
  acacia: "Acacia",
  hickory: "Hickory",
  brown: "Brown",
  red: "Red",
  grey: "Grey",
  beige: "Beige",
  white: "White",
  black: "Black",
  orange: "Orange",
  cream: "Cream",
  yellow: "Yellow",
};

function humanize(value) {
  const text = String(value ?? "").trim();
  if (!text) return "";
  return LABELS[text] ?? titleCase(text);
}

function humanizeList(values) {
  return [...new Set(values.map(humanize).filter(Boolean))];
}

function joinList(values, conjunction = "&") {
  const list = [...new Set(values.filter(Boolean))];
  if (list.length <= 1) return list.join("");
  if (list.length === 2) return `${list[0]} ${conjunction} ${list[1]}`;
  return `${list.slice(0, -1).join(", ")} ${conjunction} ${list[list.length - 1]}`;
}

function numberValue(value) {
  const parsed = Number.parseFloat(String(value ?? ""));
  return Number.isFinite(parsed) ? parsed : null;
}

function formatNumber(value) {
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace(/0+$/, "").replace(/\.$/, "");
}

function millimetres(value, kind) {
  const raw = numberValue(value);
  if (raw == null || raw <= 0) return null;
  if (kind === "thickness") return raw < 0.5 ? raw * 25.4 : raw;
  return raw > 100 ? raw : raw * 25.4;
}

function dimension(value, kind) {
  const raw = numberValue(value);
  if (raw == null || raw <= 0) return "";
  if (kind === "thickness") {
    const mm = raw < 0.5 ? raw * 25.4 : raw;
    const inches = mm / 25.4;
    return `${formatNumber(mm)} mm (${formatNumber(inches)} in.)`;
  }
  if (raw > 100) {
    return `${formatNumber(raw)} mm (${formatNumber(raw / 25.4)} in.)`;
  }
  return `${formatNumber(raw)} in. (${formatNumber(raw * 25.4)} mm)`;
}

function dimensionPair(item) {
  const widthRaw = item.dimensions?.width?.defaultValue;
  const lengthRaw = item.dimensions?.depth?.defaultValue;
  const widthMm = millimetres(widthRaw, "width");
  const lengthMm = millimetres(lengthRaw, "length");
  let width = dimension(widthRaw, "width");
  let length = dimension(lengthRaw, "length");
  if (widthMm != null && lengthMm != null && widthMm > lengthMm) {
    [width, length] = [length, width];
  }
  return { width, length };
}

function cartonSquareMetres(value) {
  const squareFeet = numberValue(value);
  if (squareFeet == null) return "";
  return `${formatNumber(squareFeet * 0.092903)} m2`;
}

function buildSpecs(item, brand, collection, code) {
  const look = humanize(characteristic(item, "look"));
  const finish = humanize(characteristic(item, "finish"));
  const species = humanize(characteristic(item, "woodSpecies"));
  const colourFamily = humanize(characteristic(item, "colorFamily"));
  const colourTone = humanize(characteristic(item, "colorTone"));
  const installations = humanizeList(characteristicList(item, "installationTypes"));
  const grades = humanizeList(characteristicList(item, "installationGrades"));
  const contexts = humanizeList(characteristicList(item, "usageContexts"));
  const variation = humanize(characteristic(item, "colorVariation"));
  const gloss = humanize(characteristic(item, "glossLevel"));
  const applications = humanizeList(characteristicList(item, "applications"));
  const pieces = characteristic(item, "piecesPerCarton");
  const coverage = characteristic(item, "coveragePerCarton");
  const cartonsPerPallet = characteristic(item, "cartonsPerPallet");
  const coveragePerPallet = characteristic(item, "coveragePerPallet");
  const wearLayer = characteristic(item, "wearLayerThickness");
  const { width, length } = dimensionPair(item);

  const specs = [
    { label: "Length", value: length },
    { label: "Width", value: width },
    { label: "Thickness", value: dimension(item.dimensions?.height?.defaultValue, "thickness") },
    { label: "Wear Layer", value: wearLayer ? `${wearLayer} mil` : "" },
    {
      label: "Pack Size",
      value: pieces && coverage ? `${pieces} pcs / ${coverage} sq ft` : pieces ? `${pieces} pcs` : coverage ? `${coverage} sq ft` : "",
    },
    { label: "Pieces per Carton", value: pieces },
    { label: "Pack Coverage", value: cartonSquareMetres(coverage) },
    { label: "Cartons per Pallet", value: cartonsPerPallet },
    { label: "Coverage per Pallet", value: coveragePerPallet ? `${coveragePerPallet} sq ft` : "" },
    { label: "Product Code", value: code },
    { label: "Brand", value: brand },
    { label: "Collection", value: collection },
    { label: "Construction", value: humanize(characteristic(item, "constructionMethod")) },
    { label: "Water Absorption", value: humanize(characteristic(item, "waterProtection")) },
    { label: "Pet Friendly", value: characteristic(item, "petFriendly") === "true" ? "Yes" : "" },
    { label: "Fade Resistant", value: characteristic(item, "fadeResistant") === "true" ? "Yes" : "" },
    { label: "Finish", value: finish },
    { label: "Surface", value: look ? `${look} effect` : "" },
    { label: "Look", value: look },
    { label: "Species", value: species },
    { label: "Colour Variation", value: variation },
    { label: "Gloss Level", value: gloss },
    { label: "Plank Style", value: look === "Tile" ? "Tile" : look === "Stone" ? "Stone" : look ? "Plank" : "" },
    { label: "Edge Profile", value: humanize(characteristic(item, "edgeProfile")) },
    { label: "Colour", value: colourFamily ? `${colourFamily}${colourTone ? ` - ${colourTone}` : ""}` : colourTone },
    { label: "Joining Method", value: installations[0] ?? "" },
    {
      label: "Installation Method",
      value:
        installations.length === 0
          ? ""
          : installations.includes("Glue Down")
            ? "Glue Down"
            : installations.includes("Click Lock")
              ? "Floating (Click Lock)"
              : "Floating",
    },
    { label: "Installation Grade", value: grades.join(", ") },
    { label: "Room Suitability", value: contexts.join(" & ") },
    { label: "Applications", value: applications.join(", ") },
    {
      label: "Radiant Heat",
      value: characteristic(item, "radiantHeatApproved") === "true" ? "Yes" : "",
    },
    {
      label: "Built-in Underlayment",
      value: characteristic(item, "builtInUnderlayment") === "true" ? "Yes" : "",
    },
  ];

  return specs.filter((spec) => spec.value.trim().length > 0);
}

function buildFeatures(item, name, brand, collection) {
  const look = humanize(characteristic(item, "look"));
  const construction = humanize(characteristic(item, "constructionMethod"));
  const water = humanize(characteristic(item, "waterProtection"));
  const finish = humanize(characteristic(item, "finish"));
  const wearLayer = characteristic(item, "wearLayerThickness");
  const edge = humanize(characteristic(item, "edgeProfile"));
  const installations = humanizeList(characteristicList(item, "installationTypes"));
  const grades = humanizeList(characteristicList(item, "installationGrades"));
  const contexts = humanizeList(characteristicList(item, "usageContexts"));
  const species = humanize(characteristic(item, "woodSpecies"));
  const colour = humanize(characteristic(item, "colorFamily"));
  const pieces = characteristic(item, "piecesPerCarton");
  const coverage = characteristic(item, "coveragePerCarton");
  const { width, length } = dimensionPair(item);
  const thickness = dimension(item.dimensions?.height?.defaultValue, "thickness");

  const features = [
    `${name} from the ${collection} collection by ${brand}`,
    look ? `${look}-look luxury vinyl` : "Luxury vinyl flooring",
    construction ? `${construction} construction` : "",
    water ? `${water} surface` : "",
    wearLayer ? `${wearLayer} mil wear layer` : "",
    thickness ? `${thickness} thick` : "",
    width && length ? `${width} x ${length} planks` : width ? `${width} wide planks` : "",
    species ? `${species} species` : "",
    colour ? `${colour} colour family` : "",
    finish ? `${finish} finish` : "",
    edge ? `${edge} edge profile` : "",
    installations.length ? `${joinList(installations)} installation` : "",
    grades.length ? `Suitable for ${grades.join(", ").toLowerCase()}` : "",
    contexts.length ? `Approved for ${contexts.join(" and ").toLowerCase()} use` : "",
    characteristic(item, "radiantHeatApproved") === "true" ? "Compatible with radiant underfloor heating" : "",
    characteristic(item, "builtInUnderlayment") === "true" ? "Built-in underlayment" : "",
    characteristic(item, "petFriendly") === "true" ? "Pet friendly" : "",
    characteristic(item, "fadeResistant") === "true" ? "Fade resistant" : "",
    coverage ? `${coverage} sq ft per carton` : pieces ? `${pieces} pieces per carton` : "",
    "Price available on request",
  ];

  return [...new Set(features.filter(Boolean))];
}

function buildDescription(item, name, brand, collection) {
  const source = cleanText(item.descriptions?.main);
  if (source && !/^no description available\.?$/i.test(source)) return source;

  const look = humanize(characteristic(item, "look"));
  const construction = humanize(characteristic(item, "constructionMethod"));
  const water = humanize(characteristic(item, "waterProtection"));
  const installations = humanizeList(characteristicList(item, "installationTypes"));
  const coverage = characteristic(item, "coveragePerCarton");
  const wearLayer = characteristic(item, "wearLayerThickness");

  const details = [
    construction ? `a ${construction.toLowerCase()} core` : "",
    water ? `a ${water.toLowerCase()} surface` : "",
  ].filter(Boolean);

  const sentences = [
    `${name} is part of the ${collection} collection by ${brand}.`,
    details.length
      ? `This ${look ? `${look.toLowerCase()}-look ` : ""}luxury vinyl floor features ${joinList(details, "and")}.`
      : `This ${look ? `${look.toLowerCase()}-look ` : ""}luxury vinyl floor is a durable, low-maintenance flooring option.`,
  ];
  if (wearLayer) sentences.push(`It is finished with a ${wearLayer} mil wear layer for everyday durability.`);
  if (installations.length) sentences.push(`Designed for ${installations.join(" and ").toLowerCase()} installation.`);
  if (coverage) sentences.push(`Each carton covers approximately ${coverage} sq ft.`);
  sentences.push("Contact us for current pricing, samples and availability.");
  return sentences.join(" ");
}

function buildImages(item) {
  const images = [item.images?.main?.uri];
  const others = item.images?.others ?? {};
  for (const key of Object.keys(others)) {
    images.push(others[key]?.uri);
  }
  return [...new Set(images.filter(Boolean))].slice(0, 4);
}

function flattenGroups(nodes, result) {
  for (const node of array(nodes)) {
    if (!node?.code) continue;
    result.set(node.code, { name: cleanText(node.name), type: node.type ?? "" });
    if (node.groups) flattenGroups(node.groups, result);
  }
}

async function main() {
  console.log("Fetching Cyncly groups...");
  const groupResponse = await fetchJson(GROUPS_URL);
  const groups = new Map();
  flattenGroups(Array.isArray(groupResponse) ? groupResponse : groupResponse.groups ?? groupResponse.items ?? [], groups);
  console.log(`Loaded ${groups.size} groups.`);

  console.log("Fetching luxury vinyl items...");
  const items = [];
  let skip = 0;
  let total = Number.POSITIVE_INFINITY;
  while (skip < total) {
    const response = await fetchJson(ITEMS_URL, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        pagination: { top: 100, skip },
        catalogVersionIds: [CATALOG_VERSION],
        baseItemTypes: { value: ["covering.luxuryVinyl"], type: "Include" },
      }),
    });
    const pageItems = response.results ?? [];
    total = response.page?.total ?? pageItems.length;
    items.push(...pageItems);
    console.log(`  ${items.length} / ${total}`);
    if (pageItems.length === 0) break;
    skip += pageItems.length;
  }

  const products = items.map((item) => {
    let brand = "";
    let collection = "";
    for (const reference of item.groupRefs ?? []) {
      const group = groups.get(reference);
      if (group?.type === "itemGroup.brand") brand = group.name;
      if (group?.type === "itemGroup.productLine") collection = group.name;
    }
    brand = brand || "CS Flooring";
    collection = collection || "Luxury Vinyl";

    const name = cleanText(item.names?.main) || cleanText(item.refCodes?.sku) || item.code;
    const code = cleanText(item.refCodes?.sku) || cleanText(item.refCodes?.others?.supplierSku) || item.code;
    const description = buildDescription(item, name, brand, collection);

    return {
      slug: item.code,
      name,
      sku: code,
      collection,
      category: CATEGORY,
      brand,
      price: 0,
      description,
      images: buildImages(item),
      specs: buildSpecs(item, brand, collection, code),
      features: buildFeatures(item, name, brand, collection),
    };
  });

  const byCollection = new Map();
  for (const product of products) {
    if (!byCollection.has(product.collection)) byCollection.set(product.collection, []);
    byCollection.get(product.collection).push(product.slug);
  }
  for (const product of products) {
    const slugs = byCollection.get(product.collection) ?? [];
    const index = slugs.indexOf(product.slug);
    product.relatedSlugs = slugs.length > 1
      ? [1, 2, 3].filter((offset) => offset < slugs.length).map((offset) => slugs[(index + offset) % slugs.length])
      : [];
  }

  fs.writeFileSync(OUTPUT, `${JSON.stringify(products, null, 2)}\n`);

  const brands = new Set(products.map((product) => product.brand));
  const collections = new Set(products.map((product) => product.collection));
  const missingImages = products.filter((product) => product.images.length === 0).length;
  const missingCodes = products.filter((product) => !product.sku).length;
  console.log(`Wrote ${products.length} products to ${OUTPUT}`);
  console.log(`${brands.size} brands, ${collections.size} collections, ${missingImages} without images, ${missingCodes} without codes.`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
