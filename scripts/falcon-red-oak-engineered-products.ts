type Spec = { label: string; value: string };

type FalconSource = {
  slug: string;
  name: string;
  colour: string;
  image: string;
};

const sources: FalconSource[] = [
  {
    slug: "falcon-floors-red-oak-landmark-6-5-select-engineered-hardwood",
    name: "Falcon Floors Red Oak Landmark Engineered Hardwood",
    colour: "Landmark",
    image: "/images/products/falcon-red-oak-engineered/landmark.webp",
  },
  {
    slug: "falcon-floors-red-oak-torino-6-5-select-engineered-hardwood",
    name: "Falcon Floors Red Oak Torino Engineered Hardwood",
    colour: "Torino",
    image: "/images/products/falcon-red-oak-engineered/torino.webp",
  },
  {
    slug: "falcon-floors-red-oak-chrome-6-5-select-engineered-hardwood",
    name: "Falcon Floors Red Oak Chrome Engineered Hardwood",
    colour: "Chrome",
    image: "/images/products/falcon-red-oak-engineered/chrome.png",
  },
  {
    slug: "falcon-floors-red-oak-smoke-grey-6-5-select-engineered-hardwood",
    name: "Falcon Floors Red Oak Smoke Grey Engineered Hardwood",
    colour: "Smoke Grey",
    image: "/images/products/falcon-red-oak-engineered/smoke-grey.webp",
  },
  {
    slug: "falcon-floors-red-oak-poetic-6-5-select-engineered-hardwood",
    name: "Falcon Floors Red Oak Poetic Engineered Hardwood",
    colour: "Poetic",
    image: "/images/products/falcon-red-oak-engineered/poetic.webp",
  },
  {
    slug: "falcon-floors-red-oak-radiant-6-5-select-engineered-hardwood",
    name: "Falcon Floors Red Oak Radiant Engineered Hardwood",
    colour: "Radiant",
    image: "/images/products/falcon-red-oak-engineered/radiant.webp",
  },
  {
    slug: "falcon-floors-red-oak-linen-6-5-select-engineered-hardwood",
    name: "Falcon Floors Red Oak Linen Engineered Hardwood",
    colour: "Linen",
    image: "/images/products/falcon-red-oak-engineered/linen.webp",
  },
  {
    slug: "falcon-floors-red-oak-cloud-6-5-select-engineered-hardwood",
    name: "Falcon Floors Red Oak Cloud Engineered Hardwood",
    colour: "Cloud",
    image: "/images/products/falcon-red-oak-engineered/cloud.webp",
  },
];

const collection = "Falcon Floors - Red Oak Select";
const boxPrice = "$91.86 / box";
const pricePerSqFt = "$3.48 / sqft";
const coverage = "26.4 sq. ft. per box";
const size = '6 1/2" x 3/4"';
const descriptionCore =
  'Experience the timeless beauty of genuine Red Oak with the stability of engineered hardwood construction. Featuring a 2mm Red Oak veneer, 6½" wide planks, and a ¾" overall thickness, this flooring delivers lasting durability and a premium look for any space.';

const sharedSpecs: Spec[] = [
  { label: "Brand", value: "Falcon Floors" },
  { label: "Vendor", value: "Falcon Floors" },
  { label: "Category", value: "Engineered Wood" },
  { label: "Collection", value: collection },
  { label: "Material Type", value: "Engineered Hardwood" },
  { label: "Overall Thickness", value: '3/4"' },
  { label: "Plank Width", value: '6 1/2"' },
  { label: "Plank Length", value: 'Plank Lengths Vary 16" - 82"' },
  { label: "Installation Method", value: "Tongue & Groove" },
  { label: "Wood Veneer Thickness", value: "2mm" },
  { label: "Wood Species", value: "Red Oak" },
  { label: "Wood Finish", value: "Wire Brushed" },
  { label: "Wood Grade", value: "Select" },
  { label: "Warranty", value: "30 Year Residential Manufacture Warranty" },
  { label: "Return Policy", value: "Within 30 Days of Delivery Unopened" },
  { label: "Box Price", value: boxPrice },
  { label: "Price per sq ft", value: pricePerSqFt },
  { label: "Coverage per Box", value: coverage },
  { label: "Size", value: size },
  { label: "Dimensions", value: size },
  { label: "Width", value: '6 1/2"' },
  { label: "Thickness", value: '3/4"' },
];

export const falconRedOakEngineeredProducts = sources.map((source) => {
  const description = `${source.name} is a Falcon Floors engineered hardwood floor in the ${source.colour} colour. ${descriptionCore} ${coverage} at ${boxPrice} (${pricePerSqFt}).`;
  const specText = [
    ...sharedSpecs,
    { label: "Product", value: source.name },
    { label: "Colour", value: source.colour },
  ]
    .map((spec) => `${spec.label}: ${spec.value}`)
    .join(" ");
  const longDescription = `${description} Product Details: ${specText}`;

  return {
    slug: source.slug,
    name: source.name,
    collection,
    category: "Engineered Wood",
    price: 91.86,
    images: [source.image],
    badge: null,
    description,
    longDescription,
    features: [
      `${source.name} engineered hardwood`,
      `Colour: ${source.colour}`,
      "2mm Red Oak veneer",
      '6 1/2" wide planks',
      '3/4" overall thickness',
      "Wire Brushed finish",
      "Select grade",
      "Tongue & Groove installation",
      "30 Year Residential Manufacture Warranty",
      coverage,
    ],
    specs: [
      ...sharedSpecs,
      { label: "Product", value: source.name },
      { label: "Colour", value: source.colour },
    ],
    variants: [],
    relatedSlugs: sources
      .filter((item) => item.slug !== source.slug)
      .slice(0, 3)
      .map((item) => item.slug),
  };
});
