"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createCallbackRequest } from "@/lib/api/callbacks.functions";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const quoteFormSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name").max(80),
  lastName: z.string().trim().min(1, "Please enter your last name").max(80),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(30),
  email: z.string().trim().email("Please enter a valid email address"),
  postalCode: z.string().trim().min(3, "Please enter your postal code").max(20),
  flooringType: z.string().min(1, "Please choose a flooring type"),
  projectSize: z.string().trim().max(40),
  installation: z.string().min(1, "Please choose an installation option"),
  timeline: z.string().min(1, "Please choose your timeline"),
  details: z.string().trim().max(120, "Please keep project details under 120 characters"),
});

type QuoteFormValues = z.infer<typeof quoteFormSchema>;

const fieldClass =
  "h-12 rounded-none border-border bg-white px-4 text-sm shadow-none focus-visible:border-foreground focus-visible:ring-0";

function GetQuotePage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const form = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      postalCode: "",
      flooringType: "",
      projectSize: "",
      installation: "",
      timeline: "",
      details: "",
    },
  });

  const onSubmit = async (values: QuoteFormValues) => {
    setSubmitError("");
    const quoteSummary = [
      "QUOTE REQUEST",
      `Flooring: ${values.flooringType}`,
      `Area: ${values.projectSize || "Not provided"}`,
      `Installation: ${values.installation}`,
      `Timeline: ${values.timeline}`,
      `Postal code: ${values.postalCode}`,
      values.details ? `Details: ${values.details}` : "",
    ]
      .filter(Boolean)
      .join(" | ")
      .slice(0, 300);

    try {
      await createCallbackRequest({
        data: {
          firstName: values.firstName,
          lastName: values.lastName,
          phone: values.phone,
          email: values.email,
          newsletterOptIn: false,
          productSlug: "quote-request",
          productName: quoteSummary,
        },
      });
      setSubmitted(true);
      form.reset();
    } catch {
      setSubmitError(
        "Sorry, we couldn't send your quote request. Please call us on (289) 242-0798.",
      );
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Get a Quote</span>
        </div>
      </div>

      <section className="bg-white">
        <div className="mx-auto max-w-4xl px-4 py-12 md:py-16">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-brand">
            Versatile Flooring · Oakville &amp; Burlington
          </p>
          <h1 className="mt-3 text-center font-serif text-4xl font-semibold md:text-5xl">
            Get Your Free Flooring Quote
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center leading-relaxed text-muted-foreground">
            Tell us a little about your project. Our flooring team will review your details and
            contact you with the next steps.
          </p>

          <div className="mx-auto mt-10 max-w-3xl">
            {submitted ? (
              <div className="border border-brand/30 bg-cream px-6 py-10 text-center">
                <h2 className="font-serif text-2xl font-semibold">Thanks — your quote request is in!</h2>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
                  We've received your project details. A Versatile Flooring specialist will contact
                  you as soon as possible.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-semibold text-brand hover:underline"
                >
                  Send another quote request
                </button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div>
                    <h2 className="mb-4 font-serif text-xl font-semibold">Your contact details</h2>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField control={form.control} name="firstName" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">First name *</FormLabel>
                          <FormControl><Input {...field} autoComplete="given-name" className={fieldClass} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="lastName" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">Last name *</FormLabel>
                          <FormControl><Input {...field} autoComplete="family-name" className={fieldClass} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">Phone number *</FormLabel>
                          <FormControl><Input {...field} type="tel" inputMode="tel" autoComplete="tel" placeholder="(289) 242-0798" className={fieldClass} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="email" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">Email address *</FormLabel>
                          <FormControl><Input {...field} type="email" autoComplete="email" placeholder="you@example.com" className={fieldClass} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="postalCode" render={({ field }) => (
                        <FormItem className="sm:col-span-2">
                          <FormLabel className="text-sm font-semibold">Project postal code *</FormLabel>
                          <FormControl><Input {...field} autoComplete="postal-code" placeholder="e.g. L6H  ..." className={fieldClass} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </div>

                  <div className="border-t border-border pt-6">
                    <h2 className="mb-4 font-serif text-xl font-semibold">About your flooring project</h2>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <FormField control={form.control} name="flooringType" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">Flooring type *</FormLabel>
                          <FormControl>
                            <select {...field} className={fieldClass + " w-full"}>
                              <option value="">Select flooring</option>
                              <option value="Vinyl flooring">Vinyl flooring</option>
                              <option value="Laminate flooring">Laminate flooring</option>
                              <option value="Engineered hardwood">Engineered hardwood</option>
                              <option value="Solid hardwood">Solid hardwood</option>
                              <option value="Not sure — need advice">Not sure — need advice</option>
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="projectSize" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">Approximate area (sq. ft.)</FormLabel>
                          <FormControl><Input {...field} placeholder="e.g. 850 sq. ft." className={fieldClass} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="installation" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">Do you need installation? *</FormLabel>
                          <FormControl>
                            <select {...field} className={fieldClass + " w-full"}>
                              <option value="">Select an option</option>
                              <option value="Supply and installation">Supply and installation</option>
                              <option value="Flooring materials only">Flooring materials only</option>
                              <option value="Installation only">Installation only</option>
                              <option value="Not sure">Not sure</option>
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="timeline" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">When are you planning to start? *</FormLabel>
                          <FormControl>
                            <select {...field} className={fieldClass + " w-full"}>
                              <option value="">Select a timeline</option>
                              <option value="As soon as possible">As soon as possible</option>
                              <option value="Within 1 month">Within 1 month</option>
                              <option value="Within 1–3 months">Within 1–3 months</option>
                              <option value="Just researching">Just researching</option>
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="details" render={({ field }) => (
                        <FormItem className="sm:col-span-2">
                          <FormLabel className="text-sm font-semibold">Anything else we should know? (optional)</FormLabel>
                          <FormControl>
                            <Textarea {...field} rows={4} placeholder="Rooms, stairs, removal of existing flooring, product you're interested in..." className="rounded-none border-border bg-white px-4 py-3 text-sm shadow-none focus-visible:border-foreground focus-visible:ring-0" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                  </div>

                  {submitError && <p className="text-sm font-medium text-destructive" role="alert">{submitError}</p>}
                  <div className="pt-2 text-center">
                    <button
                      type="submit"
                      disabled={form.formState.isSubmitting}
                      className="w-full max-w-sm bg-[#c8a461] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#b89552] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {form.formState.isSubmitting ? "Sending request..." : "Request My Free Quote"}
                    </button>
                    <p className="mt-4 text-xs text-muted-foreground">
                      Prefer to talk? <a href="tel:+12892420798" className="font-semibold text-brand hover:underline">(289) 242-0798</a>
                    </p>
                  </div>
                </form>
              </Form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

export default GetQuotePage;
