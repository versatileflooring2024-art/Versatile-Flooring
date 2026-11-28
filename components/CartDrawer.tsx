"use client";

import Link from "next/link";
import { ShoppingBag, X, Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "./CartProvider";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { items, count, total, removeItem, updateQty, open, setOpen } = useCart();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}
      <div
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-background shadow-2xl transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="size-5" />
            <span className="font-serif text-lg font-semibold">Your Basket</span>
            <span className="text-sm text-muted-foreground">({count} items)</span>
          </div>
          <button onClick={() => setOpen(false)} className="p-1 hover:text-brand">
            <X className="size-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <ShoppingBag className="size-12 text-muted-foreground/40" />
            <p className="text-muted-foreground">Your basket is empty</p>
            <button
              onClick={() => setOpen(false)}
              className="bg-foreground px-6 py-2 text-sm font-semibold uppercase tracking-wider text-background hover:bg-brand"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="space-y-4">
                {items.map((item) => (
                  <li key={`${item.slug}-${item.variantLabel ?? ""}`} className="flex gap-4 border-b border-border pb-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-20 object-cover bg-cream"
                    />
                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={() => setOpen(false)}
                          className="text-sm font-semibold leading-tight hover:text-brand line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        {item.variantLabel && (
                          <p className="text-xs text-muted-foreground">{item.variantLabel}</p>
                        )}
                        <p className="mt-1 text-sm font-semibold">
                          Price on request
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-border">
                          <button
                            onClick={() => {
                              if (item.quantity <= 1) {
                                removeItem(item.slug, item.variantLabel);
                              } else {
                                updateQty(item.slug, item.quantity - 1, item.variantLabel);
                              }
                            }}
                            className="px-2 py-1 text-xs hover:bg-cream"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQty(item.slug, item.quantity + 1, item.variantLabel)}
                            className="px-2 py-1 text-xs hover:bg-cream"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.slug, item.variantLabel)}
                          className="p-1 text-muted-foreground hover:text-red-500"
                        >
                          <Trash2 className="size-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border px-6 py-4">
              <div className="flex items-center justify-between text-lg font-semibold">
                <span>Total</span>
                <span>On request</span>
              </div>
              <Link
                href="/request-call-back"
                onClick={() => setOpen(false)}
                className="mt-4 flex w-full items-center justify-center bg-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand"
              >
                Request a Quote
              </Link>
              <button
                onClick={() => setOpen(false)}
                className="mt-2 w-full py-2 text-sm text-muted-foreground hover:text-foreground"
              >
                Continue shopping
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
