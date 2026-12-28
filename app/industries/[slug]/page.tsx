import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, XCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FaqSection } from "@/components/seo/FaqSection";
import {
  buildBreadcrumbJsonLd,
  getIndustryBySlug,
  INDUSTRIES,
  SERVICES,
  SITE_URL,
} from "@/lib/seo";

export function generateStaticParams() {
  return INDUSTRIES.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) return {};

  const canonicalUrl = `${SITE_URL}/industries/${industry.slug}`;
  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    keywords: industry.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${industry.metaTitle} | African Creators`,
      description: industry.metaDescription,
      url: canonicalUrl,
      type: "website",
    },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);
  if (!industry) notFound();

  const pageUrl = `${SITE_URL}/industries/${industry.slug}`;
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", url: SITE_URL },
    { name: "Services", url: `${SITE_URL}/services` },
    { name: industry.shortTitle, url: pageUrl },
  ]);

  return (
    <div className="flex flex-col min-h-screen pt-36 pb-24 bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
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
                  href="/#industries"
                  className="hover:text-primary transition-colors"
                >
                  Industries
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-primary font-medium">{industry.shortTitle}</li>
            </ol>
          </nav>

          <div className="space-y-5 max-w-4xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              {industry.eyebrow}
            </p>
            <h1 className="text-4xl sm:text-6xl font-serif font-bold text-foreground leading-tight text-balance">
              {industry.headline}
            </h1>
            <p className="text-xl md:text-2xl text-foreground/85 leading-relaxed text-pretty">
              {industry.summary}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <Link href="/audit">
              <Button
                size="lg"
                className="w-full sm:w-auto rounded-full font-bold uppercase tracking-wider min-h-14 px-9 text-base cursor-pointer"
              >
                Book a Sector Efficiency Audit{" "}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Common Bottlenecks */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl space-y-12">
          <div className="bg-[#111111] border border-white/15 rounded-2xl p-8 md:p-10 space-y-6">
            <div className="flex items-center gap-3">
              <XCircle
                className="h-6 w-6 text-red-400 shrink-0"
                aria-hidden="true"
              />
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                Operational bottlenecks we eliminate in {industry.shortTitle}
              </h2>
            </div>
            <ul className="grid md:grid-cols-2 gap-5 pt-2">
              {industry.bottlenecks.map((item) => (
                <li
                  key={item}
                  className="bg-background/60 border border-white/10 rounded-xl p-5 flex items-start gap-3.5"
                >
                  <span
                    className="text-red-400 font-bold text-lg leading-snug shrink-0"
                    aria-hidden="true"
                  >
                    &times;
                  </span>
                  <span className="text-base sm:text-lg text-foreground/85 leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Systems We Build */}
          <div className="space-y-8 pt-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Tailored Architecture
              </p>
              <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground">
                Systems we build for your team.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-7">
              {industry.systemsBuilt.map((sys, idx) => (
                <div
                  key={sys.title}
                  className="bg-[#111111] border border-white/15 border-t-2 border-t-primary rounded-2xl p-8 space-y-4"
                >
                  <span className="font-serif italic text-3xl font-bold text-primary block">
                    0{idx + 1}
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-foreground">
                    {sys.title}
                  </h3>
                  <p className="text-base sm:text-lg text-foreground/85 leading-relaxed">
                    {sys.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        title={`${industry.shortTitle} FAQ`}
        subtitle="How we design and deploy reliable operational systems for your sector."
        faqs={industry.faqs}
        groupName={`faq-${industry.slug}`}
      />

      {/* Services cross-link & CTA */}
      <section className="px-6 pt-6">
        <div className="container mx-auto max-w-5xl space-y-12">
          <div className="bg-[#111111] border border-primary/35 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                Walk us through your current workflow.
              </h2>
              <p className="text-lg text-foreground/85">
                Book a free 30-minute Efficiency Audit and get a concrete
                automation roadmap tailored to your practice or operation.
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

          <div className="flex flex-wrap gap-3">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="px-4 py-2.5 rounded-full border border-white/15 bg-[#111111] text-sm text-foreground/85 hover:border-primary hover:text-primary transition-colors"
              >
                {s.shortTitle} &rarr;
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
