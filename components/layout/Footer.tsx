import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { CONTACT_INFO, INDUSTRIES, SERVICES } from "@/lib/seo";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/15 py-16 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 pb-12 border-b border-white/15">
          {/* Brand Disambiguation & Summary */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block group">
              <Logo />
            </Link>
            <p className="text-base text-foreground/90 leading-relaxed">
              South African B2B custom business software, back-office workflow
              automation, Sage &amp; Xero integrations, and client portals
              headquartered in {CONTACT_INFO.city}.
            </p>
            <p className="font-serif italic text-base text-primary">
              Save time. Reduce costs. Enable growth.
            </p>
          </div>

          {/* Sitewide SEO Link Architecture */}
          <div className="lg:col-span-8 grid sm:grid-cols-3 gap-10 text-base">
            <div className="space-y-3">
              <div className="font-semibold text-foreground">What We Build</div>
              <ul className="space-y-2.5 text-foreground/80">
                {SERVICES.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <div className="font-semibold text-foreground">Industries</div>
              <ul className="space-y-2.5 text-foreground/80">
                {INDUSTRIES.map((industry) => (
                  <li key={industry.slug}>
                    <Link
                      href={`/industries/${industry.slug}`}
                      className="hover:text-primary transition-colors"
                    >
                      {industry.shortTitle}
                    </Link>
                  </li>
                ))}
                <li className="pt-2">
                  <Link
                    href="/audit"
                    className="text-primary font-medium hover:underline"
                  >
                    Free Efficiency Audit &rarr;
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="font-semibold text-foreground">
                Company &amp; Contact
              </div>
              <ul className="space-y-2.5 text-foreground/80">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-primary transition-colors"
                  >
                    About African Creators
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="hover:text-primary transition-colors"
                  >
                    Contact ({CONTACT_INFO.city}, SA)
                  </Link>
                </li>
                <li>
                  <a
                    href={`tel:${CONTACT_INFO.phoneE164}`}
                    className="hover:text-primary transition-colors"
                  >
                    {CONTACT_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={CONTACT_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    WhatsApp Direct
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="hover:text-primary transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </li>
                <li className="pt-2 flex items-center gap-4 text-sm font-medium">
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="text-foreground/85 hover:text-primary transition-colors"
                  >
                    LinkedIn &nearr;
                  </a>
                  <a
                    href={CONTACT_INFO.tiktokUrl}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="text-foreground/85 hover:text-primary transition-colors"
                  >
                    TikTok &nearr;
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-sm text-foreground/75">
          <p>
            &copy; {new Date().getFullYear()} African Creators — Business
            Systems &amp; Software ({CONTACT_INFO.city},{" "}
            {CONTACT_INFO.country}). All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="hover:text-primary transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-primary transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
