import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  buildBreadcrumbJsonLd,
  CONTACT_INFO,
  SERVICES,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  title: "About African Creators | B2B Software & Systems Agency (South Africa)",
  description:
    "Learn about African Creators — a South African B2B custom business software and workflow automation engineering firm founded in Cape Town by Tiisetso Mmaboko.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

const principles = [
  {
    title: "Systems over individual memory",
    description:
      "If one person taking leave brings operations to a standstill, that is an architectural risk. We codify business knowledge into documented, automated systems the whole team can execute.",
  },
  {
    title: "Connect before replacing",
    description:
      "Your team does not need ten more disconnected subscriptions. Whenever possible, we integrate and automate around the accounting, messaging, and operational software you already trust.",
  },
  {
    title: "Engineered for real staff adoption",
    description:
      "A system only delivers ROI if non-technical staff actually enjoy using it. We strip out clutter, mirror your exact business terminology, and train your team thoroughly.",
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "About African Creators", url: `${SITE_URL}/about` },
  ]);

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: `${SITE_URL}/about`,
    name: "About African Creators — Business Systems & Custom Software Engineering",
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      <div className="container mx-auto max-w-5xl space-y-20">
        <header className="space-y-6 max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-foreground/65">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary font-medium">About</li>
            </ol>
          </nav>

          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Cape Town, South Africa &bull; B2B Systems Engineering
          </p>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
            We engineer the operational backbone behind growing African businesses.
          </h1>

          <p className="text-xl md:text-2xl text-foreground/85 leading-relaxed text-pretty">
            <strong className="text-foreground font-semibold">
              African Creators
            </strong>{" "}
            is a South African custom software development and business workflow
            automation firm headquartered in Cape Town. We partner with
            commercial organizations across South Africa and the continent to
            eliminate repetitive manual administration, connect disconnected
            software, and build tailored internal systems.
          </p>
        </header>

        {/* Clear Disambiguation & Mission Box */}
        <section className="bg-[#111111] border border-primary/35 rounded-2xl p-8 md:p-10 space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Our Focus
          </p>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
            Creators of enterprise &amp; SME operational technology — not a social-media agency.
          </h2>
          <p className="text-lg text-foreground/85 leading-relaxed">
            Our name reflects a simple conviction: African businesses should not
            have to force their operations into clunky, overpriced foreign
            templates or run critical departments on fragile spreadsheets.
            Founded by{" "}
            <strong className="text-foreground font-semibold">
              {CONTACT_INFO.founder}
            </strong>
            , African Creators engineers bespoke B2B software, back-office
            automations, Sage and Xero integrations, and client portals built
            for the way local businesses actually operate.
          </p>
        </section>

        {/* Engineering Principles */}
        <section className="space-y-10">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
              Operating Philosophy
            </p>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
              How we think about business systems.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {principles.map((item, idx) => (
              <div
                key={item.title}
                className="bg-[#111111] border border-white/15 rounded-2xl p-8 space-y-4"
              >
                <span className="font-serif italic text-4xl font-bold text-primary block">
                  0{idx + 1}
                </span>
                <h3 className="text-2xl font-serif font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-base sm:text-lg text-foreground/85 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Capabilities Quick List */}
        <section className="space-y-8 pt-6 border-t border-white/15">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
            What our team builds
          </h2>
          <div className="grid sm:grid-cols-2 gap-5">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-[#111111] border border-white/15 hover:border-primary/60 rounded-xl p-6 transition-colors flex items-center justify-between gap-4"
              >
                <div>
                  <div className="text-xs font-mono text-primary mb-1">
                    {service.number}
                  </div>
                  <div className="text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                    {service.shortTitle}
                  </div>
                </div>
                <ArrowRight
                  className="h-5 w-5 text-primary shrink-0 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#111111] border border-white/15 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-3xl font-serif font-bold text-foreground">
              Save time. Reduce costs. Enable growth.
            </h2>
            <p className="text-lg text-foreground/85">
              Speak directly with our engineering team in Cape Town about
              automating your highest-friction business workflow.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/audit">
              <Button
                size="lg"
                className="rounded-full font-bold uppercase tracking-wider min-h-14 px-9 text-base cursor-pointer"
              >
                Book Efficiency Audit{" "}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
