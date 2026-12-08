"use client";

import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { ShoppingBag } from "lucide-react";
import { COLOUR_GROUPS, getColorSwatch } from "@/lib/colors";
import { getAllProducts } from "@/lib/products";
import { searchProducts } from "@/lib/api/products.functions";
import { useCart } from "./CartProvider";
const megaEngineered = "/images/engineered/woden-vermont-woodland-room.jpg";
const megaVinyl = "/images/advice-vinyl.webp";
const megaLaminate = "/images/advice-laminate.webp";
const catParquet = "/images/cat-parquet.jpg";
const lifestyle1 = "/images/lifestyle-1.jpg";
const lifestyle2 = "/images/lifestyle-2.jpg";
const lifestyle3 = "/images/lifestyle-3.jpg";

type MegaCol = { title: string; links: string[] };
type SearchProduct = {
  slug: string;
  name: string;
  price: number;
  images: string[];
};
type MegaMenu = {
  cols: MegaCol[];
  feature: { img: string; eyebrow: string; title: string; cta: string };
};

const megaMenus: Record<string, MegaMenu> = {
  "Engineered Wood Flooring": {
    cols: [
      {
        title: "Shop by Room",
        links: ["Living Room", "Kitchen", "Dining Room", "Hallway", "Bedroom"],
      },
      {
        title: "Floor Style",
        links: ["Parquet", "Chevron", "Versailles", "Random Length", "Single Plank", "Rustic"],
      },
      { title: "Colour", links: ["White", "Grey", "Light", "Medium", "Dark"] },
      {
        title: "Finish",
        links: [
          "Wire Brushed",
          "UV Lacquered",
          "Hand Scraped",
          "Light Hand Scraped & Wire Brushed",
          "Smooth",
          "Light Wire Brushed",
        ],
      },
      {
        title: "Plank & Thickness",
        links: ["Narrow Planks", "Wide Plank", "8mm", "10mm", "14mm", "15mm", "19mm", "20mm"],
      },
    ],
    feature: {
      img: megaEngineered,
      eyebrow: "Engineered wood",
      title: "Belize Engineered Oak",
      cta: "Shop engineered",
    },
  },
  "Vinyl (LVT)": {
    cols: [
      {
        title: "Shop by Room",
        links: ["Living Room", "Kitchen", "Bathroom", "Dining Room", "Hallway", "Bedroom"],
      },
      {
        title: "Floor Style",
        links: ["Parquet", "Tile", "Wood Effect", "Stone Effect", "Oak", "Waterproof"],
      },
      { title: "Colour", links: ["White", "Grey", "Light", "Medium", "Dark"] },
      {
        title: "Finish",
        links: [
          "UV Coating",
          "Embossed",
          "Embossed in Register (EIR)",
          "Matte",
          "Antique Wood Texture",
          "Matt Armour",
        ],
      },
      {
        title: "LVT Type",
        links: ["Glue-Down", "Vinyl Click (SPC)", "WSPC Vinyl", "Underlay Attached"],
      },
      { title: "Thickness", links: ["2mm", "3mm", "5mm", "6.5mm", "8mm"] },
    ],
    feature: {
      img: megaVinyl,
      eyebrow: "100% Waterproof",
      title: "Versatile LVT",
      cta: "Shop vinyl",
    },
  },
  Laminate: {
    cols: [
      {
        title: "Shop by Room",
        links: ["Living Room", "Kitchen", "Dining Room", "Hallway", "Bedroom"],
      },
      {
        title: "Floor Style",
        links: ["Wood Effect", "Chevron", "Parquet", "Versailles", "Tile", "Oak", "Rustic"],
      },
      { title: "Colour", links: ["White", "Grey", "Light", "Medium", "Dark"] },
      { title: "Thickness", links: ["8mm", "10mm", "12mm"] },
    ],
    feature: {
      img: megaLaminate,
      eyebrow: "Browse collection",
      title: "Best-value laminate",
      cta: "Shop laminate sale",
    },
  },
  Parquet: {
    cols: [
      {
        title: "Shop by Room",
        links: ["Living Room", "Kitchen", "Dining Room", "Bathroom", "Hallway", "Bedroom"],
      },
      { title: "Floor Style", links: ["Chevron", "Versailles", "Oak Flooring"] },
      { title: "Colour", links: ["White", "Grey", "Light", "Medium", "Dark"] },
      {
        title: "Accessories",
        links: [
          "Underlay",
          "Beading",
          "Skirting Boards",
          "Profiles",
          "Underfloor Heating",
          "Stair Nosing",
        ],
      },
    ],
    feature: {
      img: catParquet,
      eyebrow: "Designer favourite",
      title: "Verona Parquet",
      cta: "Shop parquet",
    },
  },
  "Solid Wood": {
    cols: [
      {
        title: "Shop by Room",
        links: ["Living Room", "Kitchen", "Dining Room", "Hallway", "Bedroom"],
      },
      { title: "Floor Style", links: ["Single Plank", "Parquet"] },
      { title: "Colour", links: ["Light", "Medium", "Dark"] },
      {
        title: "Accessories",
        links: [
          "Underlay",
          "Beading",
          "Skirting Boards",
          "Profiles",
          "Underfloor Heating",
          "Stair Nosing",
        ],
      },
    ],
    feature: {
      img: lifestyle2,
      eyebrow: "Built to last",
      title: "Solid oak, milled in the UK",
      cta: "Shop solid wood",
    },
  },
  Accessories: {
    cols: [
      { title: "Fit Your Floor", links: ["Underlay", "Adhesive", "Fitting Equipment"] },
      {
        title: "Finishing Products",
        links: ["Beading", "Skirting Boards", "Thresholds", "Radiator Pipe Covers", "Stair Nosing"],
      },
      {
        title: "Other Accessories",
        links: ["Cleaning & Maintenance", "Electric Underfloor Heating"],
      },
      {
        title: "Flooring Type",
        links: ["Solid & Engineered Wood", "Laminate", "Luxury Vinyl (LVT)"],
      },
    ],
    feature: {
      img: lifestyle1,
      eyebrow: "Bundle & save",
      title: "Everything for fitting day",
      cta: "Shop accessories",
    },
  },
  Inspiration: {
    cols: [
      {
        title: "By Room",
        links: ["Living Rooms", "Kitchens", "Bedrooms", "Bathrooms", "Hallways", "Open-plan"],
      },
      {
        title: "By Style",
        links: ["Modern", "Scandi", "Country", "Industrial", "Coastal", "Heritage"],
      },
      {
        title: "Guides",
        links: ["How to Measure", "Installation Guides", "Care & Maintenance", "Sustainability"],
      },
      {
        title: "Tools",
        links: ["Sample Box", "Cost Calculator", "Trade Hub", "View all →"],
      },
    ],
    feature: {
      img: lifestyle3,
      eyebrow: "Get inspired",
      title: "Real homes, real floors",
      cta: "Browse the journal",
    },
  },
};

const menuCategories: Record<string, string[]> = {
  "Engineered Wood Flooring": ["Engineered Wood"],
  "Vinyl (LVT)": ["Luxury Vinyl (LVT)"],
  Laminate: ["Laminate"],
  Parquet: ["Parquet"],
  "Solid Wood": ["Solid Wood"],
};

const navItems: { label: string; to?: string }[] = [
  { label: "Engineered Wood Flooring", to: "/engineered-wood" },
  { label: "Vinyl (LVT)", to: "/vinyl" },
  { label: "Laminate", to: "/laminate" },
  { label: "Solid Wood", to: "/solid-wood" },
  { label: "Tile", to: "/tile" },
  { label: "Free Samples", to: "/order-free-samples" },
  { label: "Accessories", to: "/accessories" },
  { label: "Inspiration", to: "/advice-hub" },
  { label: "Get a Quote", to: "/get-quote" },
];

const categoryPaths: Record<string, string> = {
  "Engineered Wood Flooring": "/engineered-wood",
  "Vinyl (LVT)": "/vinyl",
  Laminate: "/laminate",
  Parquet: "/engineered-wood",
  "Solid Wood": "/solid-wood",
  Accessories: "/accessories",
  Inspiration: "/advice-hub",
};

function categoryPath(menu: string) {
  return categoryPaths[menu] ?? "/";
}

function queryUrl(path: string, key: string, value: string) {
  return `${path}?${key}=${encodeURIComponent(value)}`;
}

function filterUrl(path: string, label: string, value: string) {
  return queryUrl(path, "filter", `${label}:${value}`);
}

function accessoryHref(label: string) {
  const map: Record<string, string> = {
    Underlay: "/accessories/fit-your-floor/underlay",
    "Fitting Equipment": "/accessories/fit-your-floor/fitting-equipment",
    "Cleaning & Maintenance": "/advice-hub",
    "Solid & Engineered Wood": "/engineered-wood",
    Laminate: "/laminate",
    "Luxury Vinyl (LVT)": "/vinyl",
  };
  return map[label] ?? "/accessories";
}

function inspirationHref(label: string) {
  if (label === "Sample Box") return "/order-free-samples";
  if (label === "Cost Calculator") return "/vinyl";
  if (label === "Trade Hub") return "/trade-discounts";
  return "/advice-hub";
}

function vinylThicknessOptions(): string[] {
  const values = new Set<string>();
  for (const product of getAllProducts()) {
    if (product.category !== "Luxury Vinyl (LVT)") continue;
    const raw = product.specs?.find((spec) => /^thickness$/i.test(spec.label))?.value;
    const match = raw?.match(/(\d+(?:\.\d+)?)\s*mm/i);
    if (!match) continue;
    const number = Number(match[1]);
    if (!Number.isFinite(number) || number < 2 || number > 8) continue;
    values.add(`${Number.isInteger(number) ? number : number.toFixed(1)}mm`);
  }
  return [...values].sort((a, b) => parseFloat(a) - parseFloat(b));
}

function vinylLvtTypeOptions(): string[] {
  const found = new Set<string>();
  for (const product of getAllProducts()) {
    if (product.category !== "Luxury Vinyl (LVT)") continue;
    const text = [
      ...(product.specs ?? []).flatMap((spec) => [spec.label, spec.value]),
      ...(product.features ?? []),
    ]
      .join(" ")
      .toLowerCase();
    if (/glue[ -]?down|direct glue/.test(text)) found.add("Glue-Down");
    if (/dryback/.test(text)) found.add("Dryback");
    if (/loose[ -]?lay/.test(text)) found.add("Loose Lay");
    if (/click[ -]?lock|vinyl click|unilin|drop buckle/.test(text)) found.add("Click Lock");
    if (/rigid core/.test(text)) found.add("Rigid Core");
    if (/spc|stone plastic composite/.test(text)) found.add("SPC");
    if (/wspc/.test(text)) found.add("WSPC Vinyl");
    if (/spc|rigid core|click[ -]?lock|vinyl click/.test(text)) found.add("Vinyl Click (SPC)");
    if (
      /attached (?:underlay|underlayment|pad)|underlayment:\s*attached|engineered pad/.test(text)
    ) {
      found.add("Underlay Attached");
    }
    if (/\bfloating\b/.test(text)) found.add("Floating");
  }
  const order = [
    "Glue-Down",
    "Dryback",
    "Loose Lay",
    "Click Lock",
    "Rigid Core",
    "SPC",
    "Vinyl Click (SPC)",
    "WSPC Vinyl",
    "Underlay Attached",
    "Floating",
  ];
  const options = order.filter((label) => found.has(label));
  return options.length ? options : ["Glue-Down", "Loose Lay", "Click Lock", "Underlay Attached"];
}

function colourOptions(categories?: string[]): string[] {
  if (!categories?.length) return [];
  const found = new Set<string>();
  for (const product of getAllProducts()) {
    if (!categories.includes(product.category)) continue;
    for (const group of product.colourGroups ?? []) found.add(group);
  }
  return COLOUR_GROUPS.filter((group) => found.has(group));
}

const dynamicMenus: Record<string, MegaMenu> = Object.fromEntries(
  Object.entries(megaMenus).map(([menu, value]) => {
    const categories = menuCategories[menu];
    return [
      menu,
      {
        ...value,
        cols: value.cols.map((col) => {
          if (col.title === "Colour" || col.title === "Shop by Colour") {
            const options = colourOptions(categories);
            return options.length ? { ...col, links: options } : col;
          }
          if (menu === "Vinyl (LVT)" && col.title === "Thickness") {
            return { ...col, links: vinylThicknessOptions() };
          }
          if (menu === "Vinyl (LVT)" && col.title === "LVT Type") {
            return { ...col, links: vinylLvtTypeOptions() };
          }
          return col;
        }),
      },
    ];
  }),
);

function shopAllHref(menu: string) {
  return categoryPath(menu);
}

function menuLinkHref(menu: string, column: string, label: string) {
  if (menu === "Accessories") return accessoryHref(label);
  if (menu === "Inspiration") return inspirationHref(label);
  if (column === "Accessories") return accessoryHref(label);

  const path = categoryPath(menu);
  if (column === "Colour") return filterUrl(path, "Colour", label);
  if (column === "Finish") return filterUrl(path, "Finish", label);
  if (column === "Thickness" || column === "Plank & Thickness") {
    return filterUrl(path, "Thickness", label.replace(/\s*mm$/i, ""));
  }
  if (column === "LVT Type") {
    const map: Record<string, string> = {
      "Glue-Down": "Glue Down",
      Dryback: "Dryback",
      "Loose Lay": "Loose Lay",
      "Click Lock": "Click Lock",
      "Rigid Core": "Rigid Core",
      SPC: "SPC",
      "Vinyl Click (SPC)": "SPC",
      "WSPC Vinyl": "WSPC",
      "Underlay Attached": "Attached Underlayment",
      Floating: "Floating",
    };
    return filterUrl("/vinyl", "Construction", map[label] ?? label);
  }
  if (column === "Floor Style") return queryUrl(path, "tag", label);
  return path;
}

export function Header() {
  const { count, setOpen } = useCart();
  const [query, setQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [dbResults, setDbResults] = useState<SearchProduct[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileMegaOpen, setMobileMegaOpen] = useState<string | null>(null);
  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileMegaOpen(null);
  };
  const searchRef = useRef<HTMLDivElement>(null);
  const allProducts = getAllProducts();

  useEffect(() => {
    if (!query.trim()) {
      setDbResults([]);
      return;
    }
    const q = query.toLowerCase();
    searchProducts({ data: { q } })
      .then(setDbResults)
      .catch(() => {});
  }, [query]);

  const staticResults = query.trim()
    ? allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.collection?.toLowerCase().includes(query.toLowerCase()),
      )
    : [];

  const seen = new Set(staticResults.map((p) => p.slug));
  const combined = [...staticResults, ...dbResults.filter((p) => !seen.has(p.slug))].slice(0, 6);
  const results = combined;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowResults(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-[#895129] border-b border-border text-xs text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-white">
            <Link href="/delivery" className="flex items-center gap-1.5 hover:text-white/80">
              <svg
                className="size-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>{" "}
              Fast, Flexible Delivery
            </Link>
            <Link
              href="/price-match-promise"
              className="flex items-center gap-1.5 hover:text-white/80"
            >
              <svg
                className="size-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>{" "}
              Price Match Promise
            </Link>
            <Link href="/hold-your-stock" className="flex items-center gap-1.5 hover:text-white/80">
              <svg
                className="size-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>{" "}
              Reserve Your Floor — We'll Store it for Free
            </Link>
            <Link href="/trade-discounts" className="flex items-center gap-1.5 hover:text-white/80">
              <svg
                className="size-3.5 shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>{" "}
              Trade Discounts
            </Link>
          </div>
          <div className="flex items-center gap-3 text-white/80 max-sm:hidden">
            <Link href="/login" className="hover:text-white/80">
              My account
            </Link>
            <span>|</span>
            <Link href="/advice-hub" className="hover:text-white/80">
              Help
            </Link>
            <span>|</span>
            <Link href="/request-call-back" className="hover:text-white/80">
              Request a Callback
            </Link>
            <Link
              href="/trade-discounts"
              className="ml-2 rounded-sm bg-foreground px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-background hover:bg-brand"
            >
              Trade
            </Link>
            <Link href="/trade-discounts" className="hover:text-white/80">
              discounts
            </Link>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="border-b border-border bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-5 sm:gap-3 lg:gap-6">
          <Link href="/" className="shrink-0">
            <img
              src="/images/logo.png"
              alt="Versatile Flooring"
              className="h-8 w-auto max-[360px]:max-w-[140px] object-contain sm:h-10"
            />
          </Link>

          <div className="hidden flex-1 md:block" ref={searchRef}>
            <div className="relative">
              <input
                type="search"
                placeholder="What are you searching for?"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowResults(true);
                }}
                onFocus={() => setShowResults(true)}
                className="w-full rounded-sm border border-border bg-gray-100 px-4 py-3 pl-11 text-sm outline-none focus:border-brand focus:bg-gray-100"
              />
              <svg
                className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              {showResults && results.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-80 overflow-auto border border-border bg-background shadow-xl">
                  {results.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/product/${p.slug}`}
                      onClick={() => {
                        setQuery("");
                        setShowResults(false);
                      }}
                      className="flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-cream"
                    >
                      <img src={p.images[0]} alt="" className="size-10 shrink-0 object-cover" />
                      <div>
                        <div className="font-medium text-foreground">{p.name}</div>
                        <div className="text-xs text-muted-foreground">Price on request</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="hidden items-center gap-6 lg:flex">
            <div className="flex items-center gap-2 text-sm">
              <svg
                viewBox="0 0 66.565 48.259"
                className="h-8 w-8 text-foreground"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M159.678,288.964l-11.086-10.246a1.671,1.671,0,0,0-2.359.093l-.65.7a1.645,1.645,0,0,0-1.127-1.619l-14.3-4.836a1.669,1.669,0,0,0-2.116,1.046l-.307.908a1.664,1.664,0,0,0-1.688-1.02l-15.029,1.414a1.668,1.668,0,0,0-1.505,1.818l.09.954a1.666,1.666,0,0,0-1.957-.243L94.5,285.355a1.671,1.671,0,0,0-.633,2.274l18.482,32.751a1.67,1.67,0,0,0,2.274.633l10.251-5.785,1.7-.16,1.619.547,3.7,3.416a1.657,1.657,0,0,0,1.131.444h.067a1.658,1.658,0,0,0,1.16-.535l25.525-27.616a1.669,1.669,0,0,0-.093-2.359Zm-14.447-6.336,2.239-2.422,3.351,3.1c-.235.023-.47.044-.7.08a9.639,9.639,0,0,0-2.125.577c-.63.255-1.488.82-2.251.385a.081.081,0,0,0-.092.132,2.017,2.017,0,0,0,1.976.385,21.968,21.968,0,0,1,2.223-.618,13.434,13.434,0,0,1,1.754-.217l2.254,2.083a5.3,5.3,0,0,0-.718-.042,10.149,10.149,0,0,0-4.234,1.353,42.158,42.158,0,0,1-5.983,2.261ZM124.487,302.44a6.724,6.724,0,0,1,2.113.187,6.406,6.406,0,0,1,2.042.927l.34,3.616a6.415,6.415,0,0,0-2.524-1.235ZM127.742,294l.848,9.007a6.767,6.767,0,0,0-4.4-1.09l-1.677-2.973A23.416,23.416,0,0,0,127.742,294Zm-.169-1.8a9.067,9.067,0,0,1-.537,1.14,15.183,15.183,0,0,1-2.918,3.512c-.6.562-1.228,1.094-1.872,1.615l-1.286-2.281c.326-.375.644-.756.942-1.146a17.874,17.874,0,0,0,3.411-7.28c.027-.131-.206-.156-.243-.029a22.063,22.063,0,0,1-3.7,7.148q-.328.423-.68.834l-1.021-1.809c.063-.076.12-.156.176-.239l.677-.994c.217-.319.442-.643.624-.976s.349-.7.542-1.043c.063-.112-.134-.219-.224-.111-.252.3-.522.588-.783.884a11.021,11.021,0,0,0-.729.968l-.63.9-.967-1.714a34.542,34.542,0,0,1,2.076-3.088,53.507,53.507,0,0,1,6.172-6.558Zm-1.538-16.34.537,5.706a29.071,29.071,0,0,0-6.738,6.537q-1.023,1.334-1.892,2.737l-1.787-3.167c.292-.252.581-.506.869-.758a26.082,26.082,0,0,0,3.423-3.612,23,23,0,0,0,2.469-3.893,13.9,13.9,0,0,0,1.319-3.382Zm-2.134.2c-.14.387-.264.779-.409,1.163a20.417,20.417,0,0,1-.952,2.133,22.8,22.8,0,0,1-2.517,3.855,25.269,25.269,0,0,1-3.266,3.344c-.274.234-.561.455-.856.669l-1.381-2.449a12.259,12.259,0,0,0,2.823-2.966,7.653,7.653,0,0,0,1.45-5.267Zm-5.509.518A10.775,10.775,0,0,1,116.7,281.5a10.6,10.6,0,0,1-2.541,2.626l-1.475-2.615a11.871,11.871,0,0,0,1.643-1.725,4.663,4.663,0,0,0,1.277-2.95Zm-3.559.335a3.471,3.471,0,0,1-.29.9,8.4,8.4,0,0,1-1.22,1.787,12.405,12.405,0,0,1-1.081,1.129l-.645-1.144-.221-2.35Zm-.962,42.4-18.3-32.428.975-.55c.93,1.536,1.855,3.075,2.794,4.606.861,1.4,1.723,2.809,2.545,4.236a.123.123,0,0,0,.216-.118q-.819-1.684-1.646-3.359-.551-1.347-1.113-2.688l-1-2.377c-.148-.352-.289-.711-.434-1.068l8.354-4.715q.823,1.045,1.557,2.157c.313.475.62.953.913,1.44.294.539.644,1.041.949,1.574.06.105.171.392.323.38.27-.021-.323-1.236-.365-1.326-.162-.344-.339-.682-.5-1.025q-.453-.934-.923-1.859c-.322-.632-.637-1.268-.968-1.9l1.151-.649,18.3,32.428-1.667.941c-.326-.611-.654-1.222-1-1.825-1.4-2.468-2.99-4.818-4.5-7.215a.074.074,0,0,0-.13.071c.118.222.233.446.349.67a.051.051,0,0,0,0,.022,11.014,11.014,0,0,0,.936,2.2l1.09,2.345c.683,1.47,1.348,2.953,2.094,4.393l-8.029,4.531q-.35-.618-.728-1.219c-.285-.455-.612-.882-.884-1.345a.134.134,0,0,0-.236.129c.21.476.356.976.554,1.458.189.462.384.921.591,1.374Zm14.7-9.627-1.8-3.2a5.65,5.65,0,0,1,1.728.892,5.415,5.415,0,0,1,.552.5l.237,2.51A3.486,3.486,0,0,0,128.571,309.68Zm.758-26.766-.482-5.4.892-2.638,1.929.653a12.768,12.768,0,0,0-.3,1.3,23.973,23.973,0,0,1-.76,3.126,19.411,19.411,0,0,1-1.267,2.939ZM132.1,313.87l-.64-7.16c.467-.678.9-1.372,1.327-2.067a33.431,33.431,0,0,0,2.987-6.049,25.177,25.177,0,0,0,1.3-6.534c.175-2.191.191-4.42.414-6.6a29.281,29.281,0,0,1,.6-3.614,14.705,14.705,0,0,1,1.306-3.357c.015-.03-.059-.066-.081-.04-2.88,3.314-2.732,7.98-3.063,12.187A26.46,26.46,0,0,1,135,297.224a33.537,33.537,0,0,1-2.878,6.091c-.27.459-.557.911-.846,1.363l-.966-10.806a6.993,6.993,0,0,1,.177-.912,17.664,17.664,0,0,1,1.682-3.785c.75-1.379,1.779-2.62,2.612-3.959.024-.039-.072-.08-.1-.051a27.445,27.445,0,0,0-2.876,3.169A14.936,14.936,0,0,0,130.052,291l-.633-7.083c.135-.188.266-.378.386-.576a16.143,16.143,0,0,0,1.355-2.833,15.337,15.337,0,0,0,.814-3.1c.081-.57.131-1.139.21-1.7l2.955,1-.033-.007c-.185.381-.348.772-.5,1.166a16.633,16.633,0,0,0-.576,1.741c-.16.623-.188,1.278-.324,1.907-.023.106.212.2.245.093.186-.6.514-1.16.756-1.743.225-.544.434-1.093.671-1.632.184-.418.374-.835.559-1.254l7.747,2.62-3.144,9.3,0-.013a14.93,14.93,0,0,1,.8-6.9c.029-.08-.174-.155-.212-.08a12.714,12.714,0,0,0-1.315,4.345,15.268,15.268,0,0,0-.088,2.318,6.19,6.19,0,0,0,.251,2Zm2.161,2.326,1.338-4.092c.129-.006.257-.012.382-.022a9.862,9.862,0,0,0,2.581-.54Zm5.283-5.716a12.648,12.648,0,0,1-3.325,1c-.141.021-.287.04-.436.057l1.426-4.361c.812-.3,1.634-.579,2.479-.815,1.511-.423,3.091-.656,4.6-1.068l.055-.016Zm6.144-6.647a6.041,6.041,0,0,1-.558.257,14.1,14.1,0,0,1-2.617.661,34.317,34.317,0,0,0-4.93,1.287l1.251-3.825.106-.011a35.1,35.1,0,0,0,4.777-.806,37.345,37.345,0,0,0,4.5-1.384c.551-.209,1.09-.44,1.628-.671Zm5.372-5.812a4.073,4.073,0,0,0-1.319.39,46.415,46.415,0,0,1-4.605,1.752,45.142,45.142,0,0,1-4.8,1.212c-.432.086-.866.163-1.3.237l1.6-4.908a4.569,4.569,0,0,0,.773-.207c1.283-.469,2.518-1.012,3.84-1.406s2.654-.687,4.009-.949c1.389-.269,2.826-.386,4.239-.573q.961-.127,1.921-.26Zm5.478-5.927-.238,0a11.544,11.544,0,0,0-1.387.062c-.88.087-1.752.206-2.619.341-.821.129-1.6.35-2.411.52s-1.64.35-2.45.554a32.6,32.6,0,0,0-4.57,1.508c-.682.284-1.321.643-2,.93l1.783-5.453a21.473,21.473,0,0,0,5.945-1.794,16.617,16.617,0,0,1,3.994-1.643,4.443,4.443,0,0,1,2.09.124,4.175,4.175,0,0,1,.84.4l2.773,2.563Z"
                  transform="translate(-93.649 -272.97)"
                />
                <g transform="translate(7.493 10.519)">
                  <path
                    d="M203.756,318.772c-.4,1.125-.868,2.214-1.189,3.369-.3,1.088-.825,2.208-.188,3.467a.259.259,0,0,0,.323.1c1.034-.759.989-2.038,1.126-3.175.146-1.211.135-2.449.2-3.677C204.037,318.735,203.8,318.656,203.756,318.772Z"
                    transform="translate(-170.882 -312.912)"
                  />
                  <path
                    d="M135.807,342.764c.856,1.841,1.726,3.679,2.631,5.5q.662,1.329,1.338,2.65c.238.462.478.921.746,1.366a3.011,3.011,0,0,0,.872,1.05.171.171,0,0,0,.253-.146,2.9,2.9,0,0,0-.37-1.254c-.22-.471-.465-.928-.718-1.383q-.738-1.328-1.494-2.645c-1.008-1.755-2.049-3.5-3.1-5.225A.09.09,0,0,0,135.807,342.764Z"
                    transform="translate(-128.252 -328.293)"
                  />
                  <path
                    d="M145.6,362.853a2.678,2.678,0,0,0,.466-1.775,11.513,11.513,0,0,0-1.034-4.237,10.39,10.39,0,0,0-1.28-2.177A7.35,7.35,0,0,0,142,352.959a.114.114,0,0,0-.155.155c.344.537.754,1.028,1.091,1.572s.675,1.107.963,1.686A13.806,13.806,0,0,1,145.124,360c.138.751.5,3-.9,2.773a2.239,2.239,0,0,1-1.39-1.22c-.386-.621-.76-1.249-1.139-1.874-.873-1.437-1.8-2.838-2.7-4.261a.056.056,0,0,0-.1.056c.819,1.524,1.605,3.064,2.449,4.574.406.725.776,1.491,1.245,2.178a2.459,2.459,0,0,0,1.511,1.134A1.542,1.542,0,0,0,145.6,362.853Z"
                    transform="translate(-130.241 -334.928)"
                  />
                  <path
                    d="M139.323,324.172a.058.058,0,0,0,.1-.056c-1.02-2.192-1.977-4.412-3.031-6.588a37.406,37.406,0,0,0-3.466-6.217c-.069-.092-.229,0-.2.107a37.168,37.168,0,0,0,3.026,6.458C136.905,320,138.143,322.068,139.323,324.172Z"
                    transform="translate(-126.277 -308.126)"
                  />
                  <path
                    d="M121.8,332.6c-.528-1.485-.986-2.986-1.39-4.51a65.666,65.666,0,0,0-2.673-9,11.253,11.253,0,0,0-2.808-4.31c-.128-.107-.347.02-.252.185.77,1.333,1.616,2.6,2.254,4.007a32.023,32.023,0,0,1,1.569,4.448c.86,3.013,1.427,6.157,2.682,9.043a16.815,16.815,0,0,0,2.669,4.437c.044.05.134-.013.1-.071A19.968,19.968,0,0,1,121.8,332.6Z"
                    transform="translate(-114.649 -310.351)"
                  />
                  <path
                    d="M151.827,331.785a44.048,44.048,0,0,0,2.3,8.031,15.983,15.983,0,0,0,2.447,3.963c.033.039.1-.012.074-.055-3.318-4.621-3.582-10.6-5.194-15.886a11.655,11.655,0,0,0-1.878-4.062.1.1,0,0,0-.161.088c.4,1.322.968,2.593,1.379,3.914S151.523,330.439,151.827,331.785Z"
                    transform="translate(-137.006 -316.149)"
                  />
                  <path
                    d="M120.612,305.228c.547.877,1.042,1.783,1.5,2.708a27.116,27.116,0,0,1,2.142,5.9.049.049,0,0,0,.095-.022,26.057,26.057,0,0,0-1.836-6.1,22.385,22.385,0,0,0-1.5-2.788,9.108,9.108,0,0,0-1.91-2.454c-.107-.083-.222.066-.174.167A25.744,25.744,0,0,0,120.612,305.228Z"
                    transform="translate(-117.396 -302.451)"
                  />
                </g>
              </svg>
              <div className="leading-tight">
                <div className="font-semibold">Free Samples</div>
                <div className="text-xs text-muted-foreground">Next-day delivery</div>
              </div>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <button
              onClick={() => {
                setMobileSearchOpen(!mobileSearchOpen);
                setMobileMenuOpen(false);
              }}
              className="flex size-9 items-center justify-center rounded-sm border border-border md:hidden"
              aria-label="Search"
            >
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
            <div className="hidden items-center gap-2 text-xs leading-tight lg:flex">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4 shrink-0 text-muted-foreground"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <div>
                <div className="font-semibold text-foreground">(289) 242-0798</div>
                <div className="text-muted-foreground">Mon–Fri 9am–5pm</div>
              </div>
            </div>
            <button
              onClick={() => setOpen(true)}
              className="relative flex items-center gap-1 rounded-sm border border-border px-2 py-2 text-sm hover:bg-cream sm:gap-2 sm:px-3"
            >
              <ShoppingBag className="size-5" />
              <span className="font-medium max-sm:hidden">Basket ({count})</span>
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex size-5 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background sm:hidden">
                  {count > 9 ? "9+" : count}
                </span>
              )}
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(!mobileMenuOpen);
                setMobileMegaOpen(null);
                setMobileSearchOpen(false);
              }}
              className="flex size-9 items-center justify-center rounded-sm border border-border lg:hidden"
              aria-label="Menu"
            >
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                {mobileMenuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <>
                    <path d="M3 12h18" />
                    <path d="M3 6h18" />
                    <path d="M3 18h18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile search bar */}
        {mobileSearchOpen && (
          <div className="border-t border-border px-4 py-3 md:hidden" ref={searchRef}>
            <div className="relative">
              <input
                type="search"
                placeholder="What are you searching for?"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowResults(true);
                }}
                onFocus={() => setShowResults(true)}
                className="w-full rounded-sm border border-border bg-gray-100 px-4 py-2.5 pl-10 text-sm outline-none focus:border-brand focus:bg-gray-100"
                autoFocus
              />
              <svg
                className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              {showResults && results.length > 0 && (
                <div className="absolute left-0 right-0 top-full z-50 mt-1 max-h-80 overflow-auto border border-border bg-background shadow-xl">
                  {results.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/product/${p.slug}`}
                      onClick={() => {
                        setQuery("");
                        setShowResults(false);
                        setMobileSearchOpen(false);
                      }}
                      className="flex items-center gap-3 px-4 py-3 text-sm transition-colors hover:bg-cream"
                    >
                      <img src={p.images[0]} alt="" className="size-10 shrink-0 object-cover" />
                      <div>
                        <div className="font-medium text-foreground">{p.name}</div>
                        <div className="text-xs text-muted-foreground">Price on request</div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Nav */}
        <nav className="relative">
          {/* Desktop nav */}
          <ul className="mx-auto hidden max-w-7xl flex-nowrap items-center justify-between gap-x-3 px-4 text-[12px] font-medium uppercase tracking-wide lg:flex xl:gap-x-6 xl:text-[15px] xl:tracking-wider">
            {navItems.map((item) => (
              <li key={item.label} className="group static">
                {item.to ? (
                  <Link
                    href={item.to}
                    className="relative block whitespace-nowrap py-4 text-foreground/80 transition-colors hover:text-brand"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-brand transition-all duration-500 group-hover:w-full" />
                  </Link>
                ) : (
                  <Link
                    href="/"
                    className="relative block whitespace-nowrap py-4 text-foreground/80 transition-colors hover:text-brand"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-brand transition-all duration-500 group-hover:w-full" />
                  </Link>
                )}
                {dynamicMenus[item.label] && (
                  <div className="invisible absolute left-0 right-0 top-full z-40 border-t border-border bg-[#f9f2e4] opacity-0 shadow-xl transition-all duration-150 group-hover:visible group-hover:opacity-100">
                    <div className="mx-auto flex max-w-[1600px] gap-8 px-6 py-10">
                      {dynamicMenus[item.label].cols.map((col) => (
                        <div key={col.title} className="min-w-0 flex-1">
                          <div
                            className="mb-2 font-serif text-base font-bold uppercase tracking-[0.12em] text-brand"
                            style={{ WebkitTextStroke: "0.6px currentColor" }}
                          >
                            {col.title}
                          </div>
                          <Link
                            href={shopAllHref(item.label)}
                            className="mb-3 block text-[12px] font-semibold uppercase tracking-wider text-foreground/60 hover:text-brand"
                          >
                            Shop all {col.title} →
                          </Link>
                          <ul className="space-y-2.5 text-base font-normal normal-case tracking-normal text-foreground/80">
                            {col.links.map((l) => {
                              const swatch =
                                col.title === "Shop by Colour" || col.title === "Colour"
                                  ? getColorSwatch(l)
                                  : null;
                              return (
                                <li key={l}>
                                  <Link
                                    href={menuLinkHref(item.label, col.title, l)}
                                    className="flex items-center gap-2 hover:text-brand hover:underline underline-offset-4"
                                  >
                                    {swatch && (
                                      <span
                                        className="colour-circle"
                                        style={{ background: swatch }}
                                      />
                                    )}
                                    {l}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                      <Link
                        href={categoryPath(item.label)}
                        className="group/feat relative block w-72 shrink-0 overflow-hidden bg-cream"
                      >
                        <img
                          src={dynamicMenus[item.label].feature.img}
                          alt=""
                          className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover/feat:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/85 to-transparent p-4 text-background">
                          <div className="text-[11px] uppercase tracking-[0.2em] opacity-80">
                            {dynamicMenus[item.label].feature.eyebrow}
                          </div>
                          <div
                            className="mt-1 font-serif text-base font-bold uppercase leading-tight tracking-[0.12em]"
                            style={{ WebkitTextStroke: "0.6px currentColor" }}
                          >
                            {dynamicMenus[item.label].feature.title}
                          </div>
                          <div className="mt-2 text-[13px] font-semibold uppercase tracking-wider underline underline-offset-4">
                            {dynamicMenus[item.label].feature.cta} →
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </li>
            ))}
            <li>
              <Link href="/sale" className="block whitespace-nowrap py-4 text-sale font-semibold">
                SALE
              </Link>
            </li>
          </ul>

          {/* Mobile nav panel */}
          {mobileMenuOpen && (
            <div className="border-t border-border bg-white px-4 py-4 lg:hidden">
              <ul className="space-y-1">
                {navItems.map((item) => {
                  const hasMega = !!dynamicMenus[item.label];
                  const isOpen = mobileMegaOpen === item.label;
                  return (
                    <li key={item.label}>
                      {hasMega ? (
                        <>
                          <button
                            onClick={() => setMobileMegaOpen(isOpen ? null : item.label)}
                            className="flex w-full items-center justify-between rounded-sm px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:bg-cream hover:text-brand"
                          >
                            {item.label}
                            <svg
                              className={`size-3 transition-transform ${isOpen ? "rotate-180" : ""}`}
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </button>
                          {isOpen && (
                            <div className="ml-3 mt-1 space-y-3 border-l border-border pl-4 pb-2">
                              {item.to && (
                                <Link
                                  href={item.to}
                                  onClick={closeMobileMenu}
                                  className="-ml-1 block rounded-sm px-2 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand hover:bg-cream"
                                >
                                  View all {item.label} →
                                </Link>
                              )}
                              {dynamicMenus[item.label].cols.map((col) => (
                                <div key={col.title}>
                                  <div
                                    className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand"
                                    style={{ WebkitTextStroke: "0.5px currentColor" }}
                                  >
                                    {col.title}
                                  </div>
                                  <ul className="space-y-1">
                                    {col.links.map((l) => {
                                      const swatch =
                                        col.title === "Shop by Colour" || col.title === "Colour"
                                          ? getColorSwatch(l)
                                          : null;
                                      return (
                                        <li key={l}>
                                          <Link
                                            href={menuLinkHref(item.label, col.title, l)}
                                            onClick={closeMobileMenu}
                                            className="flex items-center gap-2 rounded-sm px-2 py-1 text-sm text-foreground/80 hover:bg-cream hover:text-brand"
                                          >
                                            {swatch && (
                                              <span
                                                className="colour-circle"
                                                style={{ background: swatch }}
                                              />
                                            )}
                                            {l}
                                          </Link>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          )}
                        </>
                      ) : item.to ? (
                        <Link
                          href={item.to}
                          onClick={closeMobileMenu}
                          className="block rounded-sm px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-foreground/80 transition-colors hover:bg-cream hover:text-brand"
                        >
                          {item.label}
                        </Link>
                      ) : (
                        <span className="block rounded-sm px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-foreground/80">
                          {item.label}
                        </span>
                      )}
                    </li>
                  );
                })}
                <li>
                  <Link
                    href="/sale"
                    onClick={closeMobileMenu}
                    className="block rounded-sm px-3 py-2.5 text-sm font-medium uppercase tracking-wider text-sale transition-colors hover:bg-cream"
                  >
                    SALE
                  </Link>
                </li>
              </ul>
              {/* Mobile account links */}
              <div className="mt-4 flex items-center gap-3 border-t border-border pt-4 text-xs text-foreground/70">
                <Link href="/login" className="hover:text-brand" onClick={closeMobileMenu}>
                  My account
                </Link>
                <span>|</span>
                <Link href="/advice-hub" className="hover:text-brand" onClick={closeMobileMenu}>
                  Help
                </Link>
                <span>|</span>
                <Link
                  href="/request-call-back"
                  className="hover:text-brand"
                  onClick={closeMobileMenu}
                >
                  Request a Callback
                </Link>
                <Link
                  href="/trade-discounts"
                  onClick={closeMobileMenu}
                  className="ml-2 rounded-sm bg-foreground px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-background hover:bg-brand"
                >
                  Trade
                </Link>
                <Link
                  href="/trade-discounts"
                  onClick={closeMobileMenu}
                  className="hover:text-brand"
                >
                  discounts
                </Link>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}
