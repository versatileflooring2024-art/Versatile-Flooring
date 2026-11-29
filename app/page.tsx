"use client";

import { useEffect, useState } from "react";
import { HomeFlooringGuide } from "@/components/HomeFlooringGuide";
import { BlackFridayBadge } from "@/components/BlackFridayBadge";
import { createEnquiry } from "@/lib/api/enquiries.functions";

const categories = [
  {
    name: "Engineered Wood",
    count: "120+ floors",
    img: "/images/cat-engineered.webp",
    tag: "Most popular",
  },
  {
    name: "Luxury Vinyl (LVT)",
    count: "84 floors",
    img: "/images/cat-vinyl.webp",
    tag: "Waterproof",
  },
  { name: "Laminate", count: "62 floors", img: "/images/cat-laminate.webp", tag: "Popular choice" },
];

const polaroids = [
  {
    img: "/images/lifestyle-1-sm.webp",
    handle: "@thelofthovee",
    rotate: "-6deg",
    offset: "translate-y-2",
  },
  {
    img: "/images/lifestyle-2-sm.webp",
    handle: "@lucyschapters",
    rotate: "3deg",
    offset: "-translate-y-2",
  },
  {
    img: "/images/lifestyle-3-sm.webp",
    handle: "@plum_stone_renovation",
    rotate: "-2deg",
    offset: "translate-y-4",
    smallText: true,
  },
];

const googleReviewsUrl =
  "https://www.google.com/search?gs_ssp=eJwFwUsKgCAUAEDaBp2gjZvWPn9ZHqFbqPlEkgQN8fjNzAuNlLEhTrm32mEyG4zj4E7doLyygHBqA8MzicC1BHQCpcJr7aE2-6UcCOZSanojKfbpKefwA9fJGbk&q=versatile+flooring+oakville&rlz=1C1CHBF_enIN961IN961&oq=versatile+flooring&gs_lcrp=EgZjaHJvbWUqDQgBEC4YrwEYxwEYgAQyBggAEEUYOTINCAEQLhivARjHARiABDIHCAIQABiABDIHCAMQABiABDIHCAQQABiABDIGCAUQRRg9MgYIBhBFGD0yBggHEEUYPdIBCDg2NjFqMGo5qAIGsAIB&sourceid=chrome&source=chrome.ob&ie=UTF-8#mpd=~12875597850927663984/customers/reviews";

function Index() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero */}
      <section
        className="relative overflow-hidden border-b border-border"
        style={{
          backgroundImage: `url("/images/floor-bg-perf.webp")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cream/40 via-cream/10 to-cream/60" />
        <div className="relative mx-auto grid max-w-7xl gap-6 px-4 py-6 lg:grid-cols-2 lg:py-10">
          {/* Polaroids */}
          <div className="relative flex items-center justify-center gap-2 sm:gap-4">
            {polaroids.map((p, i) => (
              <div
                key={i}
                className={`group relative w-[calc((100%_-_1rem)/3)] shrink-0 bg-white p-2 pb-12 shadow-2xl transition-transform hover:!rotate-0 hover:scale-105 sm:w-44 sm:p-3 sm:pb-14 md:w-52 lg:w-[calc((100%_-_2rem)/3)] ${p.offset}`}
                style={{ transform: `rotate(${p.rotate})` }}
              >
                <img
                  src={p.img}
                  alt={p.handle}
                  className="aspect-[3/4] w-full object-cover"
                  loading="eager"
                  width={768}
                  height={1024}
                />
                <span
                  className={`absolute bottom-2 left-0 right-0 px-1 text-center font-script text-foreground/70 sm:bottom-3 sm:px-0 ${p.smallText ? "text-[10px] sm:text-base" : "text-xs sm:text-lg"}`}
                >
                  {p.handle}
                </span>
              </div>
            ))}
          </div>

          {/* Sale block */}
          <div className="relative flex flex-col items-center justify-center text-center">
            <div className="font-serif text-4xl font-bold tracking-[0.2em] text-foreground/80">
              END OF SEASON
            </div>
            <div className="font-serif text-5xl font-semibold leading-none tracking-tight text-foreground">
              SALE
            </div>
            <div className="mt-2 w-full max-w-52 bg-sale px-3 py-2 text-background shadow-lg">
              <div className="font-serif text-sm font-semibold">SAVE UP TO 70%</div>
              <div className="text-[10px] uppercase tracking-[0.3em] opacity-90">
                on selected lines
              </div>
            </div>
            <div className="mt-6 text-xs uppercase tracking-[0.3em] text-foreground/70">
              Hurry! Offer ends:
            </div>
            <Countdown />
            <button className="mt-6 bg-foreground px-10 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand">
              Shop now
            </button>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-border bg-white py-6 md:py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-6 flex justify-center md:mb-8">
            <img
              src="/images/cc.webp"
              alt="Affordable Floors, Luxury Experience"
              className="h-auto w-full max-w-[900px]"
            />
          </div>
          <div className="flex flex-wrap items-start justify-center gap-x-10 gap-y-8 md:gap-x-16">
            {[
              {
                img: "/images/icon-free-samples.webp",
                text: "Free XL Samples Next Day",
                href: "/order-free-samples",
              },
              {
                img: "/images/icon-floors.webp",
                text: "250+ Floors to Choose From",
                href: "/sale",
              },
              {
                img: "/images/icon-price-match.webp",
                text: "Unbeatable Price Match Promise",
                href: "/price-match-promise",
              },
              {
                img: "/images/icon-homes.webp",
                text: "187,000+ Happy Homes",
                href: "/customer-gallery",
              },
            ].map((item) => (
              <a
                key={item.text}
                href={item.href}
                className="flex w-[180px] flex-col items-center gap-3 text-center"
              >
                <div className="flex h-[80px] items-center justify-center">
                  <img
                    src={item.img}
                    alt={item.text}
                    className="max-h-full max-w-full"
                    loading="lazy"
                  />
                </div>
                <h4 className="font-sans text-base font-semibold leading-tight text-foreground">
                  {item.text}
                </h4>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Sale Banner */}
      <section className="border-b border-border bg-white py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-stretch">
            {/* Sale Card */}
            <div className="flex w-full flex-col items-center border border-[#C8A461] bg-black px-8 py-8 text-center lg:w-auto lg:min-w-[320px]">
              <div className="mb-4">
                <img
                  src="/images/roundel_BF_specials_26_1.png"
                  alt="Black Friday Sale"
                  width="120"
                  height="120"
                  className="mx-auto h-auto max-w-[120px]"
                />
              </div>
              <div className="mb-4">
                <div className="font-serif text-2xl font-bold tracking-wider text-white">
                  BLACK FRIDAY SALE
                </div>
                <p className="mt-1 text-sm uppercase tracking-[0.2em] text-[#C8A461]">
                  SAVE UP TO 70% ON SELECTED LINES
                </p>
              </div>
              <div className="mb-6 text-xs uppercase tracking-[0.15em] text-white/70">
                Black Friday Event
              </div>
              <a
                href="/sale"
                className="mt-auto inline-block bg-[#C8A461] px-10 py-3 text-sm font-semibold uppercase tracking-wider text-black transition-colors hover:bg-white"
              >
                Shop now
              </a>
            </div>

            {/* Promo Items */}
            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="group relative overflow-hidden border border-border bg-cream">
                <a href="/engineered-wood" className="block">
                  <img
                    src="/images/hp_june_26_roselea_cottage_2_png.webp"
                    alt="See it in your home"
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </a>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <a
                    href="/engineered-wood"
                    className="text-sm font-semibold text-white hover:text-brand"
                  >
                    @roselea.cottage_
                  </a>
                </div>
              </div>

              <div className="group relative overflow-hidden border border-border bg-cream">
                <a href="/laminate" className="block">
                  <img
                    src="/images/hp_june_26_nesting_in_grey_png.webp"
                    alt="See it in your home"
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </a>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <a href="/laminate" className="text-sm font-semibold text-white hover:text-brand">
                    @nesting_in_grey
                  </a>
                </div>
              </div>

              <div className="group relative overflow-hidden border border-border bg-cream">
                <a href="/vinyl" className="block">
                  <img
                    src="/images/hp_june_26_thelondonhomefix_png.webp"
                    alt="See it in your home"
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </a>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                  <a href="/vinyl" className="text-sm font-semibold text-white hover:text-brand">
                    @meetxmillie
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured categories */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
          <div className="mb-10 text-center">
            <div className="font-serif text-4xl text-brand sm:text-5xl">
              Find your Versatile Flooring
            </div>
            <h2 className="mt-2 font-serif text-2xl font-semibold sm:text-3xl">
              Your dream floor starts here. Take a look through our flooring types below.
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="img-container">
              <a href="#">
                <img src="/images/sample_img_png.webp" alt="" loading="lazy" className="w-full" />
              </a>
            </div>
            <div className="img-container">
              <a href="/engineered-wood" className="group block">
                <div className="relative">
                  <img
                    src="/images/engineered_flooring_img_png.webp"
                    alt=""
                    loading="lazy"
                    className="w-full"
                  />
                  <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <span className="font-serif text-2xl font-semibold text-white drop-shadow">
                      Engineered Wood
                    </span>
                    <span className="rounded-full bg-black/60 px-3 py-1 text-base font-semibold text-white">
                      Price on request
                    </span>
                  </span>
                </div>
              </a>
            </div>
            <div className="img-container">
              <a href="/solid-wood" className="group block">
                <div className="relative">
                  <img
                    src="/images/solid_wood_img_png.webp"
                    alt=""
                    loading="lazy"
                    className="w-full"
                  />
                  <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <span className="font-serif text-2xl font-semibold text-white drop-shadow">
                      Solid Wood
                    </span>
                    <span className="rounded-full bg-black/60 px-3 py-1 text-base font-semibold text-white">
                      Price on request
                    </span>
                  </span>
                </div>
              </a>
            </div>
            <div className="img-container">
              <a href="/vinyl" className="group block">
                <div className="relative">
                  <img src="/images/lvt_img_png.webp" alt="" loading="lazy" className="w-full" />
                  <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <span className="font-serif text-2xl font-semibold text-white drop-shadow">
                      Vinyl (LVT)
                    </span>
                    <span className="rounded-full bg-black/60 px-3 py-1 text-base font-semibold text-white">
                      Price on request
                    </span>
                  </span>
                </div>
              </a>
            </div>
            <div className="img-container">
              <a href="/laminate" className="group block">
                <div className="relative">
                  <img
                    src="/images/laminate_img_png.webp"
                    alt=""
                    loading="lazy"
                    className="w-full"
                  />
                  <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <span className="font-serif text-2xl font-semibold text-white drop-shadow">
                      Laminate
                    </span>
                    <span className="rounded-full bg-black/60 px-3 py-1 text-base font-semibold text-white">
                      Price on request
                    </span>
                  </span>
                </div>
              </a>
            </div>
            <div className="img-container">
              <a href="/vinyl" className="group block">
                <div className="relative">
                  <div className="overflow-hidden aspect-[16/10]">
                    <img
                      src="/images/lucid-herringbone-essence.webp"
                      alt="Herringbone Vinyl Flooring"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1">
                    <span className="font-serif text-2xl font-semibold text-white drop-shadow">
                      Herringbone
                    </span>
                    <span className="rounded-full bg-black/60 px-3 py-1 text-base font-semibold text-white">
                      Vinyl &amp; Engineered
                    </span>
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Engineered Wood products */}
      <section className="block_products border-b border-border bg-background py-12">
        <div className="px-4 md:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <div className="flex flex-col justify-center border border-border bg-brand p-6 text-brand-foreground">
              <h2 className="font-serif text-2xl font-semibold">Engineered Wood:</h2>
              <p className="mt-1 text-sm opacity-80">Price on request</p>
              <a
                href="/engineered-wood"
                className="mt-4 inline-block self-start border border-brand-foreground/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-brand-foreground hover:text-brand"
              >
                Shop Deals Now &gt;
              </a>
            </div>
            {[
              {
                name: "Belize Engineered Oak",
                href: "/product/versatile-belize",
                img: "/images/belize.webp",
                priceLabel: "Price on request",
                width: "190mm",
                thickness: "15mm",
                length: "Random lengths",
              },
              {
                name: "Arizona Engineered Oak",
                href: "/product/versatile-arizona",
                img: "/images/arizona.webp",
                priceLabel: "Price on request",
                width: "190mm",
                thickness: "15mm",
                length: "Random lengths",
              },
              {
                name: "Oak Natural+ Engineered Oak",
                href: "/product/versatile-oak-natural-plus",
                img: "/images/oak-natural.webp",
                priceLabel: "Price on request",
                width: "190mm",
                thickness: "15mm",
                length: "Random lengths",
              },
              {
                name: "Black Walnut Natural",
                href: "/product/versatile-black-walnut",
                img: "/images/black-walnut-natural.webp",
                priceLabel: "Price on request",
                width: "190mm",
                thickness: "15mm",
                length: "Random lengths",
              },
            ].map((p) => (
              <div
                key={p.name}
                className="group border border-border bg-cream p-4 transition-shadow hover:shadow-lg"
              >
                <a href={p.href} className="block">
                  <div className="relative aspect-[600/390] overflow-hidden bg-white">
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <BlackFridayBadge seed={p.name} />
                  </div>
                </a>
                <div className="mt-2 flex gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.width}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.thickness}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.length}
                  </span>
                </div>
                <a
                  href={p.href}
                  className="mt-2 block font-serif text-base font-semibold leading-tight tracking-[0.02em] hover:text-brand"
                >
                  {p.name}
                </a>
                <div className="mt-2">
                  <span className="text-base font-medium text-muted-foreground">
                    {p.priceLabel}
                  </span>
                </div>
                <a
                  href={p.href}
                  className="mt-3 block w-full border border-brand bg-brand px-5 py-3 text-center text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-foreground hover:border-foreground"
                >
                  Shop now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vinyl Flooring products */}
      <section className="block_products border-b border-border bg-background py-12">
        <div className="px-4 md:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            <div className="flex flex-col justify-center border border-border bg-brand p-6 text-brand-foreground">
              <h2 className="font-serif text-2xl font-semibold">Vinyl Flooring:</h2>
              <p className="mt-1 text-sm opacity-80">Price on request</p>
              <a
                href="/vinyl"
                className="mt-4 inline-block self-start border border-brand-foreground/40 px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-brand-foreground hover:text-brand"
              >
                Shop Deals Now &gt;
              </a>
            </div>
            {[
              {
                name: "French Grey Luxury Vinyl",
                href: "/product/versatile-french-grey",
                img: "/images/french-grey.webp",
                priceLabel: "Price on request",
                width: "180mm",
                thickness: "5.5mm",
                length: "Random lengths",
              },
              {
                name: "Golden Hour Luxury Vinyl",
                href: "/product/versatile-golden-hour",
                img: "/images/golden-hour.webp",
                priceLabel: "Price on request",
                width: "180mm",
                thickness: "5.5mm",
                length: "Random lengths",
              },
              {
                name: "601 Vinyl Flooring",
                href: "/product/versatile-601-vinyl",
                img: "/images/601-vinyl.webp",
                priceLabel: "Price on request",
                width: "180mm",
                thickness: "4.5mm",
                length: "Random lengths",
              },
              {
                name: "Vintage Cream Luxury Vinyl",
                href: "/product/versatile-vintage-cream",
                img: "/images/vintage-cream.webp",
                priceLabel: "Price on request",
                width: "180mm",
                thickness: "5.5mm",
                length: "Random lengths",
              },
            ].map((p) => (
              <div
                key={p.name}
                className="group border border-border bg-cream p-4 transition-shadow hover:shadow-lg"
              >
                <a href={p.href} className="block">
                  <div className="relative aspect-[600/390] overflow-hidden bg-white">
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <BlackFridayBadge seed={p.name} />
                  </div>
                </a>
                <div className="mt-3 flex gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.width}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.thickness}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="inline-block size-3 rounded-full border border-border" />
                    {p.length}
                  </span>
                </div>
                <a
                  href={p.href}
                  className="mt-2 block font-serif text-base font-semibold leading-tight tracking-[0.02em] hover:text-brand"
                >
                  {p.name}
                </a>
                <div className="mt-2">
                  <span className="text-base font-medium text-muted-foreground">
                    {p.priceLabel}
                  </span>
                </div>
                <a
                  href={p.href}
                  className="mt-3 block w-full border border-brand bg-brand px-5 py-3 text-center text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-foreground hover:border-foreground"
                >
                  Shop now
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial block */}
      <section className="relative grid gap-0 lg:grid-cols-2">
        <div
          className="min-h-[260px] min-w-0 bg-cover bg-center lg:min-h-[420px]"
          style={{ backgroundImage: `url("/images/floor-bg-perf.webp")` }}
          aria-hidden
        />
        <div className="flex min-w-0 flex-col justify-center bg-foreground px-6 py-16 text-background sm:px-8 sm:py-20 lg:px-20">
          <div className="font-script text-3xl text-background/70">Made for living</div>
          <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Floors that age beautifully, season after season.
          </h2>
          <p className="mt-6 max-w-md text-background/80">
            Every plank is hand-selected from sustainable European forests and finished with natural
            oils to bring out the grain. Built to last decades — not seasons.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="bg-background px-8 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:bg-cream">
              Order Free Samples
            </button>
            <button className="border border-background/40 px-8 py-3 text-sm font-semibold uppercase tracking-wider text-background hover:bg-background/10">
              Book a Consultation
            </button>
          </div>
        </div>
      </section>

      <HomeFlooringGuide />

      {/* Customer gallery */}
      <section className="customer-homes-gallery border-b border-border bg-white py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-10 text-center">
            <h2 className="font-serif text-4xl font-semibold">Our Floors, Your Homes</h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground">
              Check out these floors looking right at home in your photos. From solid and engineered
              wood flooring to luxury laminates, we're presenting our floors styled by you.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {[
              "/images/HE6004-jade_jpg.webp",
              "/images/VER103-udors2_jpg.webp",
              "/images/HE6004-horseshoe_jpg.webp",
              "/images/HE1196-roselea_jpg.webp",
              "/images/EC3188-victorian_jpg.webp",
              "/images/EO2121-studio9_jpg.webp",
              "/images/PAR404-housetour_jpg.webp",
            ].map((url) => (
              <div key={url} className="overflow-hidden">
                <img
                  src={url}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Versatile Flooring Reviews */}
      <section className="border-y border-border bg-background py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 text-center">
            <div className="mb-2 inline-flex items-center gap-2 text-sm">
              <span className="font-semibold">Excellent</span>
              <span className="text-yellow-500 text-2xl">★★★★★</span>
              <span className="text-muted-foreground">5.0 on Google</span>
            </div>
            <h2 className="font-serif text-4xl font-semibold">Versatile Flooring Reviews</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Marcus Studio",
                title: "Absolutely flawless job!",
                text: "We hired Versatile Flooring for hardwood flooring installation in our Mississauga home, and the results are stunning. The team was professional, on time, and left everything spotless.",
              },
              {
                name: "Amandeep Boutique",
                title: "Great craftsmanship and attention to detail",
                text: "Versatile Flooring exceeded our expectations. They helped us choose the perfect engineered hardwood and completed the installation with such care. Our floors look amazing and feel solid.",
              },
              {
                name: "Lana Home Contractor",
                title: "Transformed our space completely",
                text: "The new waterproof hardwood flooring they installed in our basement looks fantastic. It’s practical and beautiful. Versatile Flooring made the whole process smooth and stress-free.",
              },
            ].map((r) => (
              <div key={r.name} className="border border-border bg-cream p-8">
                <div className="text-yellow-500 text-2xl">★★★★★</div>
                <p className="mt-4 font-serif text-lg font-semibold leading-snug text-foreground">
                  {r.title}
                </p>
                <p className="mt-3 font-serif text-base italic leading-relaxed text-foreground/90">
                  "{r.text}"
                </p>
                <div className="mt-6 text-sm font-semibold">{r.name}</div>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-foreground px-10 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand"
            >
              See all Google reviews
            </a>
          </div>
        </div>
      </section>

      {/* Ideal Home Awards */}
      <section className="border-b border-border bg-[#C8A461] py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div className="min-w-0 overflow-hidden">
              <img
                src="/images/ideal_home_awards_png.webp"
                alt="Ideal Home Awards"
                width="637"
                height="385"
                className="w-full"
              />
            </div>
            <div className="flex min-w-0 flex-col items-start gap-5 border border-white p-4 sm:flex-row sm:items-center sm:gap-8 sm:p-6">
              <div className="w-28 shrink-0 sm:w-36">
                <img
                  src="/images/newbadge_july_banner_png.webp"
                  alt="Best Living Room Flooring"
                  width="180"
                  height="256"
                  className="w-full"
                />
              </div>
              <div className="min-w-0 text-white">
                <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
                  Best Living Room Flooring 2025:
                </h4>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-white">
                  Oak Natural+ Engineered Oak
                </h2>
                <p className="mt-3 text-sm italic text-white">
                  "With its timeless, natural look, engineered oak is hardwearing, so is perfectly
                  suitable for busy family life."
                </p>
                <a
                  href="/product/versatile-oak-natural-plus"
                  className="mt-6 inline-block bg-[#6c7c69] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand"
                >
                  Shop now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us */}
      <section className="border-b border-border bg-cream py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <h2 className="font-serif text-4xl font-semibold">
                Luxury Made Affordable Since 2012
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">
                Versatile Flooring is Oakville's go-to flooring store, trusted by local homeowners
                with 5-star Google reviews. We've helped homes across the Greater Toronto Area find
                their perfect floor, from engineered oak and solid hardwood to luxury vinyl and
                laminate.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                With over 10 years of experience and 250+ floors in stock, we make it easy to find
                your dream floor. Order unlimited free samples, get honest advice from our team, and
                enjoy fast delivery across Canada!
              </p>
              <a
                href="/about-us"
                className="mt-6 inline-block border border-[#6C7C69] bg-[#6C7C69] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#5a6a57] hover:bg-[#5a6a57]"
              >
                About Versatile Flooring
              </a>
            </div>
            <div className="overflow-hidden">
              <img
                src="/images/aboutus_jpg.webp"
                alt="Luxury Made Affordable Since 2012"
                width="1805"
                height="1128"
                loading="lazy"
                className="w-full"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-border bg-[#2f2418] py-16 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[#c8a461]/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-[#895129]/30 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="font-script text-3xl text-[#e3c88f]">Let’s find your floor</div>
            <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Book a free flooring consultation
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75">
              Tell us a little about your project and our flooring experts will call you with
              tailored recommendations, free samples and honest next steps.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="border-l border-[#c8a461] pl-4">
                <div className="text-sm font-semibold">Free expert advice</div>
                <div className="mt-1 text-xs text-white/60">No obligation, no pressure.</div>
              </div>
              <div className="border-l border-[#c8a461] pl-4">
                <div className="text-sm font-semibold">Tailored recommendations</div>
                <div className="mt-1 text-xs text-white/60">Based on your room and style.</div>
              </div>
            </div>
          </div>

          <div className="relative rounded-sm bg-white p-6 text-foreground shadow-2xl sm:p-8">
            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#6C7C69] text-white">
                  <svg
                    className="size-7"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold">Thank you</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                  Your details have been received. Our team will contact you shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 border border-[#c8a461] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#8a6b2f] transition hover:bg-[#c8a461] hover:text-white"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={async (event) => {
                  event.preventDefault();
                  const form = event.currentTarget;
                  const data = new FormData(form);
                  setSubmitting(true);
                  setSubmitError("");
                  try {
                    const location = String(data.get("location") ?? "");
                    const preferredDate = String(data.get("date") ?? "");
                    await createEnquiry({
                      data: {
                        source: "homepage-consultation",
                        name: String(data.get("name") ?? ""),
                        email: String(data.get("email") ?? ""),
                        phone: String(data.get("phone") ?? ""),
                        message: `Location: ${location}\nPreferred date: ${preferredDate}`,
                        metadata: JSON.stringify({ location, preferredDate }),
                      },
                    });
                    form.reset();
                    setSubmitted(true);
                  } catch {
                    setSubmitError("Sorry, we couldn't send your request. Please call us on (289) 242-0798.");
                  } finally {
                    setSubmitting(false);
                  }
                }}
                className="grid gap-4 sm:grid-cols-2"
              >
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-foreground/60">
                    Name
                  </span>
                  <input
                    required
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    className="w-full border border-border bg-background px-3 py-3 text-sm outline-none focus:border-[#c8a461]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-foreground/60">
                    Phone number
                  </span>
                  <input
                    required
                    name="phone"
                    type="tel"
                    placeholder="(289) 242-0798"
                    className="w-full border border-border bg-background px-3 py-3 text-sm outline-none focus:border-[#c8a461]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-foreground/60">
                    Email
                  </span>
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    className="w-full border border-border bg-background px-3 py-3 text-sm outline-none focus:border-[#c8a461]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-foreground/60">
                    Location
                  </span>
                  <input
                    required
                    name="location"
                    type="text"
                    placeholder="City or postal code"
                    className="w-full border border-border bg-background px-3 py-3 text-sm outline-none focus:border-[#c8a461]"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-foreground/60">
                    Preferred date
                  </span>
                  <input
                    required
                    name="date"
                    type="date"
                    className="w-full border border-border bg-background px-3 py-3 text-sm outline-none focus:border-[#c8a461]"
                  />
                </label>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-[#c8a461] px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#b28f45] disabled:opacity-60"
                  >
                    {submitting ? "Sending..." : "Submit"}
                  </button>
                  {submitError && <p className="mt-3 text-sm text-red-600">{submitError}</p>}
                  <p className="mt-3 text-center text-[11px] text-muted-foreground">
                    We’ll only use these details to respond to your consultation request.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Fast Delivery */}
      <section className="border-b border-border bg-background py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <img
              src="/images/icon_fast_delivery_png.webp"
              alt="Fast Delivery"
              width="95"
              height="95"
              className="size-16 shrink-0 md:size-20"
            />
            <div>
              <h5 className="font-serif text-xl font-semibold">Fast, Flexible Delivery</h5>
              <p className="mt-1 text-sm text-foreground/70">
                We deliver across Toronto and the Greater Toronto Area, including Oakville, Burlington,
                Mississauga, Guelph, and Kitchener, with next-day and standard delivery options (up to 4
                working days).
              </p>
            </div>
          </div>
          <a
            href="/delivery"
            className="inline-flex shrink-0 items-center justify-center bg-foreground px-8 py-3 text-xs font-semibold uppercase tracking-wider text-background transition-colors hover:bg-brand max-md:w-full"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-brand py-16 text-brand-foreground">
        <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 md:grid-cols-2">
          <div>
            <div className="font-script text-3xl opacity-80">Stay inspired</div>
            <h2 className="font-serif text-4xl font-semibold">
              Get flooring inspiration and offers
            </h2>
            <p className="mt-2 text-brand-foreground/80">
              Join 50,000+ homeowners. Trends, offers and styling tips — no spam.
            </p>
          </div>
          <form
            className="flex flex-col gap-3 sm:flex-row sm:gap-2"
            onSubmit={async (event) => {
              event.preventDefault();
              const form = event.currentTarget;
              const data = new FormData(form);
              setNewsletterSubmitting(true);
              setNewsletterError("");
              try {
                await createEnquiry({
                  data: {
                    source: "newsletter",
                    name: "Newsletter subscriber",
                    email: String(data.get("email") ?? ""),
                    newsletterOptIn: true,
                  },
                });
                form.reset();
                setNewsletterSubmitted(true);
              } catch {
                setNewsletterError("Sorry, we couldn't subscribe you. Please try again.");
              } finally {
                setNewsletterSubmitting(false);
              }
            }}
          >
            <input
              type="email"
              name="email"
              required
              placeholder="your@email.com"
              className="flex-1 bg-background/10 px-4 py-3 text-sm text-brand-foreground placeholder:text-brand-foreground/60 outline-none ring-1 ring-background/30 focus:ring-background"
            />
            <button
              type="submit"
              disabled={newsletterSubmitting}
              className="bg-background px-6 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:bg-cream disabled:opacity-60 sm:w-auto"
            >
              {newsletterSubmitting ? "Subscribing..." : "Subscribe"}
            </button>
            {newsletterSubmitted && (
              <p className="text-sm text-brand-foreground" role="status">
                Thanks for subscribing.
              </p>
            )}
            {newsletterError && <p className="text-sm text-red-200">{newsletterError}</p>}
          </form>
        </div>
      </section>
    </div>
  );
}

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const SALE_END_TIME = new Date("2026-11-30T23:59:00").getTime();

function getTimeLeft(): TimeLeft {
  const difference = Math.max(0, SALE_END_TIME - Date.now());

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference % 86400000) / 3600000),
    minutes: Math.floor((difference % 3600000) / 60000),
    seconds: Math.floor((difference % 60000) / 1000),
  };
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const interval = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(interval);
  }, []);

  const blocks = [
    { v: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--", l: "Days" },
    { v: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--", l: "Hrs" },
    { v: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--", l: "Mins" },
    { v: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--", l: "Sec" },
  ];

  return (
    <div className="mt-3 flex gap-2">
      {blocks.map((b) => (
        <div key={b.l} className="flex w-14 flex-col items-center bg-background py-2 shadow">
          <span className="font-serif text-2xl font-semibold">{b.v}</span>
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{b.l}</span>
        </div>
      ))}
    </div>
  );
}

export default Index;
