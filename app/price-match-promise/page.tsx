"use client";

import Link from "next/link";

import { useState } from "react";

const PROCESS_STEPS = [
  {
    title: "Get in Touch",
    paragraphs: [
      "Get in touch with our flooring experts on (289) 242-0798 or sales@versatileflooring.ca and let them know you'd like us to match a competitor's price.",
    ],
  },
  {
    title: "Tell Us the Details",
    paragraphs: [
      "Our flooring experts will ask you a few questions, such as the name of the floor we're offering, the competitor, the lower price and when and where you saw the lower price.",
    ],
  },
  {
    title: "We Review Your Claim",
    paragraphs: [
      "Our expert team will review your claim and if it matches the terms of our Price Match Promise, we'll match the price.",
    ],
  },
];

const FAQS = [
  {
    q: "What do I need to know before I make a Price Match claim?",
    a: [
      "There are a few things to check before making a claim.",
      "The cheaper price you've found must be from a Canadian retailer selling directly to customers and should include delivery. It can't be part of a promotion, clearance or bulk buy discount.",
      "The competitor's floor needs to be identical to ours and in brand new condition. It should be offered on the same terms as our floor and must be in stock and available for delivery or collection within five working days.",
      "You'll need a written quote from the competitor who's selling the identical floor, so we can confirm that the price is right.",
    ],
  },
  {
    q: "What counts as an 'identical floor'?",
    a: [
      "An 'identical floor' is a floor which has exactly the same dimensions, finish and surface as the one we're offering.",
      "In solid or engineered wood flooring, the grade of the wood must also be the same as ours. However, we know that some of our competitors use slightly different grading systems than us, so if that's the case, we'll just compare the appearance of the wood.",
    ],
  },
  {
    q: "I've already bought my floor — can I still make a claim?",
    a: [
      "You can make a claim for a price match if you report the lower price within 28 days of receiving your floor. If your claim is accepted, we'll refund you the difference within 14 days.",
    ],
  },
  {
    q: "How long will it take for you to review my claim?",
    a: [
      "If you haven't ordered your floor yet, we should be able to review your claim and confirm if it's been accepted within a day or two.",
      "Reviewing a claim for a floor that's already been paid for may take a bit longer, so please allow up to 10 days to hear back.",
    ],
  },
  {
    q: "How long will my Price Match quote be valid for?",
    a: [
      "Our promise to match a competitor's price will be valid until 14 days after you've received your order.",
    ],
  },
];

function FaqAccordion({ items }: { items: { q: string; a: string[] }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item, i) => (
        <div key={item.q}>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-4 py-4 text-left"
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
          >
            <span className="text-sm font-semibold">{item.q}</span>
            <svg
              viewBox="0 0 24 24"
              className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${openIndex === i ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          {openIndex === i && (
            <div className="space-y-3 pb-5 text-sm leading-relaxed text-muted-foreground">
              {item.a.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function PriceMatchPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Price Match Promise</span>
        </div>
      </div>

      {/* Hero */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center md:py-20">
          <h1 className="font-serif text-4xl font-semibold md:text-5xl">Our Price Match Promise</h1>
          <strong className="mt-5 block text-lg leading-snug">
            Found your favourite floor at a cheaper price? We can match it.
          </strong>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            We keep a close eye on other flooring companies to make sure our prices are the best
            they can be. But on the off chance you find an identical floor somewhere else, we'll
            match it to the penny!
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+12892420798"
              className="bg-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand"
            >
              Call (289) 242-0798
            </a>
            <Link
              href="/order-free-samples"
              className="border border-border px-8 py-3 text-sm font-semibold uppercase tracking-wider transition-colors hover:border-brand hover:text-brand"
            >
              Order Free Samples
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="text-center font-serif text-3xl font-semibold">The Price Match Process</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map((step, i) => (
              <div key={step.title} className="border border-border bg-white p-6">
                <div className="font-serif text-4xl font-semibold text-brand">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-3 font-serif text-xl font-semibold">{step.title}</h3>
                {step.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <div className="mx-auto mt-10 max-w-3xl border border-border bg-cream/50 p-6 text-center">
            <p className="text-sm leading-relaxed">
              Received your floor in the last 28 days?{" "}
              <strong>We'll refund you the difference!</strong>
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="text-center font-serif text-3xl font-semibold">FAQs</h2>
          <div className="mt-8">
            <FaqAccordion items={FAQS} />
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            Still have questions? Give our friendly team a call on{" "}
            <a href="tel:+12892420798" className="text-brand hover:underline">
              (289) 242-0798
            </a>{" "}
            or email{" "}
            <a href="mailto:sales@versatileflooring.ca" className="text-brand hover:underline">
              sales@versatileflooring.ca
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}

export default PriceMatchPage;
