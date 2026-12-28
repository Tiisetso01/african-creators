import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { buildBreadcrumbJsonLd, CONTACT_INFO, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact African Creators | Custom Software & Automation (Cape Town, SA)",
  description:
    "Contact African Creators in Cape Town, South Africa via WhatsApp (+27 76 354 0378), phone, or email (tiisetso@africancreators.co.za) for custom software and business automation.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Contact", url: `${SITE_URL}/contact` },
  ]);

  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${SITE_URL}/contact`,
    name: "Contact African Creators",
    mainEntity: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  return (
    <div className="flex flex-col min-h-screen pt-36 pb-28 px-6 bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <div className="container mx-auto max-w-6xl space-y-16">
        <header className="max-w-3xl space-y-5">
          <nav aria-label="Breadcrumb" className="text-sm text-foreground/65">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary font-medium">Contact</li>
            </ol>
          </nav>

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Cape Town &bull; South Africa
          </p>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
            Talk directly with our systems team.
          </h1>
          <p className="text-xl text-foreground/85 leading-relaxed text-pretty">
            Tell us what manual process you want to automate, integrate, or
            custom-build. We respond to all inquiries within one business day.
          </p>
        </header>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-4">
            <a
              href={CONTACT_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 rounded-xl border border-white/15 bg-[#111111] hover:border-primary/60 transition-colors"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm text-foreground/75 font-medium">
                  WhatsApp Direct
                </div>
                <div className="text-lg font-semibold text-foreground">
                  {CONTACT_INFO.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={`tel:${CONTACT_INFO.phoneE164}`}
              className="flex items-center gap-4 p-5 rounded-xl border border-white/15 bg-[#111111] hover:border-primary/60 transition-colors"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm text-foreground/75 font-medium">
                  Phone
                </div>
                <div className="text-lg font-semibold text-foreground">
                  {CONTACT_INFO.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-4 p-5 rounded-xl border border-white/15 bg-[#111111] hover:border-primary/60 transition-colors"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="text-sm text-foreground/75 font-medium">
                  Email
                </div>
                <div className="text-[15px] sm:text-lg font-semibold text-foreground">
                  {CONTACT_INFO.email}
                </div>
              </div>
            </a>

            <div className="flex items-center gap-4 p-5 rounded-xl border border-white/15 bg-[#111111]">
              <div className="h-12 w-12 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm text-foreground/75 font-medium">
                  Location
                </div>
                <div className="text-lg font-semibold text-foreground">
                  {CONTACT_INFO.city}, {CONTACT_INFO.country}
                </div>
                <div className="text-sm text-foreground/70">
                  Serving organizations nationwide &amp; across Africa
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-1">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="p-4 rounded-xl border border-white/15 bg-[#111111] hover:border-primary/60 transition-colors text-center"
              >
                <div className="text-xs uppercase tracking-widest text-foreground/65">
                  Official Profile
                </div>
                <div className="text-base font-semibold text-primary mt-1">
                  LinkedIn &nearr;
                </div>
              </a>
              <a
                href={CONTACT_INFO.tiktokUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="p-4 rounded-xl border border-white/15 bg-[#111111] hover:border-primary/60 transition-colors text-center"
              >
                <div className="text-xs uppercase tracking-widest text-foreground/65">
                  {CONTACT_INFO.tiktokHandle}
                </div>
                <div className="text-base font-semibold text-primary mt-1">
                  TikTok &nearr;
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
