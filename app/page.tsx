import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  CheckCircle,
  Mail,
  MessageCircle,
  Phone,
  XCircle,
} from "lucide-react";
import { NodeNetwork } from "@/components/ui/NodeNetwork";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { HeroTypewriter } from "@/components/home/HeroTypewriter";
import { ContactForm } from "@/components/forms/ContactForm";
import { FaqSection } from "@/components/seo/FaqSection";
import {
  CONTACT_INFO,
  HOMEPAGE_FAQS,
  INDUSTRIES,
  SERVICES,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "African Creators | Custom Business Software, Workflow Automation & Systems (South Africa)",
  description:
    "African Creators builds custom business software, back-office workflow automations, Sage & Xero integrations, and client portals for companies in Cape Town and across South Africa.",
  alternates: {
    canonical: SITE_URL,
  },
};

function SectionDivider() {
  return (
    <div
      className="flex items-center gap-4 max-w-xs mx-auto py-2"
      aria-hidden="true"
    >
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
      <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
    </div>
  );
}

const manualItems = [
  "Hours spent copying the same client data across WhatsApp, spreadsheets, documents, and accounting tools",
  "Quotes, invoices, and monthly reports taking days instead of minutes to prepare",
  "Critical processes trapped in one employee's memory — slowing operations when key staff take leave",
  "Disconnected software where Sage, Xero, bookings, and records fall out of sync as volume grows",
];

const connectedItems = [
  "Information captured once and synced automatically across your CRM, documents, and Sage or Xero",
  "Instant rule-based quoting, automated invoicing, and client status updates running 24/7",
  "Documented, repeatable operational systems that your entire team can execute from day one",
  "Custom internal software engineered strictly around how your organization actually works",
];

const manualWorkflowChain = [
  "WhatsApp / Email Enquiry",
  "Owner Busy in Meeting",
  "Manual Spreadsheet Quote",
  "Re-type Invoice in Sage / Xero",
  "Chase Bank POP Manually",
];

const automatedWorkflowChain = [
  "24/7 Structured Intake",
  "Instant Scoped Quote",
  "Online Deposit & Booking",
  "Auto Sage / Xero Invoice Sync",
  "Automated Team Dispatch",
];

const steps = [
  {
    number: "01",
    title: "30-Minute Efficiency Audit.",
    description:
      "You walk us through the spreadsheets, admin bottlenecks, or manual steps slowing your team down, and we map a clear system blueprint before you commit.",
  },
  {
    number: "02",
    title: "Engineer around your team.",
    description:
      "We build custom software and automations tailored to your exact operational rules, connecting cleanly with Sage, Xero, WhatsApp, and tools your staff already use.",
  },
  {
    number: "03",
    title: "Launch, train & scale.",
    description:
      "We deploy into production, train your staff so everyone is confident from day one, and support your systems as your organization grows.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen relative bg-background overflow-x-hidden">
      {/* ══════════════════════════════════════════════════════
          HERO (SSR-Indexed Headline + Preserved Visual Identity)
      ══════════════════════════════════════════════════════ */}
      <section
        id="top"
        className="relative pt-40 pb-28 md:pt-56 md:pb-40 px-6 isolate grid-bg overflow-hidden"
      >
        <div
          className="absolute inset-0 -z-10 pointer-events-none"
          aria-hidden="true"
        >
          <NodeNetwork />
        </div>

        <div
          className="absolute inset-x-0 top-0 -z-10 h-[700px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(197,160,89,0.09),transparent)] pointer-events-none"
          aria-hidden="true"
        />

        <div
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background pointer-events-none"
          aria-hidden="true"
        />

        <div className="container mx-auto relative z-10 max-w-5xl text-center space-y-9">
          <Reveal delay={0.05}>
            <p className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Business Systems &amp; Workflow Automation &bull; South Africa
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <HeroTypewriter />
          </Reveal>

          <Reveal delay={0.25}>
            <p className="text-xl md:text-2xl text-foreground/90 max-w-3xl mx-auto leading-relaxed text-pretty">
              <strong className="text-foreground font-semibold">
                African Creators
              </strong>{" "}
              engineers custom business software, back-office workflow
              automations,{" "}
              <span className="text-foreground font-medium">
                Sage &amp; Xero integrations
              </span>
              , and client portals that turn{" "}
              <span className="text-primary font-semibold">
                hours of manual admin into minutes.
              </span>
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-3">
              <Link href="/audit">
                <Button
                  size="lg"
                  className="w-full sm:w-auto rounded-full font-bold uppercase tracking-wider shadow-[0_0_40px_-8px_rgba(197,160,89,0.4)] min-h-14 px-9 text-base hover:shadow-[0_0_60px_-8px_rgba(197,160,89,0.6)] transition-shadow duration-500 cursor-pointer"
                >
                  Book a Free Efficiency Audit{" "}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/#services">
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto rounded-full border-white/25 text-foreground hover:border-primary hover:bg-primary/10 hover:text-primary font-semibold uppercase tracking-wider min-h-14 px-8 text-base cursor-pointer"
                >
                  See What We Build{" "}
                  <ArrowDown className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          THE PROBLEM & WORKFLOW CONTRAST
      ══════════════════════════════════════════════════════ */}
      <section id="problem" className="py-24 md:py-32 px-6">
        <div className="container mx-auto max-w-6xl space-y-16">
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Systems vs. Memory
            </p>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary leading-tight text-balance">
              The hidden cost of manual work.
            </h2>
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed text-pretty">
              Growing businesses across South Africa lose hours every week to
              repetitive data entry, slow quoting, and disconnected tools.
              Off-the-shelf software forces your staff to change how they work.{" "}
              <strong className="text-foreground font-semibold">
                We build connected systems around your exact process instead.
              </strong>
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#111111] rounded-2xl p-8 md:p-10 border border-white/15 space-y-6">
              <div className="flex items-center gap-3.5">
                <XCircle
                  className="w-6 h-6 text-red-400 shrink-0"
                  aria-hidden="true"
                />
                <h3 className="text-2xl font-serif font-bold text-foreground">
                  Manual &amp; Fragmented
                </h3>
              </div>
              <ul className="space-y-4">
                {manualItems.map((item) => (
                  <li key={item} className="flex items-start gap-4">
                    <span
                      className="text-red-400 font-bold shrink-0 mt-0.5 text-xl leading-snug"
                      aria-hidden="true"
                    >
                      &times;
                    </span>
                    <span className="text-lg text-foreground/90 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#111111] rounded-2xl p-8 md:p-10 border border-primary/35 space-y-6">
              <div className="flex items-center gap-3.5">
                <CheckCircle
                  className="w-6 h-6 text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <h3 className="text-2xl font-serif font-bold text-foreground">
                  Connected &amp; Automated
                </h3>
              </div>
              <ul className="space-y-4">
                {connectedItems.map((item) => (
                  <li key={item} className="flex items-start gap-4">
                    <span
                      className="text-emerald-400 font-bold shrink-0 mt-0.5 text-xl leading-snug"
                      aria-hidden="true"
                    >
                      &#10003;
                    </span>
                    <span className="text-lg text-foreground/95 leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Concrete End-to-End Pipeline Contrast */}
          <div className="bg-[#0D0D0E] border border-white/15 rounded-2xl p-8 md:p-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary mb-2">
                  Real Operational Example
                </p>
                <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground">
                  From a 7-hour manual delay to an instant automated pipeline
                </h3>
              </div>
              <Link
                href="/audit"
                className="inline-flex items-center text-base font-semibold text-primary hover:underline"
              >
                Audit your workflow{" "}
                <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="space-y-5">
              <div className="p-5 rounded-xl bg-red-950/20 border border-red-500/20 space-y-3">
                <div className="text-xs font-bold uppercase tracking-[0.15em] text-red-400">
                  Before: Manual Fragmentation (~7 Hours &amp; Missed Leads)
                </div>
                <div className="grid sm:grid-cols-5 gap-3">
                  {manualWorkflowChain.map((step, i) => (
                    <div
                      key={step}
                      className="bg-background/80 border border-white/10 rounded-lg px-3.5 py-3 text-sm text-foreground/85 flex items-center gap-2"
                    >
                      <span className="text-red-400/80 font-mono text-xs">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 rounded-xl bg-emerald-950/20 border border-emerald-500/25 space-y-3">
                <div className="text-xs font-bold uppercase tracking-[0.15em] text-emerald-400">
                  After: Connected African Creators System (Seconds, 24/7)
                </div>
                <div className="grid sm:grid-cols-5 gap-3">
                  {automatedWorkflowChain.map((step, i) => (
                    <div
                      key={step}
                      className="bg-background/80 border border-emerald-500/20 rounded-lg px-3.5 py-3 text-sm text-foreground font-medium flex items-center gap-2"
                    >
                      <span className="text-primary font-mono text-xs">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══════════════════════════════════════════════════════
          WHAT WE BUILD (Dedicated Deep-Dive Links for SEO)
      ══════════════════════════════════════════════════════ */}
      <section id="services" className="py-24 md:py-32 px-6">
        <div className="container mx-auto max-w-6xl space-y-16">
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Core Capabilities
            </p>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary leading-tight text-balance">
              What we build.
            </h2>
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed text-pretty">
              Custom operational software, software integrations, and automated
              workflows engineered for reliability and speed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group bg-[#111111] rounded-2xl p-8 md:p-10 border border-white/15 border-t-2 border-t-primary hover:border-primary/60 transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif italic text-4xl font-bold text-primary">
                      {service.number}
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-foreground/60 group-hover:text-primary transition-colors">
                      {service.eyebrow}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-lg text-foreground/85 leading-relaxed text-pretty">
                    {service.summary}
                  </p>
                </div>

                <div className="pt-2 inline-flex items-center text-base font-semibold text-primary">
                  Explore {service.shortTitle}
                  <ArrowRight
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══════════════════════════════════════════════════════
          SECTOR FOCUS (Industry-Specific Landing Pathways)
      ══════════════════════════════════════════════════════ */}
      <section id="industries" className="py-24 md:py-32 px-6">
        <div className="container mx-auto max-w-6xl space-y-16">
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Industries We Automate
            </p>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary leading-tight text-balance">
              Systems designed for your sector.
            </h2>
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed text-pretty">
              Every industry carries its own compliance rules, billing friction,
              and document bottlenecks. We engineer workflows around real
              sector realities in South Africa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group bg-[#111111] rounded-2xl p-8 border border-white/15 hover:border-primary/60 transition-all flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    {industry.shortTitle}
                  </p>
                  <h3 className="text-2xl font-serif font-bold text-foreground group-hover:text-primary transition-colors leading-snug">
                    {industry.headline}
                  </h3>
                  <p className="text-base text-foreground/85 leading-relaxed text-pretty">
                    {industry.summary}
                  </p>
                </div>

                <div className="inline-flex items-center text-sm font-semibold uppercase tracking-wider text-primary">
                  View Sector Blueprint
                  <ArrowRight
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══════════════════════════════════════════════════════
          ABOUT & HOW WE WORK
      ══════════════════════════════════════════════════════ */}
      <section id="about" className="py-24 md:py-32 px-6">
        <div className="container mx-auto max-w-6xl space-y-16">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Cape Town &bull; Serving South Africa &amp; Africa
            </p>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary leading-tight text-balance">
              Who we are &amp; how we work.
            </h2>
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed text-pretty">
              <strong className="text-foreground font-semibold">
                African Creators
              </strong>{" "}
              is a B2B business systems and custom software engineering firm. We
              sit with your leadership and operations staff, pinpoint where hours
              and revenue are leaking to manual admin, and engineer clean
              systems your team can rely on every day.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-[#111111] rounded-2xl p-8 md:p-10 border border-white/15 space-y-5"
              >
                <span className="font-serif italic text-5xl font-bold text-primary block">
                  {step.number}
                </span>
                <div className="h-px bg-white/15" />
                <h3 className="text-2xl font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="text-lg text-foreground/90 leading-relaxed text-pretty">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/about"
              className="inline-flex items-center text-base font-semibold text-primary hover:underline"
            >
              Read more about African Creators{" "}
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ══════════════════════════════════════════════════════
          FAQ (Disambiguates Brand + Ranks Long-Tail Queries)
      ══════════════════════════════════════════════════════ */}
      <FaqSection faqs={HOMEPAGE_FAQS} />

      <SectionDivider />

      {/* ══════════════════════════════════════════════════════
          CONTACT
      ══════════════════════════════════════════════════════ */}
      <section id="contact" className="py-24 md:py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  Direct Engineering Access
                </p>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight text-balance">
                  Start a conversation.
                </h2>
                <p className="text-xl text-foreground/90 leading-relaxed text-pretty">
                  Tell us what manual process you want to automate or what
                  system you need built. Reach out directly on WhatsApp, by
                  phone, or book an{" "}
                  <Link
                    href="/audit"
                    className="text-primary underline underline-offset-4 hover:text-primary/80"
                  >
                    Efficiency Audit
                  </Link>
                  .
                </p>
              </div>

              <div className="space-y-4 pt-2">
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
                      WhatsApp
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
                      Phone ({CONTACT_INFO.city}, {CONTACT_INFO.country})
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
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
