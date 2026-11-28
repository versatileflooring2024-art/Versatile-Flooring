import Link from "next/link";
import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/privacy-policy",
    title: "Privacy Policy",
    description:
      "How Versatile Flooring collects, uses, shares and protects personal information collected through our website, stores and customer services.",
  });
}

const dataCollection = [
  {
    context: "Account registration",
    data: "Name, contact details, account login details and, where applicable, payment information.",
  },
  {
    context: "Orders and checkout",
    data: "Name, billing and shipping address, email address, phone number, payment details and order history.",
  },
  {
    context: "Samples and enquiries",
    data: "Name, postal address, email address, phone number and the details of your request or message.",
  },
  {
    context: "Feedback and support",
    data: "Your name, contact details, correspondence and any other information you choose to provide.",
  },
  {
    context: "Website usage",
    data: "Browser type, operating system, IP address, device information, referring page, pages viewed and visit times.",
  },
  {
    context: "Cookies and browser storage",
    data: "Essential session information, cart contents, login state, preferences and similar technical data.",
  },
];

const useOfInformation = [
  "To identify you when you visit or use our website.",
  "To provide products, samples, information and services you request.",
  "To process orders, payments, deliveries and returns.",
  "To administer your account and maintain our relationship with you.",
  "To improve our website, products, services and customer experience.",
  "To respond to enquiries, feedback, complaints and support requests.",
  "To conduct market research, analytics and problem solving.",
  "To investigate suspicious, unlawful or harmful activity.",
  "To meet legal, tax, accounting and regulatory obligations.",
];

const sharingInformation = [
  "Affiliates and successor businesses, including in connection with a merger, acquisition or sale of assets.",
  "Service providers that help us operate our website, process payments, deliver orders, provide support or analyse website performance.",
  "Professional advisers, including legal, accounting and insurance providers.",
  "Authorities, courts or regulators where required by law, legal process or to protect our rights and the safety of others.",
  "Other parties where you have given us permission to share your information.",
];

const privacyChoices = [
  "You may request access to the personal information we hold about you.",
  "You may ask us to correct inaccurate or incomplete information.",
  "You may ask us to delete information that we are not required to retain.",
  "You may withdraw consent to marketing communications at any time.",
  "You may object to or request that we restrict certain processing where applicable law allows.",
  "You may decline to provide certain information, although this may affect our ability to provide products or services.",
];

const sections = [
  {
    title: "Who we are",
    paragraphs: [
      "This Privacy Policy explains how Versatile Flooring and its affiliates process personal information belonging to website visitors, customers and people who contact us. It also explains how we use cookies and similar technologies.",
      "This policy is not an exhaustive description of every processing activity we carry out. Where you use a specific product, service or program, we may provide additional privacy information as part of that engagement.",
    ],
  },
  {
    title: "Information we collect",
    paragraphs: [
      "Personal information means information that can identify you directly or indirectly, or that can be used to contact you. We normally collect information directly from you, unless you have consented to collection from a third party or the law permits us to do so.",
    ],
  },
  {
    title: "How we use personal information",
    paragraphs: [
      "We only use personal information where we have a lawful basis to do so. Most commonly, we use it for the following purposes:",
    ],
    bullets: useOfInformation,
  },
  {
    title: "Marketing communications",
    paragraphs: [
      "Where you have consented, we may use your information to send updates, offers and news about Versatile Flooring and our products. You can opt out of marketing at any time by using the unsubscribe link in our messages or by contacting us.",
      "We do not sell your personal information. We also do not share mobile information with third parties or affiliates for marketing or promotional purposes.",
    ],
  },
  {
    title: "How we share information",
    paragraphs: [
      "We may disclose personal information in the limited circumstances below. We do so only in accordance with applicable law and with appropriate safeguards.",
    ],
    bullets: sharingInformation,
  },
  {
    title: "Your privacy choices",
    paragraphs: [
      "Subject to applicable law, you may make the following requests about your personal information:",
    ],
    bullets: privacyChoices,
  },
  {
    title: "Cookies and similar technologies",
    paragraphs: [
      "Our website may use cookies and similar browser storage to keep your cart and session working, remember preferences, maintain account access and understand how the website is used. You can control or delete cookies through your browser settings. If you disable essential cookies, some parts of the website may not work properly.",
      "We do not currently use cookies for third-party advertising. We do not currently respond to automated browser signals such as Do Not Track instructions.",
    ],
  },
  {
    title: "How we protect personal information",
    paragraphs: [
      "We use reasonable physical, electronic and procedural safeguards designed to protect personal information from misuse, unauthorized access, disclosure, loss and corruption. Access is limited to people and service providers who need the information for the purposes described in this policy.",
      "No method of transmission over the internet or electronic storage is completely secure. While we take reasonable steps to protect personal information, we cannot guarantee absolute security.",
      "If you create an account, you are responsible for keeping your password confidential and for activity carried out through your account. Please notify us promptly if you believe your account or password has been used without authorization.",
    ],
  },
  {
    title: "Retention",
    paragraphs: [
      "We retain personal information for as long as necessary to fulfil the purposes described in this policy, unless a longer retention period is required or permitted by law. Retention periods are reviewed periodically. We may keep anonymized information for statistical purposes where we have a lawful reason to do so.",
    ],
  },
  {
    title: "International transfers",
    paragraphs: [
      "We may process information in Canada, the United States and other countries where we or our service providers operate. Privacy laws in those countries may differ from the laws where you live. Where required, we use appropriate contractual, technical and organizational safeguards for transfers of personal information.",
    ],
  },
  {
    title: "Children's privacy",
    paragraphs: [
      "Our website is intended for adults aged 18 and over. We do not knowingly collect personal information from children. If you believe a child has provided personal information to us, please contact us so that we can take appropriate action.",
    ],
  },
  {
    title: "Third-party websites",
    paragraphs: [
      "Our website may link to websites and applications that we do not own or control. We are not responsible for the privacy practices, security or content of those third-party services. We encourage you to review their privacy policies before providing personal information.",
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: [
      "We may update this Privacy Policy from time to time. The updated version will be posted on this page with a new effective date. If a change is material, we will take reasonable steps to bring it to your attention.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-background text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Privacy Policy</span>
        </div>
      </div>

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 md:py-20">
          <div className="font-script text-3xl text-brand">Legal</div>
          <h1 className="mt-2 font-serif text-4xl font-semibold md:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-muted-foreground">Last updated: November 19, 2026</p>
          <p className="mt-6 max-w-3xl leading-relaxed text-muted-foreground">
            This policy describes how Versatile Flooring collects, uses, shares and protects
            personal information. It applies to our website, showroom, customer services and the
            products and services we provide.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-4xl space-y-12 px-4">
          {sections.map((section, index) => (
            <section key={section.title}>
              <div className="flex items-start gap-4">
                <span className="mt-0.5 font-serif text-sm text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-serif text-2xl font-semibold">{section.title}</h2>
                  <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>

                  {section.title === "Information we collect" && (
                    <div className="mt-6 overflow-x-auto border border-border">
                      <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                        <thead className="bg-cream text-foreground">
                          <tr>
                            <th className="border-b border-border px-4 py-3 font-semibold">
                              Context
                            </th>
                            <th className="border-b border-border px-4 py-3 font-semibold">
                              Information and purpose
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {dataCollection.map((row) => (
                            <tr key={row.context} className="align-top">
                              <td className="border-b border-border px-4 py-3 font-medium text-foreground">
                                {row.context}
                              </td>
                              <td className="border-b border-border px-4 py-3 text-muted-foreground">
                                {row.data}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="mt-5 space-y-3 pl-5 text-muted-foreground">
                      {section.bullets.map((item) => (
                        <li key={item} className="list-disc leading-relaxed marker:text-brand">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </section>
          ))}

          <section className="rounded border border-border bg-cream p-6 md:p-8">
            <h2 className="font-serif text-2xl font-semibold">Contact us</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              If you have questions, comments or complaints about this Privacy Policy or how we
              handle personal information, please contact us:
            </p>
            <div className="mt-5 space-y-1 text-sm">
              <div className="font-semibold text-foreground">Versatile Flooring</div>
              <div className="text-muted-foreground">
                1144 Speers Rd, Oakville, ON L6L 2X4, Canada
              </div>
              <a
                href="mailto:sales@versatileflooring.ca"
                className="inline-block text-brand hover:underline"
              >
                sales@versatileflooring.ca
              </a>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              You can also read our{" "}
              <Link href="/terms-and-conditions" className="text-brand hover:underline">
                Terms and Conditions
              </Link>
              .
            </p>
          </section>
        </div>
      </section>
    </div>
  );
}
