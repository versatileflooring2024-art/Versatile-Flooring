import Link from "next/link";
import { getSeoMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getSeoMetadata({
    path: "/terms-and-conditions",
    title: "Terms and Conditions",
    description:
      "Internet terms and conditions for using the Versatile Flooring website, including copyright, liability, intellectual property, third-party links, and account responsibilities.",
  });
}

const terms = [
  "You should assume that everything you see and read on the Site is copyrighted unless otherwise noted and may not be reproduced or used in any manner except as provided in these Terms and Conditions or in the text on the Site without the written permission of Versatile Flooring. Versatile Flooring neither warrants nor represents that your use of materials displayed on the Site will not infringe rights of third parties not owned by or affiliated with Versatile Flooring.",
  "While Versatile Flooring uses reasonable efforts to include accurate and up to date information on the Site, Versatile Flooring makes no warranties or representations as to its accuracy. Versatile Flooring assumes no liability or responsibility for any errors or omissions in the content of this Site.",
  "You understand and expressly agree that your use of https://versatileflooring.ca services and browsing on the Site are solely at your own risk. Neither Versatile Flooring nor any other party involved in creating, producing or delivering the Site is liable for any direct, incidental, consequential, indirect, or punitive damages of any kind arising out of your access to, or use of, the Site. Without limiting the foregoing, everything on the Site is provided to you “AS IS”, AS AVAILABLE WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESSED OR IMPLIED, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT. (Check your local laws for any restrictions or limitations regarding the exclusion of implied warranties.) Versatile Flooring assumes no responsibility for the timeliness, deletion, misdelivery or failure to store any content, user communications or personalization settings. Versatile Flooring also assumes no responsibility, and shall not be liable for, any damages to, or viruses that may infect, your computer equipment or other property on account of your access to, use of, or browsing on the Site or your downloading of any materials, data, text, images, video or audio from the Site.",
  "You agree to indemnify, defend and hold harmless Versatile Flooring, its affiliates, officers, directors, employees, consultants and agents from any and all third-party claims, liability, damages and/or costs (including, but not limited to, attorney fees) arising from your use of our services, your violation of our Terms of Services (including, but not limited to, a breach of your warranties and representations herein), or your infringement, or infringement by any other user of your account, of any intellectual property or other right of any person or entity. The Terms of Service will inure to the benefit of Versatile Flooring successors, assigns, and licensees.",
];

const generalParagraphs = [
  "These Terms of Service will be governed by and construed in accordance with the laws of the State of CA, without giving effect to its conflicts of laws provision or your actual state or country of residence. If for any reason a court of competent jurisdiction finds any provision or portion of the Terms of Service to be unenforceable, the remainder of the Terms of Service will continue in full force and effect.",
  "Images of people or places displayed on the Site are either the property of, or used with permission by, Versatile Flooring. The use of these images by you, or anyone else authorized by you, is prohibited unless specifically permitted by these Terms and Conditions or specific permission provided elsewhere on the Site. Any unauthorized use of the images may violate copyright laws, trademark laws, the laws of privacy and publicity and communication regulations and statutes.",
  "The trademarks, logos and service marks (collectively the “Trademarks”) displayed on the Site, including, but not limited to, the registered Versatile Flooring mark and the Versatile Flooring logo, are registered trademarks or trademarks of Versatile Flooring. Nothing contained on the Site should be construed as granting, by implication, estoppel, or otherwise, any license or right to use any Trademark displayed on the Site without the written permission of Versatile Flooring or a third-party that may own such Trademark. Your misuse of any Trademark displayed on the Site, or any other content on the Site, except as provided in these terms and conditions, is strictly prohibited. You are also advised that Versatile Flooring will aggressively enforce its intellectual property rights to the fullest extent of the law, including seeking of criminal prosecution.",
  "Versatile Flooring has not reviewed the external web sites linked to the Site and is not responsible for the content of any off-Site pages or any other web sites linked to the Site. By creating a link to a third-party web site, Versatile Flooring does not endorse or recommend any products or services offered or information contained at that web site, nor is Versatile Flooring liable for any failure of products or services offered or advertised at those sites. Such third-party may have a privacy policy different from that of Versatile Flooring and the third-party website may provide less security than the Site. Your use of links from the Site to reach other sites is at your own risk.",
  "Any communication or materials you transmit to or through the Site by electronic mail or otherwise, including any data, questions, comments, suggestions, or the like are, and will be treated as, non-confidential and nonproprietary. Except as set forth in our Privacy Policy, anything that you transmit or post to or through the Site may be used by Versatile Flooring for any purpose, including, but not limited to, reproduction, disclosure, transmission, publication, broadcast and posting.",
  "Furthermore, all information submitted to Versatile Flooring through the Site shall be deemed and become the property of Versatile Flooring, and Versatile Flooring shall be free to use any ideas, concepts, know-how, or techniques sent to or through the Site for any purpose whatsoever including, but not limited to, developing, manufacturing, and marketing products using such information, without compensation or acknowledgment to you.",
  "Versatile Flooring may at any time revise these Terms and Conditions by updating this posting. You are bound by any such revisions and should therefore periodically visit this page to review the then current Terms and Conditions. Requests for permission to reproduce the copyrighted material contained on the Site should be sent to the address listed in the following section.",
];

const infringementRequirements = [
  "A) A physical or electronic signature of a person authorized to act on behalf of the owner of an exclusive right that is allegedly infringed;",
  "B) Identification of the copyrighted work claimed to have been infringed, or, if multiple copyrighted works are covered by a single notification, a representative list of such works;",
  "C) Identification of the material that is claimed to be infringing or to be the subject of infringing activity and that is to be removed or access to which is to be disabled, and information reasonably sufficient to permit Versatile Flooring to locate the material;",
  "D) Information reasonably sufficient to permit Versatile Flooring to contact the complaining party, such as an address, telephone number, and, if available, an e-mail address where the complaining party may be contacted;",
  "E) A statement that the complaining party has a good faith belief that use of the material in the manner complained of is not authorized by the copyright owner; and",
  "F) A statement that the information in the notification is accurate, and under penalty of perjury, that the complaining party is, or is authorized to act on behalf of, the owner of an exclusive right that is allegedly infringed.",
];

const responsibilities = [
  "You are responsible for maintaining the confidentiality of your account number and/or password and all other account numbers. You are responsible for all uses of your account, whether or not actually or expressly authorized by you.",
  "Users alone are responsible for the contents of the messages they communicate when using our services and as well as the consequences of any such messages. You agree that you will not use our services for chain letters, junk mail, “spamming”, or commercial solicitation or to engage in illegal activities. You represent and warrant that any material you post to or through the Site does not infringe or misappropriate any copyright, trademark, patent, publicity, privacy or other proprietary right of any person. You further agree not to use our services to send any messages or materials that are unlawful or that give rise to civil liability, including but not limited to defamatory, libelous or infringing materials or materials containing computer viruses, Trojan Horses or any other software code designed, intended or likely to cause damage to computer hardware, software or data of Versatile Flooring or any third-party. You hereby consent to Versatile Flooring accessing your account and records on a case-by-case basis to investigate complaints or other allegations or abuse. Versatile Flooring will not disclose the existence or occurrence of such an investigation unless required by law. Violation of these terms may result in immediate deletion of a user’s account.",
  "Information posted to or entered into any message centers, message boards, forums or bulletin boards provided on this Site are public and not private communications. Although Versatile Flooring reserves the right to remove without notice any such communications for any reason, Versatile Flooring has no obligation to delete content that you may find objectionable or offensive.",
  "Versatile Flooring may modify or discontinue any services provided through this Site or your account, with or without notice, without liability to you, any other user or any third-party. Versatile Flooring the right to terminate your account if you have provided us with false or misleading registration information, interfered with other users or the administration of Versatile Flooring services or violated these Terms and Conditions.",
];

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-background text-foreground">
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Terms and Conditions</span>
        </div>
      </div>

      <section className="border-b border-border bg-white">
        <div className="mx-auto max-w-4xl px-4 py-14 md:py-20">
          <div className="font-script text-3xl text-brand">Legal</div>
          <h1 className="mt-2 font-serif text-4xl font-semibold md:text-5xl">
            Internet Terms and Conditions
          </h1>
          <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Versatile Flooring (Versatile Flooring) maintains this site (the “Site”) for your
              personal information, education and communication. Please feel free to browse through
              the Site. You may download material displayed on the Site for your personal use only,
              provided you also retain all copyright and other proprietary notices contained on the
              material. You may not, however, distribute, reproduce, modify, transmit, reuse,
              report, or use the content of the Site for public or commercial purposes, including
              the text, images, audio, and video without Versatile Flooring express, prior written
              permission. Your access to and use of the Site is also subject to the following terms
              and conditions (“Terms and Conditions”) and all applicable laws. By accessing and
              browsing the Site, you accept, without limitation or qualification, the Terms and
              Conditions.
            </p>
            <p>
              In addition to these Terms and Conditions, please also read our{" "}
              <Link href="/privacy-policy" className="text-brand hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-4xl space-y-12 px-4">
          <section>
            <h2 className="font-serif text-2xl font-semibold">Terms and Conditions</h2>
            <ul className="mt-5 space-y-4 pl-5 leading-relaxed text-muted-foreground">
              {terms.map((term) => (
                <li key={term} className="list-disc marker:text-brand">
                  {term}
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-4 leading-relaxed text-muted-foreground">
            {generalParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section className="rounded border border-border bg-cream p-6 md:p-8">
            <p className="leading-relaxed text-muted-foreground">
              Claims of copyright infringement, with the requisite material listed below, should be
              directed to:
            </p>
            <div className="mt-5 space-y-1 text-sm">
              <div className="font-semibold text-foreground">Versatile Flooring</div>
              <div className="text-muted-foreground">1144, Speers Rd, Oakville</div>
            </div>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              A notification of claimed infringement must be in the form of a written communication
              provided to the agent that includes substantially the following:
            </p>
            <ul className="mt-5 space-y-3 leading-relaxed text-muted-foreground">
              {infringementRequirements.map((requirement) => (
                <li key={requirement}>{requirement}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-semibold">RESPONSIBILITIES</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted-foreground">
              {responsibilities.map((responsibility) => (
                <p key={responsibility}>{responsibility}</p>
              ))}
            </div>
          </section>

          <section className="border-t border-border pt-8 text-sm text-muted-foreground">
            Copyright © 2026 |{" "}
            <Link href="/privacy-policy" className="text-brand hover:underline">
              Privacy Policy
            </Link>
          </section>
        </div>
      </section>
    </div>
  );
}
