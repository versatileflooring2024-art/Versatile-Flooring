import { productSchema, serializeJsonLd } from "@/lib/seo-schema";

type ProductJsonLdProps = {
  product: {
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
};

export function ProductJsonLd({ product }: ProductJsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(productSchema(product)) }}
    />
  );
}
