
import { NextResponse } from "next/server";
import { listProducts } from "@/lib/api/products.functions";
import { getAllProducts, type ProductDetail } from "@/lib/products";

const SITE_URL = "https://versatileflooring.ca";

function cleanSpecs(specs: ProductDetail["specs"]) {
  return specs.filter((spec) => {
    return !/\b(price|cost|msrp|retail|sale price|regular price)\b/i.test(
      spec.label,
    );
  });
}

function publicProduct(product: ProductDetail) {
  return {
    slug: product.slug,
    name: product.name,
    collection: product.collection,
    category: product.category,
    images: product.images
      .filter((image) => typeof image === "string" && image.length > 0)
      .map((image) => new URL(image, SITE_URL).toString()),
    description: product.description ?? "",
    longDescription: product.longDescription ?? "",
    features: product.features ?? [],
    specs: cleanSpecs(product.specs ?? []),
    productUrl: `${SITE_URL}/product/${encodeURIComponent(product.slug)}`,
  };
}

export async function GET() {
  try {
    const [availableProducts, catalogueProducts] = await Promise.all([
      listProducts(),
      Promise.resolve(getAllProducts()),
    ]);

    const uniqueProducts = new Map<string, ProductDetail>();

    for (const product of [
      ...availableProducts,
      ...catalogueProducts,
    ]) {
      if (product?.slug && !uniqueProducts.has(product.slug)) {
        uniqueProducts.set(product.slug, product);
      }
    }

    const products = [...uniqueProducts.values()].map(publicProduct);

    return NextResponse.json(
      {
        success: true,
        count: products.length,
        products,
      },
      {
        headers: {
          "Cache-Control":
            "public, s-maxage=300, stale-while-revalidate=600",
          "Access-Control-Allow-Origin":
            "https://offers.versatileflooring.ca",
        },
      },
    );
  } catch (error) {
    console.error("Public products API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load products.",
      },
      { status: 500 },
    );
  }
}

