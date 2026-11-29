import { CategoryPage } from "@/components/CategoryPage";
import type { FilterGroup } from "@/components/CategoryPage";
import { getSeoMetadata } from "@/lib/seo";
const catLaminate = "/images/cat-laminate.jpg";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/laminate",
    title: "Laminate Flooring",
    description:
      "Shop wood-effect laminate flooring in light, medium, dark and grey finishes. Waterproof options, easy installation and free samples available.",
    keywords: [
      "laminate flooring",
      "wood effect laminate",
      "waterproof laminate",
      "free flooring samples",
    ],
    image: catLaminate,
  });
}

const filters: FilterGroup[] = [
  { label: "Colour", options: ["White", "Grey", "Light", "Medium", "Dark"] },
  {
    label: "Style",
    mode: "tag",
    options: [
      "Wood Effect",
      "Herringbone",
      "Chevron",
      "Parquet",
      "Versailles",
      "Tile",
      "Oak",
      "Rustic",
    ],
  },
  { label: "Features", options: ["Waterproof", "Water Resistant"] },
  { label: "Thickness", options: ["8mm", "10mm", "12mm"] },
  {
    label: "Room Suitability",
    options: ["Kitchen", "Bathroom", "Living Room", "Hallway"],
  },
];

export default function Page() {
  return (
    <CategoryPage
      eyebrow="Laminate"
      title="Laminate Flooring"
      intro="Hard-wearing, easy to install, and incredible value. Modern laminate looks remarkably close to the real thing — at a fraction of the price."
      hero={catLaminate}
      category="Laminate"
      filters={filters}
      productsFullWidth
      bannerCompact
      hideEyebrow
      promoBanner
      showAllProducts
      prioritizeDescription
      products={[
        {
          slug: "versatile-grizzly",
          name: "Grizzly — Versatile Flooring",
          collection: "Versatile",
          price: 1.29,
          img: "/images/grizzly.webp",
          badge: "Canada",
        },
        {
          slug: "versatile-mulga-oak",
          name: "Mulga Oak — Versatile Flooring",
          collection: "Versatile",
          price: 1.49,
          img: "/images/mulga-oak.webp",
          badge: "Bestseller",
        },
        {
          slug: "versatile-merida-laminate",
          name: "Merida Laminate — Versatile Flooring",
          collection: "Versatile",
          price: 1.39,
          img: "/images/merida.webp",
          badge: "Selling fast",
        },
        {
          slug: "versatile-lunaflora",
          name: "Lunaflora Plastic Laminate — Versatile Flooring",
          collection: "Versatile",
          price: 2.29,
          img: "/images/lunaflora.webp",
          badge: "Waterproof",
        },
        {
          slug: "versatile-glacier",
          name: "Glacier — Versatile Flooring",
          collection: "Versatile",
          price: 1.19,
          img: "/images/glacier.webp",
          badge: "Selling fast",
        },
        {
          slug: "versatile-meteor",
          name: "Meteor — Versatile Flooring",
          collection: "Versatile",
          price: 1.29,
          img: "/images/meteor.webp",
          badge: "Canada",
        },
      ]}
      faq={[
        {
          q: "How long does laminate last?",
          a: "A quality AC4–AC5 laminate will last 15–25 years in a domestic home with normal wear and the right underlay.",
        },
        {
          q: "Can laminate go in a bathroom?",
          a: "Only our waterproof laminate ranges are suitable for bathrooms — look for the Aqua-Resist badge.",
        },
        {
          q: "Do I need underlay?",
          a: "Yes. The right underlay improves acoustics, comfort and longevity. We stock acoustic, damp-proof and UFH-compatible options.",
        },
      ]}
    />
  );
}
