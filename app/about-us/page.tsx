import Link from "next/link";
import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/about-us",
    title: "About Us",
    description:
      "Versatile Flooring serves Oakville, Burlington, Mississauga, Kitchener, Niagara and nearby communities with quality flooring, expert advice, and dependable service across Southern Ontario.",
    keywords: ["flooring Oakville", "flooring Southern Ontario", "Versatile Flooring"],
  });
}

const SERVICE_AREAS = [
  "Oakville",
  "Burlington",
  "Mississauga",
  "Kitchener",
  "Niagara Falls",
  "St. Catharines",
  "Hamilton",
  "Milton",
  "Georgetown",
  "Etobicoke",
];

const VALUES = [
  {
    title: "Natural Beauty",
    text: "we believe in capturing the essence of nature’s charm. Our flooring solutions are inspired by the natural beauty of wood, stone, and other organic materials, bringing warmth and authenticity to your space. With textures and finishes that reflect the true elegance of the outdoors, our products enhance your home with timeless appeal and a connection to nature.",
  },
  {
    title: "Quality and Durability",
    text: "we prioritize both quality and durability in every product we offer. Our flooring solutions are crafted with the highest standards, ensuring long-lasting performance and resilience. Designed to withstand the demands of everyday life, our floors maintain their beauty and functionality for years to come. Whether it’s for a busy household or a commercial space, our products provide the perfect balance of strength, elegance, and lasting value.",
  },
  {
    title: "Easy Maintenance",
    text: "we understand the importance of convenience in your daily life. That’s why our flooring solutions are designed for easy maintenance, allowing you to enjoy beautiful floors without the hassle. With durable finishes that resist stains and wear, cleaning and caring for your floors is simple and quick. Whether it’s sweeping, mopping, or occasional touch-ups, our floors are low-maintenance, so you can spend more time enjoying your space.",
  },
];

export default function AboutUsPage() {
  return (
    <main className="bg-white text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">About Us</span>
        </div>
      </div>

      <section className="border-b border-border bg-cream/50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <p className="font-serif text-2xl font-semibold text-brand md:text-3xl">
              About Versatile Flooring
            </p>
            <p className="mt-6 leading-8 text-muted-foreground">
              At Versatile Flooring, we are passionate about transforming spaces with flooring
              solutions that combine timeless craftsmanship and modern innovation. Proudly serving
              Canada, we offer a wide range of high-quality flooring products designed to suit every
              style, need, and budget. From elegant hardwood to durable engineered wood, our floors
              are crafted to elevate the beauty and comfort of any space. With a commitment to
              sustainability, durability, and exceptional customer service, we strive to provide
              flooring that not only enhances your home or office but also stands the test of time.
              At Versatile Flooring, your vision is our priority.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src="/images/green-flow-600.webp"
              alt="Versatile Flooring"
              className="w-full max-w-lg object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#435d41] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 md:grid-cols-2 md:py-20">
          <h2 className="font-serif text-3xl leading-tight font-semibold md:text-4xl">
            “From cozy homes flooring to dynamic offices flooring, we’ve got you covered.”
          </h2>
          <div>
            <p className="leading-8 text-white/90">
              “Versatile Flooring is dedicated to transforming spaces into stunning showcases of
              functionality and elegance. We offer flooring options tailored to every lifestyle,
              ensuring durability and timeless appeal.
            </p>
            <Link
              href="/contact-us"
              className="mt-7 inline-block border border-white px-8 py-3 text-xs font-semibold tracking-wider uppercase text-white transition-colors hover:bg-white hover:text-[#435d41]"
            >
              Call to Action
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 md:py-20">
          <div>
            <h2 className="font-serif text-3xl font-semibold">Our Mission</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              At Versatile Flooring, our mission is to deliver exceptional flooring solutions that
              blend quality, style, and sustainability. We aim to enhance the beauty and
              functionality of every space while providing superior customer service and expert
              guidance. By combining innovative technology with traditional craftsmanship, we strive
              to create flooring products that exceed expectations, endure for generations, and
              reflect the unique style of each customer.
            </p>
          </div>
          <div className="flex flex-col items-center justify-center text-center">
            <h2 className="font-serif text-3xl leading-tight font-semibold whitespace-pre-line">
              {"Versatile\nFlooring"}
            </h2>
            <img
              src="/images/can.webp"
              alt="Canadian made flooring"
              className="mt-6 w-full max-w-xs object-contain"
              loading="lazy"
            />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold">Our Vision</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              Our vision at Versatile Flooring is to be the leading flooring provider in Canada,
              recognized for innovation, quality, and sustainability. We aspire to transform spaces
              and enrich lives by offering versatile flooring solutions that blend beauty and
              functionality. Through exceptional craftsmanship and customer-focused service, we aim
              to set the standard for excellence in the flooring industry while fostering a greener,
              more stylish future for all.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-cream/50">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-3 md:py-20">
          {VALUES.map((value) => (
            <div key={value.title}>
              <h2 className="font-serif text-2xl font-semibold md:text-3xl">{value.title}</h2>
              <p className="mt-5 leading-8 text-muted-foreground">{value.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-semibold md:text-4xl">Areas We Serve</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              From our showroom in Oakville, we help homeowners, designers, and trade professionals
              find the right flooring across the Greater Toronto Area and Southern Ontario. Whether
              you are renovating a family home in Burlington, fitting out a commercial space in
              Mississauga, or choosing a durable floor for a property in Kitchener or Niagara, our
              team is here to help.
            </p>
            <p className="mt-4 leading-8 text-muted-foreground">
              We proudly serve Oakville, Burlington, Mississauga, Kitchener, Niagara and the nearby
              communities around them, with expert advice, quality flooring products, and reliable
              service from selection through to delivery.
            </p>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {SERVICE_AREAS.map((area) => (
              <div
                key={area}
                className="border border-border bg-cream/50 px-5 py-4 text-center font-serif text-lg font-semibold"
              >
                {area}
              </div>
            ))}
          </div>
          <Link
            href="/contact-us"
            className="mt-8 inline-block bg-brand px-8 py-3 text-xs font-semibold tracking-wider uppercase text-brand-foreground transition-colors hover:bg-[#5a6a57]"
          >
            Contact Us
          </Link>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <img
            src="/images/canadiann.webp"
            alt="Canadian made engineered hardwood"
            className="w-full object-cover"
            loading="lazy"
          />
          <div>
            <h2 className="font-serif text-3xl font-semibold">Quality and Durability</h2>
            <p className="mt-5 leading-8 text-muted-foreground">
              we proudly supply high-quality, Canadian-made engineered hardwood. Crafted with
              precision and care, our engineered hardwood floors are designed to offer both beauty
              and durability. Sourced locally, they reflect the craftsmanship and innovation of
              Canadian manufacturing, ensuring that each product meets the highest standards of
              quality. With a variety of styles and finishes, our Canadian-made engineered hardwood
              is the perfect choice for those seeking premium flooring solutions that last.
            </p>
            <Link
              href="/engineered-wood"
              className="mt-7 inline-block bg-brand px-8 py-3 text-xs font-semibold tracking-wider uppercase text-brand-foreground transition-colors hover:bg-[#5a6a57]"
            >
              Explore More
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
