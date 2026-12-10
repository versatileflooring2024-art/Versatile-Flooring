"use client";

import Link from "next/link";

import { useState } from "react";

const STEPS = [
  {
    img: "/images/delivery-step-1-floor.webp",
    alt: "Choose your dream floor",
    title: "Choose Your Dream Floor",
    text: "Discover our collection of beautiful floors and find your perfect match.",
  },
  {
    img: "/images/delivery-step-2-timeslot.webp",
    alt: "Choose your delivery date",
    title: "Choose Your Delivery Date",
    text: "Our team will confirm the available delivery arrangements for your location.",
  },
  {
    img: "/images/delivery-step-3-track.webp",
    alt: "Stay in the know",
    title: "Stay in the Know",
    text: "We'll keep you informed about your order and its delivery arrangements.",
  },
];

const FAQS = [
  {
    title: "Before delivery",
    items: [
      {
        q: "When will I find out my delivery date?",
        a: "Our team will confirm the expected delivery timing with you before your order is finalized. If arrangements need to change, we'll contact you directly.",
      },
      {
        q: "Will I get tracking updates from the delivery company?",
        a: "Our team will provide delivery updates using the contact details supplied with your order. Please contact us if you need an update.",
      },
      {
        q: "Will I get an Estimated Time of Arrival?",
        a: "The delivery timing and any appointment details will be confirmed with you by our team. Please make sure someone is available to receive the flooring at the agreed time.",
      },
      {
        q: "What if my driver's running late?",
        a: "If your delivery is delayed, please contact us at (289) 242-0798 or sales@versatileflooring.ca and we'll help with an update.",
      },
      {
        q: "Can I order next-day delivery?",
        a: "Delivery timing depends on your location, the flooring selected and stock availability. Contact us before ordering and we'll confirm the earliest available delivery date.",
      },
      {
        q: "Which areas do you deliver to?",
        a: "We serve Oakville, Burlington and surrounding communities. If you're outside this area, contact us with your city or postal code and we'll confirm whether delivery can be arranged.",
      },
      {
        q: "What happens if I want to amend my order?",
        a: "If you need to amend your order for any reason, please contact us as soon as possible and our helpful team will try their best to assist.",
      },
      {
        q: "What happens if I want to cancel my order?",
        a: "If your plans change, you can cancel your order if you tell us early enough. Please get in touch with one of our helpful team and they'll be able to assist.",
      },
      {
        q: "I live in a rural location. How will my delivery driver find me?",
        a: "Please share any access details, parking restrictions or delivery instructions with our team when arranging your order so we can confirm a suitable delivery plan.",
      },
    ],
  },
  {
    title: "Delivery day",
    items: [
      {
        q: "How will my order be delivered?",
        a: "The delivery method depends on the size and type of your flooring order. Please tell us about narrow driveways, stairs, limited parking or other access restrictions before delivery so we can plan with you.",
      },
      {
        q: "Where will it be delivered?",
        a: "The delivery location and whether assistance beyond curbside drop-off is available will be confirmed when your order is arranged. Please ask our team if you need help bringing flooring inside.",
      },
      {
        q: "Will my order arrive in separate deliveries?",
        a: "We will confirm whether your flooring and any accessories are expected together or separately when we arrange your order.",
      },
      {
        q: "What happens if I miss my delivery?",
        a: "If no one is available at the agreed delivery time, contact us as soon as possible. Any re-delivery arrangements or charges will be explained before a new delivery is booked.",
      },
    ],
  },
  {
    title: "After delivery",
    items: [
      {
        q: "What happens if my goods arrive damaged?",
        a: "We make sure to quality-check all orders when they're picked in the warehouse, and then again before they're dispatched so that everything arrives safe and sound. But in the rare event that your order gets damaged in transit, there's no need to worry. All you need to do is accept the delivery, snap some photos and sign for it as damaged. If the damages are found within the packs themselves then you can let us know once you spot them. Either way, just send us some pictures of the damaged items. Our helpful team will be in touch to resolve the issue as quickly as possible.",
      },
      {
        q: "What happens if I receive the wrong goods?",
        a: "All orders are quality-checked when picked and again before dispatch so that the correct order will be delivered to you. But if you do have any concerns about the order you've received, then we're here to help. Simply accept the delivery and then send us a picture of the order you're concerned about. One of our helpful team will be in touch to resolve the issue as quickly as possible.",
      },
      {
        q: "What should I do if I haven't received enough packs?",
        a: "If you don't receive as many packs as expected there's no need to worry. Our pack sizes vary so sometimes that means you won't get the exact amount as shown on your order, but you will always get enough to cover your area. If in doubt, contact our customer service team who can advise on the pack sizes and confirm how many packs you should have received.",
      },
      {
        q: "What happens if I need to return my order?",
        a: "If you do need to return some of, or all of, your order, we have a 30-day return period for you to send items back to us for a refund. This starts from the date you receive your order.",
      },
    ],
  },
];

function FaqGroup({ title, items }: { title: string; items: { q: string; a: string }[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div>
      <h3 className="font-serif text-2xl font-semibold">{title}</h3>
      <div className="mt-4 divide-y divide-border border-y border-border">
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
              <p className="pb-5 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function DeliveryPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Delivery</span>
        </div>
      </div>

      {/* Hero */}
      <section className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="font-serif text-4xl font-semibold md:text-5xl">
              Fast, Flexible Delivery
            </h1>
            <strong className="mt-5 block text-lg leading-snug">
              We offer delivery arrangements for customers in Oakville, Burlington and surrounding
              communities, with options confirmed before your order is finalized.
            </strong>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Delivery timing and availability depend on your address, the products ordered and stock.
              Our team will discuss the available arrangements with you before confirming your order.
            </p>
            <Link
              href="/order-free-samples"
              className="mt-8 inline-block bg-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand"
            >
              Order Free Samples
            </Link>
          </div>
          <div>
            <img
              src="/images/delivery-hero.webp"
              alt="Fast flooring delivery"
              className="hidden w-full md:block"
            />
            <img
              src="/images/delivery-hero-mobile.webp"
              alt="Fast flooring delivery"
              className="w-full md:hidden"
            />
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.title} className="flex flex-col items-center text-center">
              <div className="flex h-20 w-20 items-center justify-center">
                <img src={step.img} alt={step.alt} className="max-h-full w-auto" />
              </div>
              <h2 className="mt-4 font-serif text-xl font-semibold">{step.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Questions intro */}
      <div className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 text-center">
          <p className="font-serif text-xl font-semibold">Questions about delivery?</p>
          <p className="mt-2 text-sm text-muted-foreground">
            See below for delivery options,{" "}
            <a href="#important_info" className="text-brand hover:underline">
              your delivery checklist
            </a>{" "}
            and{" "}
            <a href="#faqs" className="text-brand hover:underline">
              FAQs
            </a>
            .
          </p>
        </div>
      </div>

      {/* Delivery availability & arrangements */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-[280px_1fr]">
          <h2 className="font-serif text-3xl font-semibold">Delivery Availability &amp; Costs</h2>
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Versatile Flooring serves customers in Oakville, Burlington and surrounding communities.
              Delivery availability for other locations can be confirmed by our team.
            </p>
            <p>
              Delivery options, timing and charges depend on your location, the products ordered and
              stock availability. We will confirm the details with you before your order is finalized.
            </p>
            <p>
              If your property has limited parking, a narrow driveway, stairs or other access
              restrictions, please tell us in advance so we can discuss a suitable delivery plan.
            </p>
            <p>
              To confirm delivery to your address, contact our team at{" "}
              <a href="tel:+12892420798" className="text-brand hover:underline">(289) 242-0798</a>
              {" "}or{" "}
              <a href="mailto:sales@versatileflooring.ca" className="text-brand hover:underline">
                sales@versatileflooring.ca
              </a>.
            </p>
          </div>
        </div>
      </section>

      {/* Checklist */}
      <section id="important_info" className="border-b border-border bg-cream/50">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <div className="max-w-3xl">
            <h2 className="font-serif text-3xl font-semibold">Your Delivery Checklist</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              A little preparation helps us plan a smooth delivery. Please review these points and
              share any special access requirements with our team when arranging your order.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="border border-border bg-white p-6">
              <h3 className="font-serif text-xl font-semibold">When You Order</h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
                <div>
                  <strong className="text-foreground">
                    Share your access requirements
                  </strong>
                  <p className="mt-1">
                    Please tell us about any access, parking or unloading restrictions at your property
                    before delivery is arranged.
                  </p>
                  <p className="mt-2 font-semibold text-foreground">
                    For example, let us know if your driveway is narrow, parking is limited, there are
                    stairs, or a large delivery vehicle may have difficulty reaching your property.
                  </p>
                  <p className="mt-2">
                    Our team can then discuss the available delivery arrangements and confirm a suitable
                    plan for your order.
                  </p>
                  <p className="mt-2">
                    Any special handling requirements or additional charges will be explained and agreed
                    with you before the delivery is booked.
                  </p>
                </div>
                <div>
                  <strong className="text-foreground">
                    Provide clear delivery instructions
                  </strong>
                  <p className="mt-1">
                    Please share useful directions, building access details and the best contact number
                    with our team when confirming your delivery.
                  </p>
                </div>
              </div>
            </div>
            <div className="border border-border bg-white p-6">
              <h3 className="font-serif text-xl font-semibold">
                Get Ready to Receive Your New Flooring
              </h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
                <div>
                  <strong className="text-foreground">
                    Plan to receive your flooring
                  </strong>
                  <p className="mt-1">
                    Please ask our team where the flooring will be unloaded and whether any help
                    moving it inside can be arranged. The delivery location and any assistance
                    available will depend on your order and property.
                  </p>
                </div>
                <div>
                  <strong className="text-foreground">Be available at the agreed time</strong>
                  <p className="mt-1">
                    Please make sure someone is available to receive the order at the agreed time.
                    If your plans change, contact us as soon as possible so we can discuss
                    the next steps and any applicable re-delivery arrangements.
                  </p>
                </div>
              </div>
            </div>
            <div className="border border-border bg-white p-6">
              <h3 className="font-serif text-xl font-semibold">After Delivery</h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
                <div>
                  <strong className="text-foreground">Check the packs</strong>
                  <p className="mt-1">
                    Please check the products and packaging when your order arrives. If anything
                    appears damaged, missing or incorrect, contact our team promptly and
                    include photos where possible so we can help resolve the issue.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Store your order */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center">
          <h2 className="font-serif text-3xl font-semibold">We can store your order for you!</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Ready to order but don't need your floor right away? We can store your order in our
            warehouse for <strong className="text-foreground">up to three months, for free.</strong>
          </p>
          <p className="mt-2 text-sm">
            Contact{" "}
            <a href="mailto:sales@versatileflooring.ca" className="text-brand hover:underline">
              sales@versatileflooring.ca
            </a>{" "}
            or see our{" "}
            <Link href="/hold-your-stock" className="text-brand hover:underline">
              stock holding page
            </Link>{" "}
            for details.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="border-b border-border bg-white">
        <div className="mx-auto max-w-3xl space-y-10 px-4 py-14">
          <h2 className="text-center font-serif text-3xl font-semibold">Delivery FAQs</h2>
          {FAQS.map((group) => (
            <FaqGroup key={group.title} title={group.title} items={group.items} />
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="bg-cream">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 px-4 py-14 md:flex-row md:py-20">
          <img
            src="/images/delivery-not-answered.webp"
            alt="Our friendly team is here to help"
            className="w-full max-w-sm"
          />
          <div className="text-center md:text-left">
            <h2 className="font-serif text-3xl font-semibold">Not answered your questions?</h2>
            <h3 className="mt-3 text-lg">
              Give our friendly after sales team a call on{" "}
              <a href="tel:+12892420798" className="text-brand hover:underline">
                (289) 242-0798
              </a>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              or email{" "}
              <a href="mailto:sales@versatileflooring.ca" className="text-brand hover:underline">
                sales@versatileflooring.ca
              </a>{" "}
              (for queries before you order) or{" "}
              <a href="mailto:orders@versatileflooring.ca" className="text-brand hover:underline">
                orders@versatileflooring.ca
              </a>{" "}
              (for queries about an existing order)
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default DeliveryPage;
