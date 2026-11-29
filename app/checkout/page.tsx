"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { submitOrderRequest } from "@/lib/api/orders.functions";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [orderNumber, setOrderNumber] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (items.length === 0) {
      setError("Your list is empty. Browse the catalogue and add the products you need.");
      return;
    }

    const data = new FormData(event.currentTarget);
    setSubmitting(true);
    setError("");
    try {
      const result = await submitOrderRequest({
        data: {
          customerName: String(data.get("name") ?? ""),
          customerEmail: String(data.get("email") ?? ""),
          customerPhone: String(data.get("phone") ?? ""),
          shippingAddress: String(data.get("address") ?? ""),
          shippingCity: String(data.get("city") ?? ""),
          shippingPostcode: String(data.get("postcode") ?? ""),
          shippingCountry: "Canada",
          items: JSON.stringify(
            items.map((item) => ({
              slug: item.slug,
              name: item.name,
              variantLabel: item.variantLabel ?? null,
              quantity: item.quantity,
              price: item.price,
            })),
          ),
          subtotal: total,
          shippingCost: 0,
          total,
        },
      });
      setOrderNumber(result.orderNumber ?? "");
      clear();
    } catch {
      setError("Sorry, we couldn't send your request. Please call us on (289) 242-0798.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <h1 className="font-serif text-3xl font-normal text-foreground sm:text-4xl">
          Request Your Flooring
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          We do not take online payments. Send us your list and our team will confirm availability,
          pricing, and delivery.
        </p>

        {orderNumber ? (
          <div className="mt-8 rounded-lg border border-border bg-white p-6 shadow-sm">
            <h2 className="font-serif text-2xl font-semibold">Request received</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Your request number is <strong>{orderNumber}</strong>. Our team will contact you shortly
              to confirm availability, pricing, and delivery.
            </p>
            <Link
              href="/vinyl"
              className="mt-6 inline-block rounded bg-foreground px-6 py-3 text-sm font-semibold text-white hover:bg-foreground/90"
            >
              Continue Browsing
            </Link>
          </div>
        ) : (
          <>
            <div className="mt-8 rounded-lg border border-border bg-white p-6 shadow-sm">
              {items.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  Your list is empty. Browse the catalogue and add the products you need.
                </p>
              ) : (
                <ul className="divide-y divide-border">
                  {items.map((item) => (
                    <li
                      key={`${item.slug}-${item.variantLabel ?? ""}`}
                      className="flex justify-between gap-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="break-words text-sm font-medium text-foreground">{item.name}</p>
                        {item.variantLabel && (
                          <p className="text-xs text-muted-foreground">{item.variantLabel}</p>
                        )}
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="whitespace-nowrap text-sm font-semibold text-foreground">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                <span className="text-sm font-semibold text-foreground">Estimated total</span>
                <span className="text-lg font-semibold text-foreground">${total.toFixed(2)}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-lg border border-border bg-white p-6 shadow-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  <span className="mb-1 block">Your name</span>
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    className="w-full rounded border border-border px-4 py-3 text-sm outline-none focus:border-foreground"
                  />
                </label>
                <label className="block text-sm font-medium">
                  <span className="mb-1 block">Email address</span>
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    className="w-full rounded border border-border px-4 py-3 text-sm outline-none focus:border-foreground"
                  />
                </label>
              </div>
              <label className="block text-sm font-medium">
                <span className="mb-1 block">Phone number</span>
                <input
                  required
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  className="w-full rounded border border-border px-4 py-3 text-sm outline-none focus:border-foreground"
                />
              </label>
              <label className="block text-sm font-medium">
                <span className="mb-1 block">Delivery address</span>
                <input
                  required
                  name="address"
                  autoComplete="street-address"
                  className="w-full rounded border border-border px-4 py-3 text-sm outline-none focus:border-foreground"
                />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium">
                  <span className="mb-1 block">City</span>
                  <input
                    required
                    name="city"
                    autoComplete="address-level2"
                    className="w-full rounded border border-border px-4 py-3 text-sm outline-none focus:border-foreground"
                  />
                </label>
                <label className="block text-sm font-medium">
                  <span className="mb-1 block">Postal code</span>
                  <input
                    required
                    name="postcode"
                    autoComplete="postal-code"
                    className="w-full rounded border border-border px-4 py-3 text-sm outline-none focus:border-foreground"
                  />
                </label>
              </div>
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={submitting || items.length === 0}
                className="w-full rounded bg-foreground px-6 py-3 text-sm font-semibold text-white hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? "Sending..." : "Send Request"}
              </button>
            </form>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact-us"
                className="rounded border border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-foreground"
              >
                Contact Us
              </Link>
              <Link
                href="/vinyl"
                className="rounded border border-border px-6 py-3 text-sm font-semibold text-foreground hover:border-foreground"
              >
                Continue Browsing
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
