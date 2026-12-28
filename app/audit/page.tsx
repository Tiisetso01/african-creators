import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle, Clock, FileSpreadsheet, Layers, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { buildBreadcrumbJsonLd, CONTACT_INFO, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Book a Free Business Efficiency Audit (30-Min Workflow Review)",
  description:
    "Book a free 30-minute Business Efficiency Audit with African Creators. We review your manual spreadsheets, quoting, invoicing, and Sage/Xero bottlenecks and map a clear automation blueprint.",
  keywords: [
    "business efficiency audit South Africa",
    "workflow automation consultation South Africa",
    "African Creators efficiency audit",
    "business systems audit Cape Town",
  ],
  alternates: {
    canonical: `${SITE_URL}/audit`,
  },
};

const auditDeliverables = [
  {
    icon: Clock,
    title: "1. Bottleneck & Time-Leak Diagnosis",
    description:
      "We trace one high-friction process end to end — quoting, client onboarding, invoicing, or reporting — and quantify where staff hours and leads are slipping.",
  },
  {
    icon: Layers,
    title: "2. Connected System Blueprint",
    description:
      "You get a plain-English architecture showing how your existing software (Sage, Xero, spreadsheets, WhatsApp, email) can connect cleanly without disrupting daily work.",
  },
  {
    icon: FileSpreadsheet,
    title: "3. Clear Scope & ROI Priority",
    description:
      "If building a custom workflow makes commercial sense, we provide a transparent, fixed-scope roadmap starting with the fastest payback win.",
  },
];

export default function EfficiencyAuditPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Free Efficiency Audit", url: `${SITE_URL}/audit` },
  ]);

  return (
    <div className="flex flex-col min-h-screen pt-36 pb-28 px-6 bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="container mx-auto max-w-6xl space-y-20">
        {/* Top Intro */}
        <header className="max-w-3xl space-y-6">
          <nav aria-label="Breadcrumb" className="text-sm text-foreground/65">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary font-medium">Efficiency Audit</li>
            </ol>
          </nav>

          <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/35 bg-primary/10 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-primary">
            30-Minute Operational Review &bull; Free &amp; No Obligation
          </p>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
            Book your Business Efficiency Audit.
          </h1>
          <p className="text-xl text-foreground/85 leading-relaxed text-pretty">
            You do not need a 50-page technical spec to start automating. Walk
            us through the manual spreadsheet, delayed quoting, or repetitive
            back-office admin slowing your team down — and we will show you
            exactly how to turn it into a reliable system.
          </p>
        </header>

        {/* Main Grid: What You Get + Audit Booking Form */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-5">
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-primary">
                What happens on the call
              </h2>
              <div className="space-y-5">
                {auditDeliverables.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="bg-[#111111] border border-white/15 rounded-xl p-6 space-y-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className="h-5 w-5 text-primary shrink-0"
                          aria-hidden="true"
                        />
                        <h3 className="text-lg font-bold text-foreground">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-base text-foreground/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#111111] border border-primary/30 rounded-xl p-6 space-y-4">
              <h3 className="text-lg font-serif font-bold text-foreground">
                Who this audit is built for
              </h3>
              <ul className="space-y-2.5 text-base text-foreground/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle
                    className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Founders &amp; directors tired of operations depending on
                    one key person&apos;s memory
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle
                    className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Operations &amp; finance teams re-keying data between
                    spreadsheets, WhatsApp, and Sage or Xero
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle
                    className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Service businesses losing leads to slow manual quoting
                  </span>
                </li>
              </ul>

              <div className="pt-3 border-t border-white/10">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base font-semibold text-primary hover:underline"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Prefer WhatsApp? Message {CONTACT_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              contextPrefix="Efficiency Audit Request"
              submitLabel="Request Free Efficiency Audit"
              messageLabel="Which manual workflow or bottleneck costs your team the most time?"
              messagePlaceholder="Example: Our staff spend 2 hours a day copying enquiries from WhatsApp/email into quotes and re-typing invoices into Sage/Xero..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
