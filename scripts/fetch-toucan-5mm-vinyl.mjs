import fs from "node:fs/promises";
import path from "node:path";

const OUTPUT = path.resolve(process.cwd(), "scripts/toucan-5mm-vinyl.json");
const SOURCE_URL =
  "https://www.toucanflooring.com/collections/vinyl?filter.p.m.custom._vinyl_thickness=gid%3A%2F%2Fshopify%2FMetaobject%2F87297556759&products_per_page=24";
const BASE_URL = "https://www.toucanflooring.com";
const COLOUR_GROUPS = new Set(["Beige & Tan", "Black", "Brown", "Gray", "Grey", "Nature", "White"]);
const HEADERS = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
  Accept: "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
};

function decode(value) {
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

function stripTags(value) {
  return decode(
    String(value ?? "")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
}

function absoluteImage(src) {
  const value = decode(src);
  if (value.startsWith("//")) return `https:${value}`;
  if (value.startsWith("http")) return value;
  return `${BASE_URL}${value}`;
}

function parseHandles(html) {
  const handles = new Set();
  const pattern = /href="\/products\/([^"?#]+)/gi;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    const handle = match[1].toLowerCase();
    if (/^tfl6\d+$/.test(handle)) handles.add(handle);
  }
  return [...handles].sort();
}

function parseSpecs(html) {
  const specs = [];
  const pattern =
    /<tr\s+class="spec-row">\s*<td\s+class="spec-key">([\s\S]*?)<\/td>\s*<td\s+class="spec-value">([\s\S]*?)<\/td>\s*<\/tr>/gi;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    specs.push({ label: stripTags(match[1]), value: stripTags(match[2]) });
  }
  return specs;
}

function getSpec(specs, label) {
  const match = specs.find((spec) => spec.label.toLowerCase() === label.toLowerCase());
  return match?.value ?? "";
}

function collectionFromHandle(handle) {
  return handle.startsWith("tfl62") ? "Toucan TFL62 5mm Vinyl" : "Toucan TFL6 5mm Vinyl";
}

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchWithRetry(url, format = "text") {
  for (let attempt = 1; attempt <= 6; attempt++) {
    const response = await fetch(url, { headers: HEADERS });
    if (response.ok) return format === "json" ? response.json() : response.text();
    if (response.status === 429 && attempt < 6) {
      await sleep(attempt * 2500);
      continue;
    }
    throw new Error(`${response.status} ${url}`);
  }
}

async function main() {
  const handles = parseHandles(await fetchWithRetry(SOURCE_URL));
  if (!handles.length) throw new Error("No Toucan products found on the source collection page");

  const records = [];
  for (const handle of handles) {
    const product = await fetchWithRetry(`${BASE_URL}/products/${handle}.js`, "json");
    await sleep(750);
    const html = await fetchWithRetry(`${BASE_URL}/products/${handle}`);
    await sleep(750);
    const specs = parseSpecs(html);
    const text = stripTags(product.description);
    const description = text.split("\n").find((line) => line.length > 40) ?? text;
    const features = text
      .split("\n")
      .map((line) => line.trim())
      .filter((line) => line.startsWith("✔"))
      .map((line) => line.replace(/^✔\s*/, ""));

    const surface = getSpec(specs, "Surface");
    const shade = getSpec(specs, "Shade");
    const tone = getSpec(specs, "Tone");
    const sourceColour = getSpec(specs, "Color");
    const colourGroup = COLOUR_GROUPS.has(sourceColour) ? sourceColour : "";
    const sku = product.variants?.[0]?.sku || handle.toUpperCase();
    const rawTitle = decode(product.title);
    const colour = rawTitle.includes("|")
      ? rawTitle.split("|").slice(1).join("|").trim()
      : rawTitle;
    const name = rawTitle.toUpperCase().includes(sku.toUpperCase())
      ? rawTitle
      : `${sku} — ${colour}`;
    const thickness = getSpec(specs, "Thickness(mm)");
    const thicknessInches = getSpec(specs, "Thickness(in.)");
    const width = getSpec(specs, "Width(mm)");
    const widthInches = getSpec(specs, "Width(in.)");
    const length = getSpec(specs, "Length(mm)");
    const lengthInches = getSpec(specs, "Length(in.)");
    const wearLayer = getSpec(specs, "Wear Layer");
    const lockingSystem = getSpec(specs, "Locking System");
    const underpad = getSpec(specs, "Underpad attached");
    const packSize = getSpec(specs, "sqft/box");
    const packWeight = getSpec(specs, "Weight(lb/box)");
    const collection = collectionFromHandle(handle);

    const enrichedSpecs = [
      ...specs,
      { label: "Brand", value: "Toucan" },
      { label: "Manufacturer", value: "Toucan" },
      { label: "Category", value: "Luxury Vinyl (LVT)" },
      { label: "Collection", value: collection },
      { label: "Product Code", value: sku },
      { label: "Series", value: handle.startsWith("tfl62") ? "TFL62" : "TFL6" },
      { label: "Menu Thickness", value: "5 mm" },
      { label: "Colour", value: colour },
      { label: "Colour Group", value: colourGroup },
      { label: "Shade", value: shade },
      { label: "Tone", value: tone },
      { label: "Appearance", value: surface },
      { label: "Finish", value: surface },
      { label: "Texture", value: surface },
      { label: "Surface Finish", value: surface },
      { label: "Length", value: `${length} mm` },
      { label: "Width", value: `${width} mm` },
      { label: "Thickness", value: `${thickness} mm` },
      { label: "Wear Layer Thickness", value: wearLayer },
      { label: "Installation Method", value: lockingSystem },
      { label: "Built-in Underlayment", value: underpad },
      { label: "Water Resistance", value: "Waterproof" },
      {
        label: "Warranty",
        value: `${getSpec(specs, "Warranty(Residential)")} residential / ${getSpec(specs, "Warranty(Commercial)")} commercial`,
      },
      { label: "Pack Size", value: `${packSize} sq ft / box` },
      { label: "Pack Weight", value: `${packWeight} lb / box` },
      { label: "Price per box", value: `$${(product.price / 100).toFixed(2)}` },
      { label: "Source", value: SOURCE_URL },
    ].filter((spec) => spec.value && spec.value !== "undefined");

    const longDescription = `${description}\n\nSpecifications:\n${enrichedSpecs
      .map((spec) => `- ${spec.label}: ${spec.value}`)
      .join("\n")}`;

    records.push({
      slug: `toucan-${handle}`,
      name,
      sourceUrl: `${BASE_URL}${product.url}`,
      collection,
      category: "Luxury Vinyl (LVT)",
      price: product.price / 100,
      badge: product.available ? null : "Out of stock",
      description,
      longDescription,
      images: (product.images ?? []).map(absoluteImage).slice(0, 4),
      specs: enrichedSpecs,
      features,
      relatedSlugs: [],
      dimensions: {
        lengthMm: length,
        widthMm: width,
        thicknessMm: thickness,
        lengthInches,
        widthInches,
        thicknessInches,
      },
    });
  }

  for (const record of records) {
    record.relatedSlugs = records
      .filter((item) => item.slug !== record.slug && item.collection === record.collection)
      .slice(0, 3)
      .map((item) => item.slug);
  }

  await fs.writeFile(OUTPUT, JSON.stringify(records, null, 2));
  console.log(
    `Wrote ${records.length} Toucan 5mm vinyl products to ${OUTPUT} (${records.filter((item) => item.badge === "Out of stock").length} out of stock).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
