"use client";
import Section from "@/src/components/ui/section";
import Wrapper from "@/src/components/ui/wrapper";
import { FadeUp } from "@/src/lib/fade_up";
import Link from "next/link";

export default function TermsPage() {
  return (
    <main>
      <Section className="bg-cream">
        <Wrapper className="lg:py-20 py-16 gap-0">
          <div className="max-w-2xl">
            <FadeUp>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-7 h-px bg-gold" />
                <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-gold">
                  Titico Textiles
                </span>
                <div className="w-7 h-px bg-gold" />
              </div>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h1 className="font-yeseva text-dark text-5xl lg:text-6xl leading-[1.1] mb-5">
                Terms
              </h1>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="font-pop font-light text-cont text-lg leading-relaxed">
                These terms apply when you use https://www.titicoexports.com and when you send an enquiry to Titico Textiles. Last updated: 2 December 2026. {"{{NEEDS_INPUT: confirm this date and the legal entity name if it differs from Titico Textiles}}"}
              </p>
            </FadeUp>
          </div>
        </Wrapper>
      </Section>

      <Section className="bg-[#f3ede4]">
        <Wrapper>
          <FadeUp>
            <div className="max-w-2xl flex flex-col gap-8 font-pop font-light text-cont text-base leading-relaxed">
              <section>
                <h2 className="font-yeseva text-dark text-2xl mb-3">The website</h2>
                <p>
                  This website presents Titico Textiles, a manufacturer and exporter of fabrics from Varanasi, India (established 1978), with an address at Weaving Lane, Peeli Kothi, Varanasi – 221001, Uttar Pradesh, India. Information on the site (including collections, capacities, and response times) is provided so that you can learn about us and get in touch. It is not a binding offer to sell a specific fabric or quantity until we confirm that in writing.
                </p>
              </section>

              <section>
                <h2 className="font-yeseva text-dark text-2xl mb-3">Enquiries and samples</h2>
                <p>
                  You can request a fabric sample, a bulk or export quote, a custom weave, private-label garments, or a general question through the contact form or by emailing{" "}
                  <a href="mailto:info@titicoexports.com" className="text-dark underline decoration-gold/50 hover:text-gold">
                    info@titicoexports.com
                  </a>
                  . The website states that we aim to respond to every inquiry within one working day and that a first sample typically takes 7–10 days. Those timings are our usual practice, not a guaranteed service level. Prices, quantities, shipping terms, and sample costs, if any, will be confirmed in our reply. {"{{NEEDS_INPUT: sample charges, payment terms, and lead times you want to make contractual}}"}
                </p>
              </section>

              <section>
                <h2 className="font-yeseva text-dark text-2xl mb-3">Use of the site</h2>
                <p>
                  Please use the site and the enquiry forms only for genuine business contact. Do not misuse the forms or attempt to disrupt the website. All trademarks, images, and text on this site belong to Titico Textiles or their respective owners and should not be copied for commercial use without permission.
                </p>
              </section>

              <section>
                <h2 className="font-yeseva text-dark text-2xl mb-3">Liability</h2>
                <p>
                  We take care to keep the website accurate, but fabric availability, specifications, and other details can change. {"{{NEEDS_INPUT: any warranty, limitation of liability, or governing law you want to include; none is stated on the current website}}"}
                </p>
              </section>

              <section>
                <h2 className="font-yeseva text-dark text-2xl mb-3">Contact</h2>
                <p>
                  For questions about these terms, contact Titico Textiles at the address above, email{" "}
                  <a href="mailto:info@titicoexports.com" className="text-dark underline decoration-gold/50 hover:text-gold">
                    info@titicoexports.com
                  </a>
                  , WhatsApp{" "}
                  <a href="https://wa.me/919554954002" className="text-dark underline decoration-gold/50 hover:text-gold">
                    +91 95549 54002
                  </a>
                  , or the office number{" "}
                  <a href="tel:+915422401608" className="text-dark underline decoration-gold/50 hover:text-gold">
                    +91-542-2401608
                  </a>
                  (Monday–Saturday, 10:00 AM to 7:00 PM IST). See also our{" "}
                  <Link href="/privacy-policy" className="text-dark underline decoration-gold/50 hover:text-gold">
                    Privacy Policy
                  </Link>
                  .
                </p>
                <p className="mt-6">
                  <Link href="/contact" className="font-mono text-[11px] font-semibold tracking-wide uppercase text-dark hover:text-gold">
                    Back to Contact
                  </Link>
                </p>
              </section>
            </div>
          </FadeUp>
        </Wrapper>
      </Section>
    </main>
  );
}
