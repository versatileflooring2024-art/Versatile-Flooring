"use client";

import { useCart } from "./CartProvider";
import { toast } from "sonner";
import Link from "next/link";
import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { getColorSwatch } from "@/lib/colors";
import type { ProductDetail } from "@/lib/products";
const catVinyl = "/images/cat-vinyl.jpg";
const catEngineered = "/images/cat-engineered.jpg";
const catParquet = "/images/cat-parquet.jpg";
const lifestyle1 = "/images/lifestyle-1.jpg";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { createCallbackRequest } from "@/lib/api/callbacks.functions";
import { BlackFridayBadge } from "./BlackFridayBadge";

type ProductSpec = { label: string; value: string };
type SpecSection = "Dimensions" | "Specifications" | "Appearance" | "Installation";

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

function EngravedProductWatermark() {
  return (
    <div
      aria-hidden={true}
      className="pointer-events-none absolute inset-0 z-[5] flex items-end justify-start p-4"
    >
      <img
        src="/images/vf-logo-full-v3-white-1.webp"
        alt=""
        draggable={false}
        className="w-1/2 max-w-[360px] select-none object-contain"
        style={{
          opacity: 0.55,
          filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.75)) drop-shadow(0 0 1px rgba(0,0,0,0.55))",
        }}
      />
    </div>
  );
}

const SPEC_SECTIONS: Record<SpecSection, string[]> = {
  Dimensions: [
    "Length",
    "Width",
    "Thickness",
    "Wear Layer",
    "Pack Size",
    "Pack Coverage",
    "SQFT Per Box",
    "Pack Weight",
    "Packaging",
    "Pieces per Carton",
    "Planks per Pack",
    "Cartons per Pallet",
    "Plank Size",
    "Panel Size",
    "Block Size",
    "Size",
    "Dimensions",
    "Carton Size",
    "Carton Weight",
    "Thickness Range",
    "Width Range",
  ],
  Specifications: [
    "Product",
    "Product Code",
    "Brand",
    "Collection",
    "Category",
    "Product Type",
    "Sub-category",
    "Type Of Laminate",
    "Construction",
    "Core",
    "Material",
    "Waterproof",
    "Water Absorption",
    "Warranty",
    "Residential Warranty",
    "Commercial Warranty",
    "Availability",
    "Sold By",
    "Frost Resistance",
    "Fire Rating",
    "Wear Rating",
    "Acoustic Rating",
    "Certifications",
    "Country Of Origin",
    "Pet Friendly",
    "Fade Resistant",
    "Series",
  ],
  Appearance: [
    "Finish",
    "Surface",
    "Species",
    "Wood Type",
    "Grade",
    "Colour",
    "Colour Variation",
    "Gloss Level",
    "Plank Style",
    "Style",
    "Look",
    "Edge Profile",
    "Edge Detail",
    "V-Groove",
    "Janka Hardness",
    "Texture",
  ],
  Installation: [
    "Installation Method",
    "Joining Method",
    "Installation Grade",
    "Underlayment",
    "Room Suitability",
    "Applications",
    "Radiant Heat",
  ],
};

const SPEC_LABEL_ALIASES: Record<string, string> = {
  color: "Colour",
  level: "Grade",
  shade: "Colour",
  tone: "Colour",
  "colour group": "Colour",
  "product color": "Colour",
  "colour name": "Colour",
  "brand name": "Brand",
  dimensions: "Size",
  dimension: "Size",
  "plank dimensions": "Size",
  "size(mm)": "Size",
  "size(in.)": "Size",
  "length(mm)": "Length",
  "width(mm)": "Width",
  "thickness(mm)": "Thickness",
  "length(in.)": "Length",
  "width(in.)": "Width",
  "thickness(in.)": "Thickness",
  "wear layer thickness": "Wear Layer",
  wearlayer: "Wear Layer",
  "surface finish": "Finish",
  "surface:": "Surface",
  texture: "Surface",
  structure: "Construction",
  installation: "Installation Method",
  "installation option": "Installation Grade",
  "lock system": "Joining Method",
  "locking system": "Joining Method",
  "click system": "Joining Method",
  "built-in underlayment": "Underlayment",
  "underpad attached": "Underlayment",
  underpad: "Underlayment",
  "water resistance": "Waterproof",
  "water resistance level": "Waterproof",
  certification: "Certifications",
  "emission class": "Certifications",
  "sq feet per box": "Pack Coverage",
  "coverage per box": "Pack Coverage",
  coverage: "Pack Coverage",
  packing: "Pack Coverage",
  "boxes per pallet": "Cartons per Pallet",
  "weight per box": "Pack Weight",
  "ac rating": "Wear Rating",
  "residential warranty": "Residential Warranty",
  "commercial warranty": "Commercial Warranty",
  "warranty(residential)": "Residential Warranty",
  "warranty(commercial)": "Commercial Warranty",
  "recommended room type": "Room Suitability",
  "suitable location": "Room Suitability",
  "suitable for": "Room Suitability",
  rating: "Wear Rating",
  "menu thickness": "Thickness",
  "pcs/box": "Pieces per Carton",
  "m2/box": "Pack Coverage",
  "sqft/box": "SQFT Per Box",
  "box/skid": "Cartons per Pallet",
  "weight(kg/box)": "Pack Weight",
  "weight(lb/box)": "Pack Weight",
  appearance: "Look",
  "bevelled edges": "Edge Detail",
  bevel: "Edge Detail",
};

function normalizeSpecLabel(label: string) {
  const trimmed = label.trim().replace(/\s+/g, " ");
  return SPEC_LABEL_ALIASES[trimmed.toLowerCase()] || trimmed;
}

function groupSpecs(specs: ProductSpec[]): Record<SpecSection, ProductSpec[]> {
  const byLabel = new Map<string, ProductSpec>();
  for (const spec of specs ?? []) {
    const label = normalizeSpecLabel(spec.label || "");
    const value = spec.value?.trim();
    const key = label.toLowerCase();
    if (key && value && !byLabel.has(key)) {
      byLabel.set(key, { label, value });
    }
  }

  const assigned = new Set<string>();
  const groups: Record<SpecSection, ProductSpec[]> = {
    Dimensions: [],
    Specifications: [],
    Appearance: [],
    Installation: [],
  };

  for (const section of Object.keys(SPEC_SECTIONS) as SpecSection[]) {
    for (const label of SPEC_SECTIONS[section]) {
      const key = label.toLowerCase();
      const spec = byLabel.get(key);
      if (spec && !assigned.has(key)) {
        groups[section].push({ label, value: spec.value });
        assigned.add(key);
      }
    }
  }

  for (const [key, spec] of byLabel) {
    if (!assigned.has(key)) {
      groups.Specifications.push(spec);
    }
  }

  return groups;
}

export function ProductPage({
  product,
  collectionProducts: collectionProductsProp,
  relatedProducts,
}: {
  product: ProductDetail;
  collectionProducts?: ProductDetail[];
  relatedProducts?: ProductDetail[];
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [addedToCart, setAddedToCart] = useState(false);
  const [sqmInput, setSqmInput] = useState(0);
  const [includeWastage, setIncludeWastage] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [roomLength, setRoomLength] = useState(0);
  const [roomWidth, setRoomWidth] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [expertOpen, setExpertOpen] = useState(false);
  const [expertSubmitting, setExpertSubmitting] = useState(false);
  const [expertSubmitted, setExpertSubmitted] = useState(false);
  const [expertError, setExpertError] = useState("");
  const [expertForm, setExpertForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
  });
  const { addItem, setOpen } = useCart();
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const salesMessage = salesMessageFor(product.slug);

  const onExpertSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setExpertError("");
    setExpertSubmitting(true);
    try {
      await createCallbackRequest({
        data: {
          ...expertForm,
          newsletterOptIn: false,
          productSlug: product.slug,
          productName: product.name,
        },
      });
      setExpertSubmitted(true);
      setExpertForm({ firstName: "", lastName: "", phone: "", email: "" });
    } catch {
      setExpertError("Sorry, we couldn't send your request. Please call us on (289) 242-0798.");
    } finally {
      setExpertSubmitting(false);
    }
  };

  useEffect(() => {
    if (paused || product.images.length <= 1) return;
    const interval = setInterval(() => {
      setSelectedImage((i) => (i + 1) % product.images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [paused, product.images.length]);

  // Prices hidden site-wide: use request-quote flow.
  // Golden Hour specifications are verified against Toucan Flooring SKU TFSPC511-F.
  const goldenHourSpecs: ProductSpec[] = [
    { label: "Product Code", value: "TFSPC511-F" },
    { label: "Product Type", value: "SP5 luxury vinyl plank (SPC)" },
    { label: "Length", value: "1520 mm (59.85 in.)" },
    { label: "Width", value: "230 mm (9.06 in.)" },
    { label: "Thickness", value: "6 mm (0.30 in.)" },
    { label: "Wear Layer", value: "20 mil" },
    { label: "Pack Coverage", value: "2.7968 m²" },
    { label: "SQFT Per Box", value: "30.11 sq. ft." },
    { label: "Pieces per Carton", value: "8 planks" },
    { label: "Pack Weight", value: "18.3 kg (40.35 lb)" },
    { label: "Cartons per Pallet", value: "44 boxes" },
    { label: "Waterproof", value: "100% waterproof" },
    { label: "Residential Warranty", value: "30 years" },
    { label: "Commercial Warranty", value: "10 years" },
    { label: "Certifications", value: "FloorScore certified; low VOC" },
    { label: "Surface", value: "Real Antique Wood Texture" },
    { label: "Shade", value: "Light" },
    { label: "Tone", value: "Warm" },
    { label: "Colour", value: "Beige & Tan" },
    { label: "Joining Method", value: "Drop-lock click system" },
    { label: "Underlayment", value: "1.5 mm pre-attached pad" },
    { label: "Installation Method", value: "Floating click-lock installation" },
    { label: "Room Suitability", value: "Residential and light commercial spaces" },
  ];
  const goldenHourLabels = new Set(goldenHourSpecs.map((spec) => normalizeSpecLabel(spec.label).toLowerCase()));
  // Oak Mocha details verified against the RenoShop product listing.
  const oakMochaSpecs: ProductSpec[] = [
    { label: "Product Type", value: "Engineered hardwood flooring" },
    { label: "Wood Species", value: "Oak" },
    { label: "Length", value: "1210 mm (48 in.)" },
    { label: "Width", value: "165 mm (6.5 in.)" },
    { label: "Thickness", value: "19.05 mm (3/4 in.)" },
    { label: "Pack Coverage", value: "Approximately 21.49 sq. ft. per box" },
    { label: "SQFT Per Box", value: "21.49 sq. ft." },
    { label: "Finish", value: "UV lacquer" },
    { label: "Surface", value: "Wire brushed" },
    { label: "Colour", value: "Mocha" },
  ];
  const oakMochaLabels = new Set(oakMochaSpecs.map((spec) => normalizeSpecLabel(spec.label).toLowerCase()));
  const displaySpecs =
    product.slug === "versatile-golden-hour"
      ? [...(product.specs ?? []).filter((spec) => !goldenHourLabels.has(normalizeSpecLabel(spec.label).toLowerCase())), ...goldenHourSpecs]
      : product.slug === "versatile-oak-mocha"
        ? [...(product.specs ?? []).filter((spec) => !oakMochaLabels.has(normalizeSpecLabel(spec.label).toLowerCase())), ...oakMochaSpecs]
        : product.specs ?? [];
  const specGroups = groupSpecs(displaySpecs);
  const descriptionParagraphs = (product.longDescription?.trim() || product.description || "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " ").trim())
    .filter(Boolean);
  const suggestedProducts = useMemo(() => {
    const seen = new Set<string>([product.slug]);
    return [...(relatedProducts ?? []), ...(collectionProductsProp ?? [])]
      .filter((item) => {
        if (seen.has(item.slug)) return false;
        seen.add(item.slug);
        return true;
      })
      .slice(0, 15);
  }, [product, relatedProducts, collectionProductsProp]);

  const collectionProducts = useMemo(() => {
    const others = (collectionProductsProp ?? [])
      .filter((item) => item.collection === product.collection && item.slug !== product.slug)
      .slice(0, 4);
    return [product, ...others].slice(0, 5);
  }, [product, collectionProductsProp]);

  const [relatedEmblaRef, relatedEmblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    slidesToScroll: 1,
  });
  const [relatedPrevDisabled, setRelatedPrevDisabled] = useState(true);
  const [relatedNextDisabled, setRelatedNextDisabled] = useState(true);

  const onRelatedSelect = useCallback(() => {
    if (!relatedEmblaApi) return;
    setRelatedPrevDisabled(!relatedEmblaApi.canScrollPrev());
    setRelatedNextDisabled(!relatedEmblaApi.canScrollNext());
  }, [relatedEmblaApi]);

  useEffect(() => {
    if (!relatedEmblaApi) return;
    relatedEmblaApi.on("select", onRelatedSelect);
    relatedEmblaApi.on("reInit", onRelatedSelect);
    onRelatedSelect();
  }, [relatedEmblaApi, onRelatedSelect]);

  const scrollRelatedPrev = useCallback(() => relatedEmblaApi?.scrollPrev(), [relatedEmblaApi]);
  const scrollRelatedNext = useCallback(() => relatedEmblaApi?.scrollNext(), [relatedEmblaApi]);

  const packCoverage = parseFloat(
    displaySpecs.find((s) => s.label.toLowerCase().includes("pack coverage"))?.value ?? "2.0",
  );
  const sqmWithWastage = includeWastage ? sqmInput * 1.1 : sqmInput;
  const packsNeeded = sqmInput > 0 ? Math.ceil(sqmWithWastage / packCoverage) : 0;
  const totalSqm = packsNeeded * packCoverage;

  return (
    <div className="bg-white text-foreground">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/vinyl" className="hover:text-brand">
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground/70">{product.name}</span>
        </div>
      </div>

      {/* Installation offer */}
      <div className="mx-auto max-w-7xl px-4 pt-4">
        <div className="flex flex-col gap-3 border border-[#d7dfd4] bg-[#f6f8f4] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-xl leading-none" aria-hidden="true">
              🔨
            </span>
            <div>
              <div className="text-sm font-semibold text-foreground">50% OFF Installation</div>
              <div className="text-sm text-muted-foreground">
                Buy your flooring from us and get 50% off professional installation.
              </div>
            </div>
          </div>
          <Link
            href="/request-call-back"
            className="inline-flex shrink-0 items-center justify-center bg-[#435d41] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#364a34]"
          >
            Get Installation Quote
          </Link>
        </div>
      </div>

      {/* Product section */}
      <section className="mx-auto grid max-w-[1600px] gap-6 px-4 pt-3 pb-0 lg:grid-cols-[7fr_3fr] lg:gap-10">
        {/* Image gallery */}
        <div className="min-w-0 space-y-4 pl-0 lg:pl-2 lg:pr-6">
          <div
            ref={imageContainerRef}
            className="relative aspect-[4/3] overflow-hidden bg-cream group"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              className="h-full w-full cursor-pointer overflow-hidden"
              onClick={() => {
                setLightboxIndex(selectedImage);
                setLightboxOpen(true);
              }}
            >
              <div
                className="flex h-full transition-transform duration-[2500ms] ease-in-out"
                style={{ transform: `translateX(-${selectedImage * 100}%)` }}
              >
                {product.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={product.name}
                    className="h-full w-full shrink-0 object-cover"
                    width={1200}
                    height={900}
                    loading={i === 0 ? "eager" : "lazy"}
                  />
                ))}
              </div>
            </div>

            <EngravedProductWatermark />

            {product.images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage((i) => (i > 0 ? i - 1 : product.images.length - 1));
                  }}
                  className="absolute left-2 top-1/2 z-10 flex size-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-foreground shadow-md opacity-100 transition-opacity hover:bg-white lg:opacity-0 lg:group-hover:opacity-100"
                >
                  <svg
                    className="size-7"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage((i) => (i < product.images.length - 1 ? i + 1 : 0));
                  }}
                  className="absolute right-2 top-1/2 z-10 flex size-14 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-foreground shadow-md opacity-100 transition-opacity hover:bg-white lg:opacity-0 lg:group-hover:opacity-100"
                >
                  <svg
                    className="size-7"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </button>
              </>
            )}
            <div className="absolute left-3 top-3 z-20 rounded-sm border border-[#C8A461] bg-black px-3 py-2 text-center shadow-lg">
              <div className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#C8A461]">
                Black Friday
              </div>
              <div className="text-sm font-bold uppercase leading-tight text-white">Sale</div>
            </div>
            <div className="sales-badge absolute right-2 top-2 z-20 flex max-w-[calc(100%-1rem)] items-start gap-2 rounded border border-[#C8A461] bg-white p-1.5 shadow-lg md:py-2.5 md:pl-2.5 md:pr-5">
              <img src="/images/icons/icon_64_cart_2.png" alt="" className="h-6 w-6 shrink-0" />
              <div className="flex min-w-0 flex-col text-xs leading-tight sm:text-sm">
                <div className="break-words font-semibold text-gray-900">{salesMessage.title}</div>
                <div className="break-words text-gray-700">{salesMessage.sub}</div>
              </div>
            </div>
            <BlackFridayBadge seed={product.slug} />
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => {
                  setSelectedImage(i);
                  setLightboxIndex(i);
                  setLightboxOpen(true);
                }}
                className={cn(
                  "aspect-square w-24 max-w-full overflow-hidden border-2 bg-cream transition-colors sm:w-56",
                  i === selectedImage ? "border-brand" : "border-transparent hover:border-border",
                )}
              >
                <img src={img} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product info */}
        <div className="flex min-w-0 flex-col">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">
            {product.collection}
          </div>
          <h1
            className="mt-1 font-serif text-2xl font-extrabold leading-tight tracking-[0.02em] lg:text-3xl"
            style={{ WebkitTextStroke: "0.7px currentColor" }}
          >
            {product.name}
          </h1>

          {/* Rating */}
          <div className="mt-3 flex items-center gap-2 text-sm">
            <span className="text-yellow-500 text-2xl">
              {"★".repeat(Math.round(product.rating))}
            </span>
            <span className="font-semibold text-foreground">{product.rating}</span>
            <span className="text-muted-foreground">({product.reviewCount} reviews)</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/request-call-back"
              className="inline-flex items-center justify-center bg-[#435d41] px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#364a34]"
            >
              Get Quote
            </Link>
            <button
              type="button"
              onClick={() => {
                setExpertOpen(true);
                setExpertSubmitted(false);
                setExpertError("");
              }}
              className="inline-flex items-center justify-center border border-[#435d41] bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wider text-[#435d41] transition hover:bg-[#f6f8f4]"
            >
              Connect with Experts
            </button>
          </div>

          {/* Collection swatches */}
          {collectionProducts.length > 1 && (
            <div className="mt-8">
              <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                More from this collection
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch] [scrollbar-width:thin] sm:grid sm:grid-cols-5 sm:overflow-visible">
                {collectionProducts.map((p) => {
                  const active = p.slug === product.slug;
                  const img = p.images?.[0] || "/images/cat-engineered.jpg";
                  return active ? (
                    <div
                      key={p.slug}
                      className="group w-[72px] flex-none snap-start text-center sm:w-auto"
                      aria-current="page"
                    >
                      <div className="relative aspect-square overflow-hidden rounded-lg border-2 border-[#435d41] ring-2 ring-[#435d41]/20 ring-offset-1 bg-cream">
                        <img
                          src={img}
                          alt={p.name}
                          className="h-full w-full object-cover"
                          loading="eager"
                        />
                      </div>
                      <span className="mt-1 block truncate text-[11px] font-semibold leading-tight text-foreground">
                        {p.name}
                      </span>
                    </div>
                  ) : (
                    <Link
                      key={p.slug}
                      href={`/product/${p.slug}`}
                      title={p.name}
                      className="group w-[72px] flex-none snap-start text-center sm:w-auto"
                    >
                      <div className="relative aspect-square overflow-hidden rounded-lg border-2 border-border bg-cream transition-all group-hover:border-[#435d41]/50 group-hover:shadow-md">
                        <img
                          src={img}
                          alt={p.name}
                          className="h-full w-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <span className="mt-1 block truncate text-[11px] leading-tight text-muted-foreground group-hover:text-foreground">
                        {p.name}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Variants */}
          {product.variants && product.variants.length > 1 && (
            <div className="mt-8">
              <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Finish / Colour
              </div>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, i) => (
                  <button
                    key={v.label}
                    onClick={() => setSelectedVariant(i)}
                    className={cn(
                      "border px-4 py-2 text-sm transition-colors",
                      i === selectedVariant
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-foreground hover:border-foreground",
                    )}
                  >
                    {v.label}
                    <span className="ml-2 text-muted-foreground">Price on request</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Flooring Calculator */}
          <div className="fp-calculator mt-8">
            <div className="fp-calculator-input">
              <p className="fp-controls-label">Number of m² required</p>
              <div className="fp-controls">
                <input
                  type="number"
                  inputMode="decimal"
                  step="0.1"
                  min="0"
                  value={sqmInput || ""}
                  onChange={(e) => setSqmInput(parseFloat(e.target.value) || 0)}
                  className="fp-input"
                />
                <span className="fp-controls-m2">m²</span>
              </div>
              <button className="calculator-openner" onClick={() => setShowCalculator(true)}>
                How much do I need?
              </button>
            </div>

            <div className="fp-require">
              <p className="fp-require-title">Total</p>
              <div className="fp-require-statement">
                <Link href="/request-call-back" className="fp-require-price hover:underline">
                  Get Quote
                </Link>
              </div>
              <div className="wastage-details">
                <div className="missing-wastage">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={includeWastage}
                      onChange={(e) => setIncludeWastage(e.target.checked)}
                    />
                    Add 10% wastage
                  </label>
                  <div className="tooltip">
                    <div className="tooltip-toggle">?</div>
                    <span className="tooltip-content" role="tooltip">
                      <strong>What is wastage?</strong>
                      <br />
                      When working out how much flooring to buy, it's important to add on a bit
                      extra. This is because each room is unique in its size and shape and often
                      you'll have to cut several boards to accommodate this.
                    </span>
                  </div>
                </div>
              </div>
              <span className="fp-total-info">
                ({packsNeeded} packs / {totalSqm.toFixed(2)}m²)
              </span>
            </div>

            <div className="product-add-form">
              <div className="box-tocart">
                <button
                  onClick={() => {
                    addItem({
                      slug: product.slug,
                      name: product.name,
                      image: product.images[0],
                      price: 0,
                      quantity: packsNeeded || 1,
                      variantLabel: product.variants?.[selectedVariant]?.label,
                      variantPrice: 0,
                    });
                    setAddedToCart(true);
                    setOpen(true);
                    toast.success("Added to basket", {
                      description: `${product.name} — ${totalSqm.toFixed(2)} m²`,
                    });
                  }}
                  className="action primary tocart"
                >
                  {addedToCart ? "Added!" : "Add to Basket"}
                </button>
              </div>
            </div>

            <div className="product-info-cta">
              <div className="delivery_info">
                <div className="availability">
                  <span>In Stock</span>
                </div>
                <div className="del_info">
                  <p>
                    Delivery available from <b>Tuesday, 17 March</b>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Calculator Popup */}
          {showCalculator && (
            <div className="calculator-overlay" onClick={() => setShowCalculator(false)}>
              <div className="calculator-popup" onClick={(e) => e.stopPropagation()}>
                <button className="calc-close" onClick={() => setShowCalculator(false)}>
                  <X className="size-5" />
                </button>
                <p className="description">Enter your room measurements</p>
                <div className="calc-field">
                  <div className="calc-field-item">
                    <div className="label">Length (m)</div>
                    <input
                      type="number"
                      value={roomLength || ""}
                      onChange={(e) => setRoomLength(parseFloat(e.target.value) || 0)}
                      step="0.1"
                      min="1"
                      className="input"
                    />
                  </div>
                  <div className="sign multy">×</div>
                  <div className="calc-field-item">
                    <div className="label">Width (m)</div>
                    <input
                      type="number"
                      value={roomWidth || ""}
                      onChange={(e) => setRoomWidth(parseFloat(e.target.value) || 0)}
                      step="0.1"
                      min="1"
                      className="input"
                    />
                  </div>
                  <div className="sign">=</div>
                  <div className="calc-field-item">
                    <div className="label">You'll need:</div>
                    <b className="total data">
                      <span>{(roomLength * roomWidth).toFixed(1)}</span>m²
                    </b>
                  </div>
                </div>
                <button
                  className="calc-apply"
                  onClick={() => {
                    const total = roomLength * roomWidth;
                    if (total > 0) {
                      setSqmInput(total);
                      setShowCalculator(false);
                    }
                  }}
                >
                  Apply
                </button>
              </div>
            </div>
          )}

          <div className="w-full shrink-0 mt-6">
            <div className="sp_accordion">
              <div className="sp_accordion-inner">
                {[
                  {
                    key: "reserve",
                    svg: (
                      <svg
                        id="Layer_1"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 51.42 44.93"
                        style={{ width: 49, height: 49 }}
                      >
                        <defs>
                          <style>{`.clsstkhldng-1 { stroke-width: 4.05px; } .clsstkhldng-1, .clsstkhldng-2 { fill: none; stroke: #000; } .clsstkhldng-2 { stroke-miterlimit: 10; stroke-width: 3.93px; }`}</style>
                        </defs>
                        <g id="Group_10858">
                          <g id="Group_10857">
                            <path
                              id="Path_10263"
                              d="m38.06,36.44l-.44-.36-1.69-1.37-2.57-2.08-3.02-2.44-3.05-2.47-2.66-2.15-1.84-1.48c-.16-.13-.73-.58-.86-.66-.41-.18-.87-.21-1.3-.08l-2.38.29-3.47.42-3.88.47-3.61.44-2.67.32-1.04.12c-.37.06-.64.39-.63.76v4.96c0,.08.02.17.04.25l-2.33.13c-.39.04-.68.37-.67.76v5.39c0,.2.07.4.21.54.13.14.3.22.49.22h.02l1.01-.03c-.17.15-.27.37-.27.59v5.17c-.02.4.3.74.7.76h35.1c.4-.02.72-.36.7-.76v-1.97c0-.35-.22-.66-.56-.74v-1.54c.08.03.16.05.24.05.13,0,.26-.04.37-.11.22-.15.34-.39.34-.65v-2.15c0-.24-.1-.46-.28-.61m-15.99-11.56l15.27,12.33v1.45l-15.27-8.72v-5.06Zm14.33,14.62v1.74l-.66-.14-16.62-4.08v-5.22l17.28,7.7ZM3.96,26.45l17.11-2.05v5.35l-17.11,1.03v-4.33Zm-2.95,6.13l17.11-1.03v5.36l-17.11.42v-4.75Zm1.47,6.73l17.1-.41v4.94H2.47v-4.53Zm34.49,4.53h-16.38v-4.83l16.38,3.46v1.37Z"
                            ></path>
                            <path
                              id="Path_10264"
                              d="m16.34,25.86l-8.63.96c-.1.02-.18.11-.18.22v2.63c0,.11.08.21.2.22,0,0,0,0,0,0h.02l8.68-.65c.11-.02.19-.11.19-.22l-.05-2.94c0-.12-.08-.21-.2-.22h-.02m-6.98,2.86l-1.07.1h-.02c-.11,0-.2-.09-.2-.2-.01-.12.07-.22.18-.24l1.07-.1c.11,0,.21.08.22.19,0,0,0,0,0,0h0c.01.11-.07.22-.18.24m.93-1.08l-2,.18h-.02c-.11,0-.2-.09-.2-.2-.01-.11.07-.22.18-.24l2-.18c.11,0,.21.08.22.19,0,0,0,0,0,0h0c.01.11-.07.22-.18.24m5.44.72c0,.11-.08.2-.18.22l-4.08.35c-.12,0-.21-.08-.22-.2h0v-1c0-.11.08-.2.18-.22l4.08-.35c.11,0,.21.08.22.2,0,0,0,0,0,0,0,0,0,.01,0,.02v.98Z"
                            ></path>
                            <path
                              id="Path_10265"
                              d="m4.4,30.4c.58-.45.4-2.01.75-2.8s1.28-.27,1.71-1.06l-2.46.27v3.59Z"
                            ></path>
                            <path
                              id="Path_10266"
                              d="m19.88,28.37c-.28.44-2.46.46-2.49,1.17l3.18-.31-.1-4.17c-.57.03-.31,2.87-.6,3.3"
                            ></path>
                            <path
                              id="Path_10267"
                              d="m13.39,32.91l-8.88.42c-.11.01-.2.11-.19.22v2.53c0,.12.08.21.2.22h0l8.88-.28c.11,0,.2-.1.19-.22v-2.67c0-.11-.08-.21-.2-.22,0,0,0,0,0,0h-.01m-6.99,2.49l-1.21.05h0c-.12,0-.21-.11-.21-.23,0-.11.09-.2.2-.21l1.21-.05c.11,0,.21.09.21.21h0c0,.11-.08.21-.19.23m.78-1.08l-2.04.09h0c-.12,0-.22-.09-.22-.21s.09-.22.21-.22h0l2.04-.09c.12,0,.21.09.21.21,0,.11-.08.21-.19.23m5.6.84c0,.11-.08.21-.19.22l-4.08.18c-.12,0-.21-.09-.21-.21v-.99c0-.11.08-.21.19-.22l4.08-.18c.12,0,.21.09.21.21v.99h0Z"
                            ></path>
                            <path
                              id="Path_10268"
                              d="m1.43,36.7c.58-.45.42-1.94.76-2.73s1.04-.33,1.61-1.02l-2.37.16v3.59Z"
                            ></path>
                            <path
                              id="Path_10269"
                              d="m16.91,35.51c-.28.44-2.51.23-2.54.94l3.23-.07.07-4.18c-.57.03-.48,2.87-.76,3.3"
                            ></path>
                            <path
                              id="Path_10270"
                              d="m15.09,39.77l-9.08.22c-.12,0-.2.1-.2.22v2.67c0,.11.09.21.2.22h9.08c.11,0,.2-.1.2-.22,0,0,0,0,0,0v-2.89c0-.12-.08-.21-.2-.22h0m-7.26,2.43l-1.15.02c-.12,0-.22-.08-.23-.2,0-.12.08-.22.2-.23,0,0,.02,0,.03,0l1.14-.02c.11,0,.2.1.2.22,0,.12-.09.21-.2.22m.96-1.06l-2.16.04c-.12,0-.21-.11-.2-.23,0-.11.09-.2.2-.2l2.15-.04c.12,0,.22.09.22.21,0,.12-.09.22-.21.22m5.74,1.16c0,.11-.08.21-.2.22,0,0,0,0,0,0h-4.07c-.11,0-.2-.1-.2-.22v-.92c0-.11.09-.21.2-.22l4.08-.06c.11,0,.2.1.2.21h0v.98Z"
                            ></path>
                            <path
                              id="Path_10271"
                              d="m2.87,43.37c.58-.45.48-1.92.83-2.71s.87-.24,1.45-.92l-2.21.06-.06,3.57Z"
                            ></path>
                            <path
                              id="Path_10272"
                              d="m18.39,42.5c-.28.43-2.51.23-2.54.94l3.23-.07v-3.88c-.56.03-.41,2.58-.69,3.01"
                            ></path>
                            <path
                              id="Path_10273"
                              d="m29.8,31.62c-1.14-.88-2.28-1.76-3.45-2.61s-2.33-1.7-3.51-2.51c1.1.95,2.2,1.88,3.33,2.78,1.12.91,2.26,1.8,3.39,2.69s2.28,1.76,3.44,2.61,2.33,1.7,3.51,2.51c-1.09-.95-2.2-1.88-3.33-2.79-1.12-.91-2.26-1.8-3.39-2.69"
                            ></path>
                            <path
                              id="Path_10274"
                              d="m27.88,36.57c1.32.54,2.64,1.09,3.97,1.6,1.33.51,2.66,1.02,4.01,1.49-1.29-.63-2.59-1.23-3.9-1.8-1.3-.58-2.62-1.14-3.94-1.69s-2.64-1.09-3.97-1.6-2.66-1.02-4.01-1.49c1.29.63,2.59,1.23,3.9,1.8,1.3.58,2.62,1.14,3.94,1.69"
                            ></path>
                            <path
                              id="Path_10275"
                              d="m29.67,41.92c.9.16,1.79.32,2.69.44s1.8.25,2.71.33c-.88-.25-1.77-.46-2.66-.66s-1.78-.37-2.68-.54-1.79-.31-2.69-.44-1.8-.25-2.71-.33c.88.25,1.77.46,2.66.66s1.78.37,2.68.54"
                            ></path>
                            <path
                              id="Path_10276"
                              d="m28.94,43.54c1.27.04,2.53.07,3.81.08s2.53,0,3.81-.04c-1.27-.13-2.54-.23-3.8-.3-1.27-.08-2.53-.13-3.8-.18s-2.53-.07-3.81-.08-2.54,0-3.81.04c1.27.13,2.53.23,3.79.3,1.27.08,2.53.13,3.8.18"
                            ></path>
                            <line
                              id="Line_304"
                              className="clsstkhldng-1"
                              x1="47.58"
                              y1="9.51"
                              x2="47.58"
                              y2="43.84"
                            ></line>
                            <path
                              id="Path_10277"
                              d="m6.12,13.02L28.85,4.16l22.57,8.85-.23-4.16L28.62,0,5.89,8.85l.23,4.16Z"
                            ></path>
                            <line
                              id="Line_305"
                              className="clsstkhldng-2"
                              x1="10.95"
                              y1="8.33"
                              x2="10.95"
                              y2="23.31"
                            ></line>
                            <path
                              id="Path_10278"
                              d="m41.58,14.72h.69v-1.98H15.56v2.22h.72v.54h25.3v-.77Z"
                            ></path>
                            <path
                              id="Path_10279"
                              d="m16.28,17.22v5.07l6.04-.09,17.11,13.28v8.36h2.15v-26.62h-25.3Z"
                            ></path>
                          </g>
                        </g>
                      </svg>
                    ),
                    title: "Reserve Your Floor & We'll Store it for Free!",
                    content: (
                      <>
                        <p>
                          Found your dream flooring but not quite ready to take it? We've got
                          you.&nbsp;&nbsp;&nbsp;
                        </p>
                        <p>
                          Give us a call and pay just 25% of the cost of your floor upfront. Then
                          we'll store it for up to 3 months, for free.
                        </p>
                        <p>
                          Whether you're doing a major renovation, about to move house, or need a
                          little extra time to pay, your floor will be ready when you are!
                        </p>
                        <p>
                          Head to our <a href="/hold-your-stock">stock holding page</a> to find out
                          more.&nbsp;
                        </p>
                      </>
                    ),
                  },
                  {
                    key: "returns",
                    svg: (
                      <svg
                        width="49"
                        height="43"
                        viewBox="0 0 49 43"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M22 12H36C42 12 42 20 36 20H10"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                        <path
                          d="M18 14L10 20L18 26"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ),
                    title: "30-Day Returns",
                    content: (
                      <>
                        <p>
                          We hope you'll love your new floor as much as we do! But in the unlikely
                          event that you're not happy or if you have any leftover packs, our 30-day
                          returns policy is here to save the day.&nbsp;
                        </p>
                        <p>
                          Simply complete our handy returns form and send your packs back to us
                          within 30 days of delivery and we'll refund you, provided everything's
                          still in tip-top condition!&nbsp;
                        </p>
                        <p>
                          Head to our <a href="/contact-us">contact page</a> for full details on
                          returns.
                        </p>
                      </>
                    ),
                  },
                  {
                    key: "delivery",
                    svg: (
                      <svg
                        id="Group_10705"
                        data-name="Group 10705"
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        width="48.963"
                        height="42.763"
                        viewBox="0 0 48.963 42.763"
                      >
                        <defs>
                          <clipPath id="clip-path-ship">
                            <rect
                              id="Rectangle_1961"
                              data-name="Rectangle 1961"
                              width="48.963"
                              height="42.763"
                              fill="none"
                            ></rect>
                          </clipPath>
                        </defs>
                        <g id="Group_10704" data-name="Group 10704" clipPath="url(#clip-path-ship)">
                          <path
                            id="Path_1720"
                            data-name="Path 1720"
                            d="M63.84,63.806,62.2,56.941A1.618,1.618,0,0,0,60.7,55.759H54.6l-1.861,9.755a.412.412,0,0,1-.4.334H27.757l-.715,3.9a.976.976,0,0,0,.994,1.192h4.135a3.955,3.955,0,0,1,7.9,0H51.235c-.005-.076-.007-.151-.007-.228a3.955,3.955,0,1,1,7.91,0c0,.077,0,.153-.007.228h2.689a1.515,1.515,0,0,0,1.43-1.192l.657-3.568a6.824,6.824,0,0,0-.066-2.37m-3.546-1.693-.2,1.11H56.369a.5.5,0,0,1-.486-.585l.7-3.8a.5.5,0,0,1,.486-.405H58.8a.866.866,0,0,1,.843.664l.639,2.661a.87.87,0,0,1,.009.359"
                            transform="translate(-16.896 -34.865)"
                          ></path>
                          <path
                            id="Path_1721"
                            data-name="Path 1721"
                            d="M13.807,67.447H7.667a.408.408,0,1,0,0,.816h6.14a.408.408,0,1,0,0-.816"
                            transform="translate(-4.539 -42.173)"
                          ></path>
                          <path
                            id="Path_1722"
                            data-name="Path 1722"
                            d="M7.551,75.277H.408a.408.408,0,1,0,0,.816H7.551a.408.408,0,1,0,0-.816"
                            transform="translate(0 -47.069)"
                          ></path>
                          <path
                            id="Path_1723"
                            data-name="Path 1723"
                            d="M8.968,83.106H5.127a.408.408,0,1,0,0,.816H8.968a.408.408,0,1,0,0-.816"
                            transform="translate(-2.951 -51.964)"
                          ></path>
                          <path
                            id="Path_1724"
                            data-name="Path 1724"
                            d="M99.728,88.843a3.1,3.1,0,0,0-4.213-1.905,3.752,3.752,0,0,0-2.159,4.182,3.387,3.387,0,0,0,.1.369,3.1,3.1,0,0,0,2.785,2.161,4.084,4.084,0,0,0,1.7-.384,3.745,3.745,0,0,0,1.789-4.423m-3.471.317a.967.967,0,0,1,1.313.594,1.165,1.165,0,0,1-.642,1.418.967.967,0,0,1-1.312-.593,1.131,1.131,0,0,1-.006-.685,1.156,1.156,0,0,1,.648-.733m2.229-.609a2.324,2.324,0,0,0-1.572-.808,2.544,2.544,0,0,0-1.747.522,3.241,3.241,0,0,0-1.13,1.68,2.74,2.74,0,0,1,.875-2.019,2.828,2.828,0,0,1,.97-.6,2.726,2.726,0,0,1,1.107-.148,2.544,2.544,0,0,1,1.043.336,2.452,2.452,0,0,1,.79.754,2.56,2.56,0,0,1,.328,2.122,2.906,2.906,0,0,0-.663-1.835"
                            transform="translate(-58.323 -54.197)"
                          ></path>
                          <path
                            id="Path_1725"
                            data-name="Path 1725"
                            d="M12.1,108.149c3.7-.138,7.4-.21,11.107-.259,1.851-.031,3.7-.037,5.553-.055l5.553-.018,5.553.017c1.851.019,3.7.025,5.553.055,3.7.049,7.4.122,11.107.26-3.7.139-7.4.211-11.107.26-1.851.031-3.7.037-5.553.056l-5.553.017-5.553-.018c-1.851-.018-3.7-.025-5.553-.055-3.7-.049-7.4-.121-11.107-.259"
                            transform="translate(-7.568 -67.414)"
                          ></path>
                          <path
                            id="Path_1726"
                            data-name="Path 1726"
                            d="M40.967,113.033c2-.1,3.993-.158,5.99-.194,1-.023,2-.028,3-.042l3-.014,3,.013c1,.014,2,.018,2.995.042,2,.037,3.993.091,5.99.2-2,.1-3.993.159-5.99.2-1,.023-2,.028-2.995.042l-3,.013-3-.014c-1-.013-2-.019-3-.042-2-.037-3.993-.091-5.99-.194"
                            transform="translate(-25.616 -70.52)"
                          ></path>
                          <path
                            id="Path_1727"
                            data-name="Path 1727"
                            d="M48.522,89.744a3.1,3.1,0,0,0-4.213-1.905,3.752,3.752,0,0,0-2.159,4.182,3.386,3.386,0,0,0,.1.369,3.1,3.1,0,0,0,2.785,2.161,4.084,4.084,0,0,0,1.7-.384,3.745,3.745,0,0,0,1.789-4.423m-3.471.317a.967.967,0,0,1,1.313.594,1.165,1.165,0,0,1-.642,1.418.967.967,0,0,1-1.312-.593A1.129,1.129,0,0,1,44.4,90.8a1.156,1.156,0,0,1,.648-.733m2.229-.609a2.324,2.324,0,0,0-1.572-.808,2.544,2.544,0,0,0-1.747.522,3.239,3.239,0,0,0-1.13,1.68,2.74,2.74,0,0,1,.875-2.019,2.828,2.828,0,0,1,.97-.6,2.726,2.726,0,0,1,1.107-.148,2.544,2.544,0,0,1,1.043.336,2.452,2.452,0,0,1,.79.754,2.56,2.56,0,0,1,.328,2.122,2.906,2.906,0,0,0-.663-1.835"
                            transform="translate(-26.306 -54.761)"
                          ></path>
                          <path
                            id="Path_1728"
                            data-name="Path 1728"
                            d="M27.231,62.611c1.458-.111,2.915-.2,4.373-.28.364-.018.729-.052,1.093-.04s.729.006,1.093.007H51.755a.064.064,0,0,0,.035-.027.1.1,0,0,0,.015-.032.068.068,0,0,0,0-.009v0l0-.017.012-.067.188-1.077.753-4.307.376-2.154.188-1.077c.063-.359.126-.718.181-1.078l.316.376c-.223,0-.445-.016-.668-.028l-.668-.038-1.336-.077-1.336-.084L48.485,52.5l1.336-.094,1.336-.084,1.336-.077.668-.038c.223-.011.445-.031.668-.028l.389.005-.073.371c-.07.357-.133.717-.195,1.076l-.188,1.077-.377,2.154-.753,4.307-.188,1.077-.012.067,0,.017-.006.028c0,.019-.009.038-.015.057a.737.737,0,0,1-.1.213.692.692,0,0,1-.4.278.647.647,0,0,1-.129.018H33.791c-.365,0-.729,0-1.093.007s-.729-.023-1.093-.04c-1.458-.081-2.915-.169-4.373-.28"
                            transform="translate(-17.027 -32.626)"
                          ></path>
                          <path
                            id="Path_1729"
                            data-name="Path 1729"
                            d="M34.14,70.515c.348-.251.291-1.07.5-1.51s.526-.133.871-.515l-1.334.035Z"
                            transform="translate(-21.347 -42.826)"
                          ></path>
                          <path
                            id="Path_1730"
                            data-name="Path 1730"
                            d="M52.485,51.186l-.268-.195-1.031-.751L49.622,49.1l-1.839-1.34-1.857-1.352L44.31,45.232l-1.117-.814c-.1-.071-.446-.321-.52-.363a1.217,1.217,0,0,0-.79-.036l-1.434.176-2.09.256-2.337.287-2.176.267-1.606.2-.627.077a.423.423,0,0,0-.372.426l.032,2.765a.424.424,0,0,0,.027.138l-1.4.094a.425.425,0,0,0-.4.428l.035,3.006a.424.424,0,0,0,.429.419h.01l.612-.021a.424.424,0,0,0-.159.333l.034,2.883a.425.425,0,0,0,.429.419l21.17-.247a.424.424,0,0,0,.419-.429l-.013-1.1a.425.425,0,0,0-.344-.411l-.01-.861a.412.412,0,0,0,.143.027.426.426,0,0,0,.419-.429l-.014-1.2a.426.426,0,0,0-.174-.338m-9.722-6.33,9.291,6.766.009.806L42.8,47.677ZM51.5,52.9l.012.97-.4-.073L41.063,51.643l-.034-2.914ZM31.9,45.754,42.218,44.61v2.983L31.9,48.165Zm-1.78,3.415L40.438,48.6v2.991l-10.321.229ZM31,52.922l10.321-.229v2.753H31Zm20.87,2.4-9.88.115-.031-2.695,9.9,1.813Z"
                            transform="translate(-18.446 -27.494)"
                          ></path>
                          <path
                            id="Path_1731"
                            data-name="Path 1731"
                            d="M46.963,47.85l-5.206.535a.121.121,0,0,0-.109.121V49.97a.121.121,0,0,0,.13.121l5.236-.362a.121.121,0,0,0,.113-.123l-.03-1.638a.121.121,0,0,0-.134-.118m-4.2,1.591-.646.053H42.1a.121.121,0,0,1-.01-.242l.646-.053a.121.121,0,0,1,.02.242m.562-.6-1.208.1H42.1a.121.121,0,0,1-.01-.242l1.208-.1a.121.121,0,1,1,.019.241m3.283.4a.121.121,0,0,1-.112.121l-2.46.2a.121.121,0,0,1-.131-.121v-.547a.122.122,0,0,1,.112-.121l2.46-.2a.121.121,0,0,1,.131.121Z"
                            transform="translate(-26.041 -29.919)"
                          ></path>
                          <path
                            id="Path_1732"
                            data-name="Path 1732"
                            d="M36.619,51.015c.348-.251.243-1.122.451-1.562s.775-.151,1.03-.59l-1.482.153Z"
                            transform="translate(-22.896 -30.553)"
                          ></path>
                          <path
                            id="Path_1733"
                            data-name="Path 1733"
                            d="M59.04,48.516c-.172.241-1.484.259-1.5.654L59.46,49l-.06-2.325c-.344.017-.188,1.6-.36,1.841"
                            transform="translate(-35.978 -29.185)"
                          ></path>
                          <path
                            id="Path_1734"
                            data-name="Path 1734"
                            d="M41.954,58.337,36.6,58.57a.121.121,0,0,0-.116.121V60.1a.121.121,0,0,0,.124.121l5.356-.156a.121.121,0,0,0,.118-.121V58.458a.121.121,0,0,0-.127-.121m-4.217,1.388-.73.028h0a.121.121,0,0,1,0-.242l.73-.028a.121.121,0,1,1,.009.242m.469-.6-1.231.049h0a.121.121,0,0,1,0-.242l1.231-.049a.121.121,0,0,1,.01.242m3.377.468a.121.121,0,0,1-.116.121l-2.46.1a.122.122,0,0,1-.126-.121v-.548A.121.121,0,0,1,39,59.026l2.46-.1a.121.121,0,0,1,.126.121Z"
                            transform="translate(-22.812 -36.476)"
                          ></path>
                          <path
                            id="Path_1735"
                            data-name="Path 1735"
                            d="M54.193,59.125c-.172.241-1.514.128-1.531.523l1.951-.039.041-2.326c-.344.017-.289,1.6-.461,1.841"
                            transform="translate(-32.928 -35.818)"
                          ></path>
                          <path
                            id="Path_1736"
                            data-name="Path 1736"
                            d="M44.491,68.546l-5.476.118a.121.121,0,0,0-.119.121v1.488a.121.121,0,0,0,.121.121h5.476a.121.121,0,0,0,.121-.121V68.667a.121.121,0,0,0-.124-.121M40.108,69.9l-.691.01h0a.121.121,0,0,1,0-.242l.691-.01a.125.125,0,0,1,.123.12.121.121,0,0,1-.119.123m.577-.589-1.3.021h0a.121.121,0,0,1,0-.242l1.3-.02a.121.121,0,1,1,0,.242m3.465.645a.121.121,0,0,1-.121.121h-2.46a.121.121,0,0,1-.121-.121v-.512a.121.121,0,0,1,.12-.121l2.46-.034a.121.121,0,0,1,.123.121Z"
                            transform="translate(-24.321 -42.86)"
                          ></path>
                          <path
                            id="Path_1737"
                            data-name="Path 1737"
                            d="M56.587,69.814c-.172.241-1.514.128-1.531.523l1.951-.039,0-2.161c-.344.017-.252,1.437-.424,1.677"
                            transform="translate(-34.425 -42.604)"
                          ></path>
                          <path
                            id="Path_1738"
                            data-name="Path 1738"
                            d="M70.41,51.553c-.695-.482-1.391-.962-2.1-1.43s-1.413-.929-2.134-1.375q1,.784,2.026,1.53c.682.5,1.373.988,2.064,1.474s1.391.962,2.095,1.43,1.414.929,2.134,1.375q-1-.784-2.025-1.53c-.682-.5-1.372-.988-2.064-1.474"
                            transform="translate(-41.381 -30.481)"
                          ></path>
                          <path
                            id="Path_1739"
                            data-name="Path 1739"
                            d="M66.536,60.461c.8.295,1.6.587,2.4.865s1.613.549,2.428.8q-1.173-.511-2.362-.979c-.791-.315-1.588-.616-2.386-.915s-1.6-.586-2.4-.865-1.613-.549-2.427-.8q1.173.511,2.362.978c.791.315,1.588.616,2.386.915"
                            transform="translate(-38.635 -36.62)"
                          ></path>
                          <path
                            id="Path_1740"
                            data-name="Path 1740"
                            d="M72.043,70.489c.541.083,1.083.163,1.627.229s1.089.127,1.638.162c-.533-.135-1.07-.246-1.608-.349s-1.078-.194-1.619-.281-1.083-.163-1.627-.229-1.089-.127-1.638-.162c.533.135,1.07.245,1.608.348s1.078.194,1.619.282"
                            transform="translate(-43.029 -43.681)"
                          ></path>
                          <path
                            id="Path_1741"
                            data-name="Path 1741"
                            d="M68.631,73.528c.764.013,1.529.023,2.293.019s1.53-.018,2.295-.049q-1.144-.093-2.291-.14c-.764-.034-1.529-.054-2.293-.072s-1.529-.022-2.293-.018-1.53.017-2.3.049q1.146.093,2.291.139c.764.034,1.529.054,2.293.072"
                            transform="translate(-40.047 -45.812)"
                          ></path>
                          <path
                            id="Path_1742"
                            data-name="Path 1742"
                            d="M40.9,4.954H31.88l-.076,1.4h9.125c0-.466-.01-.932-.024-1.4"
                            transform="translate(-19.886 -3.098)"
                          ></path>
                          <line
                            id="Line_303"
                            data-name="Line 303"
                            x2="30.137"
                            transform="translate(1.768 7.3)"
                            fill="none"
                            stroke="#000"
                            strokeWidth="1.788"
                          ></line>
                          <rect
                            id="Rectangle_1956"
                            data-name="Rectangle 1956"
                            width="4.098"
                            height="3.671"
                            transform="translate(11.437 10.144)"
                          ></rect>
                          <rect
                            id="Rectangle_1957"
                            data-name="Rectangle 1957"
                            width="4.098"
                            height="3.671"
                            transform="translate(17.991 10.128)"
                          ></rect>
                          <rect
                            id="Rectangle_1958"
                            data-name="Rectangle 1958"
                            width="4.098"
                            height="3.671"
                            transform="translate(24.864 10.128)"
                          ></rect>
                          <rect
                            id="Rectangle_1959"
                            data-name="Rectangle 1959"
                            width="4.098"
                            height="3.671"
                            transform="translate(5.059 10.257)"
                          ></rect>
                          <path
                            id="Path_1743"
                            data-name="Path 1743"
                            d="M43.033,65.5a13.525,13.525,0,0,0-1.5-.215c-.217-.022-.61-.048-1.063-.059v.416c.59-.021,1.18-.044,1.77-.063.235-.007.509-.041.8-.078"
                            transform="translate(-25.303 -40.786)"
                          ></path>
                          <rect
                            id="Rectangle_1960"
                            data-name="Rectangle 1960"
                            width="4.098"
                            height="3.671"
                            transform="translate(4.891 15.847)"
                          ></rect>
                          <path
                            id="Path_1744"
                            data-name="Path 1744"
                            d="M3.382,4.954c-.9,0-1.629.457-1.629,1.018v.162a.743.743,0,0,0-.036.217v19.3a.749.749,0,1,0,1.5,0V19.41h0V6.351h7.027l.073-1.336c0-.021-1.125-.04-1.126-.061Z"
                            transform="translate(-1.074 -3.098)"
                          ></path>
                          <path
                            id="Path_1745"
                            data-name="Path 1745"
                            d="M72.931,9.783V5.971c0-.561-.73-1.018-1.627-1.018H63.473q0,.7-.012,1.4h8.007V9.628a.738.738,0,0,0-.031.2v5.217l-.045.231.045-.006v4.889a.749.749,0,0,0,1.5,0V9.83c0-.016,0-.031,0-.047"
                            transform="translate(-39.68 -3.097)"
                          ></path>
                          <path
                            id="Path_1746"
                            data-name="Path 1746"
                            d="M27.056,3.987a3.1,3.1,0,0,1,.661.069V.957a.613.613,0,1,0-1.226,0V4.039a3.151,3.151,0,0,1,.565-.052"
                            transform="translate(-16.564 -0.215)"
                          ></path>
                          <path
                            id="Path_1747"
                            data-name="Path 1747"
                            d="M59.031,3.643a3.1,3.1,0,0,1,.661.069V.613a.613.613,0,1,0-1.226,0V3.7a3.151,3.151,0,0,1,.565-.052"
                            transform="translate(-36.557 0)"
                          ></path>
                        </g>
                      </svg>
                    ),
                    title: "Choose Your Delivery Date",
                    content: (
                      <>
                        <p>
                          We know life can be busy so whether you've got a big meeting at work or
                          you're jetting off for a few days, we've got you covered.
                        </p>
                        <p>
                          Simply choose your delivery date from the options available and you'll
                          know exactly which date your flooring will be with you so you can book a
                          fitter or work fitting your floor around your renovation plans.
                        </p>
                        <p>
                          Available delivery days will depend on your location and postcode. Please
                          see our <a href="/delivery">delivery page</a> for full details.
                        </p>
                      </>
                    ),
                  },
                  {
                    key: "planet",
                    svg: (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        xmlnsXlink="http://www.w3.org/1999/xlink"
                        width="49.688"
                        height="37.225"
                        viewBox="0 0 38.176 28.601"
                      >
                        <defs>
                          <clipPath id="clip-path">
                            <rect
                              id="Rectangle_1987"
                              data-name="Rectangle 1987"
                              width="38.176"
                              height="28.601"
                              fill="none"
                            ></rect>
                          </clipPath>
                        </defs>
                        <g
                          id="Group_11004"
                          data-name="Group 11004"
                          transform="translate(-10 10.422)"
                        >
                          <g
                            id="Group_11003"
                            data-name="Group 11003"
                            transform="translate(10 -10.422)"
                            clipPath="url(#clip-path)"
                          >
                            <path
                              id="Path_10130"
                              data-name="Path 10130"
                              d="M34.228,25.5c-.478-.037-.194-8.919.479-9.662,0,0,1.953-6.528,5.054-8.4s3.425-4.015,3.425-4.015-.263,2.1-3.525,4.51c-2.92,2.156-2.937,3.939-4.762,7.745l0,0c1.042-.725,4.029-.7,6.754-2.362C45.9,10.714,45.967,3.447,43.486,0c.02,1.382-1.932,3.045-3.558,4.062-6.481,4.055-6.28,11.256-6.409,12.6-.389-1.8-.886-7.528-6.205-10.156C25.74,5.731,23.373,5.1,23,3.674c-1.966,2.53-.71,7.488,2.668,9.411a16.972,16.972,0,0,0,4.949,1.655,18.769,18.769,0,0,1-6.4-7.31s2.8,5.2,7.476,7.578a2.032,2.032,0,0,1,.321.129.977.977,0,0,1,.3.53l0,0h0c.707,2.132.932,9.737.673,9.773a4.807,4.807,0,0,0-1.19.335c-.975.507-1.925,1.363-1.628,2.1s1.634.945,2.986.461,1.833-1.163,1.91-1.9a.92.92,0,0,0-.834-.949m-1.639,1.44a3.7,3.7,0,0,1-1.338.559,3.125,3.125,0,0,1,.806-.817,3.371,3.371,0,0,1,1.378-.554,3.459,3.459,0,0,1-.846.812"
                              transform="translate(-14.347 0)"
                            ></path>
                            <path
                              id="Path_10131"
                              data-name="Path 10131"
                              d="M14.315,77.289h0a.333.333,0,0,1,.344.323v.275a.333.333,0,0,1-.344.322c-1.59-.026-3.18-.036-4.772-.081-3.182-.071-6.362-.177-9.543-.379,3.182-.2,6.362-.308,9.543-.379,1.592-.045,3.182-.055,4.772-.081"
                              transform="translate(0 -51.808)"
                            ></path>
                            <path
                              id="Path_10132"
                              data-name="Path 10132"
                              d="M78.909,77.728c-3.182.2-6.362.31-9.543.38-1.592.046-3.182.055-4.772.081l-1.456.009a.471.471,0,1,1,0-.94l1.456.009c1.59.026,3.18.036,4.772.081,3.182.071,6.362.177,9.543.38"
                              transform="translate(-40.733 -51.787)"
                            ></path>
                            <path
                              id="Path_10133"
                              data-name="Path 10133"
                              d="M28.271,83.438c.271-.011.542-.018.814-.024a.309.309,0,1,1,0,.616c-.271-.006-.542-.014-.813-.024-1.859-.053-3.717-.132-5.576-.285,1.859-.15,3.717-.23,5.576-.283"
                              transform="translate(-14.759 -55.914)"
                            ></path>
                            <path
                              id="Path_10134"
                              data-name="Path 10134"
                              d="M70.974,83.656c-1.86.152-3.719.233-5.577.286-.8.03-1.6.038-2.394.053a.34.34,0,1,1,0-.678c.8.015,1.6.024,2.395.054,1.859.053,3.717.132,5.577.285"
                              transform="translate(-40.733 -55.849)"
                            ></path>
                          </g>
                        </g>
                      </svg>
                    ),
                    title: "How We're Giving Back To The Planet",
                    content: (
                      <>
                        <p>
                          Did you know that when you order a floor from us, you're helping to save
                          our planet?
                        </p>
                        <p>
                          We plant a tree for every order we receive, with the help of our partner,
                          Carma.
                        </p>
                        <p>
                          We know it's only a small step right now, but when it comes to saving the
                          planet, even little changes can make a difference.
                        </p>
                        <p>
                          Head to{" "}
                          <a href="https://www.carma.earth/trees-planting" rel="nofollow">
                            Carma's website
                          </a>{" "}
                          to learn more about tree planting.
                        </p>
                      </>
                    ),
                  },
                ].map((item) => (
                  <div key={item.key} className="sp_collapsible">
                    <div
                      className="sp_trigger"
                      tabIndex={0}
                      role="button"
                      aria-expanded={activeTab === item.key}
                      onClick={() => setActiveTab(activeTab === item.key ? "" : item.key)}
                    >
                      <h4>
                        <span>
                          <i className="sp_icon">{item.svg}</i>
                          <em>{item.title}</em>
                        </span>
                      </h4>
                    </div>
                    <div
                      className="sp_content"
                      style={{ display: activeTab === item.key ? "block" : "none" }}
                    >
                      {item.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <style>{`
              .sp_accordion { max-width: 385px; width: 100%; margin: 0 auto; }
              .sp_accordion-inner { border-bottom: 1px solid #C2BEBE; }
              .sp_accordion .sp_collapsible { padding: 12px 15px; border-top: 1px solid #C2BEBE; }
              .sp_accordion .sp_collapsible:first-child { padding-top: 5px; }
              .sp_accordion .sp_collapsible .sp_trigger h4 { margin: 0; display: flex; align-items: center; cursor: pointer; justify-content: space-between; color: #202020; font-size: 16px; font-weight: normal; line-height: 1.1875; text-align: left; }
              .sp_accordion .sp_collapsible .sp_trigger h4 span { flex: 1; display: flex; align-items: center; gap: 15px; }
              .sp_accordion .sp_collapsible .sp_trigger h4 .sp_icon { font-style: normal; min-width: 49px; text-align: center; }
              .sp_accordion .sp_collapsible .sp_trigger h4 em { font-style: normal; }
              .sp_accordion .sp_collapsible .sp_trigger h4:after { content: "▼"; font-size: 12px; transition: all .5s ease; }
              .sp_accordion .sp_collapsible[aria-expanded=true] .sp_trigger h4:after { transform: rotate(180deg); }
              .sp_accordion .sp_collapsible .sp_content { text-align: left; padding: 15px 15px 15px; background: #ffffff; font-size: 13px; line-height: 1.54; color: #202020; display: none; }
              .sp_accordion .sp_collapsible .sp_content p { font-size: 14px; line-height: 1.54; color: #202020; }
              .sp_accordion .sp_collapsible .sp_content p a { color: #C8A461; }
              .sp_accordion .sp_collapsible .sp_content p a span { text-decoration: underline; }
              @media only screen and (max-width: 767px) {
                .sp_accordion .sp_collapsible .sp_trigger h4 { font-size: 15px; }
              }
            `}</style>
          </div>

          <style>{`
            .fp-calculator { max-width: 440px; width: 100%; }
            .fp-calculator-input { background: #eef4ed; border: 1px solid #8F8A8A; padding: 12px 15px; }
            .fp-controls-label { margin: 0 0 5px; font-size: 13px; color: #202020; }
            .fp-controls { display: flex; align-items: center; gap: 8px; }
            .fp-input { flex: 1; border: 1px solid #464646; background: #fff; padding: 11px 14px; font-size: 16px; text-align: center; color: #202020; max-width: 136px; }
            .fp-controls-m2 { font-size: 16px; color: #202020; }
            .calculator-openner { background: none; border: none; padding: 0; margin-top: 8px; font-size: 13px; color: #000; cursor: pointer; text-decoration: underline; display: block; }
            .calculator-openner:hover { color: #000; }
            .fp-require { background: #eef4ed; padding: 12px 15px; }
            .fp-require-title { margin: 0 0 5px; font-size: 13px; font-weight: 600; color: #202020; }
            .fp-require-statement { margin: 0 0 8px; }
            .fp-require-price { font-size: 24px; font-weight: 700; color: #202020; }
            .wastage-details { margin-bottom: 6px; }
            .missing-wastage { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
            .checkbox-label { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #202020; cursor: pointer; }
            .checkbox-label input { margin: 0; }
            .tooltip { position: relative; display: inline-flex; }
            .tooltip-toggle { width: 18px; height: 18px; border-radius: 50%; background: #ddd; color: #202020; font-size: 11px; font-weight: 700; display: flex; align-items: center; justify-content: center; cursor: pointer; }
            .tooltip-content { display: none; position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%); background: #202020; color: #fff; padding: 10px; border-radius: 4px; font-size: 12px; line-height: 1.4; width: 260px; z-index: 10; text-align: left; }
            .tooltip:hover .tooltip-content { display: block; }
            .fp-total-info { font-size: 12px; color: #666; }
            .product-add-form { margin-top: 0; }
            .box-tocart { margin-top: 0; }
            .action.primary.tocart { width: 100%; background: #202020; color: #fff; border: none; padding: 15px; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; cursor: pointer; transition: background .2s; }
            .action.primary.tocart:hover { background: #C8A461; }
            .product-info-cta { margin-top: 0; }
            .delivery_info { max-width: 385px; width: 100%; margin: 15px auto 0; display: flex; border: 1px solid #C2BEBE; padding: 15px; align-items: center; color: #202020; gap: 15px; }
            .delivery_info .availability { background: #deeadc; padding: 5px 10px; }
            .delivery_info .availability span { font-weight: 700; font-size: 13px; }
            .delivery_info .del_info p { margin: 0; font-size: 13px; display: flex; flex-direction: column; line-height: 1.25; text-align: left; }
            .calculator-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 100; display: flex; align-items: center; justify-content: center; }
            .calculator-popup { background: #F9F2E4; width: 95%; max-width: 500px; padding: 20px; position: relative; border-radius: 0; max-height: 85vh; overflow-y: auto; }
            .calc-close { position: absolute; top: 10px; right: 10px; background: none; border: none; cursor: pointer; color: #202020; padding: 4px; }
            .calc-close:hover { opacity: 0.7; }
            .description { margin-bottom: 25px; font-size: 14px; color: #202020; }
            .calc-field { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
            .calc-field .sign { text-align: center; font-size: 34px; font-weight: 300; color: #202020; margin-top: 25px; }
            .calc-field-item .label { text-align: left; white-space: nowrap; font-size: 14px; font-weight: 600; color: #202020; }
            .calc-field-item .input { background: #fff; border: 1px solid #464646; display: block; max-width: 80px; margin-top: 5px; padding: 8px 10px; text-align: center; color: #202020; font-size: 16px; }
            .calc-field-item b.total { display: block; margin-top: 5px; padding: 8px 0; text-align: center; font-size: 20px; color: #202020; cursor: pointer; }
            .calc-apply { margin-top: 20px; background: #202020; color: #fff; border: none; padding: 12px 30px; font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; cursor: pointer; transition: background .2s; }
            .calc-apply:hover { background: #C8A461; }
          `}</style>
        </div>
      </section>

      {/* Description */}
      <section className="mt-8 border-b border-border bg-background pb-6">
        <div className="mx-auto max-w-7xl px-4">
          <div className="pt-6">
            <h2 className="mb-3 font-serif text-2xl font-semibold text-left">Description</h2>
            <div className="prose prose-base max-w-none text-foreground/80 text-left">
              <p>{product.description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Product details grid */}
      <section
        className="product-section details border-y border-border py-16"
        style={{ backgroundColor: "#f9f2e4" }}
      >
        <style>{`
          .product-details-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: 35px;
          }
          .product-detail-col {
            break-inside: avoid;
            min-width: 0;
          }
          .product-detail-col td {
            padding: 8px 0;
            border-bottom: 1px solid #e5e7eb;
          }
          .product-detail-col td:first-child {
            font-weight: 600;
            color: rgba(0,0,0,0.55);
            width: auto;
            min-width: 90px;
            padding-right: 12px;
            white-space: nowrap;
          }
          .product-detail-col td:last-child {
            color: rgba(0,0,0,0.75);
            word-break: break-word;
          }
          @media (min-width: 1024px) {
            .product-details-grid {
              grid-template-columns: 1fr 1fr 1fr;
              gap: 40px;
            }
            .product-detail-col {
              min-width: 280px;
            }
            .product-detail-col td:first-child {
              width: 140px;
            }
          }
        `}</style>
        <div className="mx-auto max-w-7xl px-4">
          <div className="product-details">
            <div className="product-details-grid">
              <div className="space-y-8">
                <div className="product-detail-col">
                  <h5 className="mb-3 font-serif text-lg font-extrabold uppercase">DIMENSIONS</h5>
                  <table className="w-full">
                    <tbody>
                      {specGroups.Dimensions.map((spec) => (
                        <tr key={spec.label}>
                          <td className="text-sm">{spec.label}:</td>
                          <td className="text-sm">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="product-detail-col">
                  <h5 className="mb-3 font-serif text-lg font-extrabold uppercase">
                    SPECIFICATIONS
                  </h5>
                  <table className="w-full">
                    <tbody>
                      {specGroups.Specifications.map((spec) => (
                        <tr key={spec.label}>
                          <td className="text-sm">{spec.label}:</td>
                          <td className="text-sm">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="space-y-8">
                <div className="product-detail-col">
                  <h5 className="mb-3 font-serif text-lg font-extrabold uppercase">APPEARANCE</h5>
                  <table className="w-full">
                    <tbody>
                      {specGroups.Appearance.map((spec) => {
                        if (spec.label !== "Colour") {
                          return (
                            <tr key={spec.label}>
                              <td className="text-sm">{spec.label}:</td>
                              <td className="text-sm">{spec.value}</td>
                            </tr>
                          );
                        }
                        const colours = spec.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean);
                        return (
                          <tr key={spec.label}>
                            <td className="text-sm">Colour:</td>
                            <td className="text-sm">
                              <div className="flex items-center gap-1.5">
                                {colours.map((c) => (
                                  <span
                                    key={c}
                                    className="colour-circle"
                                    style={{
                                      background: getColorSwatch(c) ?? "#ccc",
                                    }}
                                    title={c}
                                  />
                                ))}
                                <span className="ml-1 text-muted-foreground">
                                  {colours.join(", ")}
                                </span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <div className="product-detail-col">
                  <h5 className="mb-3 font-serif text-lg font-extrabold uppercase">INSTALLATION</h5>
                  <table className="w-full">
                    <tbody>
                      {specGroups.Installation.map((spec) => (
                        <tr key={spec.label}>
                          <td className="text-sm">{spec.label}:</td>
                          <td className="text-sm">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="product-detail-col guarantee h-full">
                <div className="guarantee-wrapper flex h-full flex-col justify-center border border-border bg-white p-8">
                  <div className="product-guarantee" role="tablist">
                    <div
                      className="cms"
                      data-collapsible="true"
                      role="tab"
                      aria-selected="false"
                      aria-expanded="false"
                    >
                      <div data-role="content" className="description-content">
                        <h5 className="title font-serif text-lg font-semibold">
                          Our promise to you
                        </h5>
                        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                          We want you to feel confident when you buy your flooring from us, so if
                          anything goes wrong, we'll do our best to make it right. Whether you need
                          a speedy replacement or there's something else we can help with, our
                          friendly customer support team are on hand to assist.
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                          Plus, this floor comes with an amazing guarantee, so you can feel safe in
                          the knowledge that with a little TLC it'll look at home in your home for
                          years to come. Find out more about your cover below.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-4">
                    <img
                      width="113"
                      height="113"
                      className="w-[65px]"
                      src="/images/guarantee-25-years.webp"
                      alt="25 Years"
                    />
                  </div>
                </div>
              </div>
            </div>
            {product.slug === "versatile-golden-hour" && (
              <div className="mt-8 border-t border-border pt-5 text-sm">
                <span className="font-semibold">Manufacturer product resources: </span>
                <a
                  href="https://www.toucanflooring.com/products/tfspc511-f"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#435d41] underline underline-offset-2 hover:text-[#364a34]"
                >
                  View Toucan Flooring specifications (TFSPC511-F)
                </a>
              </div>
            )}
          </div>
        </div>
      </section>

      <Dialog open={expertOpen} onOpenChange={setExpertOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl">Connect with Experts</DialogTitle>
            <DialogDescription>
              Share your details and our flooring specialist will get back to you about{" "}
              <span className="font-medium text-foreground">{product.name}</span>.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-md border border-border bg-cream/40 px-3 py-2 text-sm">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">
              Enquiring about
            </div>
            <div className="font-medium text-foreground">{product.name}</div>
          </div>
          {expertSubmitted ? (
            <div className="py-4 text-center">
              <p className="font-semibold text-foreground">Thanks — we'll be in touch</p>
              <p className="mt-2 text-sm text-muted-foreground">Your request has been received.</p>
              <button
                type="button"
                onClick={() => setExpertOpen(false)}
                className="mt-5 bg-[#435d41] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#364a34]"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={onExpertSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-sm font-semibold">First name *</label>
                  <input
                    required
                    value={expertForm.firstName}
                    onChange={(e) => setExpertForm((f) => ({ ...f, firstName: e.target.value }))}
                    className="w-full border border-border px-3 py-2.5 text-sm outline-none focus:border-foreground"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-semibold">Last name *</label>
                  <input
                    required
                    value={expertForm.lastName}
                    onChange={(e) => setExpertForm((f) => ({ ...f, lastName: e.target.value }))}
                    className="w-full border border-border px-3 py-2.5 text-sm outline-none focus:border-foreground"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Phone *</label>
                <input
                  required
                  type="tel"
                  value={expertForm.phone}
                  onChange={(e) => setExpertForm((f) => ({ ...f, phone: e.target.value }))}
                  className="w-full border border-border px-3 py-2.5 text-sm outline-none focus:border-foreground"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-semibold">Email *</label>
                <input
                  required
                  type="email"
                  value={expertForm.email}
                  onChange={(e) => setExpertForm((f) => ({ ...f, email: e.target.value }))}
                  className="w-full border border-border px-3 py-2.5 text-sm outline-none focus:border-foreground"
                />
              </div>
              {expertError && (
                <p className="text-sm text-red-600" role="alert">
                  {expertError}
                </p>
              )}
              <button
                type="submit"
                disabled={expertSubmitting}
                className="w-full bg-[#435d41] px-5 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#364a34] disabled:opacity-60"
              >
                {expertSubmitting ? "Sending..." : "Submit"}
              </button>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {suggestedProducts.length > 0 && (
        <section className="border-t border-border bg-cream py-16">
          <div className="mx-auto max-w-[1600px] px-4">
            <h2 className="mb-10 text-center font-serif text-4xl font-semibold">
              You might also like...
            </h2>
            <div className="relative">
              <div className="overflow-hidden" ref={relatedEmblaRef}>
                <div className="flex gap-8">
                  {suggestedProducts.map((r) => {
                    const card = { img: r.images?.[0] || catEngineered, name: r.name, badge: r.badge };
                    const salesMessage = salesMessageFor(r.slug);
                    const width = r.specs?.find((s) => s.label === "Width")?.value;
                    const thickness = r.specs?.find((s) => s.label === "Thickness")?.value;
                    const length = r.specs?.find((s) => s.label === "Length")?.value;
                    return (
                      <div
                        key={r.slug}
                        className="min-w-0 shrink-0 grow-0 basis-full sm:basis-[calc(50%-1rem)] lg:basis-[calc(25%-1.5rem)]"
                      >
                        <div className="flex min-w-0 flex-col">
                          <Link
                            href={`/product/${r.slug}`}
                            className="group relative block min-w-0"
                          >
                            <div className="aspect-[4/3] w-full max-w-full overflow-hidden bg-cream">
                              <img
                                src={card.img}
                                alt={card.name}
                                loading="lazy"
                                className="h-full w-full max-w-full object-cover transition-transform duration-700 group-hover:scale-105"
                              />
                            </div>
                            {card.badge && (
                              <span className="absolute left-3 -top-1 flex size-16 max-w-[24%] items-center justify-center overflow-hidden rounded-full bg-sale p-1.5 text-center text-[9px] font-semibold uppercase leading-[1.15] tracking-normal text-background">
                                <span className="block min-w-0 break-words">{card.badge}</span>
                              </span>
                            )}
                            <div className="sales-badge absolute right-2 top-2 z-10 flex max-w-[calc(100%-1rem)] items-start gap-1.5 rounded border border-[#C8A461] bg-white p-1 shadow-lg md:p-1.5">
                              <img
                                src="/images/icons/icon_64_cart_2.png"
                                alt=""
                                className="h-4 w-4 shrink-0 sm:h-5 sm:w-5"
                              />
                              <div className="flex min-w-0 flex-col text-[10px] leading-tight sm:text-xs">
                                <div className="break-words font-semibold text-gray-900">
                                  {salesMessage.title}
                                </div>
                                <div className="break-words text-gray-700">{salesMessage.sub}</div>
                              </div>
                            </div>
                            <BlackFridayBadge seed={r.slug} />
                          </Link>
                          <div className="mt-4">
                            {width && thickness && length && (
                              <div className="mb-1 text-xs text-muted-foreground">
                                Width: {width} &middot; Thickness: {thickness} &middot; Length:{" "}
                                {length}
                              </div>
                            )}
                            <Link href={`/product/${r.slug}`}>
                              <h3 className="break-words font-sans text-[19px] font-normal leading-[26px] tracking-normal text-[#202020] hover:text-brand">
                                {card.name}
                              </h3>
                            </Link>
                            <div className="mt-2">
                              <span className="inline-flex items-center rounded-md bg-[#435d41] px-3 py-1.5 text-sm font-semibold text-white shadow-sm">
                                Price on request
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <button
                onClick={scrollRelatedPrev}
                disabled={relatedPrevDisabled}
                className="absolute left-0 top-[35%] z-10 flex size-14 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-white text-foreground shadow-md transition-colors hover:bg-white disabled:pointer-events-none disabled:opacity-30 sm:-left-4"
              >
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                onClick={scrollRelatedNext}
                disabled={relatedNextDisabled}
                className="absolute right-0 top-[35%] z-10 flex size-14 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-white text-foreground shadow-md transition-colors hover:bg-white disabled:pointer-events-none disabled:opacity-30 sm:-right-4"
              >
                <svg
                  className="size-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      <section className="bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="mb-10 text-center font-serif text-4xl font-semibold">
            Features you'll love...
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                img: "/images/features/durability.webp",
                title: "Durable &amp; Long-lasting",
                text: "This floor was made with real life in mind, so you can feel confident it'll stand the test of time.",
              },
              {
                img: "/images/features/underfloor-heating.webp",
                title: "Underfloor heating compatible",
                text: "Say hello to toasty toes all year round",
              },
              {
                img: "/images/features/refinish.webp",
                title: "Refinish Over Time",
                text: "After a decade or more of love, this floor can be sanded and refinished to give it that fresh-from-the-box look.",
              },
              {
                img: "/images/features/rustic-wood.webp",
                title: "Rustic wood",
                text: "Natural grains, knots and colours bring a cosy feel to your home",
              },
            ].map((f) => (
              <div key={f.title} className="border border-border bg-background pb-6 text-center">
                <img
                  src={f.img}
                  alt=""
                  loading="lazy"
                  className="h-80 w-full object-contain pt-6 sm:h-96"
                />
                <h3
                  className="mt-4 px-6 font-serif text-xl font-semibold"
                  dangerouslySetInnerHTML={{ __html: f.title }}
                />
                <p
                  className="mt-3 px-6 text-base text-foreground/70"
                  dangerouslySetInnerHTML={{ __html: f.text }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Description, installation, delivery, returns */}
      <section className="border-t border-border bg-background py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid gap-12 lg:grid-cols-[3fr_1.2fr]">
            {/* Left column */}
            <div>
              <AccordionSection title="Description" defaultOpen>
                <div className="space-y-4 text-sm leading-relaxed text-foreground/80">
                  {descriptionParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </AccordionSection>

              <AccordionSection title="Installation &amp; Care">
                <ul className="space-y-2 text-sm text-brand">
                  <li>
                    <a href="#" className="hover:underline">
                      How to Lay Parquet Wood Flooring (2.38 MB)
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      How to Lay Engineered Wood Flooring
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      How to Lay Parquet Flooring
                    </a>
                  </li>
                  <li>
                    <a href="#" className="hover:underline">
                      Engineered Wood Warranty (219.53 kB)
                    </a>
                  </li>
                </ul>
              </AccordionSection>

              <AccordionSection title="Fast, Flexible Delivery">
                <p className="text-sm leading-relaxed text-foreground/80">
                  We'll deliver your flooring when it suits you — even the very next day! Simply
                  choose a convenient delivery date at checkout or speak to our friendly flooring
                  experts to arrange next-day delivery.
                </p>
                <a
                  href="/delivery"
                  className="mt-2 inline-block text-sm font-semibold text-brand hover:underline"
                >
                  Take a look at our delivery page to find out more.
                </a>
              </AccordionSection>

              <AccordionSection title="30-Day Returns">
                <p className="text-sm leading-relaxed text-foreground/80">
                  We're confident that you'll adore your new floor, but in the unlikely event that
                  you're not happy with it or if you've got unopened packs leftover from a project,
                  we'll happily accept a return.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">
                  You'll have 30 days from the day your flooring arrives to return it to us.
                  Returned goods must be in their original condition and packaging.
                </p>
                <a
                  href="#"
                  className="mt-2 inline-block text-sm font-semibold text-brand hover:underline"
                >
                  Please see our Returns page for full details.
                </a>
              </AccordionSection>
            </div>

            {/* Right column */}
            <div>
              <div className="sticky top-24 border border-border bg-cream p-8">
                <img
                  src="/images/logo.webp"
                  alt="Versatile Flooring"
                  className="mx-auto mb-6 h-16 w-auto max-w-full object-contain"
                />

                <div className="mt-8 border-t border-border pt-8">
                  <h4 className="mb-2 font-serif text-lg font-semibold">
                    Got a question? Need help deciding?
                  </h4>
                  <p className="mb-4 text-sm text-muted-foreground">Call our friendly team:</p>
                  <a
                    href="tel:+12892420798"
                    className="text-xl font-bold text-foreground hover:text-brand"
                  >
                    (289) 242-0798
                  </a>
                  <div className="mt-4 text-sm">
                    <a
                      href="mailto:info@versatileflooring.ca"
                      className="text-brand hover:underline"
                    >
                      info@versatileflooring.ca
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-sell */}
      <section className="bg-brand py-12 text-brand-foreground">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 text-center">
          <div className="font-script text-3xl opacity-90">Need a hand?</div>
          <h2 className="font-serif text-3xl font-semibold">Speak to a flooring specialist</h2>
          <p className="max-w-xl text-brand-foreground/80">
            Expert advice from choosing the right wear layer to working out how much you need.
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

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90"
          onClick={() => setLightboxOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape") setLightboxOpen(false);
          }}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute right-4 top-4 z-10 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightboxOpen(false)}
          >
            <X className="size-8" />
          </button>

          <button
            className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-white/70 hover:text-white transition-colors disabled:opacity-30"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => (i > 0 ? i - 1 : product.images.length - 1));
            }}
            disabled={product.images.length <= 1}
          >
            <svg
              className="size-10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <div
            className="flex max-h-[90vh] max-w-[90vw] items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={product.images[lightboxIndex]}
              alt={product.name}
              className="max-h-[90vh] max-w-[90vw] object-contain"
            />
          </div>

          <button
            className="absolute right-4 top-1/2 z-10 -translate-y-1/2 text-white/70 hover:text-white transition-colors disabled:opacity-30"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => (i < product.images.length - 1 ? i + 1 : 0));
            }}
            disabled={product.images.length <= 1}
          >
            <svg
              className="size-10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex(i);
                  }}
                  className={`size-14 overflow-hidden border-2 transition-colors ${i === lightboxIndex ? "border-white" : "border-transparent opacity-60 hover:opacity-100"}`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function AccordionSection({
  title,
  children,
  defaultOpen,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen ?? false);
  return (
    <div className="border-b border-black">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-5 text-left font-serif text-xl font-semibold"
      >
        <span dangerouslySetInnerHTML={{ __html: title }} />
        <svg
          className={`size-5 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && <div className="pb-6">{children}</div>}
    </div>
  );
}
