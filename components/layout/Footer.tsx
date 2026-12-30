import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/15 py-16 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 pb-12 border-b border-white/15">
          <div className="space-y-4 max-w-sm">
            <Link href="/" className="inline-block group">
              <Logo />
            </Link>
            <p className="text-base text-foreground/90 leading-relaxed">
              Custom software, automated workflows, and websites built around how your organization operates.
            </p>
            <p className="font-serif italic text-base text-primary">
              Save time. Reduce costs. Enable growth.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 text-base w-full md:w-auto">
            <div className="space-y-3">
              <div className="font-semibold text-foreground">Navigation</div>
              <ul className="space-y-2.5 text-foreground/85">
                <li>
                  <Link href="/services" className="hover:text-primary transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/services/sage-xero-integrations"
                    className="hover:text-primary transition-colors"
                  >
                    Sage &amp; Xero Integrations
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-primary transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <div className="font-semibold text-foreground">Legal</div>
              <ul className="space-y-2.5 text-foreground/85">
                <li>
                  <Link href="/privacy" className="hover:text-primary transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-primary transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <div className="font-semibold text-foreground">Direct Contact</div>
              <ul className="space-y-2.5 text-foreground/85">
                <li>
                  <a href="tel:+27763540378" className="hover:text-primary transition-colors">
                    +27 76 354 0378
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/27763540378"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors"
                  >
                    WhatsApp Us
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:tiisetso@africancreators.co.za"
                    className="hover:text-primary transition-colors"
                  >
                    tiisetso@africancreators.co.za
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-sm text-foreground/75">
          <p>&copy; {new Date().getFullYear()} African Creators. All rights reserved.</p>
          <p>South Africa</p>
        </div>
      </div>
    </footer>
  );
}
