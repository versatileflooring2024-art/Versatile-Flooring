"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  // Standalone landing pages: no announcement bar, main navigation,
  // footer, or cart drawer. Keep the shared site chrome on all other routes.
  if (
    pathname === "/vinyl-flooring" ||
    pathname === "/engineered-flooring" ||
    pathname === "/vinyl-flooring-oakville" ||
    pathname === "/offers/vinyl-flooring-oakville"
  ) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      {children}
      <Footer />
      <CartDrawer />
    </>
  );
}
