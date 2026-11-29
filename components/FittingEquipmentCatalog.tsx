"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { BlackFridayBadge } from "./BlackFridayBadge";

type FittingProduct = {
  name: string;
  price: number;
  img: string;
};

const PRODUCTS: FittingProduct[] = [
  {
    name: "Chalk White LVT Feature Strip - Pack of 10",
    price: 7.49,
    img: "/images/fitting/fitting-feature-strip.webp",
  },
  {
    name: "Rubber Mallet",
    price: 5.95,
    img: "/images/fitting/fitting-rubber-mallet.webp",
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

export function FittingEquipmentCatalog() {
  const [sort, setSort] = useState(SORT_OPTIONS[0]);

  const products = useMemo(() => {
    if (sort === "Price: Low to High") {
      return [...PRODUCTS].sort((a, b) => a.price - b.price);
    }
    if (sort === "Price: High to Low") {
      return [...PRODUCTS].sort((a, b) => b.price - a.price);
    }
    return PRODUCTS;
  }, [sort]);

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
          <span className="text-foreground">Fitting Equipment</span>
        </nav>

        <h1 className="my-6 text-center font-serif text-3xl font-normal text-foreground lg:mt-8 lg:text-[40px]">
          Fitting Equipment
        </h1>

        <div className="mt-10 flex flex-wrap items-center justify-end gap-2 border-b border-border pb-6 text-sm sm:gap-3">
          <p className="min-w-0 break-words border-r border-foreground/30 pr-3 sm:whitespace-nowrap">
            <span className="font-semibold">{products.length}</span> products found
          </p>
          <SortDropdown sort={sort} onChange={setSort} />
        </div>

        <div
          id="products-list"
          className="mt-8 grid grid-cols-1 gap-x-8 gap-y-12 min-[480px]:grid-cols-2 lg:grid-cols-3"
        >
          {products.map((product) => (
            <article key={product.name} className="group flex min-w-0 flex-col">
              <div className="relative aspect-[20/13] w-full max-w-full overflow-hidden bg-[#f7f6f2]">
                <img
                  src={product.img}
                  alt={product.name}
                  loading="lazy"
                  className="h-full w-full max-w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute right-2 top-2 max-w-[72%] border border-brand/40 bg-white/95 px-2 py-1.5 text-left shadow-md">
                  <p className="break-words text-[10px] font-semibold leading-tight text-foreground">
                    Selling Fast!
                  </p>
                  <p className="break-words text-[9px] leading-tight text-foreground/70">
                    Get it Before it&apos;s Gone
                  </p>
                </div>
                <BlackFridayBadge seed={product.name} />
              </div>

              <div className="mt-3 flex min-h-[22px] items-center text-[11px]">
                <span className="text-foreground/55">Be the first to review this product</span>
              </div>

              <h2 className="mt-2 text-[17px] font-normal leading-[1.35] tracking-[0.02em] text-foreground sm:text-[19px]">
                {product.name}
              </h2>

              <div className="mt-auto pt-3">
                <span className="text-2xl font-semibold text-sale">
                  ${product.price.toFixed(2)}
                </span>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-12 text-center text-sm text-foreground/60">
          Showing all {products.length} products
        </p>
      </div>
    </main>
  );
}
