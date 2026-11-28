import Link from "next/link";
import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/advice-hub/how-to-lay-laminate-flooring",
    title: "How to Lay Laminate Flooring",
    description:
      "A step-by-step guide to fitting laminate flooring, from tools and subfloor preparation to installation and finishing touches, from the experts at Versatile Flooring.",
    keywords: ["how to lay laminate flooring", "laminate installation", "DIY flooring"],
    type: "article",
    image: "/images/laminate-hero.jpg",
  });
}

const JUMP_LINKS = [
  { label: "Tools You'll Need", href: "#tools" },
  { label: "Your Installation Options", href: "#insopt" },
  { label: "Preparing to Fit Your Floor", href: "#before-start" },
  { label: "Installing Your Floor", href: "#laying" },
  { label: "Finishing the Look", href: "#finishing-touches" },
  { label: "Your Flooring is Finished!", href: "#finished" },
];

const RELATED_LINKS = [
  {
    label: "Laminate Flooring",
    href: "/laminate",
    description: "Explore our laminate collection.",
  },
  { label: "Advice Hub", href: "/advice-hub", description: "Browse all of our flooring guides." },
  {
    label: "Installation",
    href: "/installation",
    description: "More fitting guides and expert advice.",
  },
  { label: "Free Samples", href: "/order-free-samples", description: "Try our floors at home." },
  { label: "Delivery", href: "/delivery", description: "Find out how your order arrives." },
  {
    label: "Price Match Promise",
    href: "/price-match-promise",
    description: "Shop with confidence.",
  },
  {
    label: "Reserve & Store",
    href: "/hold-your-stock",
    description: "We'll store your floor for free.",
  },
];

export default function HowToLayLaminateFlooringPage() {
  return (
    <main className="bg-white text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/advice-hub" className="hover:text-brand">
            Advice Hub
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">How to Lay Laminate Flooring</span>
        </div>
      </div>

      <section className="border-b border-border bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <h1 className="font-serif text-4xl font-semibold md:text-5xl">
              How to Lay Laminate Flooring
            </h1>
            <p className="mt-5 text-sm text-muted-foreground">
              Published 22 November 2026 &middot; Written by the Versatile Flooring Team
            </p>
            <p className="mt-6 leading-8 text-muted-foreground">
              Laminate is one of the most popular choices for busy homes because it is durable, easy
              to maintain and designed for straightforward fitting. This guide walks you through
              everything from choosing your tools to the final finishing touches, so you can fit
              your own floor with confidence.
            </p>
            <Link
              href="/laminate"
              className="mt-8 inline-block bg-brand px-8 py-3 text-xs font-semibold tracking-wider uppercase text-brand-foreground transition-colors hover:bg-[#5a6a57]"
            >
              Shop Laminate Flooring
            </Link>
          </div>
          <img
            src="/images/laminate-hero.jpg"
            alt="Laminate flooring being fitted in a room"
            className="w-full object-cover"
          />
        </div>
      </section>

      <section className="border-b border-border bg-cream/50">
        <div className="mx-auto max-w-4xl px-4 py-10">
          <p className="font-serif text-lg font-semibold">Jump straight to:</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {JUMP_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-brand hover:underline">
                  &gt; {link.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-muted-foreground">
            Need a hand choosing the right floor first?{" "}
            <Link href="/order-free-samples" className="font-semibold text-brand hover:underline">
              Order free samples
            </Link>{" "}
            or{" "}
            <Link href="/request-call-back" className="font-semibold text-brand hover:underline">
              request a callback
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4">
        <section id="tools" className="scroll-mt-8 border-b border-border py-14">
          <h2 className="font-serif text-3xl font-semibold">Tools for Fitting Your Floor</h2>
          <p className="mt-5 leading-8 text-muted-foreground">
            Before you begin, gather everything you need. Having the right tools to hand makes the
            job safer, quicker and much more accurate.
          </p>
          <p className="mt-4 font-semibold">Have these at hand:</p>
          <ul className="mt-4 grid gap-2 leading-8 text-muted-foreground sm:grid-cols-2">
            <li>Tape measure</li>
            <li>Spirit level</li>
            <li>Pencil</li>
            <li>Workbench or sawhorse</li>
            <li>Combination square</li>
            <li>Planks of laminate flooring</li>
            <li>
              <Link
                href="/accessories/fit-your-floor/fitting-equipment"
                className="text-brand hover:underline"
              >
                Spacers, tapping block and pull bar
              </Link>
            </li>
            <li>Rubber mallet</li>
            <li>
              <Link
                href="/accessories/fit-your-floor/underlay"
                className="text-brand hover:underline"
              >
                Underlay
              </Link>{" "}
              and underlay tape, if needed
            </li>
            <li>Handsaw or electric saw</li>
            <li>Chisel, for fitting around architrave</li>
            <li>Drill, for pipework</li>
            <li>Moisture meter suitable for your subfloor</li>
            <li>
              <Link href="/accessories" className="text-brand hover:underline">
                Beading or skirting boards
              </Link>{" "}
              to finish the look
            </li>
            <li>Safety gear: knee pads, goggles, dust mask and ear defenders</li>
          </ul>
        </section>

        <section id="insopt" className="scroll-mt-8 border-b border-border py-14">
          <h2 className="font-serif text-3xl font-semibold">Your Installation Options</h2>
          <p className="mt-5 leading-8 text-muted-foreground">
            This guide is based on single-plank laminate flooring. If you are fitting a parquet or
            herringbone design, take a look at our{" "}
            <Link href="/advice-hub" className="text-brand hover:underline">
              other flooring guides
            </Link>{" "}
            for pattern-specific advice.
          </p>
          <h3 className="mt-8 font-serif text-2xl font-semibold">Floating floor</h3>
          <p className="mt-4 leading-8 text-muted-foreground">
            In a floating floor, the boards click together and join to each other rather than to the
            subfloor. This is ideal for a click-joining floor such as laminate because it is much
            easier to fit. For this method, we recommend installing and preparing your{" "}
            <Link
              href="/accessories/fit-your-floor/underlay"
              className="text-brand hover:underline"
            >
              underlay
            </Link>{" "}
            first.
          </p>
          <img
            src="/images/laminate-floating.jpg"
            alt="Click-joint laminate planks being fitted as a floating floor"
            className="mt-6 w-full object-cover"
            loading="lazy"
          />
        </section>

        <section id="before-start" className="scroll-mt-8 border-b border-border py-14">
          <h2 className="font-serif text-3xl font-semibold">Preparing to Fit Your Floor</h2>
          <ol className="mt-6 space-y-10">
            <li>
              <h3 className="font-serif text-2xl font-semibold">1. Check the packs</h3>
              <p className="mt-3 leading-8 text-muted-foreground">
                When your flooring arrives, open one box and check that you are happy with the
                product. Some wood-effect laminates are designed to look just like real wood, so you
                may see natural colour variation between planks and batches. Mix and match shades as
                you lay the floor to create a lovely, natural finish.
              </p>
              <img
                src="/images/laminate-check-packs.jpg"
                alt="Checking laminate flooring planks before installation"
                className="mt-5 w-full max-w-xl object-cover"
                loading="lazy"
              />
            </li>
            <li>
              <h3 className="font-serif text-2xl font-semibold">2. Leave it to acclimatise</h3>
              <p className="mt-3 leading-8 text-muted-foreground">
                Leave your laminate in the room where it will be fitted for 24 hours so it can
                acclimatise. Keep the packs horizontal with weight distributed evenly, and open each
                end to let air in while leaving the planks in their packaging. Aim to keep the room
                at its usual temperature, around 18&ndash;27&deg;C. If you have underfloor heating,
                follow your heating supplier&apos;s advice and raise the temperature gradually.
              </p>
              <img
                src="/images/laminate-acclimatise.jpg"
                alt="Laminate flooring acclimatising in a room"
                className="mt-5 w-full max-w-xl object-cover"
                loading="lazy"
              />
            </li>
            <li>
              <h3 className="font-serif text-2xl font-semibold">3. Prepare the subfloor</h3>
              <p className="mt-3 leading-8 text-muted-foreground">
                Remove the existing floor and make sure the subfloor is clean, dry and level. A
                concrete or wooden subfloor is ideal. If you have joists, fix a layer of plywood
                over the top to create a stable base: 19mm plywood for joists around 40.6cm apart,
                at least 19mm for joists around 48.7cm apart, and 22&ndash;28mm tongue-and-groove
                plywood or OSB for joists around 60.9cm apart.
              </p>
              <p className="mt-4 leading-8 text-muted-foreground">
                Use a moisture meter to check that the subfloor is dry enough. Concrete must be
                fully dry before installation, and a damp-proof membrane should be laid to stop
                moisture reaching the boards. Many underlays include one already. Fix down any loose
                screws or nails, remove old adhesive, and vacuum away dust and debris. Roll out your
                underlay in the same direction as the floor and tape the rows together.
              </p>
            </li>
            <li>
              <h3 className="font-serif text-2xl font-semibold">4. Plan the look</h3>
              <p className="mt-3 leading-8 text-muted-foreground">
                Decide which direction you want the planks to run. As a rule of thumb, lay boards
                against the longest wall for the best effect. In a square room, follow the light
                flow or the line from the entrance. With parquet or herringbone, choose the pattern
                direction and how you want the eye to be drawn as you enter.
              </p>
            </li>
            <li>
              <h3 className="font-serif text-2xl font-semibold">5. Fit the floor last</h3>
              <p className="mt-3 leading-8 text-muted-foreground">
                Flooring should be one of the final jobs in a renovation. Work from the top of the
                room downwards so the new floor is less likely to be damaged. Fit it after kitchen
                units and islands are installed so the weight does not cause buckling.
              </p>
            </li>
          </ol>
        </section>

        <section id="laying" className="scroll-mt-8 border-b border-border py-14">
          <h2 className="font-serif text-3xl font-semibold">Installing Your Floor</h2>
          <h3 className="mt-6 font-serif text-2xl font-semibold">Floating method</h3>
          <ol className="mt-5 list-decimal space-y-4 pl-6 leading-8 text-muted-foreground marker:font-semibold marker:text-foreground">
            <li>
              Measure the width of the final row first. Divide the room width by the plank width,
              then cut the first row so the final row is at least 60mm wide.
            </li>
            <li>
              Place spacers between the first row and the walls for an expansion gap of at least
              2mm. If you are using underfloor heating, allow a minimum of 5mm.
            </li>
            <li>
              Lay the floor from left to right, starting at the longest wall with the tongue of the
              plank facing the wall.
            </li>
            <li>
              Stagger each plank by at least 30cm for a natural look and a strong foundation. Cut a
              plank at the end of each row and use the offcut to start the next row.
            </li>
            <li>
              Connect the planks by tapping gently on the outer end. Avoid using a mallet directly
              on the click joint as you may damage it.
            </li>
            <li>
              After the first row, connect each plank to the one beside it and the row in front.
              Start at a high angle, apply light pressure, and lower the plank flat once it clicks.
            </li>
            <li>
              The last row can be tricky. A pull bar and rubber mallet will help you get a tight
              fit.
            </li>
          </ol>
        </section>

        <section id="finishing-touches" className="scroll-mt-8 border-b border-border py-14">
          <h2 className="font-serif text-3xl font-semibold">Finishing the Look</h2>
          <p className="mt-5 leading-8 text-muted-foreground">
            To fit around pipes, mark the pipe position on the plank, drill a hole and make two
            angled cuts to form a wedge from the edge of the board to the hole. Remove the wedge,
            fit the board around the pipe, then reattach the wedge with glue behind the pipe so the
            plank looks intact.
          </p>
          <p className="mt-4 leading-8 text-muted-foreground">
            For door frames, remove the door first. Line up an offcut with a{" "}
            <Link href="/accessories" className="text-brand hover:underline">
              threshold
            </Link>{" "}
            on top to check the fit under the architrave. Trim the architrave or the bottom of the
            door if needed. Use matching beading and thresholds to cover expansion gaps and blend
            the new floor into your walls. Never fix trims to the flooring itself, as this can
            restrict expansion.
          </p>
          <p className="mt-4 leading-8 text-muted-foreground">
            Keep spare planks and offcuts for future repairs. If an expansion gap is too large for
            your skirting to cover, cut strips from spare boards and glue them into place.
          </p>
          <h3 className="mt-10 font-serif text-2xl font-semibold">Forgotten something?</h3>
          <p className="mt-3 leading-8 text-muted-foreground">
            It&apos;s not too late to order the finishing details you need.
          </p>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            <Link href="/accessories" className="group block">
              <img
                src="/images/laminate-beading.jpg"
                alt="Beading for laminate flooring"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <p className="mt-3 text-center font-semibold text-brand group-hover:underline">
                Browse beading
              </p>
            </Link>
            <Link href="/accessories" className="group block">
              <img
                src="/images/laminate-pipe-covers.jpg"
                alt="Radiator pipe covers"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <p className="mt-3 text-center font-semibold text-brand group-hover:underline">
                Browse pipe covers
              </p>
            </Link>
            <Link href="/accessories" className="group block">
              <img
                src="/images/laminate-skirting.jpg"
                alt="Skirting boards"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
              <p className="mt-3 text-center font-semibold text-brand group-hover:underline">
                Browse skirting boards
              </p>
            </Link>
          </div>
        </section>

        <section id="finished" className="scroll-mt-8 py-14">
          <h2 className="font-serif text-3xl font-semibold">Your Flooring is Finished!</h2>
          <p className="mt-5 leading-8 text-muted-foreground">
            Once the finishing touches are in place, bring your furniture back in and enjoy your new
            floor. You just fitted it yourself. We hope you love the result, but if you have any
            questions, our team is here to help.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Link
              href="/contact-us"
              className="border border-border bg-cream/50 p-6 transition-colors hover:border-brand/40"
            >
              <h3 className="font-serif text-xl font-semibold">Talk to our team</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Call{" "}
                <a href="tel:+12892420798" className="font-semibold text-brand hover:underline">
                  (289) 242-0798
                </a>{" "}
                or{" "}
                <a
                  href="mailto:sales@versatileflooring.ca"
                  className="font-semibold text-brand hover:underline"
                >
                  email us
                </a>
                .
              </p>
            </Link>
            <div className="border border-border bg-cream/50 p-6">
              <h3 className="font-serif text-xl font-semibold">Visit our showroom</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                1144 Speers Rd, Unit 2, Oakville, ON L6L 2X4
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=1144+Speers+Rd+Unit+2+Oakville+ON+L6L+2X4"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-sm font-semibold text-brand hover:underline"
              >
                Show on Google Maps &rarr;
              </a>
            </div>
          </div>
        </section>
      </div>

      <section className="border-t border-border bg-cream/50">
        <div className="mx-auto max-w-7xl px-4 py-14">
          <h2 className="font-serif text-3xl font-semibold">
            Explore More from Versatile Flooring
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RELATED_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="border border-border bg-white p-6 transition-colors hover:border-brand/40"
              >
                <h3 className="font-serif text-xl font-semibold text-brand">{item.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-xs text-muted-foreground">
            <Link href="/terms-and-conditions" className="hover:text-brand">
              Terms &amp; Conditions
            </Link>{" "}
            &middot;{" "}
            <Link href="/privacy-policy" className="hover:text-brand">
              Privacy Policy
            </Link>{" "}
            &middot;{" "}
            <Link href="/trade-discounts" className="hover:text-brand">
              Trade Discounts
            </Link>{" "}
            &middot;{" "}
            <Link href="/login" className="hover:text-brand">
              Login
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
