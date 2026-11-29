import type { Metadata } from "next";
import type { ReactNode } from "react";
import "../engineered-flooring/swiper.css";
import "../engineered-flooring/reference.css";
import "../engineered-flooring/source-globals.css";

const canonical = "https://versatileflooring.ca/hardwood-flooring";

export const metadata: Metadata = {
  title: { absolute: "Hardwood Flooring | Versatile Flooring" },
  description:
    "Explore hardwood flooring at Versatile Flooring in Oakville. Premium hardwood, free samples, and expert installation.",
  alternates: { canonical },
  openGraph: {
    title: "Hardwood Flooring | Versatile Flooring",
    description: "Hardwood flooring, durable wood finishes, and expert installation in Oakville.",
    url: canonical,
  },
  twitter: {
    card: "summary",
    title: "Hardwood Flooring | Versatile Flooring",
    description: "Hardwood flooring, durable wood finishes, and expert installation in Oakville.",
  },
};

export default function HardwoodFlooringLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Vollkorn:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800&display=swap"
        rel="stylesheet"
      />
      {children}
    </>
  );
}
