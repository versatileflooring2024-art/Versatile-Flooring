import type { Metadata } from "next";
import { getSeoSetting } from "@/lib/api/seo.functions";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);

export const siteName = "Versatile Flooring";

export const ROOT_SEO = {
  title: "Versatile Flooring — Premium Wood & Vinyl Flooring",
  description:
    "Award-winning engineered wood, LVT, laminate and solid wood floors. Free XL samples next day, price-match promise, reserve and store for free.",
  image: "/images/floor-bg.jpg",
};

type SeoMetadataInput = {
  path: string;
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  section?: string;
  type?: "website" | "article";
  publishedTime?: string;
  robots?: string;
};

const pageSeo: Record<string, Omit<SeoMetadataInput, "path">> = {
  "/engineered-wood": {
    title: "Engineered Wood Flooring",
    description:
      "Shop engineered wood flooring in Oakville with authentic timber looks, stable multi-ply construction and fast delivery. Order free samples and compare finishes at home.",
    image: "/images/Engineered%20Hardwood-img01.jpg",
    section: "Engineered Wood",
  },
  "/vinyl": {
    title: "Luxury Vinyl Flooring",
    description:
      "Explore waterproof luxury vinyl flooring with click and glue-down options in leading brands. Browse LVT styles, compare specs and order free samples next day.",
    image: "/images/Vinyl-img01.jpg",
    section: "Luxury Vinyl",
  },
  "/vinyl-flooring": {
    title: "Vinyl Flooring Canada",
    description:
      "Discover premium vinyl flooring for Canadian homes and businesses. Waterproof, durable and easy to maintain, with expert advice and free sample delivery.",
    image: "/images/Vinyl-img02.jpg",
    section: "Luxury Vinyl",
  },
  "/hardwood-flooring": {
    title: "Hardwood Flooring",
    description:
      "Explore premium hardwood flooring for Canadian homes with natural wood finishes, expert installation advice and free samples delivered.",
    image: "/images/Engineered%20Hardwood-img01.jpg",
    section: "Hardwood",
  },
  "/laminate": {
    title: "Laminate Flooring",
    description:
      "Find durable laminate flooring that looks like real wood at a budget-friendly price. Compare AC ratings, finishes and installation options, then order free samples.",
    image: "/images/Laminate-img01.jpg",
    section: "Laminate",
  },
  "/solid-wood": {
    title: "Solid Wood Flooring",
    description:
      "Shop solid hardwood flooring in oak, maple and hickory with timeless character and long-lasting value. Get expert fitting advice and free samples delivered.",
    image: "/images/wood-floor-image.png",
    section: "Solid Wood",
  },
  "/tile": {
    title: "Tile Flooring",
    description:
      "Browse modern tile flooring for kitchens, bathrooms and high-traffic areas. Compare porcelain and ceramic styles, then reserve stock or request free samples.",
    image: "/images/floor_image.jpg",
    section: "Tile",
  },
  "/order-free-samples": {
    title: "Order Free Flooring Samples",
    description:
      "Order free flooring samples from Versatile Flooring and compare wood, vinyl and laminate at home. Next-day sample delivery helps you choose the perfect finish.",
    image: "/images/floor_image.jpg",
    section: "Samples",
  },
  "/sample-landing": {
    title: "Free Flooring Sample Pack",
    description:
      "Request a free flooring sample pack and see colours and textures in your own space. Fast delivery, expert guidance and no obligation to buy.",
    image: "/images/floor_image.jpg",
    section: "Samples",
  },
  "/about-us": {
    title: "About Versatile Flooring",
    description:
      "Learn about Versatile Flooring, our Oakville showroom, our flooring experts and why homeowners and trade customers trust us for premium floors and service.",
    image: "/images/f_about-img01.jpg",
    section: "About",
  },
  "/contact-us": {
    title: "Contact Versatile Flooring",
    description:
      "Contact our Oakville flooring team for product advice, sample requests, trade accounts and order support. Visit our showroom or send us a message today.",
    image: "/images/f_about-img01.jpg",
    section: "Contact",
  },
  "/advice-hub": {
    title: "Flooring Advice & Guides",
    description:
      "Read practical flooring guides from Versatile Flooring on choosing, installing and caring for wood, laminate and vinyl floors, written by our product experts.",
    image: "/images/floor_image.jpg",
    section: "Advice Hub",
  },
  "/advice-hub/how-to-lay-laminate-flooring": {
    title: "How to Lay Laminate Flooring",
    description:
      "Learn how to lay laminate flooring step by step, from subfloor prep and underlay to kicking boards and expansion gaps. Follow our expert guide for a clean finish.",
    image: "/images/laminate-hero.jpg",
    section: "Advice Hub",
    type: "article",
  },
  "/installation": {
    title: "Flooring Installation Services",
    description:
      "Get professional flooring installation advice and service from Versatile Flooring. Learn about preparation, fitting methods and aftercare for every floor type.",
    image: "/images/floor_image.jpg",
    section: "Installation",
  },
  "/accessories": {
    title: "Flooring Accessories",
    description:
      "Shop flooring accessories including underlay, fitting tools, trims and installation equipment to complete your new floor with the right finishing touches.",
    image: "/images/floor_image.jpg",
    section: "Accessories",
  },
  "/accessories/fit-your-floor/underlay": {
    title: "Flooring Underlay",
    description:
      "Compare flooring underlay for laminate, vinyl and engineered wood. Improve sound, comfort and moisture protection with the right underlay for your installation.",
    image: "/images/floor_image.jpg",
    section: "Accessories",
  },
  "/accessories/fit-your-floor/fitting-equipment": {
    title: "Flooring Fitting Equipment",
    description:
      "Find flooring fitting tools and installation equipment for DIY and professional fitters, from spacers and tapping blocks to cutting tools and kick boards.",
    image: "/images/floor_image.jpg",
    section: "Accessories",
  },
  "/delivery": {
    title: "Flooring Delivery & Collection",
    description:
      "Read delivery and collection options for Versatile Flooring orders, including next-day samples, stock reservations and delivery information for your flooring.",
    image: "/images/floor_image.jpg",
    section: "Delivery",
  },
  "/price-match-promise": {
    title: "Price Match Promise",
    description:
      "Our price match promise helps you get competitive pricing on leading flooring brands. Ask our team how to claim a price match on your chosen floor.",
    image: "/images/floor_image.jpg",
    section: "Price Match",
  },
  "/sale": {
    title: "Flooring Sale & Offers",
    description:
      "Browse current flooring offers and sale ranges at Versatile Flooring, including selected vinyl, laminate and engineered wood products at great prices.",
    image: "/images/floor_image.jpg",
    section: "Sale",
  },
  "/black-friday": {
    title: "Black Friday Flooring Deals",
    description:
      "See Black Friday flooring deals on selected wood, vinyl and laminate ranges. Reserve your stock early and speak to our team for the latest offers.",
    image: "/images/black-friday/hero-vinyl.webp",
    section: "Sale",
  },
  "/trade-discounts": {
    title: "Trade Flooring Discounts",
    description:
      "Learn about trade flooring discounts for installers, builders and designers. Register for trade pricing, stock support and expert product advice.",
    image: "/images/floor_image.jpg",
    section: "Trade",
  },
  "/trade-registration": {
    title: "Trade Account Registration",
    description:
      "Register for a Versatile Flooring trade account to access trade prices, sample support, stock reservations and dedicated advice for flooring professionals.",
    image: "/images/floor_image.jpg",
    section: "Trade",
  },
  "/hold-your-stock": {
    title: "Reserve & Hold Flooring Stock",
    description:
      "Reserve and hold your chosen flooring stock while you arrange fitting or collection. Ask our team about availability, reservation terms and sample matching.",
    image: "/images/floor_image.jpg",
    section: "Stock",
  },
  "/request-call-back": {
    title: "Request a Flooring Call Back",
    description:
      "Request a call back from our flooring experts for product advice, samples, pricing or order help. We will get back to you at a time that suits you.",
    image: "/images/floor_image.jpg",
    section: "Contact",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description:
      "Read how Versatile Flooring collects, uses and protects your personal information when you browse our website, request samples or place an order.",
    image: ROOT_SEO.image,
    section: "Policies",
  },
  "/terms-and-conditions": {
    title: "Terms & Conditions",
    description:
      "Read the terms and conditions for using Versatile Flooring services, ordering products, arranging delivery and requesting samples or trade accounts.",
    image: ROOT_SEO.image,
    section: "Policies",
  },
  "/vf": {
    title: "Versatile Flooring Collection",
    description:
      "Explore the Versatile Flooring collection of engineered wood, vinyl, laminate and accessories, backed by expert advice, free samples and reliable delivery.",
    image: "/images/vf-logo-full-v3-white-1.webp",
    section: "Collection",
  },
  "/engineered-flooring-kitchener": {
    title: "Engineered Flooring in Kitchener",
    description:
      "Find engineered flooring near Kitchener with premium wood looks and dependable stability. Compare styles, request free samples and arrange delivery locally.",
    image: "/images/kitchener/engineered-flooring-kitchener-1.webp",
    section: "Local",
  },
  "/engineered-flooring-st-catharines": {
    title: "Engineered Flooring in St. Catharines",
    description:
      "Shop engineered flooring near St. Catharines with durable construction and natural timber character. Browse styles, order samples and get local expert advice.",
    image: "/images/st-catharines/engineered-flooring-st-catharines.webp",
    section: "Local",
  },
};

export function normalizePath(value: string) {
  const trimmed = value.split("?")[0].trim();
  if (!trimmed.startsWith("/")) return `/${trimmed}`;
  return trimmed.length > 1 ? trimmed.replace(/\/+$/, "") : trimmed;
}

export function absoluteUrl(value: string) {
  if (/^https?:\/\//i.test(value)) return value;
  return `${siteUrl}${value.startsWith("/") ? value : `/${value}`}`;
}

export function getDefaultSeoForPath(pathname: string): SeoMetadataInput {
  const path = normalizePath(pathname);
  if (pageSeo[path]) return { path, ...pageSeo[path] };
  if (path.startsWith("/product/")) {
    return {
      path,
      title: "Flooring Product",
      description:
        "Explore premium flooring products from Versatile Flooring, compare specifications and order free samples before you buy.",
      image: ROOT_SEO.image,
      section: "Products",
    };
  }
  return {
    path,
    title: ROOT_SEO.title,
    description: ROOT_SEO.description,
    image: ROOT_SEO.image,
  };
}

function toKeywords(value: string) {
  return value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 20);
}

function toRobots(value: string): NonNullable<Metadata["robots"]> {
  const tokens = value
    .toLowerCase()
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  const maxSnippet = Number(
    tokens.find((token) => token.startsWith("max-snippet:"))?.split(":")[1],
  );
  const maxVideoDuration = Number(
    tokens.find((token) => token.startsWith("max-video-preview:"))?.split(":")[1],
  );
  const imagePreview = tokens
    .find((token) => token.startsWith("max-image-preview:"))
    ?.split(":")[1];

  return {
    index: !tokens.includes("noindex"),
    follow: !tokens.includes("nofollow"),
    nocache: tokens.includes("nocache") || undefined,
    "max-snippet": Number.isFinite(maxSnippet) ? maxSnippet : undefined,
    "max-image-preview":
      imagePreview === "none" || imagePreview === "standard" || imagePreview === "large"
        ? imagePreview
        : undefined,
    "max-video-preview": Number.isFinite(maxVideoDuration) ? maxVideoDuration : undefined,
    googleBot: {
      index: !tokens.includes("noindex"),
      follow: !tokens.includes("nofollow"),
    },
  };
}

function prettySegment(path: string) {
  const segment = path.split("/").filter(Boolean).pop() ?? "Home";
  return segment.replace(/-/g, " ").replace(/\b\w/g, (character) => character.toUpperCase());
}

function applyVariables(value: string, variables: Record<string, string>) {
  return value.replace(/%(\w+)%/g, (match, key: string) => variables[key.toLowerCase()] ?? match);
}

export async function getSeoMetadata(input: SeoMetadataInput): Promise<Metadata> {
  const path = normalizePath(input.path);
  const setting = await getSeoSetting({ data: { path } });
  const variables = {
    title: input.title,
    site_title: input.section ?? siteName,
    separator: "—",
    page: input.section ?? prettySegment(path),
    category: input.section ?? prettySegment(path),
    slug: prettySegment(path),
  };
  const resolve = (value: string | undefined, fallback: string) => {
    const selected = value?.trim() ? value.trim() : fallback;
    return applyVariables(selected, variables).trim();
  };

  const title = resolve(setting?.title, input.title);
  const description = resolve(setting?.description, input.description);
  const keywords = setting?.keywords?.trim()
    ? toKeywords(applyVariables(setting.keywords, variables))
    : (input.keywords ?? []);
  const image = resolve(setting?.ogImage, input.image ?? "");
  const canonical = absoluteUrl(resolve(setting?.canonical, path));
  const ogTitle = resolve(setting?.ogTitle, title);
  const ogDescription = resolve(setting?.ogDescription, description);
  const robotsValue = setting?.robots?.trim() || input.robots || "index,follow";
  const twitterSite = process.env.NEXT_PUBLIC_TWITTER_HANDLE?.replace(/^@/, "");

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords,
    applicationName: siteName,
    category: input.section,
    alternates: { canonical },
    openGraph: {
      type: input.type ?? "website",
      siteName,
      url: canonical,
      title: ogTitle,
      description: ogDescription,
      locale: "en_GB",
      images: image ? [{ url: absoluteUrl(image), alt: ogTitle }] : undefined,
      ...(input.publishedTime ? { publishedTime: input.publishedTime } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      site: twitterSite ? `@${twitterSite}` : undefined,
      title: ogTitle,
      description: ogDescription,
      images: image ? [absoluteUrl(image)] : undefined,
    },
    robots: toRobots(robotsValue),
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION,
      yandex: process.env.YANDEX_SITE_VERIFICATION,
      other: process.env.BING_SITE_VERIFICATION
        ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION }
        : undefined,
    },
  };
}
