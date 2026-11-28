"use client";


function SampleLanding() {
  return (
    <div className="bg-white text-foreground">
      {/* Elementor Section 1 — Hero Banner */}
      <section className="elementor-section">
        <div className="elementor-container mx-auto max-w-7xl px-4">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                {/* Hero banner image */}
                <div className="mb-6">
                  <img
                    src="/images/vin-1024x338.png"
                    alt="Vinyl Flooring Banner"
                    className="w-full"
                  />
                </div>

                {/* CTA text with phone */}
                <div className="text-center">
                  <a
                    href="tel:+12892420798"
                    className="text-lg font-bold text-foreground hover:text-brand transition-colors"
                  >
                    <span className="font-black">
                      Get More Discounts On Anniversary Sale on Flooring in-store visit !
                    </span>
                  </a>
                  <p className="mt-2 text-sm text-muted-foreground">
                    "New Arrival Starts From $1.59 In-Store Discounts Available."
                  </p>
                </div>

                {/* Heading */}
                <div className="mt-8 text-center">
                  <h1 className="font-sans text-4xl font-bold uppercase tracking-wide text-foreground">
                    VINYL FLOORING
                  </h1>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Elementor Section 2 — Vinyl Flooring Oakville Content */}
      <section className="elementor-section">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated space-y-10">
                {/* Vinyl Flooring Oakville */}
                <div id="vinyl-flooring-oakville">
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    Vinyl Flooring Oakville
                  </h2>
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Looking for Vinyl Flooring Near Me?
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    If you&rsquo;re searching for vinyl flooring near me, Versatile Flooring offers
                    one of the largest selections of vinyl flooring in Oakville. Visit our showroom
                    to explore premium waterproof vinyl flooring, luxury vinyl plank flooring, and
                    modern vinyl flooring styles designed for today&rsquo;s homes.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Whether you&rsquo;re renovating a kitchen, basement, living room, or entire
                    home, our team can help you find the perfect vinyl flooring solution that
                    combines beauty, durability, and value.
                  </p>
                </div>

                {/* Why Choose Vinyl Flooring? */}
                <div id="why-choose-vinyl">
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Why Choose Vinyl Flooring?
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Vinyl flooring has become one of the most popular flooring options for
                    homeowners because it offers the appearance of natural hardwood while providing
                    exceptional durability and easy maintenance.
                  </p>
                  <h4 className="font-semibold text-foreground mb-3">
                    Benefits of vinyl flooring include:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-muted-foreground">
                    {[
                      "100% Waterproof Options Available",
                      "Pet Friendly Flooring",
                      "Kid Friendly Flooring",
                      "Scratch Resistant Surfaces",
                      "Easy To Clean & Maintain",
                      "Comfortable Underfoot",
                      "Wide Variety Of Styles & Colors",
                      "Excellent Value For Money",
                    ].map((benefit) => (
                      <li key={benefit} className="flex items-start gap-2">
                        <svg
                          className="mt-1 size-4 shrink-0 text-green-600"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                        >
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Luxury Vinyl Plank Flooring */}
                <div id="luxury-vinyl-plank">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Luxury Vinyl Plank Flooring
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Luxury vinyl plank flooring (LVP) delivers the natural appearance of hardwood
                    flooring while providing superior resistance to moisture and everyday wear.
                    Available in a variety of wood-look finishes, luxury vinyl flooring is ideal for
                    busy households looking for both style and performance.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-3">
                    Visit our Oakville showroom to compare a wide range of luxury vinyl plank
                    flooring options in person.
                  </p>
                </div>

                {/* Waterproof Vinyl Flooring */}
                <div id="waterproof-vinyl">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Waterproof Vinyl Flooring
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Looking for waterproof flooring for your home? Our waterproof vinyl flooring
                    collection is perfect for kitchens, basements, bathrooms, entryways, and
                    high-traffic areas.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-3">
                    Waterproof vinyl flooring provides peace of mind while maintaining the elegant
                    appearance of natural wood.
                  </p>
                </div>

                {/* Vinyl Flooring Store in Oakville */}
                <div id="vinyl-store-oakville">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Vinyl Flooring Store in Oakville
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    As a trusted vinyl flooring store in Oakville, Versatile Flooring offers a large
                    selection of premium vinyl flooring products from leading manufacturers. Our
                    knowledgeable team can help you compare styles, colors, thicknesses, wear
                    layers, and installation options.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-3">
                    We believe seeing flooring in person makes a difference. That&rsquo;s why
                    homeowners throughout Oakville and the GTA visit our showroom before making
                    their flooring decision.
                  </p>
                </div>

                {/* Visit Our Vinyl Flooring Showroom */}
                <div id="visit-showroom">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Visit Our Vinyl Flooring Showroom
                  </h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Our showroom features hundreds of vinyl flooring samples and full-size displays,
                    allowing you to compare products side by side.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    Whether you&rsquo;re looking for:
                  </p>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 mb-4">
                    {[
                      "Luxury Vinyl Flooring",
                      "Waterproof Vinyl Flooring",
                      "Vinyl Plank Flooring",
                      "Wide Plank Vinyl Flooring",
                      "Wood Look Vinyl Flooring",
                      "Modern Vinyl Flooring",
                    ].map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="text-muted-foreground leading-relaxed">
                    our team is ready to help.
                  </p>
                </div>

                {/* Serving Oakville & Surrounding Areas */}
                <div id="serving-areas">
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    Serving Oakville &amp; Surrounding Areas
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Versatile Flooring proudly serves customers throughout Oakville, Burlington,
                    Milton, Mississauga, Hamilton, and surrounding communities.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mt-3">
                    If you&rsquo;ve been searching for vinyl flooring near me, luxury vinyl flooring
                    Oakville, or waterproof vinyl flooring Oakville, visit our showroom and discover
                    quality flooring at competitive prices.
                  </p>
                </div>

                {/* Request a Free Vinyl Flooring Quote */}
                <div id="free-quote" className="bg-[#f9f2e4] rounded-lg p-8 text-center">
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    Request a Free Vinyl Flooring Quote
                  </h3>
                  <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-6">
                    Ready to upgrade your home with beautiful new vinyl flooring? Visit our Oakville
                    showroom today or contact our team for a free quote. Discover premium products,
                    expert advice, and competitive pricing at Versatile Flooring.
                  </p>
                  <a
                    href="tel:+12892420798"
                    className="inline-flex items-center gap-2 bg-brand text-white font-semibold px-8 py-3 rounded hover:bg-brand/90 transition-colors"
                  >
                    <svg
                      className="size-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    Call (289) 242-0798
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Brands */}
      <section className="elementor-section bg-gray-50">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div className="flex flex-wrap items-center justify-center gap-8">
                  {["Brand 1", "Brand 2", "Brand 3", "Brand 4", "Brand 5"].map((b) => (
                    <div
                      key={b}
                      className="flex items-center justify-center h-16 w-40 bg-white rounded border border-border px-6"
                    >
                      <span className="text-sm font-semibold text-muted-foreground">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — Schedule Appointment */}
      <section className="elementor-section">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated text-center">
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Schedule in-home appointment
                </h3>
                <p className="text-muted-foreground max-w-xl mx-auto mb-6">
                  Let our expert bring samples to your door, measure your space, and provide a free
                  estimate.
                </p>
                <a
                  href="tel:+12892420798"
                  className="inline-flex items-center gap-2 bg-brand text-white font-semibold px-8 py-3 rounded hover:bg-brand/90 transition-colors"
                >
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Call (289) 242-0798
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Stats / Reviews */}
      <section className="elementor-section bg-[#f9f2e4]">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated text-center">
                <div className="text-5xl font-bold text-brand mb-2">35+</div>
                <div className="text-lg text-muted-foreground">5 star reviews</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — Product Grid */}
      <section className="elementor-section">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <h3 className="text-2xl font-bold text-foreground text-center mb-2">
                  Over 350+ Vinyl Products Available
                </h3>
                <p className="text-muted-foreground text-center mb-10">
                  Find the perfect style for your home
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div
                      key={i}
                      className="bg-white rounded-lg border border-border p-4 text-center"
                    >
                      <div className="aspect-square bg-gray-100 rounded mb-3 flex items-center justify-center text-muted-foreground text-sm">
                        Product Image
                      </div>
                      <div className="text-xs text-brand font-semibold mb-1">SALE! Low Prices</div>
                      <div className="text-sm font-semibold text-foreground mb-2">
                        Vinyl Flooring Product
                      </div>
                      <div className="text-xs text-muted-foreground mb-3">
                        Order Free Sample &bull; Stock Available
                      </div>
                      <div className="flex gap-2">
                        <button className="flex-1 text-xs bg-brand text-white px-3 py-2 rounded hover:bg-brand/90">
                          Order Free Sample
                        </button>
                        <button className="flex-1 text-xs border border-brand text-brand px-3 py-2 rounded hover:bg-brand hover:text-white transition-colors">
                          Get a Quote
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7 — Free In-Home Estimate */}
      <section className="elementor-section bg-gray-50">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16 text-center">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <p className="text-sm text-muted-foreground mb-2">
                  Appointment slots are going fast. Secure yours today!
                </p>
                <h3 className="text-3xl font-bold text-foreground mb-6">
                  Schedule a FREE In-Home Estimate
                </h3>
                <a
                  href="tel:+12892420798"
                  className="inline-flex items-center gap-2 bg-brand text-white font-semibold px-8 py-3 rounded hover:bg-brand/90 transition-colors"
                >
                  <svg
                    className="size-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  Get Started Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8 — Advantage Steps */}
      <section className="elementor-section">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <h3 className="text-2xl font-bold text-foreground text-center mb-2">Advantage</h3>
                <p className="text-lg text-muted-foreground text-center mb-10">
                  Schedule a Free In-Home Consult with a Flooring Expert
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    {
                      title: "Step 1",
                      desc: "A flooring expert will bring samples, help you pick the right floors, measure your rooms, and give you an All-Inclusive Price Estimate",
                    },
                    {
                      title: "Step 2",
                      desc: "Upon approval, you will be able to finance your purchase and schedule your professional installation.",
                    },
                    {
                      title: "Step 3",
                      desc: "Enjoy your beautiful new floors with peace of mind.",
                    },
                  ].map((step) => (
                    <div
                      key={step.title}
                      className="text-center p-6 bg-white rounded-lg border border-border"
                    >
                      <div className="size-12 rounded-full bg-brand text-white flex items-center justify-center mx-auto mb-4 font-bold">
                        {step.title.split(" ")[1]}
                      </div>
                      <p className="text-muted-foreground text-sm">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9 — Style Gallery */}
      <section className="elementor-section bg-gray-50">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <h3 className="text-2xl font-bold text-foreground text-center mb-10">
                  Find a Style to Match Your Home
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div
                      key={i}
                      className="aspect-[3/4] bg-gray-100 rounded border border-border flex items-center justify-center text-xs text-muted-foreground"
                    >
                      Style {i + 1}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10 — Specs Tabs */}
      <section className="elementor-section">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div className="flex flex-wrap gap-4 mb-8 justify-center">
                  {[
                    "Durability & Performance",
                    "Comfort & Environmental Benefits",
                    "Installation & Compatibility",
                  ].map((tab) => (
                    <button
                      key={tab}
                      className="px-6 py-3 rounded font-semibold text-sm bg-brand text-white"
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="max-w-3xl mx-auto text-center text-muted-foreground">
                  <p>
                    Vinyl flooring offers exceptional durability with scratch-resistant surfaces,
                    waterproof construction, and long-lasting performance for high-traffic areas.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11 — Stats Bar */}
      <section className="elementor-section bg-[#f9f2e4]">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div className="flex flex-wrap justify-center gap-16 text-center">
                  {[
                    { value: "100%", label: "Canadian Owned" },
                    { value: "16Y+", label: "Flooring Experience" },
                    { value: "5/5", label: "Google Reviews" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="text-4xl font-bold text-brand">{stat.value}</div>
                      <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 12 — Call Now */}
      <section className="elementor-section">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16 text-center">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <div className="text-lg text-muted-foreground mb-2">Call Now : +1 289-242-0798</div>
                <div className="text-2xl font-bold text-foreground">Trusted Flooring Store</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 13 — Before / After */}
      <section className="elementor-section bg-gray-50">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <h3 className="text-2xl font-bold text-foreground text-center mb-2">
                  Take a look at our recent flooring projects
                </h3>
                <p className="text-muted-foreground text-center mb-10">
                  beautiful results and happy customers every time!
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="grid grid-cols-2 gap-2">
                      <div className="aspect-square bg-gray-200 rounded flex items-center justify-center text-xs text-muted-foreground">
                        Before
                      </div>
                      <div className="aspect-square bg-gray-200 rounded flex items-center justify-center text-xs text-muted-foreground">
                        After
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 14 — Locally Owned / Reviews */}
      <section className="elementor-section">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated text-center">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  We are locally owned and highly rated
                </h3>
                <div className="flex flex-wrap justify-center gap-8 mt-8">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="p-6 bg-white rounded-lg border border-border max-w-xs text-left"
                    >
                      <div className="flex text-yellow-500 mb-2">{"\u2605".repeat(5)}</div>
                      <p className="text-sm text-muted-foreground mb-3">
                        "Amazing quality and service. Highly recommend Versatile Flooring!"
                      </p>
                      <p className="text-xs font-semibold text-foreground">- Verified Customer</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 15 — Our Services */}
      <section className="elementor-section bg-gray-50">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <h3 className="text-2xl font-bold text-foreground text-center mb-2">
                  Our Services
                </h3>
                <p className="text-muted-foreground text-center mb-2">
                  A Toolkit of Solutions At Your Disposal
                </p>
                <div className="flex flex-wrap justify-center gap-6 mt-8">
                  {[
                    "Wood Refinishing",
                    "Wood Repair",
                    "Vinyl Installation",
                    "Laminate Installation",
                  ].map((svc) => (
                    <div
                      key={svc}
                      className="px-8 py-4 bg-white rounded-lg border border-border font-semibold text-foreground"
                    >
                      {svc}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 16 — Location / About */}
      <section className="elementor-section">
        <div className="elementor-container mx-auto max-w-7xl px-4 py-16 text-center">
          <div className="elementor-row">
            <div className="elementor-column">
              <div className="elementor-widget-wrap elementor-element-populated">
                <h3 className="text-lg font-bold text-foreground mb-2">
                  Proudly Serving the Greater Metropolitan Toronto Area
                </h3>
                <p className="text-muted-foreground mb-1">Give us a call today!</p>
                <p className="text-lg font-semibold text-brand">(289) 242-0798</p>
                <p className="text-sm text-muted-foreground mt-2">
                  2-1144, Speers Rd, Oakville, ON, L6L 2X4, Canada
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SampleLanding;
