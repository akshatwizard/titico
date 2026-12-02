"use client";
import Section from "@/src/components/ui/section";
import Wrapper from "@/src/components/ui/wrapper";
import { FadeUp } from "@/src/lib/fade_up";
import Link from "next/link";

export default function PrivacyPolicyPage() {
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
                Privacy Policy
              </h1>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="font-pop font-light text-cont text-lg leading-relaxed">
                This page explains how Titico Textiles uses information you send through this website. Last updated: 2 December 2026.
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
                <h2 className="font-yeseva text-dark text-2xl mb-3">Who we are</h2>
                <p>
                  This website is operated by Titico Textiles, Weaving Lane, Peeli Kothi, Varanasi – 221001, Uttar Pradesh, India. For privacy questions, email{" "}
                  <a href="mailto:info@titicoexports.com" className="text-dark underline decoration-gold/50 hover:text-gold">
                    info@titicoexports.com
                  </a>
                  , WhatsApp{" "}
                  <a href="https://wa.me/919554954002" className="text-dark underline decoration-gold/50 hover:text-gold">
                    +91 95549 54002
                  </a>
                  , or call the office at{" "}
                  <a href="tel:+915422401608" className="text-dark underline decoration-gold/50 hover:text-gold">
                    +91-542-2401608
                  </a>
                  (Monday–Saturday, 10:00 AM to 7:00 PM IST).
                </p>
                <p className="mt-3">
                  We have not published a registered company name or registration number on this website. For privacy questions, please use the contact details above.
                </p>
              </section>

              <section>
                <h2 className="font-yeseva text-dark text-2xl mb-3">Information you give us</h2>
                <p>
                  If you use the enquiry forms on this website, you may send us your name, company or brand name, email address, phone number, country, type of enquiry, and a message about your requirement (for example fabric type, quantity, or timeline). We use this information to reply to your enquiry, discuss capabilities, and propose a sample plan. The contact page states that we aim to respond within one working day, and that we never share your details.
                </p>
              </section>

              <section>
                <h2 className="font-yeseva text-dark text-2xl mb-3">Information collected automatically</h2>
                <p>
                  This website uses Google Analytics (measurement ID G-KS0FKXDHJT) to understand how the site is used. Google may collect technical information such as your browser type, pages visited, and a device identifier, as described in Google&apos;s own documentation. You can use your browser settings to block or delete cookies, and Google provides tools to opt out of Analytics.
                </p>
              </section>

              <section>
                <h2 className="font-yeseva text-dark text-2xl mb-3">How we use and keep information</h2>
                <p>
                  We use enquiry details to respond to you and to handle sample, export, or custom-weave requests. We do not use the contact form to send marketing unless you have asked us to. Enquiry details are retained only as long as needed to respond to your enquiry. The website is hosted by our hosting provider, and enquiry emails are sent through our email delivery service.
                </p>
              </section>

              <section>
                <h2 className="font-yeseva text-dark text-2xl mb-3">Your choices</h2>
                <p>
                  You can ask us to access, correct, or delete the information you have sent us by emailing{" "}
                  <a href="mailto:info@titicoexports.com" className="text-dark underline decoration-gold/50 hover:text-gold">
                    info@titicoexports.com
                  </a>
                  . If you are not satisfied with our response, you may also contact the appropriate data-protection authority in your country.
                </p>
              </section>

              <section>
                <h2 className="font-yeseva text-dark text-2xl mb-3">Changes</h2>
                <p>
                  If this policy changes, we will update this page. The contact form and footer of the website link here.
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
