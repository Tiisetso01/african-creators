import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FaqSection } from "@/components/seo/FaqSection";
import {
  buildBreadcrumbJsonLd,
  getServiceBySlug,
  SERVICES,
  SITE_URL,
} from "@/lib/seo";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  const canonicalUrl = `${SITE_URL}/services/${service.slug}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${service.metaTitle} | African Creators`,
      description: service.metaDescription,
      url: canonicalUrl,
      type: "website",
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);
  const pageUrl = `${SITE_URL}/services/${service.slug}`;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Services", url: `${SITE_URL}/services` },
    { name: service.shortTitle, url: pageUrl },
  ]);

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.shortTitle,
    description: service.summary,
    url: pageUrl,
    provider: {
      "@id": `${SITE_URL}/#organization`,
    },
    areaServed: {
      "@type": "Country",
      name: "South Africa",
    },
  };

  return (
    <div className="flex flex-col min-h-screen pt-36 pb-24 bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero */}
      <section className="px-6 pb-20 border-b border-white/15">
        <div className="container mx-auto max-w-5xl space-y-8">
          <nav aria-label="Breadcrumb" className="text-sm text-foreground/65">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-primary transition-colors"
                >
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary font-medium">{service.shortTitle}</li>
            </ol>
          </nav>

          <div className="space-y-5 max-w-4xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {service.eyebrow} &bull; South Africa
            </p>
            <h1 className="text-4xl sm:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
              {service.headline}
            </h1>
            <p className="text-xl md:text-2xl text-foreground/85 leading-relaxed text-pretty">
              {service.summary}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link href="/audit">
              <Button
                size="lg"
                className="w-full sm:w-auto rounded-full font-bold uppercase tracking-wider min-h-14 px-9 text-base cursor-pointer"
              >
                Book a Free Efficiency Audit{" "}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto rounded-full border-white/25 text-foreground hover:border-primary hover:bg-primary/10 hover:text-primary font-semibold uppercase tracking-wider min-h-14 px-8 text-base cursor-pointer"
              >
                Discuss Your Project
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Bottlenecks vs Outcomes */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-[#111111] border border-white/15 rounded-2xl p-8 md:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <XCircle
                className="h-6 w-6 text-red-400 shrink-0"
                aria-hidden="true"
              />
              <h2 className="text-2xl font-serif font-bold text-foreground">
                {service.problemTitle}
              </h2>
            </div>
            <ul className="space-y-4">
              {service.problems.map((problem) => (
                <li key={problem} className="flex items-start gap-3.5">
                  <span
                    className="text-red-400 font-bold text-lg leading-snug shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    &times;
                  </span>
                  <span className="text-lg text-foreground/85 leading-relaxed">
                    {problem}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#111111] border border-primary/35 rounded-2xl p-8 md:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <CheckCircle
                className="h-6 w-6 text-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <h2 className="text-2xl font-serif font-bold text-foreground">
                Operational Impact
              </h2>
            </div>
            <ul className="space-y-4">
              {service.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3.5">
                  <span
                    className="text-emerald-400 font-bold text-lg leading-snug shrink-0 mt-0.5"
                    aria-hidden="true"
                  >
                    &#10003;
                  </span>
                  <span className="text-lg text-foreground/95 leading-relaxed">
                    {outcome}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* What We Engineer / Deliverables */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-5xl space-y-12">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              What We Deliver
            </p>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
              Engineered for everyday reliability.
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {service.deliverables.map((item, idx) => (
              <div
                key={item.title}
                className="bg-[#111111] border border-white/15 border-l-2 border-l-primary rounded-2xl p-8 space-y-3"
              >
                <span className="text-xs font-mono uppercase tracking-widest text-primary">
                  Module 0{idx + 1}
                </span>
                <h3 className="text-2xl font-serif font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="text-lg text-foreground/85 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service-specific FAQs */}
      <FaqSection
        title={`Questions about ${service.shortTitle}`}
        subtitle="Practical answers for business owners, operations managers, and finance leads."
        faqs={service.faqs}
        groupName={`faq-${service.slug}`}
      />

      {/* Related Services + Audit CTA */}
      <section className="px-6 pt-8">
        <div className="container mx-auto max-w-5xl space-y-14">
          <div className="bg-[#111111] border border-primary/35 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Next Step
              </p>
              <h2 className="text-3xl font-serif font-bold text-foreground">
                Ready to eliminate this bottleneck?
              </h2>
              <p className="text-lg text-foreground/85">
                Book a 30-minute Efficiency Audit with African Creators. We will
                review your current workflow and outline a clear, fixed-scope
                plan.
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
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-serif font-bold text-foreground">
              Related capabilities
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="group bg-[#111111] border border-white/15 hover:border-primary/60 rounded-xl p-6 transition-colors space-y-3"
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                    {other.number}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-foreground group-hover:text-primary transition-colors">
                    {other.shortTitle}
                  </h3>
                  <p className="text-sm text-foreground/75 line-clamp-3">
                    {other.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
