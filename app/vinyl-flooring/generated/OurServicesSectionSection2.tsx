import { Fragment } from "react";
import { type ProductDetail } from "@/lib/products";
import { getProductsByCategory } from "@/lib/api/products.functions";
import { BlackFridayBadge } from "@/components/BlackFridayBadge";

type SourceProduct = ProductDetail & { id?: number };

type ProductGroup = {
  key: string;
  heading: string;
  category: string;
  match: string;
};

const ACRONYMS = new Set(["LVT", "SPC", "WPC", "PVC", "HDF", "UFH", "XL"]);

const groups: ProductGroup[] = [
  { key: "one", heading: "Vinyl Flooring", category: "Luxury Vinyl (LVT)", match: "vinyl" },
  { key: "two", heading: "Laminate Flooring", category: "Laminate", match: "laminate" },
  {
    key: "three",
    heading: "Engineered Hardwood Flooring",
    category: "Engineered Wood",
    match: "engineered",
  },
  {
    key: "four",
    heading: "Water Resistance Flooring",
    category: "Luxury Vinyl (LVT)",
    match: "water",
  },
];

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

async function loadGroupProducts(
  group: ProductGroup,
  dbByCategory: Map<string, SourceProduct[]>,
): Promise<SourceProduct[]> {
  const databaseProducts = dbByCategory.get(group.category) ?? [];
  let products = databaseProducts;

  if (group.key === "four") {
    const waterProducts = databaseProducts.filter((product) =>
      [product.name, product.collection, product.category, product.description, ...product.features]
        .join(" ")
        .toLowerCase()
        .includes("water"),
    );
    products = waterProducts.length > 0 ? waterProducts : databaseProducts;
  }

  const seenSlugs = new Set<string>();
  return sortProducts(products)
    .filter((product) => {
      if (!product.slug) return false;
      if (/^(vv|navdeep)$/i.test(product.slug) || /navdeep/i.test(product.name ?? "")) return false;
      if (seenSlugs.has(product.slug)) return false;
      seenSlugs.add(product.slug);
      return true;
    })
    .slice(0, 8);
}

export default async function OurServicesSectionSection2() {
  const categories = [...new Set(groups.map((group) => group.category))];
  const dbByCategory = new Map<string, SourceProduct[]>();

  await Promise.all(
    categories.map(async (category) => {
      try {
        const rows = await getProductsByCategory({ data: { category } });
        dbByCategory.set(category, rows as SourceProduct[]);
      } catch {
        dbByCategory.set(category, []);
      }
    }),
  );

  const productsByKey = new Map<string, SourceProduct[]>();
  for (const group of groups) {
    productsByKey.set(group.key, await loadGroupProducts(group, dbByCategory));
  }

  return (
    <div className="our_services_section our_products_section afclr">
      <div className="wrapper">
        <div className="sub_title afclr">
          <h3>Our Products</h3>
        </div>
        <div className="heading_title heading_title_bold afclr">
          <h2>We Carry the Latest and Greatest Styles</h2>
        </div>
        {groups.map((group, groupIndex) => {
          const products = productsByKey.get(group.key) ?? [];

          return (
            <Fragment key={group.key}>
              <div className="products_heading_title afclr">
                <h4>{group.heading}</h4>
              </div>
              <div className={`product_swiper_container${groupIndex === 0 ? " big_screen" : ""}`}>
                <div className={`swiper products_swiper_${group.key}`}>
                  <div className="swiper-wrapper">
                    {products.map((product) => {
                      const primaryImage = product.images?.[0] || "/images/floor_image.jpg";
                      const hoverImage = product.images?.[1] || primaryImage;
                      const hasMultipleImages = (product.images?.length ?? 0) > 1;
                      const name = cleanName(product.name || product.slug);
                      const collection = cleanCollection(product.collection || "");

                      return (
                        <div className="swiper-slide" key={product.slug}>
                          <div className="our_services_inner_src">
                            <div className="our_services_info pro_services_info">
                              <div className="img_box_src">
                                <img src={primaryImage} alt={name} />
                                <div className="img_box_hover">
                                  <img src={hoverImage} alt="" />
                                </div>
                                {hasMultipleImages && (
                                  <div className="images__navigation">
                                    <div className="navigation_button navigation_left">
                                      <a href="javascript:void(0);">
                                        <img src="/images/circle-left.svg" />
                                      </a>
                                    </div>
                                    <div className="navigation_button navigation_right">
                                      <a href="javascript:void(0);">
                                        <img src="/images/circle-right.svg" />
                                      </a>
                                    </div>
                                  </div>
                                )}
                                <BlackFridayBadge seed={product.slug} />
                              </div>
                              <div className="img_entry_content products_title_hh">
                                <div className="our_pro_info">
                                  <div className="our_pro_left">
                                    <h5>{name}</h5>
                                  </div>
                                  <div className="our_pro_right">
                                    <span>{product.badge || collection}</span>
                                  </div>
                                </div>
                                <div className="our_pro_info_list">
                                  <ul>
                                    <li>
                                      Collection:
                                      <span>{collection}</span>
                                    </li>
                                    <li>
                                      Structure:
                                      <span>{product.category}</span>
                                    </li>
                                    <li>
                                      Width:
                                      <span>
                                        {getSpec(product, "Width") ||
                                          `${Number(product.price || 0).toFixed(2)} /sq ft`}
                                      </span>
                                    </li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
                <div className="swiper_button_outer">
                  <div className={`swiper-button-next p_swiper_next p_swiper_next_${group.key}`}>
                    <img src="/images/f_arrow_left_swiper.svg" />
                  </div>
                  <div className={`swiper-button-prev p_swiper_prev p_swiper_prev_${group.key}`}>
                    <img src="/images/f_arrow_right_swiper.svg" />
                  </div>
                </div>
              </div>
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
