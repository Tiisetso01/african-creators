"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Check,
  CheckCircle,
  Mail,
  MessageCircle,
  Phone,
  XCircle,
} from "lucide-react";
import { NodeNetwork } from "@/components/ui/NodeNetwork";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";

/* ─── Typewriter Hook (Re-types whenever Hero re-enters view) ─── */
function useTypewriterOnView(
  ref: React.RefObject<HTMLElement | null>,
  text: string,
  speed = 65,
  delay = 250
) {
  const [displayed, setDisplayed] = useState(text);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        setInView(entry.isIntersecting);
        if (!entry.isIntersecting) {
          setDisplayed("");
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);

  useEffect(() => {
    if (!inView) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let i = 0;
    let iv: ReturnType<typeof setInterval> | null = null;
    const timer = setTimeout(() => {
      setDisplayed("");
      iv = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length && iv) {
          clearInterval(iv);
        }
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timer);
      if (iv) clearInterval(iv);
    };
  }, [inView, text, speed, delay]);

  return inView ? displayed : "";
}

/* ─── Decorative Section Divider ─────────────────────────────────── */
function SectionDivider() {
  return (
    <div className="flex items-center gap-4 max-w-xs mx-auto py-2" aria-hidden="true">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
      <div className="w-1.5 h-1.5 rounded-full bg-primary/60" />
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary/35 to-transparent" />
    </div>
  );
}

const manualItems = [
  "Hours spent copying the same data across spreadsheets, documents, and messages",
  "Quotes, reports, and paperwork taking days instead of minutes to prepare",
  "Disconnected tools where numbers and records fall out of sync as your team grows",
];

const connectedItems = [
  "Information entered once and shared automatically across your systems",
  "Documents, reports, and internal steps completed accurately in minutes",
  "Reliable software built around how your team actually works",
];

const capabilities = [
  {
    number: "01",
    title: "Custom Business Software",
    href: "/services/custom-business-software",
    description:
      "Internal tools, dashboards, and management systems built specifically for your team's day-to-day operations.",
  },
  {
    number: "02",
    title: "Workflow & Back-Office Automation",
    href: "/services/workflow-automation",
    description:
      "Connecting your spreadsheets, documents, databases, and existing software so information is entered once and repetitive tasks run automatically.",
  },
  {
    number: "03",
    title: "Websites & Client Portals",
    href: "/services/websites-client-portals",
    description:
      "Fast, clear company websites and online portals that make it simple for clients to find you, submit information, and work with your business.",
  },
];

const steps = [
  {
    number: "01",
    title: "Understand the workflow.",
    description:
      "You walk us through the manual work slowing your team down, and we map out a clear solution before you commit.",
  },
  {
    number: "02",
    title: "Build around your team.",
    description:
      "We design and build a clean solution tailored to your exact process, connecting smoothly with the tools your staff already use.",
  },
  {
    number: "03",
    title: "Launch & support.",
    description:
      "We deploy the system, train your staff so everyone is comfortable from day one, and support you as your organization grows.",
  },
];

export default function Home() {
  const heroTitleRef = useRef<HTMLDivElement>(null);
  const fullText = "We build the systems of tomorrow.";
  const splitIndex = "We build the ".length;
  const displayed = useTypewriterOnView(heroTitleRef, fullText, 65, 250);
  const normalText = displayed.slice(0, splitIndex);
  const highlightedText = displayed.slice(splitIndex);

  const [form, setForm] = useState({
    name: "",
    company: "",
    contact: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) {
      setStatus("error");
      setErrorMsg("Please fill in your name, email or phone number, and message.");
      return;
    }

    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          company: form.company.trim(),
          contact: form.contact.trim(),
          message: form.message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to send your message right now.");
      setStatus("success");
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to send your message right now. Please reach us directly via WhatsApp or email."
      );
    }
  };

  return (
    <div className="flex flex-col min-h-screen relative bg-background overflow-x-hidden">
      {/* ══════════════════════════════════════════════════════
          HERO (Original First Section Preserved)
      ══════════════════════════════════════════════════════ */}
      <section
        id="top"
        className="relative pt-44 pb-32 md:pt-60 md:pb-44 px-6 isolate grid-bg overflow-hidden"
      >
        {/* Node network background */}
        <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
          <NodeNetwork />
        </div>

        {/* Warm radial glow */}
        <div
          className="absolute inset-x-0 top-0 -z-10 h-[700px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(197,160,89,0.09),transparent)] pointer-events-none"
          aria-hidden="true"
        />

        {/* Bottom fade into next section */}
        <div
          className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-background pointer-events-none"
          aria-hidden="true"
        />

        <div className="container mx-auto relative z-10 max-w-5xl text-center space-y-10">
          {/* Typewriter headline */}
          <div ref={heroTitleRef}>
            <Reveal delay={0.1}>
              <h1 className="min-h-[112px] md:min-h-[156px] lg:min-h-[184px] text-5xl md:text-7xl lg:text-8xl font-sans font-extrabold leading-[1.05] tracking-tight select-none">
                <span className="text-foreground">{normalText}</span>
                {highlightedText && (
                  <span className="text-primary text-glow-primary font-serif italic">
                    {highlightedText}
                  </span>
                )}
                <span className="inline-block w-[4px] h-[44px] md:h-[64px] lg:h-[78px] bg-primary ml-2 align-middle animate-pulse rounded-sm" />
              </h1>
            </Reveal>
          </div>

          {/* Sub-headline */}
          <Reveal delay={0.3}>
            <p className="text-xl md:text-2xl text-foreground/90 max-w-3xl mx-auto leading-relaxed">
              We build custom software, automated workflows, and websites that turn{" "}
              <span className="text-foreground font-semibold">
                hours of manual work into minutes.
              </span>
            </p>
          </Reveal>

          {/* Single focused CTA */}
          <Reveal delay={0.45}>
            <div className="flex items-center justify-center pt-2">
              <Link href="/#services">
                <Button
                  size="lg"
                  className="rounded-full font-bold uppercase tracking-wider shadow-[0_0_40px_-8px_rgba(197,160,89,0.4)] min-h-14 px-10 text-base hover:shadow-[0_0_60px_-8px_rgba(197,160,89,0.6)] transition-shadow duration-500 cursor-pointer"
                >
                  See What We Build <ArrowDown className="ml-2 h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════
          THE PROBLEM
      ══════════════════════════════════════════════════════ */}
      <section id="problem" className="py-24 md:py-32 px-6">
        <div className="container mx-auto max-w-6xl space-y-16">
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary leading-tight text-balance">
              The hidden cost of manual work.
            </h2>
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed text-pretty">
              Growing organizations lose hours every week to repetitive administration, manual paperwork, and tools that do not talk to each other. Off-the-shelf software forces your team to change how they work —{" "}
              <strong className="text-foreground font-semibold">
                we build software around your process instead.
              </strong>
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Manual Flow */}
            <div className="bg-[#111111] rounded-2xl p-8 md:p-10 border border-white/15 space-y-6">
              <div className="flex items-center gap-3.5">
                <XCircle className="w-6 h-6 text-red-400 shrink-0" aria-hidden="true" />
                <h3 className="text-2xl font-serif font-bold text-foreground">
                  Manual &amp; Disconnected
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

            {/* Connected Flow */}
            <div className="bg-[#111111] rounded-2xl p-8 md:p-10 border border-primary/35 space-y-6">
              <div className="flex items-center gap-3.5">
                <CheckCircle className="w-6 h-6 text-emerald-400 shrink-0" aria-hidden="true" />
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
        </div>
      </section>

      <SectionDivider />

      {/* ══════════════════════════════════════════════════════
          WHAT WE BUILD
      ══════════════════════════════════════════════════════ */}
      <section id="services" className="py-24 md:py-32 px-6">
        <div className="container mx-auto max-w-6xl space-y-16">
          <div className="text-center space-y-5 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary leading-tight text-balance">
              What we build.
            </h2>
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed text-pretty">
              Practical digital systems tailored around how your organization operates day to day.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {capabilities.map((item) => (
              <Link
                key={item.number}
                href={item.href}
                className="block bg-[#111111] rounded-2xl p-8 md:p-10 border border-white/15 border-t-2 border-t-primary hover:border-primary/50 transition-colors space-y-5"
              >
                <span className="font-serif italic text-4xl font-bold text-primary block">
                  {item.number}
                </span>
                <h3 className="text-2xl font-serif font-bold text-foreground leading-snug">
                  {item.title}
                </h3>
                <p className="text-lg text-foreground/90 leading-relaxed text-pretty">
                  {item.description}
                </p>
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
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary leading-tight text-balance">
              Who we are &amp; how we work.
            </h2>
            <p className="text-xl md:text-2xl text-foreground/90 leading-relaxed text-pretty">
              <strong className="text-foreground font-semibold">African Creators</strong> designs practical, reliable digital systems that remove administrative friction so your team can focus on high-value work and growth. We sit with you, see where time is being lost, and build straightforward tools your staff can use comfortably from day one.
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
        </div>
      </section>

      <SectionDivider />

      {/* ══════════════════════════════════════════════════════
          CONTACT
      ══════════════════════════════════════════════════════ */}
      <section id="contact" className="py-24 md:py-32 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left: Direct Contact */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary leading-tight text-balance">
                  Start a conversation.
                </h2>
                <p className="text-xl text-foreground/90 leading-relaxed text-pretty">
                  Tell us what manual process you want to simplify or what you need built. Reach out directly on WhatsApp, by phone, or through the form.
                </p>
              </div>

              <div className="space-y-4 pt-2">
                <a
                  href="https://wa.me/27763540378"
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
                      +27 76 354 0378
                    </div>
                  </div>
                </a>

                <a
                  href="tel:+27763540378"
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
                      +27 76 354 0378
                    </div>
                  </div>
                </a>

                <a
                  href="mailto:tiisetso@africancreators.co.za"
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
                      tiisetso@africancreators.co.za
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Right: Clean High-Contrast Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#111111] border border-white/15 rounded-2xl p-8 sm:p-10">
                {status === "success" ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="py-12 text-center space-y-5"
                  >
                    <div className="mx-auto h-14 w-14 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center text-primary">
                      <Check className="h-7 w-7" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-3xl font-bold text-foreground">
                      Message sent.
                    </h3>
                    <p className="text-lg text-foreground/90 max-w-md mx-auto">
                      Thank you for reaching out. We will review your note and reply within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setStatus("idle");
                        setForm({ name: "", company: "", contact: "", message: "" });
                      }}
                      className="mt-2 inline-flex items-center justify-center min-h-11 px-6 py-2.5 rounded-full border border-white/20 text-base font-medium text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    action="/api/contact"
                    method="POST"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2.5">
                        <label
                          htmlFor="contact-name"
                          className="text-base font-semibold text-foreground"
                        >
                          Your Name <span className="text-primary" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          autoComplete="name"
                          value={form.name}
                          onChange={(e) => {
                            if (status === "error") setStatus("idle");
                            setForm((f) => ({ ...f, name: e.target.value }));
                          }}
                          placeholder="Full name"
                          className="w-full min-h-12 rounded-xl bg-background border border-white/20 px-4 py-3 text-lg text-foreground placeholder:text-foreground/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                        />
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <label
                          htmlFor="contact-company"
                          className="text-base font-semibold text-foreground"
                        >
                          Company / Organization
                        </label>
                        <input
                          id="contact-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          value={form.company}
                          onChange={(e) =>
                            setForm((f) => ({ ...f, company: e.target.value }))
                          }
                          placeholder="Organization name"
                          className="w-full min-h-12 rounded-xl bg-background border border-white/20 px-4 py-3 text-lg text-foreground placeholder:text-foreground/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <label
                        htmlFor="contact-detail"
                        className="text-base font-semibold text-foreground"
                      >
                        Email or Phone Number <span className="text-primary" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-detail"
                        name="contact"
                        type="text"
                        required
                        autoComplete="email"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={form.contact}
                        onChange={(e) => {
                          if (status === "error") setStatus("idle");
                          setForm((f) => ({ ...f, contact: e.target.value }));
                        }}
                        placeholder="name@company.co.za or +27..."
                        className="w-full min-h-12 rounded-xl bg-background border border-white/20 px-4 py-3 text-lg text-foreground placeholder:text-foreground/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <label
                        htmlFor="contact-message"
                        className="text-base font-semibold text-foreground"
                      >
                        What would you like to build or automate?{" "}
                        <span className="text-primary" aria-hidden="true">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) => {
                          if (status === "error") setStatus("idle");
                          setForm((f) => ({ ...f, message: e.target.value }));
                        }}
                        placeholder="Briefly describe the manual work, system, or website you want help with..."
                        className="w-full rounded-xl bg-background border border-white/20 px-4 py-3 text-lg text-foreground placeholder:text-foreground/45 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary resize-y"
                      />
                    </div>

                    {status === "error" && (
                      <p role="alert" aria-live="polite" className="text-base text-red-400">
                        {errorMsg}
                      </p>
                    )}

                    <Button
                      type="submit"
                      size="lg"
                      disabled={status === "loading"}
                      className="w-full sm:w-auto rounded-full font-bold uppercase tracking-wider min-h-14 px-10 text-base cursor-pointer"
                    >
                      {status === "loading" ? "Sending..." : "Send Message"}
                      {status !== "loading" && (
                        <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
