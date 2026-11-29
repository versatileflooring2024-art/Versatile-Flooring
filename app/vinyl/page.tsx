import { CategoryPage } from "@/components/CategoryPage";
import type { FilterGroup, Product } from "@/components/CategoryPage";
import { getAllProducts } from "@/lib/products";
import type { ProductDetail } from "@/lib/products";
import { getProductsByCategory } from "@/lib/api/products.functions";
import { getSeoMetadata } from "@/lib/seo";

const CATEGORY = "Luxury Vinyl (LVT)";
const FALLBACK_IMAGE = "/images/cat-vinyl.jpg";
const ACRONYMS = new Set(["LVT", "SPC", "WPC", "PVC", "HDF", "UFH", "XL"]);

const filters: FilterGroup[] = [
  { label: "Colour", options: ["White", "Grey", "Light", "Medium", "Dark"] },
  {
    label: "Style",
    mode: "tag",
    options: [
      "Waterproof",
      "SPC",
      "WPC",
      "Rigid Core",
      "Glue Down",
      "Click Lock",
      "Floating",
      "Herringbone",
      "Parquet",
      "Tile",
      "Wood Effect",
      "Stone Effect",
    ],
  },
  {
    label: "Features",
    options: ["Waterproof", "Water Resistant", "Rigid Core", "Attached Underlayment"],
  },
  {
    label: "Finish",
    options: [
      "UV Coating",
      "Embossed",
      "Embossed in Register (EIR)",
      "Matte",
      "Antique Wood Texture",
      "Matt Armour",
    ],
  },
  { label: "Thickness", options: ["2mm", "4.4mm", "4.5mm", "5mm", "5.5mm", "7mm", "8mm"] },
  {
    label: "Construction",
    options: ["Glue Down", "Dryback", "Loose Lay", "Click Lock", "SPC", "Floating"],
  },
  {
    label: "Collection",
    options: [
      "Acclima",
      "Andover",
      "Ashton",
      "Ashton 2.0",
      "Cyrus",
      "Fuzion",
      "Twelve Oaks",
      "One2Floor",
      "Woden 6mm",
      "Woden 7mm Diamond",
      "Woden 9mm",
      "Woden 10mm",
      "Woden 11mm",
    ],
  },
];

function cleanName(raw: string): string {
  let name = (raw ?? "").normalize("NFKC").replace(/\s+/g, " ").trim();
  name = name.split("|")[0].split(",")[0].split("(")[0];
  name = name.replace(/\s+\d+(?:\.\d+)?\s*mm\b.*$/i, "");
  name = name.replace(/\s+[–-]\s+.*$/, "");
  name = name.replace(/\s{2,}/g, " ").trim();
  name = name.replace(/\b[A-Z]{3,}\b/g, (word) =>
    ACRONYMS.has(word) ? word : word.charAt(0) + word.slice(1).toLowerCase(),
  );
  if (name && name === name.toLowerCase()) {
    name = name.replace(/\b[a-z0-9]+\b/g, (word) => {
      const upper = word.toUpperCase();
      if (ACRONYMS.has(upper)) return upper;
      return word.charAt(0).toUpperCase() + word.slice(1);
    });
  }
  if (name.length > 52) name = `${name.slice(0, 49).trimEnd()}…`;
  return name || (raw ?? "").trim();
}

function cleanCollection(raw: string): string {
  const name = (raw ?? "")
    .normalize("NFKC")
    .split("(")[0]
    .split(",")[0]
    .replace(/\s+/g, " ")
    .trim();
  return name || "Versatile";
}

function toCard(product: ProductDetail, name: string): Product {
  return {
    slug: product.slug,
    name,
    collection: cleanCollection(product.collection),
    price: product.price,
    was: product.was,
    img: product.images?.[0] || FALLBACK_IMAGE,
    badge: product.badge,
    colourGroups: product.colourGroups,
    description: (product.longDescription || product.description || "").trim(),
    specs: product.specs ?? [],
    keywords: [
      ...(product.specs ?? []).map((spec) => `${spec.label} ${spec.value}`),
      ...(product.features ?? []),
    ].join(" "),
  };
}

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/vinyl",
    title: "Luxury Vinyl Flooring",
    description:
      "Shop waterproof SPC, glue-down and click LVT flooring. Compare wood and stone effects, order free samples and find the right luxury vinyl floor for your home.",
    keywords: ["luxury vinyl flooring", "LVT flooring", "waterproof flooring", "SPC flooring"],
    image: FALLBACK_IMAGE,
  });
}

export const dynamic = "force-dynamic";

export default async function Page() {
  const staticProducts = getAllProducts().filter((product) => product.category === CATEGORY);

  let databaseProducts: ProductDetail[] = [];
  try {
    const rows = await getProductsByCategory({ data: { category: CATEGORY } });
    databaseProducts = (rows ?? []) as unknown as ProductDetail[];
  } catch (error) {
    console.error("Failed to load vinyl products from database", error);
  }

  const latestIdByCollection = new Map<string, number>();
  for (const product of databaseProducts) {
    const id = (product as ProductDetail & { id?: number }).id ?? 0;
    latestIdByCollection.set(
      product.collection,
      Math.max(latestIdByCollection.get(product.collection) ?? 0, id),
    );
  }
  const collectionRank = new Map<string, number>();
  [...latestIdByCollection.entries()]
    .sort((a, b) => b[1] - a[1])
    .forEach(([collection], index) => collectionRank.set(collection, index));

  const fallbackProducts = databaseProducts.length === 0 ? staticProducts : [];
  const ordered = [
    ...fallbackProducts,
    ...[...databaseProducts].sort((a, b) => {
      const priceSort = Number(b.price > 0) - Number(a.price > 0);
      if (priceSort !== 0) return priceSort;
      const rankSort =
        (collectionRank.get(a.collection) ?? Number.MAX_SAFE_INTEGER) -
        (collectionRank.get(b.collection) ?? Number.MAX_SAFE_INTEGER);
      if (rankSort !== 0) return rankSort;
      return (
        ((a as ProductDetail & { id?: number }).id ?? 0) -
        ((b as ProductDetail & { id?: number }).id ?? 0)
      );
    }),
  ];

  const seenSlugs = new Set<string>();
  const products: Product[] = [];

  for (const product of ordered) {
    if (!product?.slug) continue;
    if (/^(vv|navdeep)$/i.test(product.slug) || /navdeep/i.test(product.name ?? "")) continue;
    if (seenSlugs.has(product.slug)) continue;
    seenSlugs.add(product.slug);

    const name = cleanName(product.name ?? product.slug);
    if (!name) continue;
    products.push(toCard(product, name));
  }

  return (
    <CategoryPage
      eyebrow="Vinyl"
      title="Luxury Vinyl Flooring"
      intro="Waterproof, family-friendly and beautifully realistic — discover LVT that recreates oak, stone and herringbone without the upkeep."
      hero="/images/floor-bg.jpg"
      filters={filters}
      productsFullWidth
      hideEyebrow
      bannerCompact
      promoBanner
      heroCtaText="Enquire Now"
      tags={[
        "Waterproof",
        "Water Resistant",
        "SPC",
        "WPC",
        "Rigid Core",
        "Glue Down",
        "Click Lock",
        "Floating",
        "Acclima",
        "Andover",
        "Ashton",
        "Ashton 2.0",
        "Cyrus",
        "Fuzion",
        "Twelve Oaks",
        "One2Floor",
        "Woden 6mm",
        "Woden 7mm Diamond",
        "Woden 9mm",
        "Woden 10mm",
        "Woden 11mm",
      ]}
      products={products}
      showAllProducts
      prioritizeDescription
      pageSize={48}
      faq={[
        {
          q: "Is LVT flooring waterproof?",
          a: "Our SPC click ranges are fully waterproof, making them ideal for kitchens, bathrooms and basements. Glue-down LVT is water-resistant when installed correctly — just wipe up standing water.",
        },
        {
          q: "Can LVT be used with underfloor heating?",
          a: "Yes — most of our LVT floors are compatible with underfloor heating. Check the product page for the recommended maximum temperature and always follow the manufacturer's installation guide.",
        },
        {
          q: "What's the difference between SPC and glue-down LVT?",
          a: "SPC has a rigid stone-plastic core and clicks together with an attached pad, so it is DIY-friendly and fully waterproof. Glue-down LVT is thinner, quieter underfoot and gives a seamless, low-profile finish when fitted by a professional.",
        },
      ]}
    />
  );
}
