type Spec = { label: string; value: string };

type GreenTouchSource = {
  slug: string;
  name: string;
  colour: string;
  image: string;
  size: string;
  width: string;
  thickness: string;
};

const sources: GreenTouchSource[] = [
  {
    slug: "greentouch-antique-hickory-klamath",
    name: "Antique Hickory Klamath",
    colour: "Klamath",
    image: "/images/products/greentouch-engineered/klamath.jpg",
    size: "5 in. x 1/2 in.",
    width: "5 inches",
    thickness: "1/2 inch",
  },
  {
    slug: "greentouch-antique-hickory-mojave",
    name: "Antique Hickory Mojave",
    colour: "Mojave",
    image: "/images/products/greentouch-engineered/mojave.jpg",
    size: "5 in. x 1/2 in.",
    width: "5 inches",
    thickness: "1/2 inch",
  },
  {
    slug: "greentouch-antique-hickory-lyon",
    name: "Antique Hickory Lyon",
    colour: "Lyon",
    image: "/images/products/greentouch-engineered/lyon.jpg",
    size: "5 in. x 1/2 in.",
    width: "5 inches",
    thickness: "1/2 inch",
  },
  {
    slug: "greentouch-antique-hickory-omak",
    name: "Antique Hickory Omak",
    colour: "Omak",
    image: "/images/products/greentouch-engineered/omak.jpg",
    size: "5 in. x 1/2 in.",
    width: "5 inches",
    thickness: "1/2 inch",
  },
  {
    slug: "greentouch-antique-hickory-bayleaf",
    name: "Antique Hickory Bayleaf",
    colour: "Bayleaf",
    image: "/images/products/greentouch-engineered/bayleaf.avif",
    size: "7-1/4 in. x 3/4 in.",
    width: "7-1/4 inches",
    thickness: "3/4 inch",
  },
  {
    slug: "greentouch-hickory-cashmere",
    name: "Hickory Cashmere",
    colour: "Cashmere",
    image: "/images/products/greentouch-engineered/cashmere.jpg",
    size: "7-1/4 in. x 3/4 in.",
    width: "7-1/4 inches",
    thickness: "3/4 inch",
  },
  {
    slug: "greentouch-antique-hickory-sedona-sage",
    name: "Antique Hickory Sedona Sage",
    colour: "Sedona Sage",
    image: "/images/products/greentouch-engineered/sedona-sage.png",
    size: "7-1/4 in. x 3/4 in.",
    width: "7-1/4 inches",
    thickness: "3/4 inch",
  },
  {
    slug: "greentouch-hickory-bayshore",
    name: "Hickory Bayshore",
    colour: "Bayshore",
    image: "/images/products/greentouch-engineered/bayshore.jpg",
    size: "7-1/4 in. x 3/4 in.",
    width: "7-1/4 inches",
    thickness: "3/4 inch",
  },
  {
    slug: "greentouch-hickory-bayside",
    name: "Hickory Bayside",
    colour: "Bayside",
    image: "/images/products/greentouch-engineered/bayside.jpg",
    size: "7-1/4 in. x 3/4 in.",
    width: "7-1/4 inches",
    thickness: "3/4 inch",
  },
  {
    slug: "greentouch-antique-hickory-wellow-puff",
    name: "Antique Hickory Wellow Puff",
    colour: "Wellow Puff",
    image: "/images/products/greentouch-engineered/wellow-puff.png",
    size: "7-1/4 in. x 3/4 in.",
    width: "7-1/4 inches",
    thickness: "3/4 inch",
  },
  {
    slug: "greentouch-hickory-moon-grey",
    name: "Hickory Moon Grey",
    colour: "Moon Grey",
    image: "/images/products/greentouch-engineered/moon-grey.jpg",
    size: "7-1/4 in. x 3/4 in.",
    width: "7-1/4 inches",
    thickness: "3/4 inch",
  },
];

const sharedSpecs: Spec[] = [
  { label: "Brand", value: "GreenTouch" },
  { label: "Collection", value: "GreenTouch - Hickory" },
  { label: "Category", value: "Engineered Wood" },
  { label: "Product Type", value: "Engineered hardwood flooring" },
  { label: "Species", value: "Real hickory" },
  {
    label: "Construction",
    value: "Hickory wear layer bonded to a stable multi-ply engineered core.",
  },
  { label: "Thickness Range", value: "1/2 inch and 3/4 inch" },
  { label: "Width Range", value: "5 inches and 7-1/4 inches" },
  { label: "Surface", value: "Wire-brushed" },
  { label: "Finish", value: "Water-based lacquered surface finish" },
  {
    label: "Janka Hardness",
    value:
      "Hickory is approximately 1820 on the Janka scale, notably harder than red oak (about 1290).",
  },
  {
    label: "Installation Method",
    value: "Floating, glue-down, or nail/staple-down",
  },
  {
    label: "Room Suitability",
    value:
      "Above, on-, or below grade, subject to moisture and subfloor requirements",
  },
  {
    label: "Radiant Heat",
    value:
      "Approved over hydronic—not electric radiant heat; floating recommended",
  },
  { label: "Certifications", value: "CARB II and FloorScore certified" },
  {
    label: "Residential Warranty",
    value:
      "25-year structural warranty; finish warranty also applies when maintained per manufacturer instructions",
  },
  {
    label: "Expansion Gap",
    value:
      "Maintain a 3/8-inch expansion gap at walls and vertical obstructions",
  },
];

export const greentouchEngineeredProducts = sources.map((source) => {
  const description = `${source.name} is a GreenTouch engineered hardwood floor in ${source.colour}. Size: ${source.size}. Wire-brushed hickory with a water-based lacquered finish.`;
  const longDescription = `${description} Hickory is approximately 1820 on the Janka scale, notably harder than red oak (about 1290). Suitable for floating, glue-down, or nail/staple-down installation above, on, or below grade when moisture and subfloor requirements are met. Approved over hydronic—not electric radiant heat; floating is recommended. CARB II and FloorScore certified.`;

  return {
    slug: source.slug,
    name: source.name,
    collection: "GreenTouch - Hickory",
    category: "Engineered Wood",
    price: 0,
    images: [source.image],
    badge: null,
    description,
    longDescription,
    features: [
      `${source.name} engineered hardwood`,
      `Size: ${source.size}`,
      "Wire-brushed hickory surface",
      "Water-based lacquered finish",
      "Stable multi-ply engineered core",
      "Floating, glue-down, or nail/staple-down installation",
      "Approved over hydronic radiant heat",
      "CARB II and FloorScore certified",
      "25-year structural warranty",
    ],
    specs: [
      ...sharedSpecs,
      { label: "Product", value: source.name },
      { label: "Colour", value: source.colour },
      { label: "Size", value: source.size },
      { label: "Dimensions", value: source.size },
      { label: "Width", value: source.width },
      { label: "Thickness", value: source.thickness },
    ],
    variants: [],
    relatedSlugs: sources
      .filter((item) => item.slug !== source.slug)
      .slice(0, 3)
      .map((item) => item.slug),
  };
});
