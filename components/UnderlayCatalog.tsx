"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BlackFridayBadge } from "./BlackFridayBadge";

type UnderlayProduct = {
  name: string;
  price: number;
  was?: number;
  img: string;
  reviews?: number;
  badge?: { title: string; sub: string };
  surfaces: string[];
  material?: string;
};

const SURFACES = [
  "Engineered Wood",
  "Laminate Flooring",
  "Solid Wood",
  "Luxury Vinyl Tiles",
] as const;

const MATERIALS = ["Foam + Foil", "Foam", "Fibre", "Thermal Foam"] as const;

const PRODUCTS: UnderlayProduct[] = [
  {
    name: "Gold Laminate and Wood Flooring Underlay - 5mm",
    price: 44.98,
    img: "/images/underlay/underlay-gold-5mm.webp",
    reviews: 5,
    badge: { title: "Don't Miss Out!", sub: "4875m² ordered in the last 7 days" },
    surfaces: ["Engineered Wood", "Laminate Flooring", "Solid Wood"],
    material: "Foam + Foil",
  },
  {
    name: "Silver Laminate and Wood Flooring Underlay - 3mm",
    price: 34.98,
    img: "/images/underlay/underlay-silver-3mm.webp",
    reviews: 1,
    badge: { title: "Don't Miss Out", sub: "14370m² ordered in the last 5 days" },
    surfaces: ["Engineered Wood", "Laminate Flooring", "Solid Wood"],
    material: "Foam + Foil",
  },
  {
    name: "Professional Laminate & Wood Flooring Underlay - 7mm",
    price: 69.97,
    img: "/images/underlay/underlay-professional-7mm.webp",
    badge: { title: "Selling Fast!", sub: "Get it Before it's Gone" },
    surfaces: ["Engineered Wood", "Laminate Flooring", "Solid Wood"],
    material: "Foam + Foil",
  },
  {
    name: "Thermo-X UFH Vinyl, Laminate & Wood Flooring Underlay - 1.8mm",
    price: 59.99,
    img: "/images/underlay/underlay-thermo-x-1-8mm.webp",
    badge: { title: "Selling Fast!", sub: "Get it Before it's Gone" },
    surfaces: ["Engineered Wood", "Laminate Flooring", "Solid Wood", "Luxury Vinyl Tiles"],
    material: "Thermal Foam",
  },
  {
    name: "Foam Laminate and Wood Flooring Underlay – 5mm",
    price: 25,
    was: 30,
    img: "/images/underlay/underlay-foam-5mm.webp",
    badge: { title: "Selling Fast!", sub: "Get it Before it's Gone" },
    surfaces: ["Engineered Wood", "Laminate Flooring", "Solid Wood"],
    material: "Foam",
  },
  {
    name: "Fibreboard Laminate and Wood Flooring Underlay – 5.5mm",
    price: 35.99,
    was: 49.98,
    img: "/images/underlay/underlay-fibreboard-5-5mm.webp",
    badge: { title: "Selling Fast!", sub: "Get it Before it's Gone" },
    surfaces: ["Engineered Wood", "Laminate Flooring", "Solid Wood"],
    material: "Fibre",
  },
  {
    name: "Acoustic Foam Laminate and Wood Flooring Underlay - 2mm",
    price: 24.98,
    img: "/images/underlay/underlay-acoustic-foam-2mm.webp",
    reviews: 2,
    badge: { title: "Selling Fast!", sub: "Get it Before it's Gone" },
    surfaces: ["Engineered Wood", "Laminate Flooring", "Solid Wood"],
    material: "Foam",
  },
  {
    name: "Underlay Joint Tape",
    price: 17.99,
    img: "/images/underlay/underlay-joint-tape.webp",
    surfaces: ["Engineered Wood", "Laminate Flooring"],
  },
];

const SORT_OPTIONS = ["Recommendation"];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FilterDropdown({
  label,
  options,
  counts,
  selected,
  onToggle,
  onClear,
}: {
  label: string;
  options: readonly string[];
  counts: Record<string, number>;
  selected: string[];
  onToggle: (option: string) => void;
  onClear: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={`flex items-center gap-4 border px-4 py-2.5 text-sm transition-colors ${
          selected.length > 0 ? "border-brand bg-cream" : "border-border bg-white hover:bg-cream"
        }`}
      >
        <span>
          {label}
          {selected.length > 0 && <span className="ml-1 font-semibold">({selected.length})</span>}
        </span>
        <Chevron open={open} />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-30 mt-2 w-72 border border-border bg-white p-4 shadow-xl">
          <ul className="space-y-3">
            {options.map((option) => {
              const active = selected.includes(option);
              return (
                <li key={option}>
                  <button
                    type="button"
                    onClick={() => onToggle(option)}
                    className="flex w-full items-start gap-3 text-left text-sm hover:text-brand"
                  >
                    <span
                      className={`mt-0.5 flex size-4 shrink-0 items-center justify-center border ${
                        active ? "border-brand bg-brand text-white" : "border-border bg-white"
                      }`}
                    >
                      {active && (
                        <svg viewBox="0 0 24 24" fill="none" className="size-3" aria-hidden="true">
                          <path
                            d="m5 12 4 4L19 6"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                    <span className="flex-1">
                      {option}
                      <span className="ml-1 text-foreground/60">({counts[option] ?? 0})</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onClear();
                setOpen(false);
              }}
              className="mt-4 text-sm underline underline-offset-2 hover:text-brand"
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function SortDropdown({ sort, onChange }: { sort: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-1 whitespace-nowrap font-semibold"
      >
        <span className="hidden sm:inline">Sort By</span>
        <span>{sort}</span>
        <Chevron open={open} />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-30 mt-3 w-56 border border-border bg-white py-2 shadow-xl">
          {SORT_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className={`block w-full px-4 py-2 text-left text-sm hover:bg-cream hover:text-brand ${
                option === sort ? "font-semibold text-brand" : ""
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function Stars() {
  return (
    <span className="flex items-center gap-0.5 text-brand" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} viewBox="0 0 20 20" fill="currentColor" className="size-3.5">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </span>
  );
}

export function UnderlayCatalog() {
  const [selectedSurfaces, setSelectedSurfaces] = useState<string[]>([]);
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([]);
  const [sort, setSort] = useState(SORT_OPTIONS[0]);
  const [expanded, setExpanded] = useState(false);

  const surfaceCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const option of SURFACES) {
      counts[option] = PRODUCTS.filter((product) => product.surfaces.includes(option)).length;
    }
    return counts;
  }, []);

  const materialCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const option of MATERIALS) {
      counts[option] = PRODUCTS.filter((product) => product.material === option).length;
    }
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const items = PRODUCTS.filter((product) => {
      const surfaceMatch =
        selectedSurfaces.length === 0 ||
        selectedSurfaces.some((surface) => product.surfaces.includes(surface));
      const materialMatch =
        selectedMaterials.length === 0 ||
        (product.material ? selectedMaterials.includes(product.material) : false);
      return surfaceMatch && materialMatch;
    });

    if (sort === "Price: Low to High") {
      return [...items].sort((a, b) => a.price - b.price);
    }
    if (sort === "Price: High to Low") {
      return [...items].sort((a, b) => b.price - a.price);
    }
    return items;
  }, [selectedMaterials, selectedSurfaces, sort]);

  const hasFilters = selectedSurfaces.length > 0 || selectedMaterials.length > 0;

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-[1500px] px-5 pb-16 sm:px-8 lg:px-10">
        <nav
          aria-label="Breadcrumb"
          className="hidden items-center gap-2 py-5 text-sm text-foreground/70 md:flex"
        >
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="text-foreground/35">/</span>
          <span>Accessories</span>
          <span className="text-foreground/35">/</span>
          <span>Fit Your Floor</span>
          <span className="text-foreground/35">/</span>
          <span className="text-foreground">Underlay</span>
        </nav>

        <h1 className="my-6 text-center font-serif text-3xl font-normal text-foreground lg:mt-8 lg:text-[40px]">
          Underlay
        </h1>

        <div className="mx-auto max-w-4xl">
          <div
            className="overflow-hidden text-center text-[15px] leading-6 text-foreground/85 sm:text-base"
            style={{ maxHeight: expanded ? 800 : 70 }}
          >
            <p>
              When it comes to laying your new floor, underlay is an important addition. With
              benefits like noise reduction, heat loss prevention and damp-proofing, underlay will
              ensure a seamless flooring installation.
            </p>
            <div className="mt-4 space-y-4">
              <p>
                We offer a range of underlays of different materials and thicknesses. You&apos;ll
                also find a list of benefits alongside each, so you can easily compare your options!
                If you&apos;re looking to reduce noise in a busy household, look for a higher
                decibel rating. Or, if you&apos;re installing underfloor heating, choose an underlay
                that&apos;s UFH compatible.
              </p>
              <p>
                Need help choosing the best option for you? Take a peek at our blog on the{" "}
                <Link href="/advice-hub" className="underline underline-offset-2 hover:text-brand">
                  best underlay for laminate and wood flooring.
                </Link>
              </p>
            </div>
          </div>
          {!expanded && (
            <div className="pointer-events-none relative -mt-16 h-16 bg-gradient-to-t from-white to-transparent" />
          )}
        </div>

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            className="text-sm underline underline-offset-2 hover:text-brand"
          >
            {expanded ? "Read less" : "Read more"}
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-5 border-b border-border pb-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <FilterDropdown
              label="Accessories For"
              options={SURFACES}
              counts={surfaceCounts}
              selected={selectedSurfaces}
              onToggle={(option) =>
                setSelectedSurfaces((current) =>
                  current.includes(option)
                    ? current.filter((item) => item !== option)
                    : [...current, option],
                )
              }
              onClear={() => setSelectedSurfaces([])}
            />
            <FilterDropdown
              label="Material"
              options={MATERIALS}
              counts={materialCounts}
              selected={selectedMaterials}
              onToggle={(option) =>
                setSelectedMaterials((current) =>
                  current.includes(option)
                    ? current.filter((item) => item !== option)
                    : [...current, option],
                )
              }
              onClear={() => setSelectedMaterials([])}
            />
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSelectedSurfaces([]);
                  setSelectedMaterials([]);
                }}
                className="text-sm underline underline-offset-2 hover:text-brand"
              >
                Clear all
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 text-sm sm:gap-3">
            <p className="min-w-0 break-words border-r border-foreground/30 pr-3 sm:whitespace-nowrap">
              <span className="font-semibold">{filtered.length}</span> products found
            </p>
            <SortDropdown sort={sort} onChange={setSort} />
          </div>
        </div>

        <div
          id="products-list"
          className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((product) => (
            <article key={product.name} className="group flex min-w-0 flex-col">
              <div className="relative aspect-[20/13] w-full max-w-full overflow-hidden bg-[#f7f6f2]">
                <img
                  src={product.img}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                {product.badge && (
                  <div className="absolute right-2 top-2 max-w-[72%] border border-brand/40 bg-white/95 px-2 py-1.5 text-left shadow-md">
                    <p className="break-words text-[10px] font-semibold leading-tight text-foreground">
                      {product.badge.title}
                    </p>
                    <p className="break-words text-[9px] leading-tight text-foreground/70">
                      {product.badge.sub}
                    </p>
                  </div>
                )}
                <BlackFridayBadge seed={product.name} />
              </div>

              <div className="mt-3 flex min-h-[22px] items-center gap-1.5 text-[11px]">
                {product.reviews ? (
                  <>
                    <Stars />
                    <span className="font-semibold">({product.reviews} reviews)</span>
                  </>
                ) : (
                  <span className="text-foreground/55">Be the first to review this product</span>
                )}
              </div>

              <h2 className="mt-2 text-[17px] font-normal leading-[1.35] tracking-[0.02em] text-foreground sm:text-[19px]">
                {product.name}
              </h2>

              <div className="mt-auto pt-3">
                {product.was && (
                  <span className="mb-0.5 block text-[11px] font-semibold uppercase tracking-wide text-sale">
                    Special Price
                  </span>
                )}
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="text-2xl font-semibold text-sale">
                    £{product.price.toFixed(2)}
                  </span>
                  {product.was && (
                    <span className="text-sm text-foreground/60">
                      <span className="font-semibold">Was:</span> <s>£{product.was.toFixed(2)}</s>
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="border border-border bg-cream px-6 py-16 text-center">
            <p className="font-serif text-2xl">No underlays match these filters.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedSurfaces([]);
                setSelectedMaterials([]);
              }}
              className="mt-4 text-sm underline underline-offset-2 hover:text-brand"
            >
              Clear all filters
            </button>
          </div>
        )}

        <p className="mt-12 text-center text-sm text-foreground/60">
          Showing all {filtered.length} products
        </p>
      </div>
    </main>
  );
}
