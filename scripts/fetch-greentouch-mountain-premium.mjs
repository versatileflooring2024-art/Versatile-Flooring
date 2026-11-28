import fs from "node:fs/promises";
import path from "node:path";

const PAGE_URL = "https://www.greentouchflooring.com/product/mountain_premium-2/";
const IMAGE_BASE = "https://www.greentouchflooring.com/wp-content/uploads/2025/07";
const OUTPUT = path.resolve(process.cwd(), "scripts/greentouch-mountain-premium.json");

const VARIANTS = [
  ["MP5521", "Hudson"],
  ["MP5522", "Woodstock"],
  ["MP5523", "Roswell"],
  ["MP5524", "Hillside"],
  ["MP5525", "Newton"],
  ["MP5526", "Highland"],
  ["MP5527", "Chelsea"],
  ["MP5528", "Amber Acacia"],
  ["MP5529", "Huron Port"],
  ["MP5530", "Myrtle Beach"],
];

const DESCRIPTION =
  "Pure Mountain Craftsmanship. Sourced from sustainable mountain forests, these floors preserve the authentic character of wilderness timber. Special cold-climate processing enhances dimensional stability for lasting performance.";

const SPEC_SHEET =
  "https://www.greentouchflooring.com/wp-content/uploads/2025/07/MP-SPC-specification-41.5-mm-2025_复制1.pdf";

const SHARED_SPECS = [
  ["Brand", "GreenTouch"],
  ["Category", "Luxury Vinyl (LVT)"],
  ["Collection", "GreenTouch - Mountain Premium"],
  ["Construction", "SPC"],
  ["Core", '0.16" / 4 mm'],
  ["Underpad", "1.5 mm black IXPE (10X)"],
  ["Waterproof", "100%"],
  ["Dimension", '7" wide, 48" long'],
  ["Width", '7" / 181 mm'],
  ["Length", '48" / 1220 mm'],
  ["Wear Layer", "20 mil / 0.5 mm"],
  ["Thickness", '0.22" / 5.5 mm'],
  ["Pack Size", "23.77 sqft / 2.208 sqm"],
  ["Planks per Pack", "10 pcs"],
  ["Pack Weight", "40 lbs / 18 kg"],
  ["Cartons per Pallet", "55 boxes"],
  ["Surface", "Wood Texture"],
  ["Finish", "UV Coating"],
  ["Edge Profile", "Pro le V-groove with Painting"],
  ["Installation Method", "Floating, Uniclick"],
  ["Joining Method", "Uniclick"],
  ["Built-in Underlayment", '0.06" / 1.5 mm'],
  ["Website", "www.greentouchflooring.com"],
  ["Specification Sheet", SPEC_SHEET],
];

const FEATURES = [
  "100% waterproof SPC construction",
  "Uniclick floating installation",
  "20 mil wear layer with UV coating",
  "Attached 1.5 mm black IXPE pad",
  "Wood texture finish",
  "Pro le V-groove edge with painting",
  "23.77 sq.ft per box",
];

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

async function main() {
  const response = await fetch(PAGE_URL);
  if (!response.ok) throw new Error(`${response.status} ${PAGE_URL}`);
  const html = await response.text();

  const records = VARIANTS.map(([model, color]) => {
    const imageName = `${model}-${color.replace(/\s+/g, "-")}-510x510.jpg`;
    const image = html.includes(imageName)
      ? `${IMAGE_BASE}/${imageName.replace("510x510", "800x800")}`
      : `${IMAGE_BASE}/${imageName}`;
    const specs = [
      ...SHARED_SPECS.map(([label, value]) => ({ label, value })),
      { label: "Product Code", value: model },
      { label: "Colour", value: color },
    ];

    return {
      slug: `greentouch-mountain-premium-${slugify(model)}-${slugify(color)}`,
      name: `${model} ${color}`,
      sourceUrl: PAGE_URL,
      collection: "GreenTouch - Mountain Premium",
      category: "Luxury Vinyl (LVT)",
      price: 0,
      badge: "New",
      description: `${color}. ${DESCRIPTION}`,
      longDescription: `${color}. ${DESCRIPTION}\n\nSpecifications:\n${specs
        .map(({ label, value }) => `- ${label}: ${value}`)
        .join("\n")}`,
      images: [image],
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
  console.log(`Wrote ${records.length} GreenTouch Mountain Premium products to ${OUTPUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
