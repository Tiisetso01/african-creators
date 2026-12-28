import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  buildBreadcrumbJsonLd,
  INDUSTRIES,
  SERVICES,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "Business Automation, Custom Software & Integration Services",
  description:
    "Explore African Creators' B2B engineering services in South Africa: workflow automation, custom internal business software, Sage & Xero integrations, and client portals.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
};

export default function ServicesIndexPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Services", url: `${SITE_URL}/services` },
  ]);

  return (
    <div className="flex flex-col min-h-screen pt-36 pb-28 px-6 bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="container mx-auto max-w-6xl space-y-20">
        {/* Header */}
        <header className="max-w-3xl space-y-6">
          <nav aria-label="Breadcrumb" className="text-sm text-foreground/65">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary font-medium">Services</li>
            </ol>
          </nav>

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            B2B Systems Engineering &bull; South Africa
          </p>
          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
            Custom software &amp; workflow automation built around your operations.
          </h1>
          <p className="text-xl text-foreground/85 leading-relaxed text-pretty">
            African Creators designs, builds, and integrates operational systems
            that remove repetitive manual administration, connect disconnected
            software, and help growing organizations scale without chaos.
          </p>
        </header>

        {/* Services Grid */}
        <section aria-label="Core Services" className="grid md:grid-cols-2 gap-8">
          {SERVICES.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group bg-[#111111] rounded-2xl p-8 md:p-10 border border-white/15 border-t-2 border-t-primary hover:border-primary/60 transition-all flex flex-col justify-between space-y-8"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-serif italic text-4xl font-bold text-primary">
                    {service.number}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground/65">
                    {service.eyebrow}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h2>
                <p className="text-lg text-foreground/85 leading-relaxed">
                  {service.summary}
                </p>
                <ul className="pt-2 space-y-2 text-base text-foreground/80">
                  {service.deliverables.slice(0, 3).map((d) => (
                    <li key={d.title} className="flex items-center gap-2.5">
                      <span
                        className="h-1.5 w-1.5 rotate-45 bg-primary shrink-0"
                        aria-hidden="true"
                      />
                      <span>{d.title}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="inline-flex items-center text-base font-semibold text-primary">
                View full service breakdown
                <ArrowRight
                  className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </section>

        {/* Sector Cross-Links */}
        <section className="space-y-8 pt-6 border-t border-white/15">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Sector Blueprints
            </p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              Explore industry-specific workflows
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group bg-[#111111] rounded-xl p-7 border border-white/15 hover:border-primary/60 transition-colors space-y-3"
              >
                <h3 className="text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                  {industry.shortTitle}
                </h3>
                <p className="text-base text-foreground/80 leading-relaxed">
                  {industry.headline}
                </p>
                <span className="inline-flex items-center text-sm font-semibold text-primary pt-1">
                  Read blueprint{" "}
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="bg-[#111111] border border-primary/35 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Not sure where to start?
            </p>
            <h2 className="text-3xl font-serif font-bold text-foreground">
              Book a free 30-minute Efficiency Audit.
            </h2>
            <p className="text-lg text-foreground/85">
              Show us the manual spreadsheet or workflow slowing your team down,
              and we will map out the simplest, highest-ROI system to fix it.
            </p>
          </div>
          <Link href="/audit" className="shrink-0">
            <Button
              size="lg"
              className="rounded-full font-bold uppercase tracking-wider min-h-14 px-9 text-base cursor-pointer"
            >
              Book Efficiency Audit{" "}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </section>
      </div>
    </div>
  );
}
