import Link from "next/link";
import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/installation",
    title: "Installation Guides",
    description:
      "Fitting guides and expert installation advice for laminate, engineered wood, vinyl and solid wood flooring from Versatile Flooring in Oakville.",
    keywords: ["flooring installation guides", "how to fit flooring", "floor fitting advice"],
  });
}

const GUIDES = [
  {
    title: "How to Lay Laminate Flooring",
    description:
      "Tools, preparation, click-joint installation and the finishing touches for a flawless laminate floor.",
    href: "/advice-hub/how-to-lay-laminate-flooring",
    img: "/images/laminate-hero.jpg",
  },
  {
    title: "Flooring Underlay",
    description:
      "Choose the right underlay for your floor and learn how it helps with moisture, sound and comfort.",
    href: "/accessories/fit-your-floor/underlay",
    img: "/images/advice-underlay.webp",
  },
  {
    title: "Fitting Equipment",
    description:
      "Spacers, tapping blocks, pull bars and the other essentials that make fitting easier.",
    href: "/accessories/fit-your-floor/fitting-equipment",
    img: "/images/advice-accessories.webp",
  },
  {
    title: "All Flooring Accessories",
    description: "Beading, skirting, thresholds and finishing details for every floor type.",
    href: "/accessories",
    img: "/images/advice-accessories.webp",
  },
];

export default function InstallationPage() {
  return (
    <main className="bg-white text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Installation</span>
        </div>
      </div>

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center md:py-20">
          <h1 className="font-serif text-4xl font-semibold md:text-5xl">Installation Guides</h1>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Everything you need to fit your new floor with confidence. Browse our step-by-step
            guides, explore the right accessories, or call our team for friendly advice.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          {GUIDES.map((guide) => (
            <Link key={guide.href} href={guide.href} className="group block bg-white">
              <div className="overflow-hidden">
                <img
                  src={guide.img}
                  alt={guide.title}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[17/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="border border-t-0 border-border p-6">
                <h2 className="font-serif text-xl font-semibold group-hover:text-brand">
                  {guide.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {guide.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-4 py-14 text-center md:flex-row md:py-20 md:text-left">
          <div className="flex-1">
            <h2 className="font-serif text-3xl font-semibold">Need a hand?</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Our flooring experts can help you choose the right products and answer any fitting
              questions. Call{" "}
              <a href="tel:+12892420798" className="font-semibold text-brand hover:underline">
                (289) 242-0798
              </a>{" "}
              or send us a message.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/request-call-back"
              className="inline-block bg-brand px-7 py-3 text-xs font-semibold uppercase tracking-wider text-brand-foreground transition-colors hover:bg-[#5a6a57]"
            >
              Request a Callback
            </Link>
            <Link
              href="/contact-us"
              className="inline-block border border-brand bg-white px-7 py-3 text-xs font-semibold uppercase tracking-wider text-brand transition-colors hover:bg-brand hover:text-brand-foreground"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
