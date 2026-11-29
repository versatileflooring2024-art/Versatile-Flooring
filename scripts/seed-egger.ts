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

const eggerSpecs = [
  { label: "Brand", value: "EGGER" },
  { label: "Collection", value: "EGGER PRO" },
  { label: "Product category", value: "Laminate flooring" },
  { label: "Country of manufacture", value: "Germany" },
  { label: "Core material", value: "High-density fibreboard (HDF)" },
  { label: "Coreboard", value: "Moisture-resistant HDF, depending on product" },
  { label: "Thickness", value: '12 mm (½")' },
  { label: "Plank width", value: '7-5/8" (194 mm)' },
  { label: "Plank length", value: '50-7/8" (1292 mm)' },
  { label: "Wear rating", value: "AC4" },
  { label: "Usage class", value: "Class 32, depending on model" },
  { label: "Surface finish", value: "Decorative laminate wear-resistant overlay" },
  { label: "Surface appearance", value: "Wood-look embossed texture, depending on decor" },
  { label: "Locking system", value: "Click installation" },
  { label: "Installation method", value: "Floating installation" },
  { label: "Underlay", value: "Separate underlayment, unless specified otherwise" },
  { label: "Waterproof", value: "Not universally waterproof" },
  { label: "Water resistance", value: "Available in designated water-resistant products" },
  { label: "Residential use", value: "Yes" },
  { label: "Commercial use", value: "Suitable for approved usage class" },
];

function buildSpecs() {
  return eggerSpecs.map((spec) => ({ ...spec }));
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
          specs: JSON.stringify(buildSpecs()),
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
