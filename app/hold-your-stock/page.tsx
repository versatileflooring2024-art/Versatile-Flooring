"use client";

import Link from "next/link";

import { useState } from "react";

const PROCESS_STEPS = [
  {
    title: "Pay 25% Upfront",
    paragraphs: [
      "Get in touch and tell us you'd like to buy a floor. We'll ask which floor you're going to buy and then we'll help you decide how many packs you'll need.",
      "We'll ask for a 25% deposit to secure your floor and then we'll process your order.",
    ],
  },
  {
    title: "Plan Your Delivery",
    paragraphs: [
      "Next, we'll ask you to choose a convenient delivery date within the next three months. Don't worry if your plans change – you can always change the date later!",
      "Once you've picked a rough date, we'll send you a confirmation email with the details of your order.",
    ],
  },
  {
    title: "Make Your Final Payment",
    paragraphs: [
      "We'll email you a few weeks before your delivery date and remind you to call to make your final payment. Then all you'll need to do is get ready to receive your beautiful new floor!",
    ],
  },
];

const FAQS = [
  {
    q: "How long can you hold my floor for?",
    a: ["We'll hold your floor for up to three months, free of charge!"],
  },
  {
    q: "Can you hold my floor for longer than three months?",
    a: [
      "We may be able to hold your floor for longer than three months, but there may be a storage cost for this. Please get in touch with our friendly flooring experts on (289) 242-0798 or email sales@versatileflooring.ca to find out more.",
    ],
  },
  {
    q: "Can I delay my delivery by a certain number of days?",
    a: [
      "Yes, we can delay your delivery by a certain number of days. Just call our friendly flooring experts on (289) 242-0798 or email orders@versatileflooring.ca and they'll be happy to arrange a convenient delivery date for you.",
    ],
  },
  {
    q: "I'm not sure when I need my floor delivered – can I confirm later?",
    a: [
      "Don't worry if you're not sure when you'll be ready for delivery. Just give us a rough date to work towards and let us know closer to the time if you need to move it.",
    ],
  },
  {
    q: "Do I need to choose my accessories when I place my order?",
    a: [
      "If you're buying accessories for fitting or finishing your floor, you can add them when you make your final payment.",
      "Our flooring experts can advise you on the accessories you'll need and the best options for your floor.",
    ],
  },
  {
    q: "When do I need to make the final payment?",
    a: [
      "We'll ask you to call us a week before your delivery's due so you can make your final payment.",
    ],
  },
  {
    q: "What if I need more or less flooring than I originally put on hold?",
    a: [
      "We know your plans might change, so if you've ordered more or less flooring than you need, simply get in touch with our flooring experts at orders@versatileflooring.ca or call (289) 242-0798.",
      "If you realise you have more than you need after your order's been delivered, you can return your flooring for a refund within 30 days.",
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

function HoldYourStockPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Pay 25% Now, Get Your Floor Later</span>
        </div>
      </div>

      {/* Hero */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="font-serif text-4xl font-semibold md:text-5xl">
              Pay 25% Now, Get Your Floor Later
            </h1>
            <strong className="mt-5 block text-lg leading-snug">
              Found your dream flooring but not quite ready to take it? We've got you.
            </strong>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We'll store your floor for up to three months, for free. Whether you're mid-renovation
              or about to move house, your floor will be ready when you are!
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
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
          <div>
            <img
              src="/images/hold-stock-hero.webp"
              alt="Reserve your floor and we'll store it for free"
              className="hidden w-full md:block"
            />
            <img
              src="/images/hold-stock-hero-mobile.webp"
              alt="Reserve your floor and we'll store it for free"
              className="w-full md:hidden"
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="text-center font-serif text-3xl font-semibold">How It Works</h2>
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
              Pay 25% now and the rest when you're ready —{" "}
              <strong>your floor will be waiting for you, stored for free.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="border-b border-border bg-white">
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

export default HoldYourStockPage;
