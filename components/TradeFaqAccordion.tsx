"use client";

import { useState } from "react";

const faqs = [
  {
    q: "How do the discounts work?",
    a: [
      "Once your trade account is approved, you'll unlock our discounted trade prices. That means 15% off all of our floors, plus 25% off any accessories.",
      "Trade pricing is applied to your account, so you can see your savings as you shop.",
    ],
  },
  {
    q: "Who can open a trade account?",
    a: [
      "Our trade program is designed for flooring installers, builders, contractors, interior designers, architects, property managers and other trade professionals.",
    ],
  },
  {
    q: "Will I still get unlimited free samples?",
    a: [
      "Yes, there's no limit to how many free samples you can order from us. Whether you need a collection to keep on hand for clients or a selection for a specific project, we've got you covered.",
      "If you're not sure what you're after, send us a project brief and we'll pick some for you.",
    ],
  },
  {
    q: "Can I reserve stock for a project?",
    a: [
      "Yes, we're happy to hold your stock in our warehouse at no extra charge. Just let us know when you're ready and we'll arrange delivery to site.",
    ],
  },
  {
    q: "How will my trade contact help?",
    a: [
      "Your dedicated trade contact will be on hand for anything you need, whether that's product questions, checking stock levels, arranging samples or putting together a quote. Give them a call or send an email and they'll be happy to help.",
    ],
  },
];

export function TradeFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#9D9B96] border-y border-[#9D9B96]">
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        return (
          <div key={faq.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : index)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-6 px-3 py-6 text-left transition-colors hover:text-brand"
            >
              <span className="font-serif text-lg font-semibold md:text-xl">{faq.q}</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className={`size-4 shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            {open && (
              <div className="space-y-3 px-3 pb-6 text-sm leading-relaxed text-foreground/75 md:text-base">
                {faq.a.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

