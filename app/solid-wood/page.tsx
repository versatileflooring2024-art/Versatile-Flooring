import { CategoryPage } from "@/components/CategoryPage";
import type { FilterGroup, Product } from "@/components/CategoryPage";
import { getAllProducts } from "@/lib/products";
import type { ProductDetail } from "@/lib/products";
import { getProductsByCategory } from "@/lib/api/products.functions";
import { getSeoMetadata } from "@/lib/seo";

const CATEGORY = "Solid Wood";
const FALLBACK_IMAGE = "/images/cat-engineered.jpg";

const filters: FilterGroup[] = [
  { label: "Colour", options: ["Light", "Medium", "Dark"] },
  { label: "Style", mode: "tag", options: ["Single Plank", "Parquet"] },
  { label: "Finish", options: ["Semi-Gloss", "Smooth", "Nail Down"] },
  { label: "Thickness", options: ['3/4"'] },
  { label: "Plank Width", options: ['2 1/4"', '3 1/4"', '4"', '4 1/4"', '5"'] },
  { label: "Grade", options: ["Domestic Collection", "Canadian Hardwood"] },
];

function toCard(product: ProductDetail): Product {
  return {
    slug: product.slug,
    name: product.name,
    collection: product.collection,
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
    path: "/solid-wood",
    title: "Solid Wood Flooring",
    description:
      "Shop Mont Royal and Wickham Domestic solid hardwood flooring in red oak, maple and yellow birch. Nail-down installation with a range of widths and finishes.",
    keywords: ["solid wood flooring", "solid hardwood", "oak flooring", "nail down flooring"],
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
    console.error("Failed to load solid wood products from database", error);
  }

  const source = databaseProducts.length > 0 ? databaseProducts : staticProducts;
  const products = source.map(toCard);

  return (
    <CategoryPage
      eyebrow="Solid Wood"
      title="Solid Wood Flooring"
      intro="A single piece of hardwood through and through. Sandable, refinishable, and engineered by nature to age beautifully for generations."
      hero="/images/bn.png"
      filters={filters}
      productsFullWidth
      hideEyebrow
      bannerCompact
      promoBanner
      products={products}
      showAllProducts
      prioritizeDescription
      pageSize={48}
      tags={[
        "Mont Royal",
        "Wickham",
        "Domestic Collection",
        "Solid Hardwood",
        "Red Oak",
        "Maple",
        "Yellow Birch",
        "Nailed Down",
        "Nail Down",
        "Semi-Gloss",
        "Smooth",
        "North America",
        "Canadian Hardwood",
        "International",
        "Coastal",
        "Tradition",
        '2 1/4"',
        '3 1/4"',
        '3/4"',
        '4"',
        '4 1/4"',
        '5"',
      ]}
      faq={[
        {
          q: "Can solid wood go over underfloor heating?",
          a: "Generally no - solid wood reacts too much to temperature changes. Choose engineered wood for UFH.",
        },
        {
          q: "How often will I need to refinish?",
          a: "Depending on traffic, every 10-15 years. Solid floors can be sanded and refinished 5+ times over their life.",
        },
        {
          q: "Does solid wood need to acclimatise?",
          a: "Yes - 7 to 14 days in the room it's being fitted, so it can stabilise to the temperature and humidity of your home.",
        },
      ]}
    />
  );
}
