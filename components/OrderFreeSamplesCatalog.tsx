"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useCart } from "@/components/CartProvider";
import { BlackFridayBadge } from "./BlackFridayBadge";

export type FilterKey = "type" | "collection" | "feature";
export type Filters = Record<FilterKey, string[]>;
export type FilterOption = { value: string; count: number };
export type FilterGroupConfig = { key: FilterKey; label: string; options: FilterOption[] };
export type QuickFilter = { label: string; image: string; value: string };
export type SampleProduct = {
  slug: string;
  name: string;
  collection: string;
  price: number;
  image: string;
  badge?: string;
  specs: { label: string; value: string }[];
};

type SamplesCatalogProps = {
  products: SampleProduct[];
  filterGroups: FilterGroupConfig[];
  filters: Filters;
  quickFilters: QuickFilter[];
  sort: string;
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};

type NavigationUpdate = {
  filters?: Filters;
  sort?: string;
  page?: number;
};

const FILTER_KEYS: FilterKey[] = ["type", "collection", "feature"];

const SORT_OPTIONS = [
  { value: "recommended", label: "Recommendation" },
  { value: "price-low", label: "Price low to high" },
  { value: "price-high", label: "Price high to low" },
  { value: "name", label: "Name: A-Z" },
] as const;

export function OrderFreeSamplesCatalog({
  products,
  filterGroups,
  filters,
  quickFilters,
  sort,
  page,
  pageSize,
  total,
  totalPages,
}: SamplesCatalogProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [openFilter, setOpenFilter] = useState<FilterKey | null>(null);
  const [sortOpen, setSortOpen] = useState(false);
  const [moreFiltersOpen, setMoreFiltersOpen] = useState(false);

  const navigate = (update: NavigationUpdate) => {
    const params = new URLSearchParams();
    const nextFilters = update.filters ?? filters;

    for (const key of FILTER_KEYS) {
      for (const value of nextFilters[key]) {
        params.append(key, value);
      }
    }

    const nextSort = update.sort ?? sort;
    if (nextSort !== "recommended") params.set("sort", nextSort);

    const nextPage = update.page ?? 1;
    if (nextPage > 1) params.set("page", String(nextPage));

    const query = params.toString();
    startTransition(() => {
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
    });
  };

  const toggleFilter = (key: FilterKey, value: string) => {
    const current = filters[key];
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    navigate({ filters: { ...filters, [key]: next } });
  };

  const clearGroup = (key: FilterKey) => {
    navigate({ filters: { ...filters, [key]: [] } });
  };

  const clearFilters = () => {
    navigate({ filters: { type: [], collection: [], feature: [] } });
  };

  const selectQuickFilter = (value: string) => {
    navigate({ filters: { ...filters, type: value ? [value] : [] } });
    setOpenFilter(null);
    setSortOpen(false);
  };

  const activeCount = FILTER_KEYS.reduce((count, key) => count + filters[key].length, 0);
  const activeChips = filterGroups.flatMap((group) =>
    filters[group.key].map((value) => ({ key: group.key, label: group.label, value })),
  );
  const firstItem = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const lastItem = Math.min(total, page * pageSize);

  return (
    <div aria-busy={isPending}>
      <div className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <div className="flex justify-start gap-3 overflow-x-auto pb-2 lg:justify-center">
            {quickFilters.map((option) => {
              const isActive =
                option.value === ""
                  ? filters.type.length === 0
                  : filters.type.length === 1 && filters.type[0] === option.value;
              return (
                <button
                  key={option.label}
                  type="button"
                  onClick={() => selectQuickFilter(option.value)}
                  className={`flex min-w-[140px] flex-col items-center gap-2 rounded-sm px-4 py-3 transition ${
                    isActive
                      ? "bg-cream text-brand"
                      : "text-foreground/80 hover:bg-cream/60 hover:text-brand"
                  }`}
                >
                  <span className="flex size-20 items-center justify-center overflow-hidden rounded-full bg-cream">
                    <img
                      src={option.image}
                      alt=""
                      className="size-full object-cover"
                      loading="lazy"
                    />
                  </span>
                  <span className="text-xs font-medium">{option.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative mt-5 flex flex-wrap items-center gap-2">
            <span className="mr-1 hidden text-xs font-semibold uppercase tracking-wider text-foreground/70 sm:block">
              Filters
            </span>
            {filterGroups.map((group) => (
              <FilterDropdown
                key={group.key}
                group={group}
                selected={filters[group.key]}
                isOpen={openFilter === group.key}
                onOpen={() => {
                  setOpenFilter(openFilter === group.key ? null : group.key);
                  setSortOpen(false);
                }}
                onClose={() => setOpenFilter(null)}
                onToggle={toggleFilter}
                onClear={() => clearGroup(group.key)}
              />
            ))}
            <button
              type="button"
              onClick={() => {
                setMoreFiltersOpen((open) => !open);
                setOpenFilter(null);
                setSortOpen(false);
              }}
              className={`flex items-center gap-2 border px-3 py-2 text-sm transition ${
                moreFiltersOpen
                  ? "border-brand bg-cream text-brand"
                  : "border-border bg-white text-foreground/80 hover:border-brand/60 hover:text-brand"
              }`}
            >
              More filters <span className="text-base leading-none">+</span>
            </button>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-semibold uppercase tracking-wider text-brand hover:text-brand/80"
              >
                Clear all ({activeCount})
              </button>
            )}
            <SortDropdown
              sort={sort}
              isOpen={sortOpen}
              onToggle={() => {
                setSortOpen((open) => !open);
                setOpenFilter(null);
              }}
              onSortChange={(value) => {
                navigate({ sort: value });
                setSortOpen(false);
              }}
            />
          </div>

          {moreFiltersOpen && (
            <div className="mt-4 border-t border-border pt-5">
              <div className="grid gap-6 sm:grid-cols-3">
                {filterGroups.map((group) => (
                  <FilterGroup
                    key={group.key}
                    group={group}
                    selected={filters[group.key]}
                    onToggle={toggleFilter}
                    onClear={() => clearGroup(group.key)}
                  />
                ))}
              </div>
            </div>
          )}

          {activeChips.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Active filters
              </span>
              {activeChips.map((chip) => (
                <button
                  key={`${chip.key}-${chip.value}`}
                  type="button"
                  onClick={() => toggleFilter(chip.key, chip.value)}
                  className="flex items-center gap-2 rounded-full border border-brand/30 bg-cream px-3 py-1 text-xs text-brand transition hover:border-brand"
                >
                  {chip.label}: {chip.value}
                  <span aria-hidden="true">×</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{total}</span> products found
            {total > 0 && (
              <span className="ml-2">
                Showing {firstItem}-{lastItem}
              </span>
            )}
          </p>
          {isPending && (
            <span className="text-xs uppercase tracking-wider text-brand">Updating…</span>
          )}
        </div>

        {total === 0 ? (
          <div className="py-16 text-center">
            <p className="text-muted-foreground">No products match your filters.</p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-2 text-sm font-semibold text-brand hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
            {totalPages > 1 && (
              <nav
                className="mt-10 flex items-center justify-center gap-2"
                aria-label="Sample pages"
              >
                <button
                  type="button"
                  onClick={() => navigate({ page: page - 1 })}
                  disabled={page <= 1 || isPending}
                  className="border border-border px-4 py-2 text-sm font-semibold uppercase tracking-wider text-foreground/80 transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="px-3 text-sm text-muted-foreground">
                  Page {page} of {totalPages}
                </span>
                <button
                  type="button"
                  onClick={() => navigate({ page: page + 1 })}
                  disabled={page >= totalPages || isPending}
                  className="border border-border px-4 py-2 text-sm font-semibold uppercase tracking-wider text-foreground/80 transition hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function FilterDropdown({
  group,
  selected,
  isOpen,
  onOpen,
  onClose,
  onToggle,
  onClear,
}: {
  group: FilterGroupConfig;
  selected: string[];
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onToggle: (group: FilterKey, value: string) => void;
  onClear: () => void;
}) {
  return (
    <div className="relative">
      <button
        type="button"
        onClick={onOpen}
        aria-expanded={isOpen}
        className={`flex items-center gap-2 border px-3 py-2 text-sm transition ${
          selected.length > 0 || isOpen
            ? "border-brand bg-cream text-brand"
            : "border-border bg-white text-foreground/80 hover:border-brand/60 hover:text-brand"
        }`}
      >
        <span>
          {group.label}
          {selected.length > 0 ? ` (${selected.length})` : ""}
        </span>
        <svg
          className="size-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {isOpen && (
        <div className="absolute left-0 top-full z-30 mt-2 w-64 max-w-[calc(100vw-2rem)] border border-border bg-white p-4 shadow-xl">
          <FilterOptions
            groupKey={group.key}
            options={group.options}
            selected={selected}
            onToggle={onToggle}
          />
          <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
            <button
              type="button"
              onClick={onClear}
              disabled={selected.length === 0}
              className="text-xs font-semibold uppercase tracking-wider text-brand disabled:text-muted-foreground/50"
            >
              Clear all
            </button>
            <button
              type="button"
              onClick={onClose}
              className="bg-brand px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-brand/90"
            >
              View samples
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function FilterGroup({
  group,
  selected,
  onToggle,
  onClear,
}: {
  group: FilterGroupConfig;
  selected: string[];
  onToggle: (group: FilterKey, value: string) => void;
  onClear: () => void;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/70">
          {group.label}
        </h3>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-[11px] font-semibold uppercase tracking-wider text-brand hover:text-brand/80"
          >
            Clear
          </button>
        )}
      </div>
      <FilterOptions
        groupKey={group.key}
        options={group.options}
        selected={selected}
        onToggle={onToggle}
      />
    </div>
  );
}

function FilterOptions({
  groupKey,
  options,
  selected,
  onToggle,
}: {
  groupKey: FilterKey;
  options: FilterOption[];
  selected: string[];
  onToggle: (group: FilterKey, value: string) => void;
}) {
  return (
    <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
      {options.map((option) => (
        <label
          key={option.value}
          className={`flex cursor-pointer items-center justify-between gap-3 text-sm ${
            option.count === 0 ? "opacity-50" : ""
          }`}
        >
          <span className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={selected.includes(option.value)}
              onChange={() => onToggle(groupKey, option.value)}
              className="size-3.5 accent-brand"
            />
            <span>{option.value}</span>
          </span>
          <span className="text-xs text-muted-foreground">({option.count})</span>
        </label>
      ))}
    </div>
  );
}

function SortDropdown({
  sort,
  isOpen,
  onToggle,
  onSortChange,
}: {
  sort: string;
  isOpen: boolean;
  onToggle: () => void;
  onSortChange: (value: string) => void;
}) {
  const currentLabel =
    SORT_OPTIONS.find((option) => option.value === sort)?.label ?? "Recommendation";

  return (
    <div className="relative ml-auto">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className={`flex items-center gap-2 border px-3 py-2 text-sm transition ${
          isOpen
            ? "border-brand bg-cream text-brand"
            : "border-border bg-white text-foreground/80 hover:border-brand/60"
        }`}
      >
        <span className="text-xs uppercase tracking-wider text-muted-foreground">Sort by</span>
        <span className="font-medium">{currentLabel}</span>
        <svg
          className="size-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full z-30 mt-2 w-56 border border-border bg-white py-1 shadow-xl">
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => onSortChange(option.value)}
              className={`block w-full px-4 py-2 text-left text-sm transition hover:bg-cream ${
                option.value === sort ? "font-semibold text-brand" : "text-foreground/80"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductCard({ product }: { product: SampleProduct }) {
  const { addItem, setOpen } = useCart();

  const addSample = () => {
    addItem({
      slug: product.slug,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity: 1,
    });
    setOpen(true);
  };

  return (
    <article className="group flex min-w-0 flex-col">
      <Link href={`/product/${product.slug}`} className="relative block w-full min-w-0 overflow-hidden bg-cream">
        <img
          src={product.image}
          alt={product.name}
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-sm bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground shadow-sm">
            {product.badge}
          </span>
        )}
        <BlackFridayBadge seed={product.slug} />
      </Link>

      <div className="mt-4 flex flex-1 flex-col text-left">
        <Link href={`/product/${product.slug}`} className="block min-w-0">
          <div className="break-words text-xs uppercase tracking-wider text-muted-foreground">
            {product.collection}
          </div>
          <h3 className="mt-1 break-words font-sans text-[19px] font-normal leading-[26px] tracking-normal text-[#202020] transition-colors group-hover:text-brand">
            {product.name}
          </h3>
        </Link>

        {product.specs.length > 0 && (
          <div className="mt-3 flex min-w-0 flex-wrap gap-x-4 gap-y-1 border-y border-border py-2.5 text-[13px] leading-[19px] text-gray-700">
            {product.specs.map((spec) => (
              <div key={spec.label} className="min-w-0 break-words">
                <span className="font-medium">{spec.label}:</span> {spec.value}
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={addSample}
          className="mt-4 w-full border border-[#435d41] bg-[#435d41] px-6 py-3.5 text-center text-sm font-normal uppercase tracking-wider text-white transition hover:border-[#364a34] hover:bg-[#364a34]"
          style={{ fontFamily: "'Poppins', 'Helvetica Neue', Helvetica, Arial, sans-serif" }}
        >
          Get Your Flooring Sample
        </button>
      </div>
    </article>
  );
}
