"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { createEnquiry } from "@/lib/api/enquiries.functions";

const tradeTypes = [
  "Flooring installer",
  "Builder / contractor",
  "Interior designer",
  "Architect",
  "Property manager",
  "Retailer",
  "Other",
];

export default function TradeRegistrationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  return (
    <main className="bg-[#F5F5F0] text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/trade-discounts" className="hover:text-brand">
            Trade Discounts
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Register</span>
        </div>
      </div>

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 text-center md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand">
            Trade program
          </p>
          <h1 className="mt-3 font-serif text-4xl font-semibold tracking-tight md:text-5xl">
            Apply for a trade account
          </h1>
          <p className="mt-5 leading-relaxed text-muted-foreground">
            Tell us a little about your business and we&apos;ll get your trade account application
            started.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12 md:py-16">
        {submitted ? (
          <div className="border border-border bg-white p-8 text-center md:p-12">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-[#E8E3D5] text-[#6C7C69]">
              <Check className="size-6" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-serif text-2xl font-semibold">Application received</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Thanks for your interest. A member of our team will be in touch shortly to confirm
              your trade account.
            </p>
            <Link
              href="/trade-discounts"
              className="mt-7 inline-flex items-center gap-2 bg-foreground px-7 py-3 text-xs font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand"
            >
              Back to trade discounts <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <form
            onSubmit={async (event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const data = new FormData(form);
              setSubmitting(true);
              setError("");
              try {
                const businessName = String(data.get("businessName") ?? "");
                const tradeType = String(data.get("tradeType") ?? "");
                await createEnquiry({
                  data: {
                    source: "trade-registration",
                    name: `${String(data.get("firstName") ?? "")} ${String(data.get("lastName") ?? "")}`.trim(),
                    email: String(data.get("email") ?? ""),
                    phone: String(data.get("phone") ?? ""),
                    message: String(data.get("message") ?? ""),
                    metadata: JSON.stringify({ businessName, tradeType }),
                  },
                });
                form.reset();
                setSubmitted(true);
              } catch {
                setError("Sorry, we couldn't send your application. Please try again.");
              } finally {
                setSubmitting(false);
              }
            }}
            className="space-y-6 border border-border bg-white p-6 md:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium">
                <span>First name</span>
                <input
                  required
                  name="firstName"
                  autoComplete="given-name"
                  className="w-full border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
                />
              </label>
              <label className="space-y-2 text-sm font-medium">
                <span>Last name</span>
                <input
                  required
                  name="lastName"
                  autoComplete="family-name"
                  className="w-full border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
                />
              </label>
            </div>
            <label className="block space-y-2 text-sm font-medium">
              <span>Business name</span>
              <input
                required
                name="businessName"
                autoComplete="organization"
                className="w-full border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
              />
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-medium">
                <span>Email address</span>
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="w-full border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
                />
              </label>
              <label className="space-y-2 text-sm font-medium">
                <span>Phone number</span>
                <input
                  required
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  className="w-full border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
                />
              </label>
            </div>
            <label className="block space-y-2 text-sm font-medium">
              <span>Trade type</span>
              <select
                required
                name="tradeType"
                className="w-full border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
              >
                <option value="">Select a trade type</option>
                {tradeTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-2 text-sm font-medium">
              <span>
                Project details{" "}
                <span className="font-normal text-muted-foreground">(optional)</span>
              </span>
              <textarea
                name="message"
                rows={4}
                className="w-full resize-y border border-border bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-brand"
              />
            </label>
            <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
              <input required type="checkbox" className="mt-1 size-4 accent-[#6C7C69]" />
              <span>
                I confirm that I&apos;m applying for a trade account for business purposes.
              </span>
            </label>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 bg-foreground px-8 py-4 text-xs font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand disabled:opacity-60 sm:w-auto"
            >
              {submitting ? "Sending..." : "Submit application"}{" "}
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </form>
        )}
      </section>
    </main>
  );
}

