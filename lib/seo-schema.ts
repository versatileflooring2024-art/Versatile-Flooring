import { absoluteUrl, normalizePath, siteName, siteUrl } from "@/lib/seo";

type ProductSchemaInput = {
  slug: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  rating: number;
  reviewCount: number;
  collection: string;
  category: string;
};

const knownLabels: Record<string, string> = {
  "/engineered-wood": "Engineered Wood",
  "/vinyl": "Vinyl Flooring",
  "/vinyl-flooring": "Vinyl Flooring",
  "/hardwood-flooring": "Hardwood Flooring",
  "/laminate": "Laminate Flooring",
  "/solid-wood": "Solid Wood",
  "/tile": "Tile Flooring",
  "/product": "Products",
  "/order-free-samples": "Free Samples",
  "/sample-landing": "Free Samples",
  "/about-us": "About Us",
  "/contact-us": "Contact Us",
  "/advice-hub": "Advice Hub",
  "/installation": "Installation",
  "/accessories": "Accessories",
  "/delivery": "Delivery",
  "/price-match-promise": "Price Match",
  "/sale": "Sale",
  "/black-friday": "Black Friday",
  "/trade-discounts": "Trade Discounts",
  "/trade-registration": "Trade Registration",
  "/hold-your-stock": "Hold Stock",
  "/request-call-back": "Request a Call Back",
  "/privacy-policy": "Privacy Policy",
  "/terms-and-conditions": "Terms & Conditions",
};

function prettyLabel(segment: string) {
  return decodeURIComponent(segment)
    .replace(/-/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

export function breadcrumbSchema(pathname: string) {
  const path = normalizePath(pathname);
  if (path === "/") return null;

  const segments = path.split("/").filter(Boolean);
  const itemListElement = [{ "@type": "ListItem", position: 1, name: "Home", item: siteUrl }];

  let current = "";
  segments.forEach((segment, index) => {
    current += `/${segment}`;
    itemListElement.push({
      "@type": "ListItem",
      position: index + 2,
      name: knownLabels[`/${segment}`] ?? prettyLabel(segment),
      item: absoluteUrl(current),
    });
  });

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(path)}#breadcrumb`,
    itemListElement,
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: siteName,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon.png"),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: siteName,
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en",
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FloorCoveringStore",
    "@id": `${siteUrl}/#localbusiness`,
    name: siteName,
    url: siteUrl,
    image: absoluteUrl("/images/f_about-img01.jpg"),
    telephone: "+12892420798",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: "1144 Speers Rd Unit 2",
      addressLocality: "Oakville",
      addressRegion: "ON",
      postalCode: "L6L 2X4",
      addressCountry: "CA",
    },
  };
}

export function articleSchema(pathname: string) {
  const path = normalizePath(pathname);
  if (!path.startsWith("/advice-hub/") || path === "/advice-hub") return null;

  const segments = path.split("/").filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${absoluteUrl(path)}#article`,
    headline: prettyLabel(segments[segments.length - 1] ?? ""),
    mainEntityOfPage: absoluteUrl(path),
    publisher: { "@id": `${siteUrl}/#organization` },
    image: absoluteUrl("/images/laminate-hero.jpg"),
    inLanguage: "en",
  };
}

export function defaultStructuredData(pathname: string) {
  return [
    organizationSchema(),
    websiteSchema(),
    localBusinessSchema(),
    breadcrumbSchema(pathname),
    articleSchema(pathname),
  ].filter(Boolean);
}

export function productSchema(product: ProductSchemaInput) {
  const productUrl = absoluteUrl(`/product/${product.slug}`);
  const images = product.images.map((image) => absoluteUrl(image)).filter(Boolean);
  const hasRating = product.reviewCount > 0 && product.rating > 0;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${productUrl}#product`,
    name: product.name,
    description: product.description,
    image: images,
    sku: product.slug,
    category: product.category,
    brand: {
      "@type": "Brand",
      name: product.collection || siteName,
    },
    offers:
      product.price > 0
        ? {
            "@type": "Offer",
            url: productUrl,
            priceCurrency: "CAD",
            price: product.price.toFixed(2),
            availability: "https://schema.org/InStock",
            itemCondition: "https://schema.org/NewCondition",
          }
        : undefined,
    aggregateRating: hasRating
      ? {
          "@type": "AggregateRating",
          ratingValue: product.rating.toFixed(1),
          reviewCount: product.reviewCount,
          bestRating: "5",
          worstRating: "1",
        }
      : undefined,
  };
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
