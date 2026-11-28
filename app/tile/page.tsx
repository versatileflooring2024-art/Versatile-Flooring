import { CategoryPage } from "@/components/CategoryPage";
import { getProductsByCategory } from "@/lib/api/products.functions";
import type { Product } from "@/components/CategoryPage";
import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/tile",
    title: "Ceramic & Porcelain Tiles",
    description:
      "Shop 1867 Floors ceramic and porcelain tiles in glossy, matte and convex finishes. Handmade, Metro, Lagom and Evolve collections with free samples available.",
    keywords: ["ceramic tiles", "porcelain tiles", "wall and floor tiles", "1867 Floors"],
  });
}

export const dynamic = "force-dynamic";

const hero = "/images/tiles/1867-floors-metro-white-glossy-ceramic-12-x-24-1.jpg";

type TileRow = {
  slug: string;
  name: string;
  collection: string;
  price: number;
  was?: number;
  images?: string[];
  badge?: string;
  specs?: { label: string; value: string }[];
  colourGroups?: string[];
};

export default async function Page() {
  let products: Product[] = [];
  try {
    const rows = (await getProductsByCategory({ data: { category: "Tile" } })) as TileRow[];
    products = [...rows].reverse().map((row) => ({
      slug: row.slug,
      name: row.name,
      collection: row.collection,
      price: row.price,
      was: row.was,
      img: row.images?.[0] || hero,
      badge: row.badge,
      colourGroups: row.colourGroups,
      specs: row.specs ?? [],
      keywords: [
        ...(row.specs ?? []).map((spec) => `${spec.label} ${spec.value}`),
        ...(row.collection === "Type" || row.collection === "Sunset" ? ["Mosaic"] : []),
      ].join(" "),
    }));
  } catch (error) {
    console.error("Failed to load tile products from database", error);
  }

  return (
    <CategoryPage
      eyebrow="Tile"
      title="Ceramic & Porcelain Tiles"
      intro="Glossy, matte and convex finishes in ceramic and porcelain — discover wall and floor tiles that bring texture, light and character to kitchens, bathrooms and living spaces."
      hero={hero}
      filters={[]}
      productsFullWidth
      hideEyebrow
      bannerCompact
      promoBanner
      heroCtaText="Order Free Samples"
      tags={[
        "Mosaic",
        "Glossy",
        "Matte",
        "Glazed",
        "Ceramic",
        "Porcelain",
        "Wall",
        "Floor and Wall",
      ]}
      products={products}
      faq={[
        {
          q: "Are these tiles suitable for floors?",
          a: "Some ranges are designed for both walls and floors, while others are wall-only. Check the Room Suitability line on each product page before ordering.",
        },
        {
          q: "How are these tiles installed?",
          a: "All of our tiles are installed with thin-set adhesive and finished with grout. We recommend a professional tiler for floor areas and wet rooms.",
        },
        {
          q: "What does the PEI rating mean?",
          a: "The PEI abrasion rating shows how well a glazed tile resists wear. Higher numbers suit busier areas, while PEI 1–2 tiles are best for walls and light-traffic floors.",
        },
        {
          q: "Can I order a free tile sample?",
          a: "Yes. Order a free sample of any tile to check the colour, finish and scale in your own space before placing a full order.",
        },
      ]}
    />
  );
}
