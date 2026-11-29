import type { MetadataRoute } from "next";
import { listProducts } from "@/lib/api/products.functions";
import { siteUrl } from "@/lib/seo";
import { SEO_PATH_OPTIONS } from "@/lib/seo-types";

function lastModified(value?: string) {
  const date = value ? new Date(value) : new Date();
  return Number.isNaN(date.getTime()) ? new Date() : date;
}

function priorityFor(path: string) {
  if (path === "/") return 1;
  if (path.startsWith("/product/")) return 0.7;
  if (
    [
      "/engineered-wood",
      "/vinyl",
      "/vinyl-flooring",
      "/hardwood-flooring",
      "/laminate",
      "/solid-wood",
      "/tile",
    ].includes(path)
  ) {
    return 0.9;
  }
  if (path === "/order-free-samples" || path === "/advice-hub") return 0.8;
  return 0.6;
}

function changeFrequencyFor(path: string): MetadataRoute.Sitemap[number]["changeFrequency"] {
  if (path.startsWith("/product/")) return "weekly";
  if (path.startsWith("/advice-hub")) return "monthly";
  if (path === "/sale" || path === "/black-friday") return "weekly";
  return "monthly";
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let products: Awaited<ReturnType<typeof listProducts>> = [];

  try {
    products = await listProducts();
  } catch {
    products = [];
  }

  const productEntries = products
    .filter((product) => Boolean(product.slug))
    .map((product) => ({
      path: `/product/${product.slug}`,
      modified: lastModified(product.updatedAt ?? product.createdAt),
      images: product.images ?? [],
    }));

  const paths = new Map<string, (typeof productEntries)[number]>();
  for (const path of SEO_PATH_OPTIONS) {
    paths.set(path, { path, modified: new Date(), images: [] });
  }
  for (const entry of productEntries) {
    paths.set(entry.path, entry);
  }

  return Array.from(paths.values()).map((entry) => ({
    url: `${siteUrl}${entry.path}`,
    lastModified: entry.modified,
    changeFrequency: changeFrequencyFor(entry.path),
    priority: priorityFor(entry.path),
    images: entry.images.filter(Boolean),
  }));
}
