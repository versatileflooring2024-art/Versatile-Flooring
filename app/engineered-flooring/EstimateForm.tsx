"use client";

import { useState } from "react";
import { createEnquiry } from "@/lib/api/enquiries.functions";

type EstimateFormProps = {
  idPrefix: string;
};

export default function EstimateForm({ idPrefix }: EstimateFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  return (
    <form
      className="estimate-form"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        setSubmitting(true);
        setError("");
        try {
          const date = String(data.get("date") ?? "");
          await createEnquiry({
            data: {
              source: "engineered-estimate",
              name: `${String(data.get("firstName") ?? "")} ${String(data.get("lastName") ?? "")}`.trim(),
              email: String(data.get("email") ?? ""),
              phone: String(data.get("phone") ?? ""),
              message: String(data.get("enquiry") ?? ""),
              metadata: JSON.stringify({ idPrefix, date }),
            },
          });
          form.reset();
          setSubmitted(true);
        } catch {
          setError("Sorry, we couldn't send your enquiry. Please try again.");
        } finally {
          setSubmitting(false);
        }
      }}
    >
      <div className="estimate-field">
        <label htmlFor={`${idPrefix}-first-name`}>
          First Name <span>*</span>
        </label>
        <input
          id={`${idPrefix}-first-name`}
          name="firstName"
          required
          type="text"
          placeholder="First name"
          autoComplete="given-name"
        />
      </div>
      <div className="estimate-field">
        <label htmlFor={`${idPrefix}-last-name`}>
          Last Name <span>*</span>
        </label>
        <input
          id={`${idPrefix}-last-name`}
          name="lastName"
          required
          type="text"
          placeholder="Last name"
          autoComplete="family-name"
        />
      </div>
      <div className="estimate-field">
        <label htmlFor={`${idPrefix}-email`}>
          Email Address <span>*</span>
        </label>
        <input
          id={`${idPrefix}-email`}
          name="email"
          required
          type="email"
          placeholder="you@email.com"
          autoComplete="email"
        />
      </div>
      <div className="estimate-field">
        <label htmlFor={`${idPrefix}-phone`}>
          Phone Number <span>*</span>
        </label>
        <input
          id={`${idPrefix}-phone`}
          name="phone"
          required
          type="tel"
          placeholder="(289) 000-0000"
          autoComplete="tel"
        />
      </div>
      <div className="estimate-field">
        <label htmlFor={`${idPrefix}-date`}>
          Date <span>*</span>
        </label>
        <input id={`${idPrefix}-date`} name="date" required type="date" />
      </div>
      <div className="estimate-field estimate-field--wide">
        <label htmlFor={`${idPrefix}-enquiry`}>
          Enquiry <span>*</span>
        </label>
        <textarea
          id={`${idPrefix}-enquiry`}
          name="enquiry"
          required
          rows={4}
          placeholder="Tell us about your flooring enquiry"
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? "Sending..." : "Send Enquiry"}
      </button>
      {submitted && (
        <p className="estimate-form-success" role="status">
          Thank you. We will contact you shortly.
        </p>
      )}
    </form>
  );
}
