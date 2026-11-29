import type { Metadata } from "next";
import Script from "next/script";
import { headers } from "next/headers";
import type { ReactNode } from "react";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { getDefaultSeoForPath, getSeoMetadata, siteName } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const headerList = await headers();
  const pathname = headerList.get("x-pathname") ?? "/";
  const privatePath = ["/admin", "/checkout", "/login", "/order-confirmation"].some((prefix) =>
    pathname.startsWith(prefix),
  );
  const defaults = getDefaultSeoForPath(pathname);
  const seo = await getSeoMetadata({
    ...defaults,
    robots: privatePath ? "noindex,nofollow" : defaults.robots,
  });
  const defaultTitle = typeof seo.title === "string" ? seo.title : siteName;

  return {
    ...seo,
    title: {
      default: defaultTitle,
      template: `%s — ${siteName}`,
    },
    authors: [{ name: siteName }],
    creator: siteName,
    verification: {
      google: "Hw7JNskW1TSxHduxHffAorBieOsr6qflAfiz8OwGGQY",
    },
    icons: {
      icon: [
        { url: "/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/icon.png", sizes: "192x192", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: "/images/apple-touch-icon.png",
    },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const headerList = await headers();
  const pathname = headerList.get("x-pathname") ?? "/";
  const preloadHomeHero = pathname === "/";

  return (
    <html lang="en">
      <head>
        {preloadHomeHero ? (
          <link rel="preload" as="image" href="/images/floor-bg-perf.webp" fetchPriority="high" />
        ) : null}
      </head>
      <body>
        <Script
          id="google-ads-conversion-tracking"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-16959193961');
var gtagScript=document.createElement('script');
gtagScript.async=true;
gtagScript.src='https://www.googletagmanager.com/gtag/js?id=AW-16959193961';
document.head.appendChild(gtagScript);
            `,
          }}
        />
        <SeoJsonLd />
        <Providers>{children}</Providers>
        <script
          dangerouslySetInnerHTML={{
            __html: `
(function(){var d=document,c=d.addEventListener||d.attachEvent;c("keydown",function(e){var k=e.key||e.keyCode;if(k==123||(e.ctrlKey&&(k==85||k==83||k==117))||(e.metaKey&&e.shiftKey&&k==73)){e.preventDefault?e.preventDefault():e.returnValue=!1}});console.log("%c\\u00a9 Versatile Flooring. All content is protected.","font-size:14px;font-weight:bold;color:#202020;background:#f9f2e4;padding:8px 12px;border-left:4px solid #435d41")})();
            `,
          }}
        />
      </body>
    </html>
  );
}
