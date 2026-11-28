import fs from "node:fs/promises";
import path from "node:path";

const OUTPUT = path.resolve(process.cwd(), "scripts/toucan-2mm-vinyl.json");
const SOURCE_URL =
  "https://www.toucanflooring.com/collections/vinyl?filter.p.m.custom._vinyl_thickness=gid%3A%2F%2Fshopify%2FMetaobject%2F89485607191";
const BASE_URL = "https://www.toucanflooring.com";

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
  const pattern = /href="\/products\/(tfgd\d+)[^"]*"/gi;
  let match;
  while ((match = pattern.exec(html)) !== null) {
    handles.add(match[1].toLowerCase());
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

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.json();
}

async function fetchText(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  return response.text();
}

async function main() {
  const handles = parseHandles(await fetchText(SOURCE_URL));
  if (!handles.length) throw new Error("No Toucan products found on the source collection page");

  const records = [];
  for (const handle of handles) {
    const product = await fetchJson(`${BASE_URL}/products/${handle}.js`);
    const html = await fetchText(`${BASE_URL}/products/${handle}`);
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
    const thickness = getSpec(specs, "Thickness(mm)");
    const thicknessInches = getSpec(specs, "Thickness(in.)");
    const width = getSpec(specs, "Width(mm)");
    const widthInches = getSpec(specs, "Width(in.)");
    const length = getSpec(specs, "Length(mm)");
    const lengthInches = getSpec(specs, "Length(in.)");
    const wearLayer = getSpec(specs, "Wear Layer");
    const packSize = getSpec(specs, "sqft/box");
    const packWeight = getSpec(specs, "Weight(lb/box)");

    const enrichedSpecs = [
      ...specs,
      { label: "Brand", value: "Toucan" },
      { label: "Manufacturer", value: "Toucan" },
      { label: "Category", value: "Luxury Vinyl (LVT)" },
      { label: "Collection", value: "Toucan GD2 2.5mm Glue-Down Vinyl" },
      { label: "Series", value: "TFGD2" },
      { label: "Menu Thickness", value: "2 mm" },
      { label: "Colour", value: product.title },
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
      { label: "Installation Method", value: "Glue-down" },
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
      name: product.title,
      sourceUrl: `${BASE_URL}${product.url}`,
      collection: "Toucan GD2 2.5mm Glue-Down Vinyl",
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
    `Wrote ${records.length} Toucan GD2 vinyl products to ${OUTPUT} (${records.filter((item) => item.badge === "Out of stock").length} out of stock).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
