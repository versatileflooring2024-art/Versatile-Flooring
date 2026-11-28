import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./swiper.css";
import "./reference.css";
import "./source-globals.css";

const canonical = "https://versatileflooring.ca/vinyl-flooring";

export const metadata: Metadata = {
  title: { absolute: "Vinyl Flooring | Versatile Flooring" },
  description:
    "Explore luxury vinyl flooring at Versatile Flooring in Oakville. Over 350 vinyl products, waterproof options, free samples, and expert installation.",
  alternates: { canonical },
  openGraph: {
    title: "Vinyl Flooring | Versatile Flooring",
    description:
      "Luxury vinyl flooring, waterproof vinyl plank, and expert installation in Oakville.",
    url: canonical,
  },
  twitter: {
    card: "summary",
    title: "Vinyl Flooring | Versatile Flooring",
    description:
      "Luxury vinyl flooring, waterproof vinyl plank, and expert installation in Oakville.",
  },
};

export default function VinylFlooringLayout({ children }: { children: ReactNode }) {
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
