"use client";

import Link from "next/link";
import { useState } from "react";
import { createEnquiry } from "@/lib/api/enquiries.functions";

function LoginPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSubmitting(true);
    setError("");
    try {
      await createEnquiry({
        data: {
          source: "account-access",
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          message: String(data.get("message") ?? ""),
        },
      });
      form.reset();
      setSubmitted(true);
    } catch {
      setError("Sorry, we couldn't send your request. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-background text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">My Account</span>
        </div>
      </div>

      <section className="mx-auto max-w-md px-4 py-20">
        <div className="text-center">
          <h1 className="font-serif text-4xl font-semibold">Account Support</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Need help with an order or account? Send us your details and our team will help.
          </p>
        </div>

        {submitted ? (
          <div className="mt-10 border border-border bg-cream p-6 text-center">
            <h2 className="font-serif text-xl font-semibold">Request received</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Our team will contact you shortly.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 text-sm font-semibold text-brand hover:underline"
            >
              Send another request
            </button>
          </div>
        ) : (
          <form className="mt-10 space-y-5" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-semibold">Your Name</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-semibold">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                placeholder="your@email.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-semibold">How can we help?</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
                placeholder="Tell us about your order or account"
              />
            </div>
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand disabled:opacity-60"
            >
              {submitting ? "Sending..." : "Send Request"}
            </button>
          </form>
        )}

        <div className="mt-8 text-center text-sm text-muted-foreground">
          <span>Need a quicker response? </span>
          <Link href="/request-call-back" className="text-brand hover:underline">
            Request a callback
          </Link>
        </div>
      </section>
    </div>
  );
}

export default LoginPage;
