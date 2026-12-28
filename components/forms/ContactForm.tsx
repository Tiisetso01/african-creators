"use client";

import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ContactFormProps {
  submitLabel?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  contextPrefix?: string;
}

export function ContactForm({
  submitLabel = "Send Message",
  messageLabel = "What would you like to build or automate?",
  messagePlaceholder = "Briefly describe the manual work, system, integration (e.g. Sage, Xero, WhatsApp), or website you want help with...",
  contextPrefix = "",
}: ContactFormProps) {
  const [form, setForm] = useState({
    name: "",
    company: "",
    contact: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) {
      setStatus("error");
      setErrorMsg(
        "Please fill in your name, email or phone number, and message."
      );
      return;
    }

    setStatus("loading");
    setErrorMsg("");
    try {
      const formattedMessage = contextPrefix
        ? `[${contextPrefix}]\n${form.message.trim()}`
        : form.message.trim();

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          company: form.company.trim(),
          contact: form.contact.trim(),
          message: formattedMessage,
        }),
      });
      const data = await res.json();
      if (!res.ok)
        throw new Error(
          data.error || "Unable to send your message right now."
        );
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
            Request received.
          </h3>
          <p className="text-lg text-foreground/90 max-w-md mx-auto">
            Thank you for reaching out. We will review your operational details
            and reply within one business day.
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
                Your Name{" "}
                <span className="text-primary" aria-hidden="true">
                  *
                </span>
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
              Email or Phone Number{" "}
              <span className="text-primary" aria-hidden="true">
                *
              </span>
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
              {messageLabel}{" "}
              <span className="text-primary" aria-hidden="true">
                *
              </span>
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
              placeholder={messagePlaceholder}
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
            {status === "loading" ? "Sending..." : submitLabel}
            {status !== "loading" && (
              <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            )}
          </Button>
        </form>
      )}
    </div>
  );
}
