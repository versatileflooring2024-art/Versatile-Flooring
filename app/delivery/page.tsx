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
    text: "Pick a convenient day to receive your order.",
  },
  {
    img: "/images/delivery-step-3-track.webp",
    alt: "Stay in the know",
    title: "Stay in the Know",
    text: "Get a text and email with your two-hour delivery window.",
  },
];

const FAQS = [
  {
    title: "Before delivery",
    items: [
      {
        q: "When will I find out my delivery date?",
        a: "Your delivery date will be the date you selected at checkout, unless for some reason we're unable to deliver on that day. If this happens, we'll contact you to arrange an alternative delivery date.",
      },
      {
        q: "Will I get tracking updates from the delivery company?",
        a: "You'll receive a text and email once your order has been dispatched from our warehouse. This notification will include a two-hour window for your delivery.",
      },
      {
        q: "Will I get an Estimated Time of Arrival?",
        a: "On the day of delivery, you'll get a text message and email with a two-hour window for your delivery. Our deliveries take place throughout the day from 8am to 6pm, so please be prepared to be home during these hours until you receive your delivery time slot.",
      },
      {
        q: "What if my driver's running late?",
        a: "Our delivery partners will always do their best to arrive within the two-hour window they provide. But if something does go wrong and they're running behind, you'll receive a text and email to let you know.",
      },
      {
        q: "Can I order next-day delivery?",
        a: "Yes, we offer a next-day delivery service to most areas. Place your order before 12 pm to qualify for next working day delivery. Next-day delivery is not available to remote locations or the territories. Please allow up to 7 working days for delivery.",
      },
      {
        q: "Which areas do you deliver to?",
        a: "We deliver to most areas of Canada. Unfortunately, we're not able to deliver to certain remote or offshore addresses.",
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
        a: "If you think your address could be tricky to find, please add delivery instructions or a what3words code in the order comment box at checkout. Already checked out? Simply speak to a member of our helpful team who will ensure your instructions are passed on to your driver.",
      },
    ],
  },
  {
    title: "Delivery day",
    items: [
      {
        q: "How will my order be delivered?",
        a: "Depending on the size of your order, your flooring will either be placed on pallets and delivered by a Heavy Goods Vehicle, or each pack will be bubble wrapped and sent with a courier in a van. Please read and reply to the questions detailed on your order confirmation or contact us in advance if you have restricted access which limits the size of the vehicle we can send. This will help us plan accordingly to prevent any delivery delays.",
      },
      {
        q: "Where will it be delivered?",
        a: "Palletised deliveries are delivered to the kerbside, which means that the driver will get the pallet as close as possible to the property, but any hazards or obstacles may affect this.",
      },
      {
        q: "Will my order arrive in separate deliveries?",
        a: "We always try our hardest to make sure that your order arrives in one delivery. However, in some cases your order could arrive from two different couriers. This might be because of irregular-shaped goods or orders coming from two separate warehouses. If this happens, we'll let you know once your order is dispatched.",
      },
      {
        q: "What happens if I miss my delivery?",
        a: "If you miss your delivery window, we'll get in touch to arrange a new delivery date. You may be subject to any redelivery charges we incur from our delivery partners.",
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
              Start your flooring transformation as soon as you're ready, thanks to our speedy
              delivery service.
            </strong>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              We know you won't want to rearrange your diary to wait for your new floor to arrive,
              which is why we let you pick a delivery date that suits your schedule.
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

      {/* Costs & services */}
      <section className="border-b border-border bg-background">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-[280px_1fr]">
          <h2 className="font-serif text-3xl font-semibold">Delivery Costs &amp; Services</h2>
          <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>We deliver to Canadian addresses.</p>
            <p>
              We offer next-day delivery*, standard delivery and a bespoke delivery service for
              properties with restricted access. Both standard and bespoke delivery can take up to 4
              working days depending on your location.
            </p>
            <p>
              As is standard in the industry, all deliveries are made to the kerbside. Our delivery
              partners can't bring your flooring into your property, so you may need to ask someone
              to help you.
            </p>
            <p>
              <strong className="text-foreground">Standard delivery</strong> — $39.95.
            </p>
            <p>
              <strong className="text-foreground">Bespoke delivery</strong> — $39.95. Choose this
              option if a vehicle the size of a fire engine will have problems parking on and/or
              accessing your road. If you're unsure if bespoke delivery is right for you, please
              contact our customer support team on{" "}
              <a href="tel:+12892420798" className="text-brand hover:underline">
                (289) 242-0798
              </a>
              .
            </p>
            <p>
              <strong className="text-foreground">Looking for next-day delivery?</strong> Orders
              must be placed before 12 pm to make delivery on the next working day possible. Any
              orders placed over the weekend or on statutory holidays will be processed on the first
              working day of the following week for delivery the following working day.
            </p>
            <p className="text-xs italic">
              *Next-day delivery is not available to remote locations, the territories or offshore
              areas. Please allow up to 7 working days for delivery.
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
              There are a few important things to bear in mind when it comes to your delivery.
              Follow this handy checklist to make sure you're all set for the big day.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="border border-border bg-white p-6">
              <h3 className="font-serif text-xl font-semibold">When You Order</h3>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground">
                <div>
                  <strong className="text-foreground">
                    Choose the best delivery service for you
                  </strong>
                  <p className="mt-1">
                    To help us make sure your delivery runs smoothly, please consider the following
                    question:
                  </p>
                  <p className="mt-2 font-semibold text-foreground">
                    Would a vehicle the size of a fire engine have problems parking on and/or
                    accessing your road or driveway?
                  </p>
                  <p className="mt-2">
                    If your answer is "Yes", just select "Bespoke Delivery" at checkout and we'll
                    plan ahead so we can deliver your beautiful new flooring.
                  </p>
                  <p className="mt-2">
                    Please note, if access to your property is restricted and you don't select
                    bespoke delivery at checkout, the delivery may fail. If this happens, a
                    redelivery fee will apply.
                  </p>
                </div>
                <div>
                  <strong className="text-foreground">
                    Give instructions if your address is tricky to find
                  </strong>
                  <p className="mt-1">
                    Avoid any delays by providing delivery instructions in the order comment box at
                    checkout.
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
                    Have a helping hand nearby, if you need one
                  </strong>
                  <p className="mt-1">
                    As is standard in the industry, your flooring will be delivered to the kerbside.
                    Our delivery partners can't bring the flooring into your property, so please
                    make sure you have someone nearby to help, if you won't be able to move it
                    yourself.
                  </p>
                </div>
                <div>
                  <strong className="text-foreground">Don't miss your delivery!</strong>
                  <p className="mt-1">
                    Keep an eye out for your two-hour delivery window notification and make sure
                    you're in to accept your flooring. If you're not in when your driver arrives
                    with your order, you may be charged a redelivery fee.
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
                    Make sure you're happy with the order and that everything is in tip-top
                    condition.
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
