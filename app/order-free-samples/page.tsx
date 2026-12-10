import Link from "next/link";
import {
  OrderFreeSamplesCatalog,
  type FilterGroupConfig,
  type FilterKey,
  type Filters,
  type QuickFilter,
  type SampleProduct,
} from "@/components/OrderFreeSamplesCatalog";
import { getPublicCatalogueProducts } from "@/lib/products/public-data";
import type { ProductDetail } from "@/lib/products";
import { getSeoMetadata } from "@/lib/seo";

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

type Spec = { label: string; value: string };

const PAGE_SIZE = 24;
const FLOORING_TYPES = [
  "Luxury Vinyl (LVT)",
  "Engineered Wood",
  "Solid Wood",
  "Parquet",
  "Laminate",
];
const SORT_VALUES = new Set(["recommended", "price-low", "price-high", "name"]);
const FILTER_KEYS: FilterKey[] = ["type", "collection", "feature"];
const heroBg = "/images/floor-bg.jpg";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/order-free-samples",
    title: "Order Free Samples",
    description:
      "Browse samples from the full Versatile Flooring range and order unlimited free samples with free delivery.",
    keywords: ["free flooring samples", "order flooring samples", "flooring samples Canada"],
  });
}

export const dynamic = "force-dynamic";

function valuesOf(value: string | string[] | undefined): string[] {
  if (Array.isArray(value)) return value.map((item) => item.trim()).filter(Boolean);
  if (typeof value === "string")
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  return [];
}

function countBy(products: ProductDetail[], valueOf: (product: ProductDetail) => string[]) {
  const counts = new Map<string, number>();
  for (const product of products) {
    for (const value of valueOf(product)) {
      counts.set(value, (counts.get(value) ?? 0) + 1);
    }
  }
  return counts;
}

function specsOf(product: ProductDetail): Spec[] {
  return product.specs.slice(0, 2).map((spec) => ({ label: spec.label, value: spec.value }));
}

function toSampleProduct(product: ProductDetail): SampleProduct {
  return {
    slug: product.slug,
    name: product.name,
    collection: product.collection,
    price: product.price,
    image: product.images[0] ?? "/images/icon-free-samples.webp",
    badge: product.badge,
    specs: specsOf(product),
  };
}

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const allProducts = await getPublicCatalogueProducts();

  const requestedFilters: Filters = {
    type: valuesOf(params.type),
    collection: valuesOf(params.collection),
    feature: valuesOf(params.feature),
  };

  const typeCounts = countBy(allProducts, (product) => [product.category]);
  const collectionCounts = countBy(allProducts, (product) => [product.collection]);
  const featureCounts = countBy(allProducts, (product) => (product.badge ? [product.badge] : []));

  const filters: Filters = {
    type: requestedFilters.type.filter((value) => typeCounts.has(value)),
    collection: requestedFilters.collection.filter((value) => collectionCounts.has(value)),
    feature: requestedFilters.feature.filter((value) => featureCounts.has(value)),
  };

  const filterGroups: FilterGroupConfig[] = [
    {
      key: "type",
      label: "Flooring Type",
      options: FLOORING_TYPES.filter((value) => typeCounts.has(value)).map((value) => ({
        value,
        count: typeCounts.get(value) ?? 0,
      })),
    },
    {
      key: "collection",
      label: "Collection",
      options: [...collectionCounts.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([value, count]) => ({ value, count })),
    },
    {
      key: "feature",
      label: "Feature",
      options: [...featureCounts.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([value, count]) => ({ value, count })),
    },
  ];

  const quickFilters: QuickFilter[] = [
    { label: "All samples", image: "/images/icon-free-samples.webp", value: "" },
    {
      label: "Engineered Wood",
      image: "/images/engineered_flooring_img_png.webp",
      value: "Engineered Wood",
    },
    { label: "Solid Wood", image: "/images/solid_wood_img_png.webp", value: "Solid Wood" },
    { label: "Luxury Vinyl", image: "/images/lvt_img_png.webp", value: "Luxury Vinyl (LVT)" },
    { label: "Laminate", image: "/images/laminate_img_png.webp", value: "Laminate" },
    { label: "Parquet", image: "/images/cat-parquet.webp", value: "Parquet" },
  ].filter((option) => option.value === "" || typeCounts.has(option.value));

  const filtered = allProducts.filter((product) => {
    for (const key of FILTER_KEYS) {
      const selected = filters[key];
      if (selected.length === 0) continue;

      const available =
        key === "type"
          ? [product.category]
          : key === "collection"
            ? [product.collection]
            : product.badge
              ? [product.badge]
              : [];

      if (!selected.some((value) => available.includes(value))) return false;
    }
    return true;
  });

  const requestedSort = valuesOf(params.sort)[0] ?? "recommended";
  const sort = SORT_VALUES.has(requestedSort) ? requestedSort : "recommended";

  if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
  if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const requestedPage = Number.parseInt(valuesOf(params.page)[0] ?? "1", 10);
  const page = Number.isFinite(requestedPage)
    ? Math.min(Math.max(1, requestedPage), totalPages)
    : 1;
  const visibleProducts = filtered
    .slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)
    .map(toSampleProduct);

  return (
    <div className="bg-white text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Order Free Samples</span>
        </div>
      </div>

      <section
        className="relative border-b border-border bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-foreground/45" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 text-background lg:py-16">
          <h1 className="font-serif text-4xl font-semibold leading-tight lg:text-5xl">
            Order Your Unlimited Free Samples
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-background/85 lg:text-base">
            Samples are 100% free with no limit on how many you can order. Free delivery included —
            order today for next-day delivery. Browse our full range below and add your favourites
            to your sample cart.
          </p>
        </div>
      </section>

      <OrderFreeSamplesCatalog
        products={visibleProducts}
        filterGroups={filterGroups}
        filters={filters}
        quickFilters={quickFilters}
        sort={sort}
        page={page}
        pageSize={PAGE_SIZE}
        total={total}
        totalPages={totalPages}
      />
    </div>
  );
}
