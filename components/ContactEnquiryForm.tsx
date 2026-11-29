"use client";

import { useState } from "react";
import { createEnquiry } from "@/lib/api/enquiries.functions";

export function ContactEnquiryForm() {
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
          source: "contact",
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          phone: String(data.get("phone") ?? ""),
          message: String(data.get("message") ?? ""),
          metadata: JSON.stringify({ preferredDate: String(data.get("preferredDate") ?? "") }),
        },
      });
      form.reset();
      setSubmitted(true);
    } catch {
      setError("Sorry, we couldn't send your enquiry. Please call us on (289) 242-0798.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="mt-6 border border-border bg-cream p-6 text-center">
        <h3 className="font-serif text-xl font-semibold">Thank you</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Your enquiry has been received. Our team will be in touch shortly.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-semibold text-brand hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-semibold">
          Your Name
        </label>
        <input
          id="name"
          name="name"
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
            name="email"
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
            name="phone"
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
          name="preferredDate"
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
          name="message"
          rows={5}
          required
          className="w-full border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-[#c8a461] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#b89552] disabled:opacity-60"
      >
        {submitting ? "Sending..." : "Send Enquiry"}
      </button>
    </form>
  );
}
