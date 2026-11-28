import fs from "node:fs/promises";
import path from "node:path";

const OUTPUT = path.resolve(process.cwd(), "scripts/falcon-7mm-vinyl.json");
const FALLBACK_IMAGE = "/images/cat-vinyl.webp";
const SOURCE_URLS = ["https://www.renovault.ca/search?q=falcon%20vinyl"];

const SHARED_SPECS = [
  ["Brand", "Falcon Floors"],
  ["Manufacturer", "Falcon Floors"],
  ["Category", "Luxury Vinyl (LVT)"],
  ["Thickness", "7 mm"],
  ["Thickness Range", "7 - 7.9 mm"],
  ["Wear Layer", "12 mil"],
  ["Wear Layer Thickness", "12 mil"],
  ["Warranty", "25 years residential warranty"],
  ["Length", "48 inches"],
  ["Width", "7 - 7.9 inches"],
  ["Width Range", "7 - 7.9 inches"],
  [
    "Suitable For",
    "Bathroom, Bedroom, Dining Room, Hallway, Home Gym, Kitchen, Laundry Room, Living Room",
  ],
  ["Edge Profile", "Bevelled"],
  ["Bevelled Edges", "Yes"],
  ["Style", "Clean / Refined"],
  ["Installation Method", "Click together"],
  ["Finish", "Matte"],
  ["Surface Finish", "Matte"],
  ["Texture", "Wood Grain"],
  ["Material", "SPC (Stone Polymer Composite) Rigid Core"],
  ["Density", "High Density impact resistant"],
  ["Pet Resistant", "Pet Proof (scratch and pee)"],
  ["Water Resistance", "Water Resistant, Waterproof"],
  ["UV Protection", "UV Protection - Fade Resistant"],
  ["Insect Proof", "Yes"],
  ["Easy to Clean", "Yes"],
  ["Easy Installation", "Yes"],
  ["Additional Material", "Foam"],
  ["Pack Size", "18.9 sq ft / box"],
];

const FEATURES = [
  "7 mm SPC rigid core construction",
  "12 mil wear layer",
  "25 year residential warranty",
  "Click together installation",
  "Matte wood grain finish",
  "Waterproof and water resistant",
  "Pet Proof (scratch and pee)",
  "UV protection - fade resistant",
  "High density impact resistant core",
  "Foam backing",
  "Suitable for kitchens, bathrooms, hallways, gyms, laundries, bedrooms, dining rooms and living rooms",
];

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

function slugify(value) {
  return decode(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function colorFromTitle(title) {
  const match = decode(title).match(/7\s*mm\s+(.+)$/i);
  return match ? decode(match[1]).trim() : "Brown";
}

function collectionFromTitle(title) {
  return /pro-7/i.test(title) ? "Falcon PRO-7 Vinyl Click 7 mm" : "Falcon Vinyl Click 7 mm";
}

function parseCards(html) {
  const cards = [];
  const anchorPattern = /<a\s+class="card rv-card"\s+href="(\/p\/[^"]+)">([\s\S]*?)<\/a>/gi;
  let match;

  while ((match = anchorPattern.exec(html)) !== null) {
    const href = match[1];
    const block = match[2];
    const titleMatch = block.match(/<span class="rv-card-title[^"]*">([^<]+)<\/span>/i);
    if (!titleMatch) continue;

    const title = decode(titleMatch[1]).trim();
    const lowerTitle = title.toLowerCase();
    if (!lowerTitle.includes("vinyl click 7 mm")) continue;
    if (/reducer|stairnosing|t-moulding|moulding|riser|trim/.test(lowerTitle)) continue;

    const imageMatch = block.match(/<img\b[^>]*\bsrc="([^"]+)"/i);
    const altMatch = block.match(/<img\b[^>]*\balt="([^"]+)"/i);
    const priceMatch = block.match(/<span class="rv-card-amount">\$([\d.,]+)/i);
    const sqftMatch = block.match(/<span class="rv-sqft">\$([\d.,]+)/i);
    const outOfStock = /Out of stock/i.test(block);
    const photoOnRequest = /Photo on request/i.test(block);

    cards.push({
      href,
      title,
      alt: altMatch ? decode(altMatch[1]) : `Falcon Floors ${title}`,
      image: imageMatch ? decode(imageMatch[1]) : FALLBACK_IMAGE,
      price: priceMatch ? Number(priceMatch[1].replace(/,/g, "")) : 0,
      pricePerSqFt: sqftMatch ? Number(sqftMatch[1].replace(/,/g, "")) : 0,
      outOfStock,
      photoOnRequest,
    });
  }

  return cards;
}

async function main() {
  const cards = [];
  for (const url of SOURCE_URLS) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`${response.status} ${url}`);
    }
    cards.push(...parseCards(await response.text()));
  }

  const unique = new Map();
  for (const card of cards) {
    if (!unique.has(card.href)) unique.set(card.href, card);
  }

  const records = [...unique.values()].map((card) => {
    const color = colorFromTitle(card.title);
    const collection = collectionFromTitle(card.title);
    const specs = [
      ...SHARED_SPECS.map(([label, value]) => ({ label, value })),
      { label: "Collection", value: collection },
      { label: "Colour", value: color },
      { label: "Colour Group", value: "Brown" },
      { label: "Pack Price", value: `$${card.price.toFixed(2)} / box` },
      { label: "Price per sq ft", value: `$${card.pricePerSqFt.toFixed(2)}/sq ft` },
      { label: "Source", value: `https://www.renovault.ca${card.href}` },
    ];
    const description = `${card.title} by Falcon Floors features a 7 mm SPC rigid core, 12 mil wear layer, click-together installation, matte wood grain finish, and foam backing. Waterproof, pet proof, UV/fade resistant, and suitable for busy residential spaces.`;
    const longDescription = `${description}\n\nSpecifications:\n${specs
      .map(({ label, value }) => `- ${label}: ${value}`)
      .join("\n")}`;

    return {
      slug: slugify(card.href.replace("/p/", "")),
      name: card.title,
      sourceUrl: `https://www.renovault.ca${card.href}`,
      collection,
      category: "Luxury Vinyl (LVT)",
      price: card.price,
      badge: card.outOfStock ? "Out of stock" : null,
      description,
      longDescription,
      images: [card.image],
      specs,
      features: FEATURES,
      relatedSlugs: [],
    };
  });

  for (const record of records) {
    record.relatedSlugs = records
      .filter((item) => item.slug !== record.slug && item.collection === record.collection)
      .slice(0, 3)
      .map((item) => item.slug);
  }

  await fs.writeFile(OUTPUT, JSON.stringify(records, null, 2));
  console.log(
    `Wrote ${records.length} Falcon 7 mm vinyl products to ${OUTPUT} (${records.filter((item) => item.badge === "Out of stock").length} out of stock).`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
