import fs from "node:fs/promises";
import path from "node:path";

const PAGE_URL = "https://www.greentouchflooring.com/product/premium_collection/";
const IMAGE_BASE = "https://www.greentouchflooring.com/wp-content/uploads/2025/07";
const OUTPUT = path.resolve(process.cwd(), "scripts/greentouch-premium-collection.json");

const VARIANTS = [
  ["WF8601", "Stone Grey Oak", "3-2"],
  ["WF8602", "Country Side Oak", "3-3"],
  ["WF8603", "Rustic Oak", "3-4"],
  ["WF8604", "Alexa Oak", "3-5"],
  ["WF8605", "Spring Field Oak", "3-6"],
  ["WF8606", "Blackstone Oak", "3-7"],
  ["WF8807", "Coffe Maple", "3-8"],
  ["WF8808", "Prairie Valley", "2-50"],
  ["WF8809", "Riverside Oak", "2-51"],
  ["WF8810", "Jasper Hickory", "2-52"],
  ["WF8811", "Barrington", "2-53"],
  ["WF8812", "Lakewood", "2-54"],
];

const DESCRIPTION =
  "Nature’s Strong Foundation. Inspired by rugged alpine forests, these floors capture the untamed beauty of mountain timber. Each plank carries the strength and resilience of high-altitude hardwoods that withstand nature's extremes.";

const SPEC_SHEET =
  "https://www.greentouchflooring.com/wp-content/uploads/2025/07/premium-collection-specification-2025_复制.pdf";

const SHARED_SPECS = [
  ["Brand", "GreenTouch"],
  ["Category", "Luxury Vinyl (LVT)"],
  ["Collection", "GreenTouch - Premium Collection"],
  ["Construction", "WPC (Wood Polymer Core)"],
  ["Core", '0.26" / 6.5 mm'],
  ["Underpad", "1.5 mm black IXPE (10X)"],
  ["Waterproof", "100%"],
  ["Dimension", '7" wide, 48" long'],
  ["Width", '7" / 178 mm'],
  ["Length", '48" / 1217 mm'],
  ["Wear Layer", "20 mil / 0.5 mm"],
  ["Thickness", '0.32" / 8 mm'],
  ["Pack Size", "18.65 sqft / 1.733 sqm"],
  ["Planks per Pack", "8 pcs"],
  ["Pack Weight", "29 lbs / 13 kg"],
  ["Cartons per Pallet", "65 boxes"],
  ["Surface", "Random EIR"],
  ["Finish", "UV Coating"],
  ["Edge Profile", "Pro le V-groove with Painting"],
  ["Installation Method", "Floating, VALINGE"],
  ["Joining Method", "VALINGE"],
  ["Built-in Underlayment", '0.06" / 1.5 mm'],
  ["Website", "www.greentouchflooring.com"],
  ["Specification Sheet", SPEC_SHEET],
];

const FEATURES = [
  "100% waterproof WPC construction",
  "VALINGE floating installation",
  "20 mil wear layer with UV coating",
  "Attached 1.5 mm black IXPE pad",
  "Random EIR wood texture",
  "Pro le V-groove edge with painting",
  "18.65 sq.ft per box",
];

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

async function main() {
  const response = await fetch(PAGE_URL);
  if (!response.ok) throw new Error(`${response.status} ${PAGE_URL}`);
  const html = await response.text();

  const records = VARIANTS.map(([model, color, imageName]) => {
    const thumbName = `${imageName}-100x100.jpg`;
    const fullName = html.includes(thumbName)
      ? thumbName.replace("100x100", "800x800")
      : `${imageName}-800x800.jpg`;
    const specs = [
      ...SHARED_SPECS.map(([label, value]) => ({ label, value })),
      { label: "Product Code", value: model },
      { label: "Colour", value: color },
    ];

    return {
      slug: `greentouch-premium-collection-${slugify(model)}-${slugify(color)}`,
      name: `${model} ${color}`,
      sourceUrl: PAGE_URL,
      collection: "GreenTouch - Premium Collection",
      category: "Luxury Vinyl (LVT)",
      price: 0,
      badge: "New",
      description: `${color}. ${DESCRIPTION}`,
      longDescription: `${color}. ${DESCRIPTION}\n\nSpecifications:\n${specs
        .map(({ label, value }) => `- ${label}: ${value}`)
        .join("\n")}`,
      images: [`${IMAGE_BASE}/${fullName}`],
      specs,
      features: FEATURES,
      relatedSlugs: [],
    };
  });

  for (const record of records) {
    record.relatedSlugs = records
      .filter((item) => item.slug !== record.slug)
      .slice(0, 3)
      .map((item) => item.slug);
  }

  await fs.writeFile(OUTPUT, JSON.stringify(records, null, 2));
  console.log(`Wrote ${records.length} GreenTouch Premium Collection products to ${OUTPUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
