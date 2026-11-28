import { db, schema } from "../lib/db/index";

const img = (name: string) => `/images/egger-pro/${name}`;

type EggerProduct = {
  slug: string;
  name: string;
  sku: string;
  color: string;
  species: string;
  image: string;
  description: string;
};

const eggerProducts: EggerProduct[] = [
  {
    slug: "lasken-oak-epl136-egger-pro-laminate-flooring",
    name: "Egger Pro EPL136 Lasken Oak Laminate Flooring",
    sku: "Egger-EPL136",
    color: "Lasken Oak",
    species: "Oak",
    image: img("egger-pro-epl136-lasken-oak.jpg"),
    description:
      "Egger Pro EPL136 Lasken Oak is a water resistant laminate floor with an AC4 wear layer and click installation. Natural oak styling that fits modern or classic interiors, built for daily traffic.",
  },
  {
    slug: "olchon-oak-honey-epl144-egger-pro-laminate-flooring",
    name: "Egger Pro EPL144 Olchon Oak Honey Laminate Flooring",
    sku: "Egger-EPL144",
    color: "Olchon Oak Honey",
    species: "Oak",
    image: img("egger-pro-epl144-olchon-oak-honey.jpg"),
    description:
      "Egger Pro EPL144 Olchon Oak Honey is a water resistant laminate floor with an AC4 wear layer and click installation. Warm honey oak tone for inviting interiors, built for everyday wear and simple upkeep.",
  },
  {
    slug: "mansonia-walnut-epl109-egger-pro-laminate-flooring",
    name: "Egger Pro EPL109 Mansonia Walnut Laminate Flooring",
    sku: "Egger-EPL109",
    color: "Mansonia Walnut",
    species: "Walnut",
    image: img("egger-pro-epl109-mansonia-walnut.jpg"),
    description:
      "Egger Pro EPL109 Mansonia Walnut is a water resistant laminate floor with an AC4 wear layer and click installation. Rich walnut character for warmer rooms, with reliable performance and easy care.",
  },
  {
    slug: "olchon-oak-white-epl141-egger-pro-laminate-flooring",
    name: "Egger Pro EPL141 Olchon Oak White Laminate Flooring",
    sku: "Egger-EPL141",
    color: "Olchon Oak White",
    species: "Oak",
    image: img("egger-pro-epl141-olchon-oak-white.jpg"),
    description:
      "Egger Pro EPL141 Olchon Oak White is a water resistant laminate floor with an AC4 wear layer and click installation. Clean white oak visuals for airy spaces, designed for everyday durability.",
  },
  {
    slug: "valley-oak-mocca-epl016-egger-pro-laminate-flooring",
    name: "Egger Pro EPL016 Valley Oak Mocca Laminate Flooring",
    sku: "Egger-EPL016",
    color: "Valley Oak Mocca",
    species: "Oak",
    image: img("egger-pro-epl016-valley-oak-mocca.jpg"),
    description:
      "Egger Pro EPL016 Valley Oak Mocca is a water resistant laminate floor with an AC4 wear layer and click installation. A great choice for busy homes and light commercial spaces, with a realistic oak look and easy maintenance.",
  },
  {
    slug: "murom-oak-grey-epl138-egger-pro-laminate-flooring",
    name: "Egger Pro EPL138 Murom Oak Grey Laminate Flooring",
    sku: "Egger-EPL138",
    color: "Murom Oak Grey",
    species: "Oak",
    image: img("egger-pro-epl138-murom-oak-grey.jpg"),
    description:
      "Egger Pro EPL138 Murom Oak Grey is a water resistant laminate floor with an AC4 wear layer and click installation. Modern grey oak look that pairs well with contemporary finishes and busy households.",
  },
  {
    slug: "sand-beige-olchon-oak-epl142-egger-pro-laminate-flooring",
    name: "Egger Pro EPL142 Sand Beige Olchon Oak Laminate Flooring",
    sku: "Egger-EPL142",
    color: "Sand Beige Olchon Oak",
    species: "Oak",
    image: img("egger-pro-epl142-sand-beige-olchon-oak.jpg"),
    description:
      "Egger Pro EPL142 Sand Beige Olchon Oak is a water resistant laminate floor with an AC4 wear layer and click installation. Soft beige oak tone for versatile design, with low maintenance performance.",
  },
  {
    slug: "gray-sorgono-pine-epl160-egger-pro-laminate-flooring",
    name: "Egger Pro EPL160 Gray Sorgono Pine Laminate Flooring",
    sku: "Egger-EPL160",
    color: "Gray Sorgono Pine",
    species: "Pine",
    image: img("egger-pro-epl160-gray-sorgono-pine.jpg"),
    description:
      "Egger Pro EPL160 Gray Sorgono Pine is a water resistant laminate floor with an AC4 wear layer and click installation. Subtle pine grain with modern grey tone, great for active homes and rentals.",
  },
  {
    slug: "light-nakina-oak-epl163-egger-pro-laminate-flooring",
    name: "Egger Pro EPL163 Light Nakina Oak Laminate Flooring",
    sku: "Egger-EPL163",
    color: "Light Nakina Oak",
    species: "Oak",
    image: img("egger-pro-epl163-light-nakina-oak.jpg"),
    description:
      "Egger Pro EPL163 Light Nakina Oak is a water resistant laminate floor with an AC4 wear layer and click installation. Light oak styling brightens rooms while keeping performance and easy care front and center.",
  },
  {
    slug: "gray-leoma-walnut-epl161-egger-pro-laminate-flooring",
    name: "Egger Pro EPL161 Gray Leoma Walnut Laminate Flooring",
    sku: "Egger-EPL161",
    color: "Gray Leoma Walnut",
    species: "Walnut",
    image: img("egger-pro-epl161-gray-leoma-walnut.jpg"),
    description:
      "Egger Pro EPL161 Gray Leoma Walnut is a water resistant laminate floor with an AC4 wear layer and click installation. Grey toned walnut look for contemporary spaces, designed for everyday durability.",
  },
];

const width = '7-5/8 in. (194 mm)';
const length = '50-7/8 in. (1292 mm)';
const size = '7-5/8 in. x 50-7/8 in. (194 x 1292 mm)';
const thickness = "12 mm";
const warranty =
  "50 Year limited residential & 25 Year limited commercial structural wear";

function buildSpecs(p: EggerProduct) {
  return [
    { label: "Length", value: length },
    { label: "Width", value: width },
    { label: "Thickness", value: thickness },
    { label: "Wear Layer", value: "AC4" },
    { label: "Pack Size", value: "16.1039 sq.ft/box" },
    { label: "Product Code", value: p.sku },
    { label: "Warranty", value: warranty },
    { label: "Finish", value: "Water Resistant" },
    { label: "Surface", value: "Wood Grain" },
    { label: "Species", value: p.species },
    { label: "Grade", value: "AC4" },
    { label: "Plank Style", value: "Plank" },
    { label: "Colour", value: p.color },
    { label: "Joining Method", value: "Click" },
    { label: "Installation Method", value: "On, Above or Below Grade" },
    { label: "Room Suitability", value: "Living areas, bedrooms, hallways and busy main floors" },
    { label: "Size", value: size },
    { label: "Brand", value: "Canadian Standard" },
    { label: "Collection", value: "Egger Pro" },
    { label: "Category", value: "Laminate" },
    { label: "Sub-category", value: "Water Resistant Laminate" },
    { label: "Type Of Laminate", value: "Water Resistant" },
    { label: "Installation Grade", value: "AC4" },
    { label: "Certifications", value: "M1, CARB II, GREENGUARD, PVC Free" },
    { label: "Country Of Origin", value: "Germany" },
    { label: "SQFT Per Box", value: "16.1039" },
  ];
}

const features = [
  "Water resistant surface for everyday spills",
  "AC4 wear rating for busy residential and light commercial spaces",
  "Click-lock installation — no glue required",
  "Suitable for on, above or below grade installation",
  '12 mm boards in a 7-5/8" x 50-7/8" plank format',
  "50-year limited residential / 25-year limited commercial warranty",
  "Made in Germany — M1, CARB II, GREENGUARD and PVC free",
];

const slugs = eggerProducts.map((p) => p.slug);

async function seed() {
  console.log(`Seeding ${eggerProducts.length} Egger Pro products...`);
  let inserted = 0;

  for (let i = 0; i < eggerProducts.length; i++) {
    const p = eggerProducts[i];
    const relatedSlugs = [1, 2, 3].map((offset) => slugs[(i + offset) % slugs.length]);
    try {
      db.insert(schema.products)
        .values({
          slug: p.slug,
          name: p.name,
          collection: "Egger Pro",
          category: "Laminate",
          price: 3.49,
          was: null,
          images: JSON.stringify([p.image]),
          badge: "Water Resistant",
          rating: 4.5,
          reviewCount: 0,
          description: p.description,
          longDescription: p.description,
          features: JSON.stringify(features),
          specs: JSON.stringify(buildSpecs(p)),
          variants: JSON.stringify([]),
          relatedSlugs: JSON.stringify(relatedSlugs),
        })
        .run();
      console.log(`  Inserted ${p.slug}`);
      inserted++;
    } catch (e) {
      if (String((e as Error).message).includes("UNIQUE")) {
        console.log(`  Skipped ${p.slug} (already exists)`);
      } else {
        throw e;
      }
    }
  }
  console.log(`Done! Inserted ${inserted} new products.`);
}

seed().catch(console.error);
