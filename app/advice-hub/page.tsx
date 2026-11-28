"use client";

import Link from "next/link";

type FlooringRoute = "/engineered-wood" | "/solid-wood" | "/vinyl" | "/laminate";

const GUIDES: { title: string; img: string; alt: string; to: FlooringRoute }[] = [
  {
    title: "Engineered Wood Flooring Guide",
    img: "/images/advice-engineered-wood.webp",
    alt: "Engineered wood flooring guide",
    to: "/engineered-wood",
  },
  {
    title: "Solid Wood Flooring Guide",
    img: "/images/advice-solid-wood.webp",
    alt: "Solid wood flooring guide",
    to: "/solid-wood",
  },
  {
    title: "Vinyl LVT Flooring Guide",
    img: "/images/advice-vinyl.webp",
    alt: "Vinyl LVT flooring guide",
    to: "/vinyl",
  },
  {
    title: "Laminate Flooring Guide",
    img: "/images/advice-laminate.webp",
    alt: "Laminate flooring guide",
    to: "/laminate",
  },
];

const ACCESSORIES = [
  {
    title: "Flooring Underlay",
    img: "/images/advice-underlay.webp",
    alt: "Flooring underlay guide",
  },
  {
    title: "Flooring Accessories",
    img: "/images/advice-accessories.webp",
    alt: "Flooring accessories guide",
  },
];

function AdviceHubPage() {
  return (
    <div className="bg-background text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">The Flooring Advice Centre</span>
        </div>
      </div>

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center md:py-20">
          <h1 className="font-serif text-4xl font-semibold md:text-5xl">
            The Flooring Advice Centre
          </h1>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Want to know the difference between solid and engineered wood? Torn between LVT and
            laminate? We&apos;ve got you. Whether you&apos;re unsure about finishes or looking to
            compare plank effects, our handy advice centre is here to be your flooring guru.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Simply select a guide below to get started.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-cream/50">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:py-16">
          <img
            src="/images/laminate-hero.jpg"
            alt="How to lay laminate flooring"
            loading="lazy"
            decoding="async"
            className="w-full object-cover"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">
              Featured Guide
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold">How to Lay Laminate Flooring</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
              Tools, preparation, installation and finishing touches &mdash; everything you need to
              fit a laminate floor yourself, from the Versatile Flooring team.
            </p>
            <Link
              href="/advice-hub/how-to-lay-laminate-flooring"
              className="mt-6 inline-block bg-brand px-7 py-3 text-xs font-semibold uppercase tracking-wider text-brand-foreground transition-colors hover:bg-[#5a6a57]"
            >
              Read the Guide
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="text-center font-serif text-2xl font-semibold md:text-3xl">
            Flooring Guides
          </h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2">
            {GUIDES.map((guide) => (
              <Link key={guide.title} href={guide.to} className="group block bg-white">
                <div className="overflow-hidden">
                  <img
                    src={guide.img}
                    alt={guide.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[17/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="border border-t-0 border-border p-5 text-center">
                  <h2 className="font-serif text-lg font-semibold leading-snug group-hover:text-brand">
                    {guide.title}
                  </h2>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="text-center font-serif text-2xl font-semibold md:text-3xl">
            Flooring Accessories
          </h2>
          <div className="mt-8 grid gap-10 sm:grid-cols-2">
            {ACCESSORIES.map((item) => (
              <div key={item.title} className="bg-background">
                <div className="overflow-hidden">
                  <img
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[17/10] w-full object-cover"
                  />
                </div>
                <div className="border border-t-0 border-border p-5 text-center">
                  <h3 className="font-serif text-lg font-semibold leading-snug">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 md:py-20 lg:grid-cols-2">
          <div className="grid overflow-hidden bg-[#6C7C69] sm:grid-cols-2">
            <div className="flex flex-col items-center justify-center p-6 text-center md:p-8">
              <h2 className="font-serif text-2xl font-semibold leading-tight text-background md:text-3xl">
                Try the Look in Your Home
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-background/80">
                Browse our collections and compare plank effects, finishes and shades to find the
                floor that suits your space. Not sure? Order free XL samples and try them at home.
              </p>
              <Link
                href="/engineered-wood"
                className="mt-6 inline-block bg-cream px-7 py-3 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-brand hover:text-background"
              >
                Explore Floors
              </Link>
            </div>
            <img
              src="/images/homepage_HE6001_jpg.webp"
              alt="A living room with engineered wood flooring"
              loading="lazy"
              decoding="async"
              className="h-full min-h-[240px] w-full object-cover"
            />
          </div>

          <div className="grid overflow-hidden bg-cream sm:grid-cols-2">
            <div className="flex flex-col items-center justify-center p-6 text-center md:p-8">
              <h2 className="font-serif text-2xl font-semibold leading-tight md:text-3xl">
                Order Your Free Samples
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
                Pick as many free XL samples as you like to find your match. Order now for free
                next-day delivery!
              </p>
              <Link
                href="/order-free-samples"
                className="mt-6 inline-block bg-foreground px-7 py-3 text-xs font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand"
              >
                Shop Samples
              </Link>
            </div>
            <img
              src="/images/advice-samples-cta.webp"
              alt="Order free flooring samples"
              loading="lazy"
              decoding="async"
              className="h-full min-h-[240px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-14 md:grid-cols-[minmax(0,320px)_minmax(0,1fr)_auto] md:gap-0 md:py-20">
          <div className="flex justify-center md:pr-10">
            <img
              src="/images/advice-callback.webp"
              alt="Speak to our friendly flooring experts"
              loading="lazy"
              decoding="async"
              className="w-full max-w-sm"
            />
          </div>
          <div className="text-center md:border-l md:border-foreground/15 md:px-10 md:text-left">
            <h2 className="font-serif text-3xl font-semibold">Fancy a chat instead?</h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Give our friendly flooring experts a call on{" "}
              <a href="tel:+12892420798" className="text-brand hover:underline">
                (289) 242-0798
              </a>{" "}
              &mdash; they&apos;re always happy to help!
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Mon&ndash;Fri: 8am&ndash;7pm &middot; Sat: 9am&ndash;5pm
            </p>
          </div>
          <div className="flex justify-center md:border-l md:border-foreground/15 md:pl-10">
            <Link
              href="/request-call-back"
              className="inline-block bg-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand"
            >
              Request a Callback
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AdviceHubPage;
