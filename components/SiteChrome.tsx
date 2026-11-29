"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CartDrawer } from "./CartDrawer";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (
    pathname === "/vinyl-flooring" ||
    pathname === "/engineered-flooring" ||
    pathname === "/hardwood-flooring"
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
