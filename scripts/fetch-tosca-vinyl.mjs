import fs from "node:fs/promises";
import path from "node:path";

const OUTPUT = path.resolve(process.cwd(), "scripts/tosca-vinyl.json");
const BASE_URL = "https://bbsflooring.ca";

const SLUGS = [
  "18001-tosca-18000-series-7mm-spc-vinyl-flooring",
  "18002-tosca-18000-series-7mm-spc-vinyl-flooring",
  "18003-tosca-18000-series-7mm-spc-vinyl-flooring",
  "18004-tosca-18000-series-7mm-spc-vinyl-flooring",
  "18005-tosca-18000-series-7mm-spc-vinyl-flooring",
  "18006-tosca-18000-series-7mm-spc-vinyl-flooring",
  "18007-tosca-18000-series-7mm-spc-vinyl-flooring",
  "18008-tosca-18000-series-7mm-spc-vinyl-flooring",
  "18009-tosca-18000-series-7mm-spc-vinyl-flooring",
  "18010-tosca-18000-series-7mm-spc-vinyl-flooring",
  "3301-tosca-3300-series-5-5mm-spc-vinyl-flooring",
  "3302-tosca-3300-series-5-5mm-spc-vinyl-flooring",
  "3303-tosca-3300-series-5-5mm-spc-vinyl-flooring",
  "3304-tosca-3300-series-5-5mm-spc-vinyl-flooring",
  "3305-tosca-3300-series-5-5mm-spc-vinyl-flooring",
  "3307-tosca-3300-series-5-5mm-spc-vinyl-flooring",
  "3308-tosca-3300-series-5-5mm-spc-vinyl-flooring",
  "3309-tosca-3300-series-5-5mm-spc-vinyl-flooring",
  "3310-tosca-3300-series-5-5mm-spc-vinyl-flooring",
  "2601-tosca-2600-series-7mm-9-spc-vinyl-flooring",
  "2602-tosca-2600-series-7mm-9-spc-vinyl-flooring",
  "2603-tosca-2600-series-7mm-9-spc-vinyl-flooring",
  "2604-tosca-2600-series-7mm-9-spc-vinyl-flooring",
  "2605-tosca-2600-series-7mm-9-spc-vinyl-flooring",
  "2606-tosca-2600-series-7mm-9-spc-vinyl-flooring",
  "2607-tosca-2600-series-7mm-9-spc-vinyl-flooring",
  "2608-tosca-2600-series-7mm-9-spc-vinyl-flooring",
  "2609-tosca-2600-series-7mm-9-spc-vinyl-flooring",
  "2610-tosca-2600-series-7mm-9-spc-vinyl-flooring",
  "5601-tosca-5600-series-7-5mm-5g-spc-vinyl-flooring",
  "5603-tosca-5600-series-7-5mm-5g-spc-vinyl-flooring",
  "5605-tosca-5600-series-7-5mm-5g-spc-vinyl-flooring",
  "5606-tosca-5600-series-7-5mm-5g-spc-vinyl-flooring",
  "5607-tosca-5600-series-7-5mm-5g-spc-vinyl-flooring",
  "5608-tosca-5600-series-7-5mm-5g-spc-vinyl-flooring",
  "5609-tosca-5600-series-7-5mm-5g-spc-vinyl-flooring",
  "5610-tosca-5600-series-7-5mm-5g-spc-vinyl-flooring",
];

const SERIES_META = {
  "18000-series-7mm": {
    collection: "Tosca - 18000 Series 7mm",
    thickness: "7mm",
    dimensions: '7mm x 7 1/4" x 60"',
    length: '60"',
    width: '7 1/4"',
    underpad: "1.5mm IXPE Attached Underpad",
    installation: "Click Lock",
    installationMethod: "Click Lock (Floating)",
    joiningMethod: "Click Lock",
    sqftPerBox: "18.25 sqft/box",
    style: "Wood Look",
  },
  "3300-series-5-5mm": {
    collection: "Tosca - 3300 Series 5.5mm",
    thickness: "5.5mm",
    dimensions: '5.5mm x 6" x 48"',
    length: '48"',
    width: '6"',
    underpad: "1.5mm IXPE Attached Underpad",
    installation: "Click Lock",
    installationMethod: "Click Lock (Floating)",
    joiningMethod: "Click Lock",
    sqftPerBox: "19.96 sqft/box",
    style: "Wood Look",
  },
  "2600-series-7mm-9": {
    collection: "Tosca - 2600 Series 7mm 9\"",
    thickness: "7mm",
    dimensions: '7mm x 9" x 60"',
    length: '60"',
    width: '9"',
    underpad: "1.5mm Cork Attached Underpad",
    installation: "Click Lock",
    installationMethod: "Click Lock (Floating)",
    joiningMethod: "Click Lock",
    sqftPerBox: "22.38 sqft/box",
    style: "Wood Look",
  },
  "5600-series-7-5mm-5g": {
    collection: "Tosca - 5600 Series 7.5mm 5G",
    thickness: "7.5mm",
    dimensions: '7.5mm x 7 1/4" x 60"',
    length: '60"',
    width: '7 1/4"',
    underpad: "1.5mm Cork Attached Underpad",
    installation: "5G Click Lock",
    installationMethod: "Click Lock (Floating)",
    joiningMethod: "5G Click Lock System",
    sqftPerBox: "20.84 sqft/box",
    style: "Wood Look",
  },
};

function decode(value) {
  return String(value ?? "")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&#8211;|&ndash;/g, "-");
}

function seriesKey(slug) {
  if (slug.includes("18000-series-7mm")) return "18000-series-7mm";
  if (slug.includes("3300-series-5-5mm")) return "3300-series-5-5mm";
  if (slug.includes("2600-series-7mm-9")) return "2600-series-7mm-9";
  if (slug.includes("5600-series-7-5mm-5g")) return "5600-series-7-5mm-5g";
  throw new Error(`Unknown series for ${slug}`);
}

function extractFirst(re, text) {
  const m = re.exec(text);
  return m ? decode(m[1]) : "";
}

function escapeRegex(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function extractProductPricing(html, slug) {
  const esc = escapeRegex(slug);
  const patterns = [
    new RegExp(`"slug":"${esc}"[\\s\\S]{0,2000}?"price_per_sqft"\\s*:\\s*([0-9.]+)[\\s\\S]{0,400}?"sale_price_per_sqft"\\s*:\\s*(null|[0-9.]+)`),
    new RegExp(`"price_per_sqft"\\s*:\\s*([0-9.]+)[\\s\\S]{0,400}?"sale_price_per_sqft"\\s*:\\s*(null|[0-9.]+)[\\s\\S]{0,2000}?"slug":"${esc}"`),
  ];
  for (const re of patterns) {
    const m = re.exec(html);
    if (m) {
      return {
        pricePerSqft: parseFloat(m[1]),
        salePerSqft: m[2] === "null" ? null : parseFloat(m[2]),
      };
    }
  }
  // fallback: product LD price only (no reliable sale/was separation)
  return null;
}

function extractJsonLdPrice(html) {
  const m = /"offers"\s*:\s*\{[\s\S]*?"price"\s*:\s*"([0-9.]+)"/.exec(html);
  return m ? parseFloat(m[1]) : 0;
}

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

function buildDescription(meta, colourCode, name, salePerSqft, pricePerSqft) {
  const lines = [];
  lines.push(`${name} is a ${meta.thickness} Tosca SPC rigid core vinyl plank (${meta.style.toLowerCase()}) in colour ${colourCode}.`);
  lines.push(`Plank format: ${meta.dimensions} (thickness x width x length).`);
  lines.push(`It is 100% waterproof and installs as a floating floor using a ${meta.joiningMethod.toLowerCase()} (${meta.installationMethod.toLowerCase()}).`);
  lines.push(`Each box covers ${meta.sqftPerBox.replace("/box", "")} per box and includes ${meta.underpad.toLowerCase()} for added comfort and sound reduction.`);
  if (salePerSqft && pricePerSqft && salePerSqft < pricePerSqft) {
    lines.push(`Regular price: $${pricePerSqft.toFixed(2)}/sqft. Sale price: $${salePerSqft.toFixed(2)}/sqft.`);
  }
  return lines.join(" ");
}

async function main() {
  const records = [];
  for (const slug of SLUGS) {
    const url = `${BASE_URL}/products/${slug}`;
    const html = await fetchHtml(url);
    const key = seriesKey(slug);
    const meta = SERIES_META[key];
    const colourCode = slug.split("-")[0].toUpperCase();

    const pricing = extractProductPricing(html, slug);
    let regular = pricing?.pricePerSqft ?? 0;
    let sale = pricing?.salePerSqft ?? null;
    const ldPrice = extractJsonLdPrice(html);
    if (!regular) regular = ldPrice || 0;
    if (sale != null && (!regular || sale >= regular)) {
      // not a real discount
      sale = null;
    }
    const price = sale ?? regular;
    const was = sale ? regular : null;

    const image = extractFirst(/(https:\/\/cdn\.bbsflooring\.ca\/storage\/v1\/object\/public\/blog-images\/[^"'\s>]+\.webp)/i, html);
    const name = `${colourCode} - ${meta.collection} SPC Vinyl Flooring`;
    const description = buildDescription(meta, colourCode, name, sale, regular);

    const specs = [
      { label: "Brand", value: "Tosca Floors" },
      { label: "Collection", value: meta.collection },
      { label: "Colour", value: colourCode },
      { label: "Category", value: "Luxury Vinyl (LVT)" },
      { label: "LVT Type", value: meta.lvtType },
      { label: "Construction", value: meta.construction },
      { label: "Style", value: meta.style },
      { label: "Thickness", value: meta.thickness },
      { label: "Width", value: meta.width },
      { label: "Length", value: meta.length },
      { label: "Dimensions", value: meta.dimensions },
      { label: "SQFT Per Box", value: meta.sqftPerBox },
      { label: "Underpad", value: meta.underpad },
      { label: "Installation", value: meta.installation },
      { label: "Installation Method", value: meta.installationMethod },
      { label: "Joining Method", value: meta.joiningMethod },
      { label: "Waterproof", value: "100% Waterproof" },
      { label: "Availability", value: availability },
      { label: "Price", value: `$${price.toFixed(2)}/sqft` },
    ].filter(s => s.value && String(s.value).trim());

    records.push({
      slug,
      name,
      collection: meta.collection,
      category: "Luxury Vinyl (LVT)",
      price,
      was,
      badge,
      description,
      longDescription: `${description}\n\nSpecifications:\n${specs.map((s) => `- ${s.label}: ${s.value}`).join("\n")}`,
      images: [],
      specs,
      features: [
        "100% Waterproof SPC rigid core vinyl",
        `${meta.installation} with ${meta.joiningMethod}`,
        meta.underpad,
        `${meta.dimensions} plank format`,
        `${meta.sqftBox || meta.sqftPerBox} coverage per box`,
        `${meta.style} design`,
      ],
      relatedSlugs: [],
    });
    console.log(`Fetched ${slug} (${price}${was ? ` was ${was}` : ""})`);
  }

  for (const record of records) {
    record.relatedSlugs = records
      .filter((item) => item.slug !== record.slug && item.collection === record.collection)
      .slice(0, 8)
      .map((item) => item.slug);
  }

  await fs.writeFile(OUTPUT, JSON.stringify(records, null, 2));
  console.log(`Wrote ${records.length} Tosca vinyl products to ${OUTPUT}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
