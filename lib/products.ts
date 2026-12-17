import type { Product } from "@/components/CategoryPage";
import { detectColourGroups } from "@/lib/colors";
import { msiAcclimaProducts } from "@/lib/msi-acclima-products";
import { msiAndoverProducts } from "@/lib/msi-andover-products";
import { msiAshton2Products } from "@/lib/msi-ashton-2-products";
import { msiAshtonProducts } from "@/lib/msi-ashton-products";
import { msiCyrusProducts } from "@/lib/msi-cyrus-products";
import { pureluxProducts } from "@/lib/purelux-products";
import { toscaEngineeredProducts } from "@/lib/tosca-engineered-products";

export type ProductDetail = {
  slug: string;
  name: string;
  collection: string;
  category: string;
  price: number;
  was?: number;
  images: string[];
  badge?: string;
  rating: number;
  reviewCount: number;
  description: string;
  longDescription?: string;
  features: string[];
  specs: { label: string; value: string }[];
  colourGroups?: string[];
  variants?: { label: string; price: number }[];
  relatedSlugs: string[];
};

const products: ProductDetail[] = [
  {
    slug: "versatile-belize",
    name: "Belize",
    collection: "Versatile",
    category: "Engineered Wood",
    price: 3.49,
    images: ["/images/belize.webp"],
    badge: "Canada",
    rating: 4.6,
    reviewCount: 42,
    description:
      "Belize is a light, sun-washed European White Oak engineered floor from Northernest Flooring's Coastal Collection. Its wire-brushed surface, low-to-medium natural colour variation and matte UV-lacquered finish create a relaxed coastal look.",
    longDescription:
      "Belize brings the natural character of European White Oak into a multi-layer engineered construction. The blonde, sun-washed appearance is complemented by a wire-brushed texture, an ABCD natural character grade and a matte UV-lacquered finish. The manufacturer lists a 1.5 mm oak veneer, tongue-and-groove profile and random-length boards.\n\nInstallation options listed for the Coastal collection are floating, glue-down or nail-down. Select the method appropriate for the subfloor and follow the manufacturer's installation guide.\n\nFor routine care, sweep or vacuum with a soft-bristle attachment, clean with a lightly damp microfiber mop and use a hardwood-approved cleaner. Avoid abrasive cleaning tools.\n\nThe manufacturer lists 19.43 sq. ft. per box, a 35-year residential limited warranty and a 10-year commercial limited warranty. Refer to the current manufacturer warranty and installation documents for full terms and conditions.",
    features: [
      "European White Oak surface",
      "Multi-layer engineered construction",
      "1.5 mm oak veneer",
      "Wire-brushed surface with matte UV-lacquered finish",
      "Tongue-and-groove profile",
      "Floating, glue-down or nail-down installation options",
      "19.43 sq. ft. per box",
      "35-year residential / 10-year commercial limited warranty",
    ],
    specs: [
      { label: "Species", value: "European White Oak" },
      { label: "Construction", value: "Multi-layer engineered" },
      { label: "Dimensions", value: "7-1/2 in x 3/4 in x random length" },
      { label: "Thickness", value: "3/4 in (19.05 mm)" },
      { label: "Width", value: "7-1/2 in (190.5 mm)" },
      { label: "Length", value: "Random lengths" },
      { label: "Wear Layer", value: "1.5 mm veneer" },
      { label: "Surface", value: "Wire-brushed, matte" },
      { label: "Finish", value: "UV lacquered, matte" },
      { label: "Gloss Level", value: "Matte, 5-10%" },
      { label: "Grade", value: "ABCD" },
      { label: "Colour Variation", value: "Low-Medium" },
      { label: "Colour", value: "Belize - sun-washed blonde oak" },
      { label: "Joining Method", value: "Tongue & Groove" },
      { label: "Installation Method", value: "Floating, glue-down or nail-down" },
      { label: "Pack Size", value: "19.43 sq. ft. per box" },
      { label: "Warranty", value: "35-year residential / 10-year commercial limited warranty" },
      { label: "Recommended Relative Humidity", value: "35-55%" },
      { label: "Ideal Temperature Range", value: "18-27 C" },
      { label: "Carton Dimensions", value: "71.5 x 7.9 x 4.5 in" },
      { label: "Carton Weight", value: "50 lb" },
    ],
    relatedSlugs: ["versatile-arizona", "versatile-oak-natural-plus", "versatile-black-walnut"],
  },
  {
    slug: "versatile-arizona",
    name: "Arizona",
    collection: "NAF Elegant Collection",
    category: "Engineered Wood",
    price: 2.99,
    images: ["/images/arizona.webp"],
    badge: "Canada",
    rating: 4.4,
    reviewCount: 38,
    description:
      "Arizona from NAF's Elegant Collection is a wide-plank white oak engineered hardwood with a wire-brushed surface and UV-coated finish. Its 7½-inch planks feature a real oak veneer over a stable plywood core, bringing natural oak character and a refined textured look to residential interiors.",
    features: [
      "Genuine White Oak surface",
      "Engineered plywood-core construction",
      "1 mm real-wood veneer",
      "Wire-brushed texture with UV-coated finish",
      "Wide 7½-inch planks in random lengths",
      "Tongue-and-groove installation",
      "FloorScore certified and CARB2 compliant",
      "30-year residential / 5-year commercial limited warranty",
    ],
    specs: [
      { label: "Brand", value: "NAF Flooring (Floors@Work)" },
      { label: "Collection", value: "Elegant Collection" },
      { label: "Species", value: "White Oak" },
      { label: "Construction", value: "Engineered hardwood, plywood core" },
      { label: "Plank Width", value: "7½ in (190.5 mm)" },
      { label: "Thickness", value: "18 mm (¾ in)" },
      { label: "Length", value: "Random lengths (approx. 25.59–75.59 in)" },
      { label: "Wear Layer", value: "1 mm real-wood veneer" },
      { label: "Surface Texture", value: "Wire-brushed" },
      { label: "Finish", value: "UV coating" },
      { label: "Grade", value: "AB (Select & Better)" },
      { label: "Edge Profile", value: "Micro-bevel, 4 sides" },
      { label: "Installation", value: "Nail-down, staple-down or glue-down" },
      { label: "Joining System", value: "Tongue & groove" },
      { label: "Suitable Grade Levels", value: "On, above or below grade" },
      { label: "Box Coverage", value: "23.81 sq. ft. per box" },
      { label: "Certifications", value: "FloorScore certified / CARB2 compliant" },
      { label: "Residential Warranty", value: "Limited 30 years" },
      { label: "Commercial Warranty", value: "Limited 5 years (light commercial)" },
    ],
    relatedSlugs: ["versatile-belize", "versatile-oak-natural-plus", "versatile-airy-concrete"],
  },
  {
    slug: "versatile-oak-natural-plus",
    name: "Oak Natural+",
    collection: "Versatile",
    category: "Engineered Wood",
    price: 3.99,
    images: ["/images/oak-natural.webp"],
    badge: "Bestseller",
    rating: 4.7,
    reviewCount: 89,
    description:
      "Our best-selling engineered wood from Versatile Flooring Canada. Oak Natural+ features a beautiful natural oak veneer with a durable multi-ply core for lasting performance.",
    features: [
      "Multi-ply engineered core",
      "Premium oak wear layer",
      "Suitable for underfloor heating",
      "Tongue & groove installation",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "15mm" },
      { label: "Wear Layer", value: "4mm" },
      { label: "Width", value: "190mm" },
      { label: "Length", value: "Random lengths" },
      { label: "Construction", value: "Multi-ply engineered core" },
      { label: "Material", value: "Natural oak veneer" },
      { label: "Species", value: "Oak" },
      { label: "Look", value: "Natural oak" },
      { label: "Joining Method", value: "Tongue & Groove" },
      { label: "Radiant Heat", value: "Suitable for underfloor heating" },
    ],
    relatedSlugs: ["versatile-belize", "versatile-black-walnut", "versatile-oak-mocha"],
  },
  {
    slug: "versatile-black-walnut",
    name: "Black Walnut Natural",
    collection: "Versatile",
    category: "Engineered Wood",
    price: 5.99,
    images: ["/images/black-walnut-natural.webp"],
    badge: "Premium",
    rating: 4.8,
    reviewCount: 56,
    description:
      "Premium black walnut engineered wood from Versatile Flooring Canada. Rich chocolate-brown tones and striking grain patterns elevate any interior.",
    features: [
      "Premium black walnut veneer",
      "Multi-ply engineered core",
      "Suitable for underfloor heating",
      "Tongue & groove installation",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "15mm" },
      { label: "Wear Layer", value: "4mm" },
      { label: "Width", value: "190mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-belize", "versatile-oak-natural-plus", "versatile-oak-mocha"],
  },
  {
    slug: "versatile-oak-mocha",
    name: "Oak Mocha",
    collection: "Versatile",
    category: "Engineered Wood",
    price: 3.49,
    images: ["/images/oak-mocha.webp"],
    rating: 4.5,
    reviewCount: 47,
    description:
      "Oak Mocha engineered wood from Versatile Flooring Canada delivers rich mocha tones with the warmth of natural oak. A versatile choice for modern interiors.",
    features: [
      "Multi-ply engineered core",
      "Premium oak wear layer",
      "Suitable for underfloor heating",
      "Tongue & groove installation",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "15mm" },
      { label: "Wear Layer", value: "4mm" },
      { label: "Width", value: "190mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-oak-natural-plus", "versatile-belize", "versatile-black-walnut"],
  },
  {
    slug: "versatile-airy-concrete",
    name: "Airy Concrete",
    collection: "Versatile",
    category: "Engineered Wood",
    price: 3.29,
    images: ["/images/airy-concrete.webp"],
    badge: "Trending",
    rating: 4.3,
    reviewCount: 31,
    description:
      "Airy Concrete engineered wood from Versatile Flooring Canada offers a contemporary concrete-inspired aesthetic with the warmth and comfort of real wood construction.",
    features: [
      "Multi-ply engineered core",
      "Premium wear layer",
      "Suitable for underfloor heating",
      "Tongue & groove installation",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "15mm" },
      { label: "Wear Layer", value: "4mm" },
      { label: "Width", value: "190mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-arizona", "versatile-belize", "versatile-oak-natural-plus"],
  },
  {
    slug: "versatile-birch-frost",
    name: "Birch Frost",
    collection: "Versatile",
    category: "Solid Wood",
    price: 4.99,
    images: ["/images/birch-frost.webp"],
    badge: "Canada",
    rating: 4.5,
    reviewCount: 34,
    description:
      "Solid birch flooring from Versatile Flooring Canada with a cool, frosty finish. The tight grain of birch provides a clean, contemporary look.",
    features: [
      "Solid birch construction",
      "Can be sanded and refinished",
      "Tongue & groove installation",
      "Durable UV-cured finish",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "19mm" },
      { label: "Width", value: "130mm" },
      { label: "Length", value: "Random lengths" },
      { label: "Finish", value: "UV Matt Lacquer" },
    ],
    relatedSlugs: ["versatile-birch-classic", "versatile-birch-charcoal", "versatile-ash-natural"],
  },
  {
    slug: "versatile-birch-classic",
    name: "Birch Classic",
    collection: "Versatile",
    category: "Solid Wood",
    price: 4.49,
    images: ["/images/birch-classic.webp"],
    badge: "Canada",
    rating: 4.6,
    reviewCount: 41,
    description:
      "Classic solid birch flooring from Versatile Flooring Canada. Warm honey tones and a smooth finish make this a timeless choice for any home.",
    features: [
      "Solid birch construction",
      "Can be sanded and refinished",
      "Tongue & groove installation",
      "Durable UV-cured finish",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "19mm" },
      { label: "Width", value: "130mm" },
      { label: "Length", value: "Random lengths" },
      { label: "Finish", value: "UV Matt Lacquer" },
    ],
    relatedSlugs: ["versatile-birch-frost", "versatile-birch-charcoal", "versatile-ash-honey-gold"],
  },
  {
    slug: "versatile-birch-charcoal",
    name: "Birch Charcoal",
    collection: "Versatile",
    category: "Solid Wood",
    price: 4.99,
    images: ["/images/birch-charcoal.webp"],
    rating: 4.4,
    reviewCount: 27,
    description:
      "Solid birch flooring in a dramatic charcoal finish from Versatile Flooring Canada. A bold, modern statement for contemporary interiors.",
    features: [
      "Solid birch construction",
      "Can be sanded and refinished",
      "Tongue & groove installation",
      "Durable UV-cured finish",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "19mm" },
      { label: "Width", value: "130mm" },
      { label: "Length", value: "Random lengths" },
      { label: "Finish", value: "UV Matt Lacquer" },
    ],
    relatedSlugs: ["versatile-birch-frost", "versatile-birch-classic", "versatile-ash-graphite"],
  },
  {
    slug: "versatile-ash-natural",
    name: "Ash Natural",
    collection: "Versatile",
    category: "Solid Wood",
    price: 3.99,
    images: ["/images/ash-natural.webp"],
    badge: "Bestseller",
    rating: 4.7,
    reviewCount: 73,
    description:
      "Solid ash flooring from Versatile Flooring Canada with a light natural finish. Ash offers striking grain patterns and exceptional hardness for high-traffic areas.",
    features: [
      "Solid ash construction",
      "Can be sanded and refinished",
      "Tongue & groove installation",
      "Durable UV-cured finish",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "19mm" },
      { label: "Width", value: "130mm" },
      { label: "Length", value: "Random lengths" },
      { label: "Finish", value: "UV Matt Lacquer" },
    ],
    relatedSlugs: ["versatile-ash-honey-gold", "versatile-ash-graphite", "versatile-birch-frost"],
  },
  {
    slug: "versatile-ash-honey-gold",
    name: "Ash Honey Gold",
    collection: "Versatile",
    category: "Solid Wood",
    price: 4.49,
    images: ["/images/ash-honey-gold.webp"],
    rating: 4.5,
    reviewCount: 38,
    description:
      "Solid ash flooring in a warm honey-gold tone from Versatile Flooring Canada. The golden finish highlights the beautiful natural grain of ash.",
    features: [
      "Solid ash construction",
      "Can be sanded and refinished",
      "Tongue & groove installation",
      "Durable UV-cured finish",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "19mm" },
      { label: "Width", value: "130mm" },
      { label: "Length", value: "Random lengths" },
      { label: "Finish", value: "UV Matt Lacquer" },
    ],
    relatedSlugs: ["versatile-ash-natural", "versatile-ash-graphite", "versatile-birch-classic"],
  },
  {
    slug: "versatile-ash-graphite",
    name: "Ash Graphite",
    collection: "Versatile",
    category: "Solid Wood",
    price: 4.49,
    images: ["/images/ash-graphite.webp"],
    badge: "Trending",
    rating: 4.6,
    reviewCount: 29,
    description:
      "Solid ash flooring in a contemporary graphite shade from Versatile Flooring Canada. The dark finish contrasts beautifully with the pronounced ash grain.",
    features: [
      "Solid ash construction",
      "Can be sanded and refinished",
      "Tongue & groove installation",
      "Durable UV-cured finish",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "19mm" },
      { label: "Width", value: "130mm" },
      { label: "Length", value: "Random lengths" },
      { label: "Finish", value: "UV Matt Lacquer" },
    ],
    relatedSlugs: ["versatile-ash-natural", "versatile-ash-honey-gold", "versatile-birch-charcoal"],
  },
  {
    slug: "versatile-french-grey",
    name: "French Grey",
    collection: "Versatile",
    category: "Luxury Vinyl (LVT)",
    price: 2.99,
    images: ["/images/french-grey.webp"],
    badge: "Canada",
    rating: 4.3,
    reviewCount: 45,
    description:
      "French Grey luxury vinyl from Versatile Flooring Canada. Waterproof, durable, and stylish — perfect for kitchens, bathrooms, and high-traffic areas.",
    features: [
      "100% waterproof",
      "Scratch-resistant wear layer",
      "Click-lock installation",
      "Comfortable underfoot",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "5.5mm" },
      { label: "Wear Layer", value: "0.3mm" },
      { label: "Width", value: "180mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-golden-hour", "versatile-vintage-cream", "versatile-601-vinyl"],
  },
  {
    slug: "versatile-golden-hour",
    name: "Golden Hour",
    collection: "Versatile",
    category: "Luxury Vinyl (LVT)",
    price: 2.99,
    images: ["/images/golden-hour.webp"],
    rating: 4.2,
    reviewCount: 33,
    description:
      "Golden Hour luxury vinyl from Versatile Flooring Canada captures the warm glow of sunset with its golden tones. Waterproof and built for everyday life.",
    features: [
      "100% waterproof",
      "Scratch-resistant wear layer",
      "Click-lock installation",
      "Comfortable underfoot",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "5.5mm" },
      { label: "Wear Layer", value: "0.3mm" },
      { label: "Width", value: "180mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-french-grey", "versatile-vintage-cream", "versatile-h01-prestige"],
  },
  {
    slug: "versatile-601-vinyl",
    name: "601 Vinyl Flooring",
    collection: "Versatile",
    category: "Luxury Vinyl (LVT)",
    price: 1.39,
    images: ["/images/601-vinyl.webp"],
    badge: "Best Value",
    rating: 4.1,
    reviewCount: 62,
    description:
      "Exceptional value luxury vinyl from Versatile Flooring Canada. 601 Vinyl Flooring delivers waterproof durability at the most affordable price point.",
    features: [
      "100% waterproof",
      "Scratch-resistant surface",
      "Easy click installation",
      "Low-maintenance cleaning",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "4.5mm" },
      { label: "Wear Layer", value: "0.2mm" },
      { label: "Width", value: "180mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-french-grey", "versatile-golden-hour", "versatile-705-misty-island"],
  },
  {
    slug: "versatile-vintage-cream",
    name: "Vintage Cream",
    collection: "Versatile",
    category: "Luxury Vinyl (LVT)",
    price: 2.49,
    images: ["/images/vintage-cream.webp"],
    badge: "Canada",
    rating: 4.4,
    reviewCount: 28,
    description:
      "Vintage Cream luxury vinyl from Versatile Flooring Canada offers a soft, creamy finish that brightens any room. Waterproof and family-friendly.",
    features: [
      "100% waterproof",
      "Scratch-resistant wear layer",
      "Click-lock installation",
      "Comfortable underfoot",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "5.5mm" },
      { label: "Wear Layer", value: "0.3mm" },
      { label: "Width", value: "180mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-french-grey", "versatile-golden-hour", "versatile-h01-prestige"],
  },
  {
    slug: "versatile-705-misty-island",
    name: "705 Misty Island",
    collection: "Versatile",
    category: "Luxury Vinyl (LVT)",
    price: 3.49,
    images: ["/images/705-misty-island.webp"],
    badge: "Premium",
    rating: 4.5,
    reviewCount: 22,
    description:
      "Premium luxury vinyl from Versatile Flooring Canada with a misty, atmospheric finish. 705 Misty Island combines style with complete waterproof protection.",
    features: [
      "100% waterproof",
      "Premium wear layer",
      "Click-lock installation",
      "Comfortable underfoot",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "5.5mm" },
      { label: "Wear Layer", value: "0.5mm" },
      { label: "Width", value: "180mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-h01-prestige", "versatile-601-vinyl", "versatile-french-grey"],
  },
  {
    slug: "versatile-h01-prestige",
    name: "H01 Prestige Natural",
    collection: "Versatile",
    category: "Luxury Vinyl (LVT)",
    price: 3.99,
    images: ["/images/h01-prestige-natural.webp"],
    rating: 4.6,
    reviewCount: 19,
    description:
      "H01 Prestige Natural luxury vinyl from Versatile Flooring Canada. Premium vinyl with a natural wood-look finish and exceptional durability.",
    features: [
      "100% waterproof",
      "Premium wear layer",
      "Click-lock installation",
      "Realistic wood-grain texture",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "5.5mm" },
      { label: "Wear Layer", value: "0.5mm" },
      { label: "Width", value: "180mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: [
      "versatile-705-misty-island",
      "versatile-vintage-cream",
      "versatile-golden-hour",
    ],
  },
  {
    slug: "versatile-grizzly",
    name: "Grizzly",
    collection: "Versatile",
    category: "Laminate",
    price: 1.29,
    images: ["/images/grizzly.webp"],
    badge: "Canada",
    rating: 4.3,
    reviewCount: 52,
    description:
      "Grizzly laminate flooring from Versatile Flooring Canada. Tough, durable, and affordable — a rugged laminate that stands up to daily life.",
    features: [
      "High-density fibreboard core",
      "Scratch and stain resistant",
      "Click-lock installation",
      "Easy to clean and maintain",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "8mm" },
      { label: "Wear Rating", value: "AC4" },
      { label: "Width", value: "192mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-mulga-oak", "versatile-glacier", "versatile-meteor"],
  },
  {
    slug: "versatile-mulga-oak",
    name: "Mulga Oak",
    collection: "Versatile",
    category: "Laminate",
    price: 1.49,
    images: ["/images/mulga-oak.webp"],
    badge: "Bestseller",
    rating: 4.6,
    reviewCount: 78,
    description:
      "Our best-selling laminate from Versatile Flooring Canada. Mulga Oak features a realistic oak grain pattern with the durability and value laminate is known for.",
    features: [
      "High-density fibreboard core",
      "Scratch and stain resistant",
      "Click-lock installation",
      "Realistic wood-grain texture",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "10mm" },
      { label: "Wear Rating", value: "AC4" },
      { label: "Width", value: "192mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-grizzly", "versatile-merida-laminate", "versatile-meteor"],
  },
  {
    slug: "versatile-merida-laminate",
    name: "Merida Laminate",
    collection: "Versatile",
    category: "Laminate",
    price: 1.39,
    images: ["/images/merida.webp"],
    rating: 4.2,
    reviewCount: 41,
    description:
      "Merida Laminate from Versatile Flooring Canada offers a light, airy finish that opens up small spaces. Durable laminate at an affordable price.",
    features: [
      "High-density fibreboard core",
      "Scratch and stain resistant",
      "Click-lock installation",
      "Easy to clean and maintain",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "8mm" },
      { label: "Wear Rating", value: "AC3" },
      { label: "Width", value: "192mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-mulga-oak", "versatile-grizzly", "versatile-glacier"],
  },
  {
    slug: "versatile-lunaflora",
    name: "Lunaflora Plastic Laminate",
    collection: "Versatile",
    category: "Laminate",
    price: 2.29,
    images: ["/images/lunaflora.webp"],
    badge: "Waterproof",
    rating: 4.5,
    reviewCount: 34,
    description:
      "Waterproof plastic laminate from Versatile Flooring Canada. Lunaflora combines the look of wood with a waterproof core for kitchens and bathrooms.",
    features: [
      "Waterproof plastic core",
      "Scratch and stain resistant",
      "Click-lock installation",
      "Suitable for wet areas",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "8mm" },
      { label: "Wear Rating", value: "AC4" },
      { label: "Width", value: "192mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-mulga-oak", "versatile-grizzly", "versatile-meteor"],
  },
  {
    slug: "versatile-glacier",
    name: "Glacier",
    collection: "Versatile",
    category: "Laminate",
    price: 1.19,
    images: ["/images/glacier.webp"],
    rating: 4.1,
    reviewCount: 36,
    description:
      "Glacier laminate from Versatile Flooring Canada. A cool, pale finish that brings a fresh, clean look to any room at an unbeatable price.",
    features: [
      "High-density fibreboard core",
      "Scratch and stain resistant",
      "Click-lock installation",
      "Easy to clean and maintain",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "8mm" },
      { label: "Wear Rating", value: "AC3" },
      { label: "Width", value: "192mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-grizzly", "versatile-meteor", "versatile-merida-laminate"],
  },
  {
    slug: "versatile-meteor",
    name: "Meteor",
    collection: "Versatile",
    category: "Laminate",
    price: 1.29,
    images: ["/images/meteor.webp"],
    badge: "Canada",
    rating: 4.3,
    reviewCount: 44,
    description:
      "Meteor laminate from Versatile Flooring Canada. A dark, bold finish that adds drama and sophistication to any space — at a value-driven price.",
    features: [
      "High-density fibreboard core",
      "Scratch and stain resistant",
      "Click-lock installation",
      "Easy to clean and maintain",
      "Canada-wide shipping",
    ],
    specs: [
      { label: "Thickness", value: "8mm" },
      { label: "Wear Rating", value: "AC4" },
      { label: "Width", value: "192mm" },
      { label: "Length", value: "Random lengths" },
    ],
    relatedSlugs: ["versatile-grizzly", "versatile-glacier", "versatile-mulga-oak"],
  },
  {
    slug: "montreal-birch-iron",
    name: "Mont-Royal Iron Birch",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 74.99,
    images: [
      "/images/products/remote/0d0c40a75a7f620d.jpg",
    ],
    rating: 4.5,
    reviewCount: 86,
    description:
      'The Iron Birch features a striking dark grey-brown stain that brings out the natural grain patterns of solid birch hardwood. This durable 3/4" solid hardwood offers exceptional value and timeless elegance for any home.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Birch" },
      { label: "Finish", value: "Satin" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: [
      "montreal-birch-pistachio",
      "montreal-red-oak-natural",
      "montreal-red-oak-classic",
    ],
  },
  {
    slug: "montreal-red-oak-iron",
    name: "Mont-Royal Iron Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 84.99,
    images: [
      "/images/products/remote/9fe137d74547ff95.jpg",
    ],
    rating: 4.3,
    reviewCount: 72,
    description:
      'The Iron Red Oak offers a sophisticated dark grey-brown stain over premium red oak, creating a bold modern aesthetic. This solid 3/4" hardwood flooring delivers lasting beauty and exceptional durability for high-traffic areas.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Semi-Gloss" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: [
      "montreal-red-oak-bronze",
      "montreal-red-oak-walnut",
      "montreal-red-oak-titanium",
    ],
  },
  {
    slug: "montreal-red-oak-bronze",
    name: "Mont-Royal Bronze Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 79.99,
    images: [
      "/images/products/remote/4c5ac75a9a3a29ff.jpg",
    ],
    rating: 4.6,
    reviewCount: 94,
    description:
      "Bronze Red Oak features a warm bronze-brown tone that adds rich character to any space. This solid hardwood flooring combines timeless appeal with the natural durability of North American red oak.",
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Semi-Gloss" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: ["montreal-red-oak-iron", "montreal-red-oak-pioneer", "montreal-red-oak-classic"],
  },
  {
    slug: "montreal-red-oak-black-pepper",
    name: "Mont-Royal Black Pepper Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 89.99,
    images: [
      "/images/products/remote/2d935d7a98ba6135.jpg",
    ],
    rating: 4.4,
    reviewCount: 108,
    description:
      "Black Pepper Red Oak delivers a dramatic dark charcoal-pepper tone with a husky mat finish for a contemporary feel. This striking solid hardwood flooring makes a bold statement while offering the lasting quality of premium red oak.",
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Husky Mat" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: ["montreal-red-oak-iron", "montreal-red-oak-titanium", "montreal-red-oak-opal"],
  },
  {
    slug: "montreal-red-oak-walnut",
    name: "Mont-Royal Walnut Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 85.99,
    images: [
      "/images/products/remote/3fb3a74816432cb9.jpg",
    ],
    rating: 4.7,
    reviewCount: 156,
    description:
      'Walnut Red Oak offers a rich dark walnut tone that brings warmth and sophistication to any room. This solid 3/4" hardwood flooring is crafted from premium red oak with a lustrous semi-gloss finish.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Semi-Gloss" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: ["montreal-red-oak-sable", "montreal-red-oak-brule", "montreal-red-oak-belize"],
  },
  {
    slug: "montreal-red-oak-brule",
    name: "Mont-Royal Brulé Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 79.99,
    images: ["/images/products/remote/97dd030d061c9877.jpg"],
    rating: 4.5,
    reviewCount: 63,
    description:
      "Brulé Red Oak features a warm caramel-toasted brown hue that adds cozy elegance to any interior. This solid hardwood flooring showcases the natural beauty of red oak with a smooth satin finish.",
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Satin" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: [
      "montreal-red-oak-walnut",
      "montreal-red-oak-pioneer",
      "montreal-red-oak-natural",
    ],
  },
  {
    slug: "montreal-red-oak-linen",
    name: "Mont-Royal Linen Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 87.99,
    images: [
      "/images/products/remote/13665e21953d3257.jpg",
    ],
    rating: 4.3,
    reviewCount: 41,
    description:
      "Linen Red Oak showcases a warm neutral beige-linen tone that creates an airy, inviting atmosphere. Finished with a husky mat surface, this solid hardwood flooring offers understated elegance and exceptional durability.",
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Husky Mat" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: [
      "montreal-red-oak-natural",
      "montreal-red-oak-opal",
      "montreal-red-oak-titanium",
    ],
  },
  {
    slug: "montreal-red-oak-pioneer",
    name: "Mont-Royal Pioneer Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 82.99,
    images: [
      "/images/products/remote/38cb53134f8dd655.jpg",
    ],
    rating: 4.6,
    reviewCount: 128,
    description:
      'Pioneer Red Oak offers a warm medium amber-brown tone that brings classic charm to any space. This solid 3/4" hardwood flooring combines the natural beauty of red oak with a radiant semi-gloss finish.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Semi-Gloss" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: ["montreal-red-oak-classic", "montreal-red-oak-brule", "montreal-red-oak-bronze"],
  },
  {
    slug: "montreal-red-oak-pistachio",
    name: "Mont-Royal Pistachio Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 84.99,
    images: [
      "/images/products/remote/15b67610b95047b3.jpg",
    ],
    rating: 4.2,
    reviewCount: 55,
    description:
      "Pistachio Red Oak features a subtle greenish-brown pistachio tone that offers a unique and refreshing alternative to traditional hardwood stains. The matte brushed finish enhances the natural texture of the red oak grain.",
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Matte Brushed" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: [
      "montreal-birch-pistachio",
      "montreal-red-oak-linen",
      "montreal-red-oak-natural",
    ],
  },
  {
    slug: "montreal-red-oak-titanium",
    name: "Mont-Royal Titanium Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 86.99,
    images: [
      "/images/products/remote/560887b3876f1289.jpg",
    ],
    rating: 4.4,
    reviewCount: 89,
    description:
      "Titanium Red Oak presents a cool grey-titanium tone with a husky mat finish for a sleek contemporary look. This solid hardwood flooring offers a perfect balance of modern style and traditional durability.",
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Husky Mat" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: [
      "montreal-red-oak-opal",
      "montreal-red-oak-iron",
      "montreal-red-oak-black-pepper",
    ],
  },
  {
    slug: "montreal-red-oak-opal",
    name: "Mont-Royal Opal Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 82.99,
    images: [
      "/images/products/remote/1e444da0f03d789b.jpg",
    ],
    rating: 4.1,
    reviewCount: 34,
    description:
      "Opal Red Oak features a light grey-opal tone that creates a bright, contemporary aesthetic. The husky mat finish gives this solid hardwood flooring a smooth, understated surface that complements modern interiors.",
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Husky Mat" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: [
      "montreal-red-oak-titanium",
      "montreal-red-oak-linen",
      "montreal-red-oak-natural",
    ],
  },
  {
    slug: "montreal-red-oak-natural",
    name: "Mont-Royal Natural Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 69.99,
    images: [
      "/images/products/remote/fa71e076114d6109.jpg",
    ],
    rating: 4.8,
    reviewCount: 175,
    description:
      "Natural Red Oak showcases the authentic beauty of clear red oak with no added stain, allowing the natural grain to shine. This solid hardwood flooring features a semi-gloss finish that enhances the wood's innate character.",
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Semi-Gloss" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: [
      "montreal-red-oak-classic",
      "montreal-red-oak-brule",
      "montreal-red-oak-pioneer",
    ],
  },
  {
    slug: "montreal-red-oak-classic",
    name: "Mont-Royal Classic Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 74.99,
    images: [
      "/images/products/remote/38f363c1618b235b.jpg",
    ],
    rating: 4.7,
    reviewCount: 142,
    description:
      'Classic Red Oak delivers a traditional warm amber tone that has been a favourite in Canadian homes for generations. This solid 3/4" hardwood flooring offers timeless style and the enduring quality of premium red oak.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Semi-Gloss" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: [
      "montreal-red-oak-natural",
      "montreal-red-oak-pioneer",
      "montreal-red-oak-sable",
    ],
  },
  {
    slug: "montreal-red-oak-sable",
    name: "Mont-Royal Sable Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 79.99,
    images: [
      "/images/products/remote/b62e540dbdf70441.jpg",
    ],
    rating: 4.6,
    reviewCount: 97,
    description:
      "Sable Red Oak features a deep rich sable brown that adds warmth and sophistication to any space. This solid hardwood flooring is crafted from premium red oak with a luminous semi-gloss finish.",
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "Semi-Gloss" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: [
      "montreal-red-oak-walnut",
      "montreal-red-oak-classic",
      "montreal-red-oak-belize",
    ],
  },
  {
    slug: "montreal-red-oak-belize",
    name: "Mont-Royal Belize Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 88.99,
    images: [
      "/images/products/remote/51c46ce9dc6311a8.jpg",
    ],
    rating: 4.3,
    reviewCount: 68,
    description:
      'Belize Red Oak offers an exotic dark brown tone with a distinctive North Plank FX finish that adds depth and character. This solid 3/4" hardwood flooring brings a touch of tropical sophistication to any interior.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "North Plank FX" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: [
      "montreal-red-oak-madagascar",
      "montreal-red-oak-sable",
      "montreal-red-oak-barcelona",
    ],
  },
  {
    slug: "montreal-red-oak-tuscany",
    name: "Mont-Royal Tuscany Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 84.99,
    images: [
      "/images/products/remote/8d8293d9b0a14c9b.jpg",
    ],
    rating: 4.5,
    reviewCount: 112,
    description:
      "Tuscany Red Oak features a warm Mediterranean brown tone that evokes the rustic elegance of Italian villas. The North Plank FX finish gives this solid hardwood flooring a refined, time-worn character.",
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "North Plank FX" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: ["montreal-red-oak-barcelona", "montreal-red-oak-rio", "montreal-red-oak-monaco"],
  },
  {
    slug: "montreal-red-oak-rio",
    name: "Mont-Royal Rio Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 82.99,
    images: [
      "/images/products/remote/c22b9c99de3940f7.jpg",
    ],
    rating: 4.4,
    reviewCount: 76,
    description:
      'Rio Red Oak offers a rich warm medium brown tone that brings vibrant energy to any room. This solid 3/4" hardwood flooring features the distinctive North Plank FX finish for added visual interest.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "North Plank FX" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: ["montreal-red-oak-tuscany", "montreal-red-oak-maui", "montreal-red-oak-monaco"],
  },
  {
    slug: "montreal-red-oak-monaco",
    name: "Mont-Royal Monaco Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 86.99,
    images: [
      "/images/products/remote/21f5b72ca3074ba2.jpg",
    ],
    rating: 4.2,
    reviewCount: 45,
    description:
      'Monaco Red Oak presents a cool sophisticated grey-brown tone for a refined contemporary aesthetic. The North Plank FX finish enhances the natural beauty of this solid 3/4" red oak hardwood flooring.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "North Plank FX" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: ["montreal-red-oak-titanium", "montreal-red-oak-opal", "montreal-red-oak-rio"],
  },
  {
    slug: "montreal-red-oak-maui",
    name: "Mont-Royal Maui Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 79.99,
    images: [
      "/images/products/remote/a9da7ede63a640ab.jpg",
    ],
    rating: 4.6,
    reviewCount: 83,
    description:
      'Maui Red Oak features a sandy warm brown tone that brings a relaxed, coastal vibe to any interior. This solid 3/4" hardwood flooring with North Plank FX finish offers both beauty and lasting durability.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "North Plank FX" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: ["montreal-red-oak-rio", "montreal-red-oak-tuscany", "montreal-red-oak-natural"],
  },
  {
    slug: "montreal-red-oak-madagascar",
    name: "Mont-Royal Madagascar Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 89.99,
    images: [
      "/images/products/remote/decc508507d9500c.jpg",
    ],
    rating: 4.3,
    reviewCount: 59,
    description:
      'Madagascar Red Oak offers an exotic dark espresso tone that creates a striking, luxurious look. The North Plank FX finish adds depth and dimension to this solid 3/4" red oak hardwood flooring.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "North Plank FX" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: ["montreal-red-oak-belize", "montreal-red-oak-sable", "montreal-red-oak-walnut"],
  },
  {
    slug: "montreal-red-oak-barcelona",
    name: "Mont-Royal Barcelona Red Oak",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 84.99,
    images: [
      "/images/products/remote/4dc40f604bc88b71.jpg",
    ],
    rating: 4.5,
    reviewCount: 134,
    description:
      'Barcelona Red Oak features a warm terra cotta brown tone inspired by the rich architecture of Spain. This solid 3/4" hardwood flooring with North Plank FX finish brings Mediterranean warmth to any space.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Red Oak" },
      { label: "Finish", value: "North Plank FX" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: ["montreal-red-oak-tuscany", "montreal-red-oak-belize", "montreal-red-oak-maui"],
  },
  {
    slug: "montreal-birch-pistachio",
    name: "Mont-Royal Pistachio Birch",
    collection: "Mont-Royal",
    category: "Solid Wood",
    price: 72.99,
    images: [
      "/images/products/remote/3db5a756b30aa784.jpg",
    ],
    rating: 4.4,
    reviewCount: 71,
    description:
      'Pistachio Birch features a unique greenish-brown pistachio tone on durable birch hardwood for a distinctive look. This solid 3/4" flooring offers exceptional value with a smooth semi-gloss finish that brightens any room.',
    features: [
      'Solid 3/4" (19mm) North American hardwood',
      "4-sided micro bevel edge",
      "25-year residential warranty",
      "Nail-down installation",
      "Can be sanded and refinished",
    ],
    specs: [
      { label: "Thickness", value: '3/4" (19mm)' },
      { label: "Width", value: '4.25" (108mm)' },
      { label: "Species", value: "Birch" },
      { label: "Finish", value: "Semi-Gloss" },
      { label: "Edge Detail", value: "4-sided micro bevel" },
      { label: "Installation", value: "Nail down" },
      { label: "Warranty", value: "25 years residential" },
    ],
    relatedSlugs: ["montreal-birch-iron", "montreal-red-oak-pistachio", "montreal-red-oak-natural"],
  },
  ...pureluxProducts,
  ...msiAcclimaProducts,
  ...msiAndoverProducts,
  ...msiAshtonProducts,
  ...msiAshton2Products,
  ...msiCyrusProducts,
  ...toscaEngineeredProducts,
];

// Build the slug index without cloning every product or computing colour groups
// during Worker startup. Product detail pages only enrich the records they render.
const productMap = new Map<string, ProductDetail>(
  products.map((product) => [product.slug, product]),
);

// Build a collection index once per Worker isolate. Product detail requests can
// then retrieve a small related set without scanning the full catalogue each time.
const productsByCollection = new Map<string, ProductDetail[]>();
for (const product of products) {
  const collectionProducts = productsByCollection.get(product.collection);
  if (collectionProducts) collectionProducts.push(product);
  else productsByCollection.set(product.collection, [product]);
}

function withColourGroups(product: ProductDetail): ProductDetail {
  return product.colourGroups?.length
    ? product
    : { ...product, colourGroups: detectColourGroups(product) };
}

export function getProductBySlug(slug: string): ProductDetail | undefined {
  const product = productMap.get(slug);
  return product ? withColourGroups(product) : undefined;
}

export function getAllProducts(): ProductDetail[] {
  return products.map(withColourGroups);
}

// Internal callers can filter the source records first, then enrich only the
// small subset they actually return.
export function getAllProductsRaw(): ProductDetail[] {
  return products;
}

export function getProductsByCollectionRaw(
  collection: string,
  excludeSlug?: string,
  limit?: number,
): ProductDetail[] {
  const collectionProducts = productsByCollection.get(collection) ?? [];
  const matches: ProductDetail[] = [];
  for (const product of collectionProducts) {
    if (product.slug === excludeSlug) continue;
    matches.push(withColourGroups(product));
    if (limit !== undefined && matches.length >= limit) break;
  }
  return matches;
}

export function getRelatedProducts(slugs: string[]): ProductDetail[] {
  return slugs
    .map((slug) => productMap.get(slug))
    .filter((product): product is ProductDetail => product !== undefined)
    .map(withColourGroups);
}

export function productToCard(p: ProductDetail): Product {
  return {
    slug: p.slug,
    name: p.name,
    collection: p.collection,
    price: p.price,
    was: p.was,
    img: p.images[0],
    badge: p.badge,
    colourGroups: p.colourGroups ?? detectColourGroups(p),
  };
}
