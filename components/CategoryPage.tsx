"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { detectColourGroups, getColorSwatch } from "@/lib/colors";
import { BlackFridayBadge } from "./BlackFridayBadge";
import { getProductsByCategory } from "@/lib/api/products.functions";
const SHOWCASE_COLLECTIONS = new Set([
  "Egger Pro",
  "1867 Floors",
  "Handmade",
  "Metro",
  "Lagom",
  "Evolve",
  "Type",
  "Sunset",
  "Woden 6mm",
  "Woden 9mm",
  "Woden 7mm Diamond",
  "Woden 10mm",
  "Woden 11mm",
  "Vermont",
  "Elite",
  "Grand Chateau",
]);
const lifestyle1 = "/images/lifestyle-1.jpg";
const lifestyle2 = "/images/lifestyle-2.jpg";
const lifestyle3 = "/images/lifestyle-3.jpg";

type SalesMessage = {
  title: string;
  sub: string;
};

function hashString(value: string) {
  let h = 0;
  for (let i = 0; i < value.length; i++) {
    h = (h << 5) - h + value.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

function salesMessageFor(slug: string): SalesMessage {
  const hash = hashString(slug);
  const roll = hash % 100;
  if (roll < 70) {
    return {
      title: "Don't Miss Out!",
      sub: `${150 + (hash % 500)}m² ordered in the last 7 days`,
    };
  }
  return { title: "Selling Fast!", sub: "Get it Before it's Gone" };
}

function formatMm(value: number) {
  return `${Number(value.toFixed(1))}mm`;
}

function metricValue(value: string) {
  const mm = value.match(/\((\d+(?:\.\d+)?)\s*mm\)/i) ?? value.match(/\b(\d+(?:\.\d+)?)\s*mm\b/i);
  if (mm) return formatMm(Number(mm[1]));

  const mixedInches = value.match(/(\d+)\s*[- ]\s*(\d+)\/(\d+)\s*(?:"|in\.?)/i);
  if (mixedInches) {
    const total = Number(mixedInches[1]) + Number(mixedInches[2]) / Number(mixedInches[3]);
    return formatMm(total * 25.4);
  }

  const fractionalInches = value.match(/(\d+)\/(\d+)\s*(?:"|in\.?)/i);
  if (fractionalInches) {
    return formatMm((Number(fractionalInches[1]) / Number(fractionalInches[2])) * 25.4);
  }

  const inches = value.match(/(\d+(?:\.\d+)?)\s*(?:"|in\.?)/i);
  if (inches) return formatMm(Number(inches[1]) * 25.4);

  return value.trim();
}

function dimensionsFor(product: Product) {
  const specs = product.specs ?? [];
  const lookup = (label: string) =>
    specs.find((spec) => spec.label.trim().toLowerCase() === label)?.value;

  return [
    { label: "Width", value: lookup("width") },
    { label: "Thickness", value: lookup("thickness") },
    { label: "Length", value: lookup("length") },
  ]
    .filter((item): item is { label: string; value: string } => Boolean(item.value?.trim()))
    .map((item) => ({ label: item.label, value: metricValue(item.value) }));
}

export type Product = {
  slug: string;
  name: string;
  collection: string;
  price: number;
  was?: number;
  img: string;
  badge?: string;
  keywords?: string;
  description?: string;
  specs?: { label: string; value: string }[];
  colourGroups?: string[];
};

export type FilterGroup = {
  label: string;
  options: string[];
  mode?: "filter" | "tag";
};

export type CategoryPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  hero: string;
  filters: FilterGroup[];
  tags?: string[];
  products: Product[];
  faq: { q: string; a: string }[];
  /** If set, fetches additional products from DB by category name and merges with the static `products` array */
  category?: string;
  /** If true, uses a wider container layout */
  wide?: boolean;
  /** If true, the product grid section spans full viewport width */
  productsFullWidth?: boolean;
  /** If true, uses a shorter banner/hero */
  bannerCompact?: boolean;
  /** If true, hides the breadcrumb bar */
  hideBreadcrumb?: boolean;
  /** If true, hides the eyebrow text in the hero */
  hideEyebrow?: boolean;
  /** Custom text for the hero CTA button (default: "Order Free Samples") */
  heroCtaText?: string;
  /** If true, shows the Black Friday promo banner */
  promoBanner?: boolean;
  /** If true, shows every collection instead of only the showcase collections */
  showAllProducts?: boolean;
  /** Number of products shown before the View more button (default: 12) */
  pageSize?: number;
  /** Moves products with longer descriptions to the front of the grid */
  prioritizeDescription?: boolean;
};

type ProductDetailLike = {
  slug: string;
  name: string;
  collection: string;
  price: number;
  was?: number | null;
  images?: string[];
  badge?: string | null;
  description?: string;
  longDescription?: string;
  specs?: { label: string; value: string }[];
  colourGroups?: string[];
};

function productToCard(p: ProductDetailLike): Product {
  return {
    slug: p.slug,
    name: p.name,
    collection: p.collection,
    price: p.price,
    was: p.was ?? undefined,
    img: (p.images ?? [])[0] || "",
    badge: p.badge ?? undefined,
    keywords: (p.specs ?? []).map((spec) => `${spec.label} ${spec.value}`).join(" "),
    description: (p.longDescription || p.description || "").trim(),
    specs: p.specs ?? [],
    colourGroups:
      p.colourGroups ??
      detectColourGroups({ name: p.name, collection: p.collection, specs: p.specs }),
  };
}

function filtersFromSearchParams(params: URLSearchParams): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  for (const raw of params.getAll("filter")) {
    const separator = raw.indexOf(":");
    if (separator < 1) continue;
    const label = raw.slice(0, separator).trim();
    const value = raw.slice(separator + 1).trim();
    if (!label || !value) continue;
    result[label] = [...(result[label] ?? []), value];
  }
  return result;
}

function tagsFromSearchParams(params: URLSearchParams): string[] {
  return [
    ...new Set(
      params
        .getAll("tag")
        .map((tag) => tag.trim())
        .filter(Boolean),
    ),
  ];
}

function groupMode(group: FilterGroup) {
  return group.mode ?? "filter";
}

function optionKey(group: FilterGroup, option: string) {
  return `${groupMode(group)}:${group.label}:${option}`;
}

type FilterOptionListProps = {
  group: FilterGroup;
  counts: Record<string, number>;
  isActive: (group: FilterGroup, option: string) => boolean;
  onToggle: (group: FilterGroup, option: string) => void;
};

function FilterOptionList({ group, counts, isActive, onToggle }: FilterOptionListProps) {
  const showSwatch = group.label === "Colour" || group.label === "Color";
  return (
    <ul className="max-h-72 space-y-2 overflow-auto pr-1 text-sm">
      {group.options.map((option) => (
        <li key={option}>
          <label className="flex cursor-pointer items-center gap-2 text-foreground/80 hover:text-brand">
            <input
              type="checkbox"
              className="accent-brand"
              checked={isActive(group, option)}
              onChange={() => onToggle(group, option)}
            />
            {showSwatch && (
              <span
                className="colour-circle"
                style={{ background: getColorSwatch(option) ?? "#ccc" }}
              />
            )}
            <span className="min-w-0 flex-1">{option}</span>
            <span className="text-xs text-muted-foreground">
              ({counts[optionKey(group, option)] ?? 0})
            </span>
          </label>
        </li>
      ))}
    </ul>
  );
}

type CategoryFilterBarProps = {
  containerClass: string;
  groups: FilterGroup[];
  selectedFilters: Record<string, string[]>;
  activeTags: string[];
  counts: Record<string, number>;
  sortBy: string;
  totalCount: number;
  onSortChange: (value: string) => void;
  onToggle: (group: FilterGroup, option: string) => void;
  onClearGroup: (group: FilterGroup) => void;
  onClearAll: () => void;
};

function CategoryFilterBar({
  containerClass,
  groups,
  selectedFilters,
  activeTags,
  counts,
  sortBy,
  totalCount,
  onSortChange,
  onToggle,
  onClearGroup,
  onClearAll,
}: CategoryFilterBarProps) {
  const [openFilter, setOpenFilter] = useState<string | null>(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const topGroups = groups.slice(0, 3);
  const moreGroups = groups.slice(3);

  const isActive = (group: FilterGroup, option: string) =>
    groupMode(group) === "tag"
      ? activeTags.includes(option)
      : (selectedFilters[group.label] ?? []).includes(option);

  const activeChips = groups.flatMap((group) =>
    (groupMode(group) === "tag"
      ? activeTags.filter((tag) => group.options.includes(tag))
      : (selectedFilters[group.label] ?? []).filter((option) => group.options.includes(option))
    ).map((option) => ({ group, option })),
  );

  return (
    <>
      <section className="border-b border-border bg-white">
        <div className={`${containerClass} py-4`}>
          <div className="grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
            <div aria-hidden="true" className="hidden lg:block" />
            <div
              className="flex flex-wrap items-center justify-center gap-2"
              role="region"
              aria-label="Product filters"
            >
              <strong className="mr-1 text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
                Filters
              </strong>
              {topGroups.map((group) => {
                const key = `${groupMode(group)}-${group.label}`;
                const isOpen = openFilter === key;
                return (
                  <div key={key} className="relative" onMouseLeave={() => setOpenFilter(null)}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`category-filter-${key}`}
                      onClick={() => setOpenFilter(isOpen ? null : key)}
                      className={`flex items-center gap-3 border px-3.5 py-2 text-sm transition hover:bg-cream ${
                        isOpen
                          ? "border-brand bg-cream/70 text-brand"
                          : "border-border text-foreground/80"
                      }`}
                    >
                      {group.label}
                      <span className="text-[10px] leading-none">▾</span>
                    </button>
                    {isOpen && (
                      <div
                        id={`category-filter-${key}`}
                        className="absolute left-0 top-full z-30 mt-2 w-64 border border-border bg-background p-4 shadow-xl"
                      >
                        <FilterOptionList
                          group={group}
                          counts={counts}
                          isActive={isActive}
                          onToggle={onToggle}
                        />
                        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4 text-xs">
                          <button
                            type="button"
                            onClick={() => onClearGroup(group)}
                            className="underline hover:no-underline"
                          >
                            Clear all
                          </button>
                          <button
                            type="button"
                            onClick={() => setOpenFilter(null)}
                            className="border border-[#435d41] bg-[#435d41] px-4 py-2 font-semibold uppercase tracking-wider text-white"
                          >
                            View floors
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
              <button
                type="button"
                onClick={() => setMoreOpen(true)}
                className="flex items-center gap-3 border border-border px-3.5 py-2 text-sm text-foreground/80 transition hover:bg-cream"
              >
                More filters
                <span className="text-base font-medium leading-none">+</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground lg:justify-end">
              <span>{totalCount} products found</span>
              <label className="flex items-center gap-2">
                Sort by
                <select
                  value={sortBy}
                  onChange={(event) => onSortChange(event.target.value)}
                  className="border border-border bg-background px-2 py-1.5 text-xs outline-none focus:border-brand"
                >
                  <option>Most popular</option>
                  <option disabled>Price: low to high</option>
                  <option disabled>Price: high to low</option>
                  <option>New arrivals</option>
                </select>
              </label>
            </div>
          </div>
          {activeChips.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 border-t border-border pt-3 text-xs">
              <span className="font-semibold uppercase tracking-wider text-muted-foreground">
                Active filters
              </span>
              {activeChips.map(({ group, option }) => (
                <button
                  key={`${group.label}-${option}`}
                  type="button"
                  onClick={() => onToggle(group, option)}
                  className="rounded-full border border-brand bg-cream px-3 py-1 text-foreground/80 hover:text-brand"
                >
                  {group.label}: {option} ×
                </button>
              ))}
              <button type="button" onClick={onClearAll} className="underline hover:no-underline">
                Clear all
              </button>
            </div>
          )}
        </div>
      </section>

      {moreOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4"
          onClick={() => setMoreOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="More filters"
            className="flex max-h-[90vh] w-full max-w-4xl flex-col bg-background shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-4">
              <h2 className="font-serif text-2xl font-semibold">More filters</h2>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="text-2xl leading-none text-muted-foreground hover:text-brand"
                aria-label="Close filters"
              >
                ×
              </button>
            </div>
            <div className="grid gap-8 overflow-auto p-6 sm:grid-cols-2">
              {(moreGroups.length ? moreGroups : groups).map((group) => (
                <div key={`${groupMode(group)}-${group.label}`}>
                  <h3 className="mb-3 border-b border-border pb-2 font-serif text-base font-semibold text-brand">
                    {group.label}
                  </h3>
                  <FilterOptionList
                    group={group}
                    counts={counts}
                    isActive={isActive}
                    onToggle={onToggle}
                  />
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-border bg-cream px-6 py-4 text-sm">
              <button type="button" onClick={onClearAll} className="underline hover:no-underline">
                Clear all
              </button>
              <button
                type="button"
                onClick={() => setMoreOpen(false)}
                className="border border-[#435d41] bg-[#435d41] px-6 py-2.5 font-semibold uppercase tracking-wider text-white"
              >
                View floors
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function CategoryPageContent(props: CategoryPageProps) {
  const {
    eyebrow,
    title,
    intro,
    hero,
    filters,
    tags,
    products: staticProducts,
    faq,
    category,
    wide,
    productsFullWidth,
    bannerCompact,
    hideBreadcrumb,
    hideEyebrow,
    heroCtaText,
    promoBanner,
    showAllProducts,
    pageSize,
    prioritizeDescription,
  } = props;
  const containerClass = wide ? "mx-auto max-w-[1600px] px-4" : "mx-auto max-w-7xl px-4";
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const search = searchParams.toString();
  const [dbProducts, setDbProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!category) return;
    getProductsByCategory({ data: { category } })
      .then((rows) => {
        if (Array.isArray(rows)) setDbProducts(rows.map(productToCard));
      })
      .catch(() => {});
  }, [category]);

  const staticSlugs = new Set(staticProducts.map((p) => p.slug));
  const dbBySlug = new Map(dbProducts.map((p) => [p.slug, p]));
  const merged = [
    ...staticProducts.map((product) => {
      const dbProduct = dbBySlug.get(product.slug);
      return dbProduct && (dbProduct.description?.length ?? 0) > (product.description?.length ?? 0)
        ? { ...product, description: dbProduct.description }
        : product;
    }),
    ...dbProducts.filter((p) => !staticSlugs.has(p.slug)),
  ].map((product) => ({
    ...product,
    colourGroups:
      product.colourGroups ??
      detectColourGroups({ name: product.name, collection: product.collection }),
  }));
  const products = showAllProducts
    ? merged
    : merged.filter((p) => SHOWCASE_COLLECTIONS.has(p.collection));

  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>(() =>
    filtersFromSearchParams(new URLSearchParams(search)),
  );
  const [activeTags, setActiveTags] = useState<string[]>(() =>
    tagsFromSearchParams(new URLSearchParams(search)),
  );
  const [sortBy, setSortBy] = useState("Most popular");
  const PAGE_SIZE = pageSize ?? 12;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    const params = new URLSearchParams(search);
    setSelectedFilters(filtersFromSearchParams(params));
    setActiveTags(tagsFromSearchParams(params));
    setVisibleCount(PAGE_SIZE);
  }, [search, PAGE_SIZE]);

  const productRating = useMemo(() => {
    const ratings: Record<string, { stars: number; count: number }> = {};
    const seen = new Set<string>();
    for (const p of products) {
      if (seen.has(p.slug)) continue;
      seen.add(p.slug);
      const h = hashString(p.slug);
      ratings[p.slug] = {
        stars: 3.5 + (h % 15) / 10,
        count: 39 + (h % 52),
      };
    }
    return ratings;
  }, [products]);

  const salesMessages = useMemo(() => {
    const messages: Record<string, SalesMessage> = {};
    const seen = new Set<string>();
    for (const p of products) {
      if (seen.has(p.slug)) continue;
      seen.add(p.slug);
      messages[p.slug] = salesMessageFor(p.slug);
    }
    return messages;
  }, [products]);

  const updateUrl = (nextFilters: Record<string, string[]>, nextTags: string[]) => {
    const params = new URLSearchParams();
    for (const [label, options] of Object.entries(nextFilters)) {
      for (const option of options) params.append("filter", `${label}:${option}`);
    }
    for (const tag of nextTags) params.append("tag", tag);
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const toggleFilter = (label: string, option: string) => {
    const current = selectedFilters[label] ?? [];
    const next = current.includes(option)
      ? current.filter((o) => o !== option)
      : [...current, option];
    const updated = { ...selectedFilters };
    if (next.length) updated[label] = next;
    else delete updated[label];
    setSelectedFilters(updated);
    updateUrl(updated, activeTags);
    setVisibleCount(PAGE_SIZE);
  };

  const toggleTag = (tag: string) => {
    const next = activeTags.includes(tag)
      ? activeTags.filter((item) => item !== tag)
      : [...activeTags, tag];
    setActiveTags(next);
    updateUrl(selectedFilters, next);
    setVisibleCount(PAGE_SIZE);
  };

  const toggleGroupOption = (group: FilterGroup, option: string) => {
    if (groupMode(group) === "tag") toggleTag(option);
    else toggleFilter(group.label, option);
  };

  const clearGroup = (group: FilterGroup) => {
    if (groupMode(group) === "tag") {
      const next = activeTags.filter((tag) => !group.options.includes(tag));
      setActiveTags(next);
      updateUrl(selectedFilters, next);
    } else {
      const next = { ...selectedFilters };
      delete next[group.label];
      setSelectedFilters(next);
      updateUrl(next, activeTags);
    }
    setVisibleCount(PAGE_SIZE);
  };

  const clearAll = () => {
    setSelectedFilters({});
    setActiveTags([]);
    updateUrl({}, []);
    setVisibleCount(PAGE_SIZE);
  };

  const matchesFilter = (product: Product, label: string, option: string): boolean => {
    if (label === "Price") {
      const num = option.match(/\$?(\d+)/g)?.map(Number) ?? [];
      if (option.startsWith("Under")) return product.price < (num[0] ?? Infinity);
      if (option.includes("–"))
        return product.price >= (num[0] ?? 0) && product.price <= (num[1] ?? Infinity);
      if (option.startsWith("Over") || option.startsWith("Above"))
        return product.price >= (num[0] ?? 0);
      return true;
    }
    if (label === "Colour" || label === "Color") {
      const groups = detectColourGroups({ name: option, collection: "", specs: [] });
      const productGroups = product.colourGroups ?? [];
      return groups.some((group) => productGroups.includes(group));
    }
    const text = option.toLowerCase();
    return (
      product.name.toLowerCase().includes(text) ||
      product.collection.toLowerCase().includes(text) ||
      (product.keywords ?? "").toLowerCase().includes(text)
    );
  };

  const productMatchesTag = (product: Product, tag: string) =>
    `${product.name} ${product.collection} ${product.keywords ?? ""}`
      .toLowerCase()
      .includes(tag.toLowerCase());

  const filterCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const group of filters) {
      for (const option of group.options) {
        counts[optionKey(group, option)] =
          groupMode(group) === "tag"
            ? products.filter((product) => productMatchesTag(product, option)).length
            : products.filter((product) => matchesFilter(product, group.label, option)).length;
      }
    }
    return counts;
  }, [filters, products]);

  const filtered =
    Object.keys(selectedFilters).length > 0
      ? products.filter((p) =>
          Object.entries(selectedFilters).every(([label, options]) =>
            options.some((opt) => matchesFilter(p, label, opt)),
          ),
        )
      : products;

  const tagged =
    activeTags.length > 0
      ? filtered.filter((p) => activeTags.some((tag) => productMatchesTag(p, tag)))
      : filtered;

  const sorted = prioritizeDescription
    ? tagged
        .map((product, index) => ({ product, index }))
        .sort((a, b) => {
          const descriptionSort =
            (b.product.description?.length ?? 0) - (a.product.description?.length ?? 0);
          return descriptionSort !== 0 ? descriptionSort : a.index - b.index;
        })
        .map(({ product }) => product)
    : [...tagged];
  // Price sorting disabled

  const visibleProducts = sorted.slice(0, visibleCount);
  const hasMore = visibleCount < sorted.length;
  const totalCount = sorted.length;

  return (
    <div className="bg-white text-foreground">
      {!hideBreadcrumb && (
        <div className="border-b border-border bg-cream">
          <div className={`${containerClass} py-3 text-xs text-muted-foreground`}>
            <Link href="/" className="hover:text-brand">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{title}</span>
          </div>
        </div>
      )}

      {/* Hero */}
      <section
        className="relative border-b border-border bg-cover bg-center min-h-[320px]"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0 bg-foreground/45" />
        <div
          className={`relative ${containerClass} ${bannerCompact ? "py-8 lg:py-12" : "py-20 lg:py-28"} text-background`}
        >
          {!hideEyebrow && <div className="font-script text-3xl opacity-90">{eyebrow}</div>}
          <h1 className="mt-2 max-w-2xl font-serif text-4xl font-semibold leading-tight lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-background/85">{intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="bg-background px-7 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:bg-cream">
              {heroCtaText || "Order Free Samples"}
            </button>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-border bg-background py-6">
        <div
          className={`${containerClass} flex flex-wrap items-center justify-around gap-3 text-xs text-foreground/80`}
        >
          <span>✓ Free XL Samples Next Day</span>
          <span>✓ Price Match Promise</span>
          <span>✓ Reserve &amp; Store for Free</span>
          <span>Excellent ★★★★★ on Trustpilot</span>
        </div>
      </section>

      {promoBanner && (
        <a href="/sale" className="relative block w-full overflow-hidden bg-black">
          <div className="relative mx-auto flex max-w-[1704px] flex-col items-center justify-evenly gap-5 border-y-4 border-[#C8A461] px-4 py-6 sm:px-6 md:flex-row md:gap-12 md:px-10">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8 md:gap-12">
              <div className="flex items-center gap-3 border border-[#C8A461] bg-black px-4 py-2 shadow-lg sm:px-6">
                <img
                  src="/images/roundel_BF_specials_26_1.png"
                  alt="Black Friday Sale"
                  className="h-auto max-w-[90px]"
                />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold uppercase leading-tight tracking-[0.051em] text-white sm:text-[32px] lg:text-[41px]">
                  Black Friday <strong className="text-[#C8A461]">Sale</strong>
                </div>
                <div className="text-sm uppercase tracking-[0.08em] text-white/90 sm:text-lg">
                  Save up to 70% on selected lines
                </div>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="border border-[#C8A461] bg-black px-3 py-1.5 text-center text-white shadow-lg">
                <div className="text-lg font-bold uppercase tracking-wider">
                  Get an <strong className="text-[#C8A461]">Extra 10% OFF</strong>
                </div>
              </div>
              <div className="bg-[#C8A461] px-4 py-1.5 shadow-lg">
                <div className="text-base font-semibold uppercase tracking-wider text-black">
                  Use code: <strong>SAVE10</strong>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold uppercase tracking-[0.08em] text-white">
                Black Friday Event
              </div>
              <div className="mt-1 text-sm font-semibold uppercase tracking-wider text-[#C8A461]">
                Shop the sale →
              </div>
            </div>
          </div>
        </a>
      )}

      {filters.length > 0 && (
        <CategoryFilterBar
          containerClass={containerClass}
          groups={filters}
          selectedFilters={selectedFilters}
          activeTags={activeTags}
          counts={filterCounts}
          sortBy={sortBy}
          totalCount={totalCount}
          onSortChange={(value) => {
            setSortBy(value);
            setVisibleCount(PAGE_SIZE);
          }}
          onToggle={toggleGroupOption}
          onClearGroup={clearGroup}
          onClearAll={clearAll}
        />
      )}

      {/* Layout: filters + grid */}
      <section id="floors" className={`${productsFullWidth ? "w-full" : containerClass} py-12`}>
        {/* Product grid */}
        <div className={productsFullWidth ? "mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-8" : ""}>
          <div className="mb-6 border-b border-border pb-4 text-sm text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{visibleProducts.length}</span>{" "}
            of {totalCount}
          </div>

          {tags && (
            <div className="mb-6 flex flex-wrap gap-2">
              {[...new Set(tags)].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => toggleTag(t)}
                  aria-pressed={activeTags.includes(t)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium capitalize transition ${
                    activeTags.includes(t)
                      ? "border-brand bg-brand text-background"
                      : "border-border bg-cream text-foreground/80 hover:border-brand hover:text-brand"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          )}

          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((p) => (
              <div key={p.slug} className="group flex min-w-0 flex-col">
                <Link href={`/product/${p.slug}`} className="relative block w-full max-w-full">
                  <div className="w-full max-w-full overflow-hidden bg-cream">
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      className="aspect-[16/10] w-full max-w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  {p.badge && (
                    <span className="absolute left-3 -top-1 flex size-16 items-center justify-center overflow-hidden rounded-full bg-sale p-1.5 text-center text-[9px] font-semibold uppercase leading-[1.15] tracking-normal text-background">
                      <span className="block min-w-0 break-words">{p.badge}</span>
                    </span>
                  )}
                  <BlackFridayBadge seed={p.slug} />
                  {salesMessages[p.slug] && (
                    <div className="sales-badge absolute right-2 top-2 z-10 flex max-w-[calc(100%-1rem)] items-start gap-2 rounded border border-[#C8A461] bg-white p-1.5 shadow-lg md:py-2.5 md:pl-2.5 md:pr-5">
                      <img
                        src="/images/icons/icon_64_cart_2.png"
                        alt=""
                        className="h-6 w-6 shrink-0"
                      />
                      <div className="flex min-w-0 flex-col text-sm leading-tight">
                        <div className="break-words font-semibold text-gray-900">
                          {salesMessages[p.slug].title}
                        </div>
                        <div className="break-words text-gray-700">{salesMessages[p.slug].sub}</div>
                      </div>
                    </div>
                  )}
                </Link>
                {dimensionsFor(p).length > 0 && (
                  <div className="product-sizes flex min-w-0 flex-wrap justify-evenly gap-x-2 gap-y-1 border-b py-2.5 text-[13px] leading-[19px] text-gray-700 xl:px-5 2xl:justify-between">
                    {dimensionsFor(p).map((dimension) => (
                      <div key={dimension.label} className="min-w-0 break-words">
                        <span className="label">{dimension.label}:</span>{" "}
                        <span className="value">{dimension.value}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-4 flex flex-1 flex-col text-left">
                  <Link href={`/product/${p.slug}`} className="block min-w-0">
                    <div className="break-words text-xs uppercase tracking-wider text-muted-foreground">
                      {p.collection}
                    </div>
                    <h3 className="mt-1 break-words font-sans text-[19px] font-normal leading-[26px] tracking-normal text-[#202020] group-hover:text-brand">
                      {p.name}
                    </h3>
                  </Link>

                  <div className="mt-3 flex w-full flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-2">
                    <div className="flex min-w-0 flex-col items-start gap-0">
                      {productRating[p.slug] && (
                        <div className="flex items-center gap-1.5 text-sm">
                          <span className="text-yellow-500 text-lg">
                            {"★".repeat(Math.round(productRating[p.slug].stars))}
                          </span>
                          <span className="font-semibold text-foreground">
                            {productRating[p.slug].stars.toFixed(1)}
                          </span>
                          <span className="text-muted-foreground">
                            ({productRating[p.slug].count})
                          </span>
                        </div>
                      )}
                      <span className="text-sm font-bold text-red-600">Stock available</span>
                    </div>

                    <button
                      className="w-full whitespace-normal border border-[#435d41] bg-[#435d41] px-6 py-3.5 text-center text-sm font-normal uppercase tracking-wider text-white transition hover:bg-[#364a34] hover:border-[#364a34] sm:w-auto sm:whitespace-nowrap"
                      style={{
                        fontFamily: "'poppins-local', 'Helvetica Neue', Helvetica, Arial, sans-serif",
                      }}
                    >
                      Get Your Flooring Sample
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                className="border border-[#c8a461] bg-[#c8a461] px-10 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#b89552] hover:border-[#b89552]"
              >
                View more products ({sorted.length - visibleProducts.length} remaining)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Editorial inspiration */}
      <section className="bg-cream py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden">
            <img
              src={lifestyle2}
              alt="Lifestyle"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <div className="font-script text-3xl text-brand">Real homes</div>
            <h2 className="mt-2 font-serif text-4xl font-semibold">See it in a real room first</h2>
            <p className="mt-4 text-foreground/80">
              Order up to 4 free XL samples and try them in your space — natural light, your
              furniture, your taste. We'll deliver next day.
            </p>
            <button className="mt-6 bg-foreground px-7 py-3 text-sm font-semibold uppercase tracking-wider text-background hover:bg-brand">
              Order free samples
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-border bg-background py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="mb-10 text-center">
            <div className="font-script text-3xl text-brand">Help me choose</div>
            <h2 className="font-serif text-4xl font-semibold">Frequently asked</h2>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faq.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-serif text-lg font-semibold">
                  {item.q}
                  <span className="ml-4 text-brand transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-foreground/80">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-sell strip */}
      <section className="bg-brand py-12 text-brand-foreground">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 text-center">
          <img src={lifestyle3} alt="" className="hidden" />
          <div className="font-script text-3xl opacity-90">Need a hand?</div>
          <h2 className="font-serif text-3xl font-semibold">Speak to a flooring specialist</h2>
          <p className="max-w-xl text-brand-foreground/80">
            Free expert advice, 7 days a week — from choosing the right wear layer to working out
            how much you need.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <button className="bg-background px-7 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:bg-cream">
              Call (289) 242-0798
            </button>
            <button className="border border-background/40 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-brand-foreground hover:bg-background/10">
              Book a consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CategoryPage(props: CategoryPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <CategoryPageContent {...props} />
    </Suspense>
  );
}

export const lifestyleImages = { lifestyle1, lifestyle2, lifestyle3 };
