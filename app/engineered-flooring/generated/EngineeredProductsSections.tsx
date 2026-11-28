import type { ProductDetail } from "@/lib/products";
import { getProductsByCategory } from "@/lib/api/products.functions";
import { BlackFridayBadge } from "@/components/BlackFridayBadge";

type SourceProduct = ProductDetail & { id?: number };

const ACRONYMS = new Set(["LVT", "SPC", "WPC", "PVC", "HDF", "UFH", "XL"]);

const TOSCA_COLLECTIONS = new Set(
  [
    "Aura Collection",
    "Superior Collection",
    "Deluxe Collection",
    "Deluxe Collection Bespoke Series",
    "Renaissance Collection",
    "PRESTIGE",
    "GLORY",
  ].map((name) => name.toLowerCase()),
);

function cleanName(raw: string): string {
  let name = (raw ?? "").normalize("NFKC").replace(/\s+/g, " ").trim();
  name = name.split("|")[0].split(",")[0].split("(")[0];
  name = name.replace(/\s+\d+(?:\.\d+)?\s*mm\b.*$/i, "");
  name = name.replace(/\s+[–-]\s+.*$/, "");
  name = name.replace(/\s{2,}/g, " ").trim();
  name = name.replace(/\b[A-Z]{3,}\b/g, (word) =>
    ACRONYMS.has(word) ? word : word.charAt(0) + word.slice(1).toLowerCase(),
  );
  if (name && name === name.toLowerCase()) {
    name = name.replace(/\b[a-z0-9]+\b/g, (word) => {
      const upper = word.toUpperCase();
      if (ACRONYMS.has(upper)) return upper;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });
  }
  if (name.length > 52) name = `${name.slice(0, 49).trimEnd()}…`;
  return name || (raw ?? "").trim();
}

function cleanCollection(raw: string): string {
  const name = (raw ?? "")
    .normalize("NFKC")
    .split("(")[0]
    .split(",")[0]
    .replace(/\s+/g, " ")
    .trim();
  return name || "Versatile";
}

function sortProducts(products: SourceProduct[]): SourceProduct[] {
  const latestIdByCollection = new Map<string, number>();
  for (const product of products) {
    const id = product.id ?? 0;
    latestIdByCollection.set(
      product.collection,
      Math.max(latestIdByCollection.get(product.collection) ?? 0, id),
    );
  }
  const collectionRank = new Map<string, number>();
  [...latestIdByCollection.entries()]
    .sort((a, b) => b[1] - a[1])
    .forEach(([collection], index) => collectionRank.set(collection, index));

  return [...products].sort((a, b) => {
    const priceSort = Number(b.price > 0) - Number(a.price > 0);
    if (priceSort !== 0) return priceSort;
    const rankSort =
      (collectionRank.get(a.collection) ?? Number.MAX_SAFE_INTEGER) -
      (collectionRank.get(b.collection) ?? Number.MAX_SAFE_INTEGER);
    if (rankSort !== 0) return rankSort;
    return (a.id ?? 0) - (b.id ?? 0);
  });
}

function getSpec(product: SourceProduct, label: string) {
  return product.specs.find((spec) => spec.label.toLowerCase() === label.toLowerCase())?.value;
}

function ProductCard({ product }: { product: SourceProduct }) {
  const image = product.images?.[0] || "/images/floor_image.jpg";
  const roundedRating = Math.max(0, Math.min(5, Math.round(Number(product.rating ?? 4.5))));
  const stars = `${"★".repeat(roundedRating)}${"☆".repeat(5 - roundedRating)}`;
  const detail = getSpec(product, "Width") || `${Number(product.price || 0).toFixed(2)} /sq ft`;

  return (
    <li className="product type-product status-publish instock product_cat-vinyl has-post-thumbnail shipping-taxable purchasable product-type-simple">
      <a
        href={`/product/${product.slug}`}
        className="woocommerce-LoopProduct-link woocommerce-loop-product__link"
      >
        <div className="vinyl_live_image">
          <img src={image} alt={cleanName(product.name)} />
          {product.badge && (
            <div className="advanced-woo-labels awl-position-type-on-image awl-label-type-archive awl-align-left-top">
              <div className="awl-label-wrap awl-text-label-wrap awl-label-id-11528">
                <span className="awl-product-label awl-type-label awl-type-label-triangled">
                  <span className="awl-label-text">
                    <span className="awl-inner-text">{product.badge}</span>
                  </span>
                </span>
              </div>
            </div>
          )}
          <BlackFridayBadge seed={product.slug} />
        </div>
        <div className="advanced-woo-labels awl-position-type-before-title awl-label-type-archive awl-align-center">
          <div className="awl-label-wrap awl-text-label-wrap awl-label-id-11599">
            <span className="awl-product-label awl-type-label awl-type-label-standard">
              <span className="awl-label-text">
                <span className="awl-inner-text">{stars}</span>
              </span>
            </span>
          </div>
        </div>
        <h2 className="woocommerce-loop-product__title">
          {cleanCollection(product.collection)} — {cleanName(product.name)}
        </h2>
        <div className="asnp-esb-badge-group-out-of-image">
          <div className="asnp-esb-badge-element asnp-esb-productBadge asnp-esb-productBadge-1 asnp-esb-css-label-out-of-image">
            <div className="asnp-esb-badge-1">
              <div className="asnp-esb-inner-span4-1">Order Free Sample</div>
            </div>
          </div>
          <div className="asnp-esb-badge-element asnp-esb-productBadge asnp-esb-productBadge-2 asnp-esb-css-label-out-of-image">
            <div className="asnp-esb-badge-2">
              <div className="asnp-esb-inner-span4-2">Stock Available</div>
            </div>
          </div>
          <div className="asnp-esb-badge-element asnp-esb-productBadge asnp-esb-productBadge-3 asnp-esb-css-label-out-of-image">
            <div className="asnp-esb-badge-3">
              <div className="asnp-esb-inner-span4-3">{detail}</div>
            </div>
          </div>
        </div>
      </a>
      <div className="vinyl_live_quote">
        <a href="https://wa.me/+12892420798" className="btn btn-success">
          Get a Quote
        </a>
      </div>
    </li>
  );
}

function ProductSection({ heading, items }: { heading: string; items: SourceProduct[] }) {
  return (
    <div className="vinyl_live_section afclr">
      <div className="wrapper">
        <div className="products_heading_title afclr">
          <h4>{heading}</h4>
        </div>
        <ul className="products vinyl_live_products">
          {items.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default async function EngineeredProductsSections() {
  let products: SourceProduct[] = [];

  try {
    products = (await getProductsByCategory({
      data: { category: "Engineered Wood" },
    })) as SourceProduct[];
  } catch {
    products = [];
  }

  const byCollection = new Map<string, SourceProduct[]>();
  const seenSlugs = new Set<string>();

  for (const product of products) {
    if (!product.slug) continue;
    if (/^(vv|navdeep)$/i.test(product.slug) || /navdeep/i.test(product.name ?? "")) continue;
    if (seenSlugs.has(product.slug)) continue;
    seenSlugs.add(product.slug);

    const collection = (product.collection || "Versatile").trim();
    if (TOSCA_COLLECTIONS.has(collection.toLowerCase())) continue;
    const group = byCollection.get(collection) ?? [];
    group.push(product);
    byCollection.set(collection, group);
  }

  const maxId = (collection: string) =>
    Math.max(...(byCollection.get(collection) ?? []).map((product) => product.id ?? 0));

  const orderedCollections = [...byCollection.keys()].sort(
    (a, b) => maxId(b) - maxId(a) || a.localeCompare(b),
  );

  const curated: SourceProduct[] = [];

  for (let round = 0; curated.length < 24; round++) {
    let added = false;

    for (const collection of orderedCollections) {
      const item = sortProducts(byCollection.get(collection) ?? [])[round];
      if (!item) continue;

      curated.push(item);
      added = true;
      if (curated.length === 24) break;
    }

    if (!added) break;
  }

  const midpoint = Math.ceil(curated.length / 2);

  return (
    <>
      <ProductSection heading="Featured Engineered Wood Picks" items={curated.slice(0, midpoint)} />
      <ProductSection heading="More Engineered Wood" items={curated.slice(midpoint)} />
    </>
  );
}
