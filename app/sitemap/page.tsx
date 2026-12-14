import Link from "next/link";
import { getSeoMetadata } from "@/lib/seo";
import { listProducts } from "@/lib/api/products.functions";
import { getAllProducts, type ProductDetail } from "@/lib/products";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/sitemap",
    title: "Website Sitemap",
    description:
      "Browse every flooring product, collection, installation service, customer resource, and Oakville showroom page at Versatile Flooring.",
    keywords: ["Versatile Flooring sitemap", "flooring products", "flooring Oakville"],
  });
}

const SECTIONS = [
  {
    title: "Flooring collections",
    links: [
      { label: "Luxury Vinyl Flooring", href: "/vinyl" },
      { label: "Vinyl Flooring", href: "/vinyl-flooring" },
      { label: "Engineered Hardwood", href: "/engineered-wood" },
      { label: "Engineered Flooring", href: "/engineered-flooring" },
      { label: "Laminate Flooring", href: "/laminate" },
      { label: "Solid Wood Flooring", href: "/solid-wood" },
      { label: "Tile", href: "/tile" },
      { label: "Flooring Accessories", href: "/accessories" },
    ],
  },
  {
    title: "Oakville flooring and services",
    links: [
      { label: "Vinyl Flooring in Oakville", href: "/vinyl-flooring-oakville" },
      { label: "Flooring Installation", href: "/installation" },
      { label: "Get a Flooring Quote", href: "/get-quote" },
      { label: "Contact the Oakville Showroom", href: "/contact-us" },
    ],
  },
  {
    title: "Customer resources",
    links: [
      { label: "Order Free Flooring Samples", href: "/order-free-samples" },
      { label: "Advice Hub", href: "/advice-hub" },
      { label: "Delivery Information", href: "/delivery" },
      { label: "Request a Callback", href: "/request-call-back" },
      { label: "Price Match Promise", href: "/price-match-promise" },
      { label: "Reserve and Store", href: "/hold-your-stock" },
    ],
  },
  {
    title: "About Versatile Flooring",
    links: [
      { label: "About Us", href: "/about-us" },
      { label: "Trade Discounts", href: "/trade-discounts" },
      { label: "Trade Registration", href: "/trade-registration" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
      { label: "Privacy Policy", href: "/privacy-policy" },
    ],
  },
];

async function getSitemapProducts(): Promise<ProductDetail[]> {
  const catalogueProducts = getAllProducts();
  let availableProducts: ProductDetail[] = [];

  try {
    availableProducts = await listProducts();
  } catch (error) {
    console.error("Unable to load database products for HTML sitemap:", error);
  }

  const uniqueProducts = new Map<string, ProductDetail>();
  for (const product of [...availableProducts, ...catalogueProducts]) {
    if (product?.slug && product?.name && !uniqueProducts.has(product.slug)) {
      uniqueProducts.set(product.slug, product);
    }
  }

  return [...uniqueProducts.values()].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}

export default async function SitemapPage() {
  const products = await getSitemapProducts();
  const productsByCategory = new Map<string, ProductDetail[]>();

  for (const product of products) {
    const category = product.category?.trim() || product.collection?.trim() || "Other products";
    const items = productsByCategory.get(category) ?? [];
    items.push(product);
    productsByCategory.set(category, items);
  }

  const productGroups = [...productsByCategory.entries()].sort(([a], [b]) =>
    a.localeCompare(b),
  );

  return (
    <main className="bg-white text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Sitemap</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-12 md:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Explore our website
          </p>
          <h1 className="mt-3 font-serif text-3xl font-semibold md:text-4xl">
            Website Sitemap
          </h1>
          <p className="mt-4 leading-7 text-muted-foreground">
            Find our flooring collections, every listed product, installation information,
            customer resources, and ways to contact Versatile Flooring in Oakville.
          </p>
        </div>

        <div className="mt-10 grid gap-9 sm:grid-cols-2 lg:grid-cols-4">
          {SECTIONS.map((section) => (
            <section key={section.title} aria-labelledby={section.title.replaceAll(" ", "-")}>
              <h2
                id={section.title.replaceAll(" ", "-")}
                className="border-b border-border pb-3 font-serif text-xl font-semibold"
              >
                {section.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {section.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-14" aria-labelledby="all-products">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-border pb-3">
            <div>
              <h2 id="all-products" className="font-serif text-2xl font-semibold">
                All Flooring Products
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Browse every product currently available in our catalogue.
              </p>
            </div>
            <p className="text-sm font-medium text-muted-foreground">
              {products.length} products
            </p>
          </div>

          {productGroups.length > 0 ? (
            <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {productGroups.map(([category, items]) => (
                <section key={category} aria-label={category}>
                  <h3 className="font-semibold">{category}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {items.map((product) => (
                      <li key={product.slug}>
                        <Link
                          href={`/product/${encodeURIComponent(product.slug)}`}
                          className="text-sm leading-6 text-muted-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
                        >
                          {product.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ) : (
            <p className="mt-6 text-sm text-muted-foreground">
              Product links are temporarily unavailable. Please browse our flooring collections.
            </p>
          )}
        </section>
      </section>
    </main>
  );
}
