import { NextResponse } from "next/server";
import { getPublicCatalogueProducts } from "@/lib/products/public-data";
import type { ProductDetail } from "@/lib/products";

const SITE_URL = "https://versatileflooring.ca";
const CACHE_TTL_MS = 5 * 60 * 1000;
const RESPONSE_CACHE_CONTROL =
  "public, s-maxage=300, stale-while-revalidate=600";

type CachedPayload = {
  expiresAt: number;
  body: string;
};

let memoryCache: CachedPayload | null = null;
let pendingPayload: Promise<string> | null = null;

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

async function buildPayload() {
  const [{ getAllProductsRaw }, availableProducts] = await Promise.all([
    import("@/lib/products"),
    getPublicCatalogueProducts(),
  ]);
  const catalogueProducts = getAllProductsRaw();

  const uniqueProducts = new Map<string, ProductDetail>();

  for (const product of [...availableProducts, ...catalogueProducts]) {
    if (product?.slug && !uniqueProducts.has(product.slug)) {
      uniqueProducts.set(product.slug, product);
    }
  }

  const products = [...uniqueProducts.values()].map(publicProduct);
  return JSON.stringify({
    success: true,
    count: products.length,
    products,
  });
}

async function getPayload() {
  if (memoryCache && memoryCache.expiresAt > Date.now()) {
    return memoryCache.body;
  }

  if (!pendingPayload) {
    pendingPayload = buildPayload().then((body) => {
      memoryCache = {
        body,
        expiresAt: Date.now() + CACHE_TTL_MS,
      };
      return body;
    });
  }

  try {
    return await pendingPayload;
  } finally {
    pendingPayload = null;
  }
}

function responseHeaders() {
  return {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": RESPONSE_CACHE_CONTROL,
    "Access-Control-Allow-Origin": "https://offers.versatileflooring.ca",
  };
}

export async function GET(request: Request) {
  const cacheStorage = (
    globalThis as typeof globalThis & {
      caches?: CacheStorage & { default?: Cache };
    }
  ).caches;
  const edgeCache = cacheStorage?.default;
  const cacheKey = new Request(
    new URL("/api/products", request.url),
    { method: "GET" },
  );

  if (edgeCache) {
    try {
      const cached = await edgeCache.match(cacheKey);
      if (cached) {
        const headers = new Headers(cached.headers);
        headers.set("Cache-Control", RESPONSE_CACHE_CONTROL);
        headers.set(
          "Access-Control-Allow-Origin",
          "https://offers.versatileflooring.ca",
        );
        return new Response(cached.body, {
          status: cached.status,
          statusText: cached.statusText,
          headers,
        });
      }
    } catch (error) {
      console.warn("Products edge cache read failed:", error);
    }
  }

  try {
    const body = await getPayload();
    const response = new NextResponse(body, {
      headers: responseHeaders(),
    });

    if (edgeCache) {
      try {
        const cacheResponse = new Response(body, {
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            "Cache-Control": "public, max-age=300",
            "Access-Control-Allow-Origin":
              "https://offers.versatileflooring.ca",
          },
        });
        await edgeCache.put(cacheKey, cacheResponse);
      } catch (error) {
        console.warn("Products edge cache write failed:", error);
      }
    }

    return response;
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
