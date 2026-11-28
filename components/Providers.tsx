"use client";

import type { ReactNode } from "react";
import { CartProvider } from "./CartProvider";
import { SiteChrome } from "./SiteChrome";
import { Toaster } from "./ui/sonner";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <SiteChrome>{children}</SiteChrome>
      <Toaster />
    </CartProvider>
  );
}
