import { detectColourGroups } from "@/lib/colors";
import { getAllProducts, type ProductDetail } from "@/lib/products";
import { tescobsProducts } from "@/scripts/tescobs-canadian-standard-products";
import canadianStandardEngineered from "@/scripts/canadian-standard-engineered.json";
import northernestEngineered from "@/scripts/northernest-engineered.json";
import oakelCityEngineered from "@/scripts/oakel-city-engineered.json";
import oakelCitySixInch from "@/scripts/oakel-city-6-inch.json";
import tilesJson from "@/scripts/tiles.json";
import weissEngineered from "@/scripts/weiss-engineered.json";
import wodenEngineered from "@/scripts/woden-engineered.json";

type Spec = { label: string; value: string };

type StaticProductInput = {
  slug: string;
  name: string;
  collection: string;
  category?: string;
  price: number;
  was?: number | null;
  images?: string[];
  badge?: string | null;
  rating?: number;
  reviewCount?: number;
  description?: string;
  longDescription?: string;
  features?: string[];
  specs?: Spec[];
  variants?: { label: string; price: number }[];
  relatedSlugs?: string[];
};

type ProductDefaults = {
  category?: string;
  rating?: number;
  reviewCount?: number;
  badge?: string;
};

type WodenSource = {
  slug: string;
  name: string;
  sku: string;
  collection: string;
  category: string;
  price: number;
  description: string;
  images: string[];
  specs: Record<string, string>;
};

type TileSource = {
  slug: string;
  name: string;
  sku: string;
  price: number;
  specs: Record<string, string | number>;
  description: string;
  images: string[];
};

function normalizeProduct(
  product: StaticProductInput,
  fallback: ProductDefaults = {},
): ProductDetail {
  const specs = product.specs ?? [];
  return {
    slug: product.slug,
    name: product.name,
    collection: product.collection,
    category: product.category ?? fallback.category ?? "",
    price: product.price,
    was: product.was ?? undefined,
    images: product.images ?? [],
    badge: product.badge ?? fallback.badge ?? undefined,
    rating: product.rating ?? fallback.rating ?? 4.5,
    reviewCount: product.reviewCount ?? fallback.reviewCount ?? 0,
    description: product.description ?? "",
    longDescription: product.longDescription ?? product.description ?? "",
    features: product.features ?? [],
    specs,
    variants: product.variants ?? [],
    relatedSlugs: product.relatedSlugs ?? [],
    colourGroups: detectColourGroups({
      name: product.name,
      collection: product.collection,
      specs,
    }),
  };
}

function labelFromKey(key: string) {
  return key
    .replace(/_/g, " ")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (character) => character.toUpperCase())
    .replace(/\bPei\b/i, "PEI");
}

function specsFromRecord(record: Record<string, string | number>) {
  return Object.entries(record)
    .filter(([, value]) => String(value).trim().length > 0)
    .map(([key, value]) => ({
      label: labelFromKey(key),
      value: String(value).trim(),
    }));
}

function relatedSlugsFor<T extends { slug: string }>(
  items: T[],
  index: number,
) {
  return [1, 2, 3].map((offset) => items[(index + offset) % items.length].slug);
}

function stripHtml(html: string) {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

const eggerSource = [
  {
    slug: "lasken-oak-epl136-egger-pro-laminate-flooring",
    name: "Egger Pro EPL136 Lasken Oak Laminate Flooring",
    color: "Lasken Oak",
    species: "Oak",
    image: "egger-pro-epl136-lasken-oak.jpg",
    description:
      "Egger Pro EPL136 Lasken Oak is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "olchon-oak-honey-epl144-egger-pro-laminate-flooring",
    name: "Egger Pro EPL144 Olchon Oak Honey Laminate Flooring",
    color: "Olchon Oak Honey",
    species: "Oak",
    image: "egger-pro-epl144-olchon-oak-honey.jpg",
    description:
      "Egger Pro EPL144 Olchon Oak Honey is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "mansonia-walnut-epl109-egger-pro-laminate-flooring",
    name: "Egger Pro EPL109 Mansonia Walnut Laminate Flooring",
    color: "Mansonia Walnut",
    species: "Walnut",
    image: "egger-pro-epl109-mansonia-walnut.jpg",
    description:
      "Egger Pro EPL109 Mansonia Walnut is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "olchon-oak-white-epl141-egger-pro-laminate-flooring",
    name: "Egger Pro EPL141 Olchon Oak White Laminate Flooring",
    color: "Olchon Oak White",
    species: "Oak",
    image: "egger-pro-epl141-olchon-oak-white.jpg",
    description:
      "Egger Pro EPL141 Olchon Oak White is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "valley-oak-mocca-epl016-egger-pro-laminate-flooring",
    name: "Egger Pro EPL016 Valley Oak Mocca Laminate Flooring",
    color: "Valley Oak Mocca",
    species: "Oak",
    image: "egger-pro-epl016-valley-oak-mocca.jpg",
    description:
      "Egger Pro EPL016 Valley Oak Mocca is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "murom-oak-grey-epl138-egger-pro-laminate-flooring",
    name: "Egger Pro EPL138 Murom Oak Grey Laminate Flooring",
    color: "Murom Oak Grey",
    species: "Oak",
    image: "egger-pro-epl138-murom-oak-grey.jpg",
    description:
      "Egger Pro EPL138 Murom Oak Grey is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "sand-beige-olchon-oak-epl142-egger-pro-laminate-flooring",
    name: "Egger Pro EPL142 Sand Beige Olchon Oak Laminate Flooring",
    color: "Sand Beige Olchon Oak",
    species: "Oak",
    image: "egger-pro-epl142-sand-beige-olchon-oak.jpg",
    description:
      "Egger Pro EPL142 Sand Beige Olchon Oak is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "gray-sorgono-pine-epl160-egger-pro-laminate-flooring",
    name: "Egger Pro EPL160 Gray Sorgono Pine Laminate Flooring",
    color: "Gray Sorgono Pine",
    species: "Pine",
    image: "egger-pro-epl160-gray-sorgono-pine.jpg",
    description:
      "Egger Pro EPL160 Gray Sorgono Pine is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "light-nakina-oak-epl163-egger-pro-laminate-flooring",
    name: "Egger Pro EPL163 Light Nakina Oak Laminate Flooring",
    color: "Light Nakina Oak",
    species: "Oak",
    image: "egger-pro-epl163-light-nakina-oak.jpg",
    description:
      "Egger Pro EPL163 Light Nakina Oak is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
  {
    slug: "gray-leoma-walnut-epl161-egger-pro-laminate-flooring",
    name: "Egger Pro EPL161 Gray Leoma Walnut Laminate Flooring",
    color: "Gray Leoma Walnut",
    species: "Walnut",
    image: "egger-pro-epl161-gray-leoma-walnut.jpg",
    description:
      "Egger Pro EPL161 Gray Leoma Walnut is a water resistant laminate floor with an AC4 wear layer and click installation.",
  },
];

const eggerProducts = eggerSource.map((product, index) =>
  normalizeProduct(
    {
      slug: product.slug,
      name: product.name,
      collection: "Egger Pro",
      category: "Laminate",
      price: 3.49,
      images: [`/images/egger-pro/${product.image}`],
      badge: "Water Resistant",
      description: product.description,
      longDescription: product.description,
      features: [
        "Water resistant surface",
        "AC4 wear rating",
        "Click-lock installation",
        "12 mm boards",
        "Made in Germany",
      ],
      specs: [
        { label: "Thickness", value: "12 mm" },
        { label: "Wear Layer", value: "AC4" },
        { label: "Colour", value: product.color },
        { label: "Species", value: product.species },
        { label: "Collection", value: "Egger Pro" },
        { label: "Category", value: "Laminate" },
        { label: "Finish", value: "Water Resistant" },
      ],
      relatedSlugs: relatedSlugsFor(eggerSource, index),
    },
    { rating: 4.5 },
  ),
);

const wodenSources = wodenEngineered as unknown as WodenSource[];
const wodenProducts = wodenSources.map((product, index) => {
  const specs = specsFromRecord(product.specs);
  if (product.sku) specs.push({ label: "Product Code", value: product.sku });
  return normalizeProduct(
    {
      ...product,
      category: product.category || "Engineered Wood",
      badge: "New",
      features: specs.slice(0, 8).map((spec) => `${spec.label}: ${spec.value}`),
      specs,
      relatedSlugs: relatedSlugsFor(wodenSources, index),
    },
    { rating: 4.5 },
  );
});

const tileSources = tilesJson as unknown as TileSource[];
const tileProducts = tileSources.map((tile, index) => {
  const description = stripHtml(tile.description);
  const specs = specsFromRecord(tile.specs);
  return normalizeProduct(
    {
      slug: tile.slug,
      name: tile.name,
      collection: String(tile.specs.collection ?? "1867 Floors"),
      category: "Tile",
      price: Math.round(tile.price * 10.7639 * 100) / 100,
      images: tile.images,
      badge: "Clearance",
      description,
      longDescription: description,
      features: specs.slice(0, 8).map((spec) => `${spec.label}: ${spec.value}`),
      specs,
      relatedSlugs: relatedSlugsFor(tileSources, index),
    },
    { rating: 4.5 },
  );
});

const staticProductSources: StaticProductInput[] = [
  ...getAllProducts(),
  ...(canadianStandardEngineered as unknown as StaticProductInput[]),
  ...(northernestEngineered as unknown as StaticProductInput[]),
  ...(oakelCityEngineered as unknown as StaticProductInput[]),
  ...(oakelCitySixInch as unknown as StaticProductInput[]),
  ...(weissEngineered as unknown as StaticProductInput[]),
  ...(tescobsProducts as unknown as StaticProductInput[]),
  ...wodenProducts,
  ...eggerProducts,
  ...tileProducts,
];

export const staticProductsBySlug = new Map<string, ProductDetail>();
for (const product of staticProductSources) {
  const normalized = product as ProductDetail;
  if (!staticProductsBySlug.has(normalized.slug)) {
    staticProductsBySlug.set(normalized.slug, normalized);
  }
}
export const staticProducts = [...staticProductsBySlug.values()];

export function withVerifiedProductContent(product: ProductDetail): ProductDetail {
  if (product.slug !== "versatile-belize" && product.slug !== "versatile-arizona") return product;
  const verified = staticProductsBySlug.get(product.slug);
  if (!verified) return product;
  return {
    ...product,
    collection: verified.collection,
    description: verified.description,
    longDescription: verified.longDescription,
    features: verified.features,
    specs: verified.specs,
  };
}

