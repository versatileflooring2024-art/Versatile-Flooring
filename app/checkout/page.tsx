"use client";

import Link from "next/link";
import { useCart } from "@/components/CartProvider";

export default function CheckoutPage() {
  const { items, total } = useCart();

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
                    £{(item.price * item.quantity).toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
            <span className="text-sm font-semibold text-foreground">Estimated total</span>
            <span className="text-lg font-semibold text-foreground">£{total.toFixed(2)}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/contact-us"
            className="rounded bg-foreground px-6 py-3 text-sm font-semibold text-white hover:bg-foreground/90"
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
      </div>
    </main>
  );
}
