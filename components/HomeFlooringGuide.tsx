import Link from "next/link";
import type { ReactNode } from "react";

const laminateBenefits = [
  {
    title: "100% waterproof protection",
    text: "Built for kitchens, bathrooms, basements and busy entryways.",
  },
  {
    title: "Realistic wood looks",
    text: "Rustic oak, modern concrete and clear hardwood character.",
  },
  {
    title: "Easy everyday care",
    text: "A damp mop is enough. No specialist cleaners required.",
  },
  {
    title: "20–30 year warranties",
    text: "High-end style with long-term value for Canadian homes.",
  },
];

const vinylBenefits = [
  {
    title: "Climate-ready stability",
    text: "Water-resistant, thermally stable cores handle Canadian seasons.",
  },
  {
    title: "Comfort underfoot",
    text: "Padded layers add warmth and sound absorption to every room.",
  },
  {
    title: "Scratch & dent resistance",
    text: "Made for pets, furniture movement and high-traffic spaces.",
  },
  {
    title: "Endless style choices",
    text: "Natural stone looks, timber effects and contemporary finishes.",
  },
];

const differentiators = [
  { value: "Wide range", label: "Curated premium brands" },
  { value: "Canada-wide", label: "Fast direct delivery" },
  { value: "Low-VOC", label: "Eco-conscious options" },
  { value: "Honest pricing", label: "No hidden fees" },
  { value: "5-star support", label: "Expert guidance" },
];

const spaces = [
  "Kitchens & bathrooms",
  "Basements",
  "Living rooms",
  "Retail & offices",
  "Rentals & Airbnb units",
];

const installationSteps = [
  {
    title: "Measure & quote",
    text: "We assess your space, subfloor and room usage before recommending a floor.",
  },
  {
    title: "Prepare the room",
    text: "Furniture handling, moisture checks, levelling and the right underlay.",
  },
  {
    title: "Precision fitting",
    text: "Click, glue, float or nail installation with tight, clean seams.",
  },
  {
    title: "Final walkthrough",
    text: "A spotless finish and practical aftercare advice for long-lasting floors.",
  },
];

export function HomeFlooringGuide() {
  return (
    <section className="border-b border-border bg-cream py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="font-script text-3xl text-brand">Designed for Canadian living</div>
          <h2 className="mt-2 font-serif text-3xl font-semibold sm:text-4xl lg:text-5xl">
            Waterproof laminate &amp; luxury vinyl, built for real life
          </h2>
          <p className="mt-4 text-muted-foreground">
            Upgrade your home or commercial space with flooring that balances style, durability and
            everyday practicality. Waterproof laminate and luxury vinyl have become two of Canada’s
            most popular choices because they look beautiful while standing up to moisture, traffic
            and changing seasons.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <FlooringCard
            eyebrow="Waterproof laminate"
            title="Wood-inspired style without the worry"
            image="/images/cat-laminate.webp"
            text="Modern printing gives waterproof laminate the look of oak, concrete and high-end hardwood, while a resilient waterproof core protects the rooms that see the most moisture."
            benefits={laminateBenefits}
            href="/laminate"
            cta="Explore laminate flooring"
          />
          <FlooringCard
            eyebrow="Luxury vinyl"
            title="Versatile, comfortable and incredibly durable"
            image="/images/cat-vinyl.webp"
            text="Luxury vinyl brings realistic stone and timber effects to residential and commercial spaces. Its stable core, padded comfort layer and scratch-resistant surface make it a smart all-round choice."
            benefits={vinylBenefits}
            href="/vinyl"
            cta="Explore luxury vinyl"
          />
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {differentiators.map((item) => (
            <div
              key={item.value}
              className="border border-border bg-white px-4 py-5 text-center shadow-sm"
            >
              <div className="font-serif text-lg font-semibold text-brand">{item.value}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                {item.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="font-script text-3xl text-brand">Where they work best</div>
            <h3 className="mt-2 font-serif text-3xl font-semibold">
              Beautiful floors for busy Canadian spaces
            </h3>
            <p className="mt-4 text-muted-foreground">
              From condos and family homes to retail units and rental properties, these floors are
              made to handle daily wear while keeping your interiors polished and welcoming.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {spaces.map((space) => (
                <span
                  key={space}
                  className="border border-brand/30 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-brand"
                >
                  {space}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/order-free-samples"
                className="bg-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand"
              >
                Order free samples
              </Link>
              <Link
                href="/request-call-back"
                className="border border-foreground/40 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-foreground hover:text-background"
              >
                Book a consultation
              </Link>
            </div>
          </div>

          <div>
            <div className="font-script text-3xl text-brand">Installed properly</div>
            <h3 className="mt-2 font-serif text-3xl font-semibold">
              Expert flooring installation, done right the first time
            </h3>
            <ol className="mt-6 grid gap-3 sm:grid-cols-2">
              {installationSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex gap-4 border border-border bg-white p-5 shadow-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-brand-foreground">
                    {index + 1}
                  </span>
                  <span>
                    <span className="block font-serif text-lg font-semibold">{step.title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <details className="group mt-12 border-t border-border pt-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left">
            <span>
              <span className="block font-script text-3xl text-brand">The full guide</span>
              <span className="mt-1 block font-serif text-2xl font-semibold">
                Read more about waterproof laminate &amp; luxury vinyl
              </span>
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-brand text-lg text-brand transition-transform group-open:rotate-180">
              ↓
            </span>
          </summary>

          <div className="mt-8 grid gap-x-10 gap-y-7 md:grid-cols-2">
            <GuideBlock title="Why waterproof laminate is a game changer">
              Traditional laminate has always been appreciated for its resemblance to wood and low
              cost. Waterproof laminate raises resilience to another level, resisting spills,
              humidity and wet boots through Canadian winters. State-of-the-art printing recreates
              everything from rustic oak to modern concrete, while simple damp-mop cleaning suits
              families, pet owners and busy professionals.
            </GuideBlock>
            <GuideBlock title="Discover the versatility of luxury vinyl">
              Luxury vinyl is one of the fastest-growing flooring categories in Canada because it is
              versatile, durable and suited to both residential and commercial use. Its
              water-resistant core handles fluctuating climates, padded layers improve comfort and
              sound absorption, and tough surfaces resist scratches and dents.
            </GuideBlock>
            <GuideBlock title="Why choose Versatile Flooring">
              We understand that flooring is not just about aesthetics; it is about durability,
              functionality and investment. Our range includes waterproof laminate, luxury vinyl,
              engineered wood and tile from trusted brands, with nationwide shipping, eco-conscious
              options, transparent pricing and five-star customer support.
            </GuideBlock>
            <GuideBlock title="Installation you can rely on">
              Even the best flooring needs flawless installation. Our certified installers handle
              in-home measurement, furniture moving, subfloor preparation, moisture checks, precise
              fitting and a final cleanup and walkthrough, so your floors look and perform their
              best.
            </GuideBlock>
            <GuideBlock title="Where to use these floors">
              Waterproof laminate and luxury vinyl are ideal for kitchens and bathrooms, basements,
              living rooms, retail and office spaces, rental properties and Airbnb units. They bring
              moisture resistance, warmth, easy maintenance and durable style to almost any room.
            </GuideBlock>
            <GuideBlock title="Because every step deserves quality">
              Explore one of Canada’s widest ranges of waterproof laminate and luxury vinyl
              flooring, then let Versatile Flooring bring your dream floors to life with fast
              Canada-wide delivery and trusted installation services.
            </GuideBlock>
          </div>
        </details>
      </div>
    </section>
  );
}

function FlooringCard({
  eyebrow,
  title,
  image,
  text,
  benefits,
  href,
  cta,
}: {
  eyebrow: string;
  title: string;
  image: string;
  text: string;
  benefits: { title: string; text: string }[];
  href: string;
  cta: string;
}) {
  return (
    <article className="overflow-hidden border border-border bg-white shadow-sm transition-shadow hover:shadow-lg">
      <div
        className="relative h-56 bg-cover bg-center sm:h-64"
        style={{ backgroundImage: `url("${image}")` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/85 via-foreground/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 text-background">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-background/80">
            {eyebrow}
          </div>
          <h3 className="mt-2 max-w-lg font-serif text-2xl font-semibold sm:text-3xl">{title}</h3>
        </div>
      </div>
      <div className="p-6 sm:p-7">
        <p className="text-muted-foreground">{text}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="flex gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-xs text-brand-foreground">
                ✓
              </span>
              <span>
                <span className="block text-sm font-semibold">{benefit.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {benefit.text}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <Link
          href={href}
          className="mt-7 inline-block border border-brand bg-brand px-6 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-foreground hover:border-foreground"
        >
          {cta}
        </Link>
      </div>
    </article>
  );
}

function GuideBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="border-l-2 border-brand/40 pl-5">
      <h4 className="font-serif text-xl font-semibold">{title}</h4>
      <p className="mt-2 leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}
