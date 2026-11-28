"use client";

import Link from "next/link";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { createCallbackRequest } from "@/lib/api/callbacks.functions";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const callbackFormSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name"),
  lastName: z.string().trim().min(1, "Please enter your last name"),
  phone: z.string().trim().min(7, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email address"),
  newsletterOptIn: z.boolean(),
});

type CallbackFormValues = z.infer<typeof callbackFormSchema>;

function RequestCallbackPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const form = useForm<CallbackFormValues>({
    resolver: zodResolver(callbackFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      newsletterOptIn: false,
    },
  });

  const onSubmit = async (values: CallbackFormValues) => {
    setSubmitError("");
    try {
      await createCallbackRequest({ data: values });
      setSubmitted(true);
      form.reset();
    } catch {
      setSubmitError("Sorry, we couldn't send your request. Please call us on (289) 242-0798.");
    }
  };

  return (
    <div className="bg-background text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Request A Callback From An Expert</span>
        </div>
      </div>

      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-14 md:py-20">
          <h1 className="text-center font-serif text-4xl font-semibold md:text-5xl">
            Request a Callback
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-center leading-relaxed text-muted-foreground">
            Have some questions about a particular product or can't decide which will fit best in
            your home? Our friendly team of product specialists are here to help. Just fill out the
            form below and we will be in touch as soon as possible.
          </p>

          <div className="mt-10">
            {submitted ? (
              <div className="border border-brand/30 bg-cream px-6 py-10 text-center">
                <h2 className="font-serif text-2xl font-semibold">Thanks — we'll be in touch</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Your callback request has been received. One of our flooring specialists will call
                  you back as soon as possible.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm font-semibold text-brand hover:underline"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">First name *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              autoComplete="given-name"
                              className="h-12 rounded-none border-border bg-white px-4 text-sm shadow-none focus-visible:border-foreground focus-visible:ring-0"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-sm font-semibold">Last name *</FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              autoComplete="family-name"
                              className="h-12 rounded-none border-border bg-white px-4 text-sm shadow-none focus-visible:border-foreground focus-visible:ring-0"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold">Phone number *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder="e.g. 07700 900123"
                            className="h-12 rounded-none border-border bg-white px-4 text-sm shadow-none focus-visible:border-foreground focus-visible:ring-0"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm font-semibold">Email *</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            type="email"
                            autoComplete="email"
                            placeholder="your@email.com"
                            className="h-12 rounded-none border-border bg-white px-4 text-sm shadow-none focus-visible:border-foreground focus-visible:ring-0"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="newsletterOptIn"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start gap-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                            className="mt-0.5"
                          />
                        </FormControl>
                        <FormLabel className="text-xs font-normal leading-relaxed text-muted-foreground">
                          I would like to sign up to the Versatile Flooring mailing list to hear
                          about the latest offers. You can opt out at any time.
                        </FormLabel>
                      </FormItem>
                    )}
                  />

                  {submitError && (
                    <p className="text-sm font-medium text-destructive" role="alert">
                      {submitError}
                    </p>
                  )}

                  <div className="pt-2 text-center">
                    <button
                      type="submit"
                      disabled={form.formState.isSubmitting}
                      className="w-full max-w-[240px] bg-[#c8a461] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#b89552] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {form.formState.isSubmitting ? "Sending..." : "Request Call Back"}
                    </button>
                  </div>
                </form>
              </Form>
            )}
          </div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Prefer to call?{" "}
            <a href="tel:+12892420798" className="font-semibold text-brand hover:underline">
              (289) 242-0798
            </a>{" "}
            &middot; Mon&ndash;Fri: 8am&ndash;7pm &middot; Sat: 9am&ndash;5pm
          </p>
        </div>
      </section>
    </div>
  );
}

export default RequestCallbackPage;
