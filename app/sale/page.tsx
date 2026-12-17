const saleCategories = [
  { name: "Engineered Wood", href: "/engineered-wood", description: "Explore selected engineered hardwood floors." },
  { name: "Luxury Vinyl", href: "/vinyl", description: "Discover durable, waterproof vinyl flooring." },
  { name: "Laminate", href: "/laminate", description: "Browse stylish, practical laminate floors." },
  { name: "Solid Hardwood", href: "/solid-wood", description: "Shop timeless solid hardwood flooring." },
];

export default function SalePage() {
  return (
    <main className="min-h-screen bg-[#F7F4EE] px-4 py-16 text-[#24211D]">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8A6A3E]">Limited-time flooring offers</p>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-6xl">End of Season Sale</h1>
          <p className="mt-4 text-lg font-semibold uppercase tracking-wide">Save up to 70% on selected lines</p>
          <p className="mt-3 text-sm leading-6 text-[#625B51]">Explore selected flooring collections and contact our team to confirm current sale pricing and availability.</p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {saleCategories.map((category) => (
            <a key={category.href} href={category.href} className="group border border-[#D8CCB8] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <h2 className="font-serif text-xl font-semibold group-hover:text-[#8A6A3E]">{category.name}</h2>
              <p className="mt-3 text-sm leading-6 text-[#625B51]">{category.description}</p>
              <span className="mt-6 inline-block text-xs font-bold uppercase tracking-wider text-[#8A6A3E]">Shop collection →</span>
            </a>
          ))}
        </div>
        <div className="mt-12 text-center">
          <a href="/contact-us" className="inline-block bg-[#24211D] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-white hover:bg-[#8A6A3E]">Ask about sale pricing</a>
        </div>
      </div>
    </main>
  );
}
