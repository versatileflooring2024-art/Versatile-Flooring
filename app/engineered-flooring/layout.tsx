import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./swiper.css";
import "./reference.css";
import "./source-globals.css";

const canonical = "https://versatileflooring.ca/engineered-flooring";

export const metadata: Metadata = {
  title: { absolute: "Engineered Flooring | Versatile Flooring" },
  description:
    "Explore engineered wood flooring at Versatile Flooring in Oakville. Premium engineered hardwood, free samples, and expert installation.",
  alternates: { canonical },
  openGraph: {
    title: "Engineered Flooring | Versatile Flooring",
    description:
      "Engineered wood flooring, durable hardwood finishes, and expert installation in Oakville.",
    url: canonical,
  },
  twitter: {
    card: "summary",
    title: "Engineered Flooring | Versatile Flooring",
    description:
      "Engineered wood flooring, durable hardwood finishes, and expert installation in Oakville.",
  },
};

export default function EngineeredFlooringLayout({ children }: { children: ReactNode }) {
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
