import Link from "next/link";
import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/contact-us",
    title: "Contact Us",
    description:
      "Get in touch with Versatile Flooring in Oakville. Call, email, visit our showroom, or request a callback for flooring advice and support.",
    keywords: ["contact flooring store", "Oakville flooring showroom", "flooring advice"],
  });
}

const helpCards = [
  {
    title: "Flooring Experts",
    description:
      "Got questions about our products or need a hand choosing the right floor for your home or project?",
    cta: "Request a Callback",
    href: "/request-call-back",
  },
  {
    title: "Customer Support",
    description:
      "Already placed an order or need help with delivery, pricing, or stock? Our team is here to help.",
    cta: "Email Sales",
    href: "mailto:sales@versatileflooring.ca",
  },
];

const quickLinks = [
  {
    title: "Delivery Information",
    description: "Find out about delivery dates, tracking, and what to expect on delivery day.",
    href: "/delivery",
  },
  {
    title: "Price Match Promise",
    description: "Seen the same floor for less elsewhere? Learn how we can match it.",
    href: "/price-match-promise",
  },
  {
    title: "Advice Hub",
    description: "Explore guides and tips to compare flooring types, finishes, and installations.",
    href: "/advice-hub",
  },
];

export default function ContactUsPage() {
  return (
    <main className="bg-white text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Contact Us</span>
        </div>
      </div>

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center md:py-20">
          <h1 className="font-serif text-4xl font-semibold md:text-5xl">How can we help?</h1>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
            Find out how to get in touch with our friendly team. Whether you need product advice,
            help choosing the right floor, or support with an order, we&apos;re here for you.
          </p>
        </div>
      </section>

      <section className="border-b border-border bg-cream">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 md:grid-cols-2">
          {helpCards.map((card) => (
            <article key={card.title} className="border border-border bg-white p-8 md:p-10">
              <h2 className="font-serif text-2xl font-semibold">{card.title}</h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">{card.description}</p>
              <Link
                href={card.href}
                className="mt-7 inline-block bg-[#6C7C69] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#5a6a57]"
              >
                {card.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 md:py-16">
          <div className="grid gap-6 md:grid-cols-3">
            {quickLinks.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group border border-border bg-background p-6 transition-colors hover:border-brand/40 hover:bg-cream"
              >
                <h3 className="font-serif text-xl font-semibold group-hover:text-brand">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                <span className="mt-5 inline-block text-sm font-semibold text-[#6C7C69] group-hover:underline">
                  Learn more →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-[#f9f2e4]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="font-script text-3xl text-[#6C7C69]">Contact us directly</div>
            <h2 className="mt-2 font-serif text-3xl font-semibold md:text-4xl">Get in touch</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">
              Let&apos;s get started — request a consultation today and take the first step toward
              your dream floors. Visit our Oakville showroom, give us a call, or send us an email.
            </p>

            <div className="mt-8 space-y-6 text-sm">
              <div>
                <h3 className="font-semibold uppercase tracking-wider text-foreground">Phone</h3>
                <a
                  href="tel:+12892420798"
                  className="mt-1 block text-lg text-brand hover:underline"
                >
                  (289) 242-0798
                </a>
              </div>

              <div>
                <h3 className="font-semibold uppercase tracking-wider text-foreground">Email</h3>
                <a
                  href="mailto:sales@versatileflooring.ca"
                  className="mt-1 block text-brand hover:underline"
                >
                  sales@versatileflooring.ca
                </a>
              </div>

              <div>
                <h3 className="font-semibold uppercase tracking-wider text-foreground">Hours</h3>
                <p className="mt-1 text-muted-foreground">Monday–Friday: 8am – 7pm</p>
                <p className="text-muted-foreground">Saturday: 9am – 5pm</p>
                <p className="text-muted-foreground">Sunday: Closed</p>
              </div>

              <div>
                <h3 className="font-semibold uppercase tracking-wider text-foreground">
                  Showroom & Head Office
                </h3>
                <address className="mt-1 not-italic leading-relaxed text-muted-foreground">
                  1144 Speers Rd, Unit 2<br />
                  Oakville, ON L6L 2X4
                  <br />
                  Canada
                </address>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=1144+Speers+Rd+Unit+2+Oakville+ON+L6L+2X4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-semibold text-[#6C7C69] hover:underline"
                >
                  Show on Google Maps →
                </a>
              </div>
            </div>
          </div>

          <div className="border border-border bg-white p-8 md:p-10">
            <h2 className="font-serif text-2xl font-semibold">Enquiry</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Send us your details and we&apos;ll get back to you as soon as possible. For a call
              back from a flooring specialist, you can also use our{" "}
              <Link href="/request-call-back" className="font-semibold text-brand hover:underline">
                callback request form
              </Link>
              .
            </p>

            <form
              action="mailto:sales@versatileflooring.ca"
              method="post"
              encType="text/plain"
              className="mt-6 space-y-4"
            >
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-semibold">
                  Your Name
                </label>
                <input
                  id="name"
                  name="Name"
                  type="text"
                  required
                  className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-semibold">
                    Your Email
                  </label>
                  <input
                    id="email"
                    name="Email"
                    type="email"
                    required
                    className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1 block text-sm font-semibold">
                    Your Phone Number
                  </label>
                  <input
                    id="phone"
                    name="Phone"
                    type="tel"
                    className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="preferredDate" className="mb-1 block text-sm font-semibold">
                  Preferred Date
                </label>
                <input
                  id="preferredDate"
                  name="Preferred Date"
                  type="text"
                  placeholder="e.g. Weekdays after 2pm"
                  className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                />
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-semibold">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="Message"
                  rows={5}
                  required
                  className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#c8a461] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#b89552]"
              >
                Send Enquiry
              </button>
            </form>

            <p className="mt-5 text-center text-sm text-muted-foreground">
              Prefer to call?{" "}
              <a href="tel:+12892420798" className="font-semibold text-brand hover:underline">
                (289) 242-0798
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center md:py-16">
          <h2 className="font-serif text-3xl font-semibold">Interested in working with us?</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            If you&apos;re a trade professional, contractor, or business looking for flooring
            solutions, explore our trade discounts or get in touch with our team.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/trade-discounts"
              className="inline-block bg-[#6C7C69] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#5a6a57]"
            >
              Trade Discounts
            </Link>
            <a
              href="mailto:sales@versatileflooring.ca?subject=Working%20with%20Versatile%20Flooring"
              className="inline-block border border-[#6C7C69] bg-white px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#6C7C69] transition-colors hover:bg-cream"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
