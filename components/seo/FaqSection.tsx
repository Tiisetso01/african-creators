import { ChevronDown } from "lucide-react";
import { buildFaqJsonLd } from "@/lib/seo";

interface FaqItem {
  question: string;
  answer: string;
}

export function FaqSection({
  title = "Frequently asked questions.",
  subtitle = "Clear answers about how African Creators designs, connects, and supports operational business systems.",
  faqs,
  groupName = "african-creators-faq",
}: {
  title?: string;
  subtitle?: string;
  faqs: FaqItem[];
  groupName?: string;
}) {
  const faqJsonLd = buildFaqJsonLd(faqs);

  return (
    <section aria-labelledby="faq-heading" className="py-24 md:py-32 px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container mx-auto max-w-4xl space-y-14">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Questions &amp; Answers
          </p>
          <h2
            id="faq-heading"
            className="text-4xl md:text-5xl font-serif font-bold text-foreground leading-tight text-balance"
          >
            {title}
          </h2>
          <p className="text-lg md:text-xl text-foreground/85 leading-relaxed text-pretty">
            {subtitle}
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <details
              key={faq.question}
              name={groupName}
              open={idx === 0}
              className="group bg-[#111111] border border-white/15 open:border-primary/45 rounded-2xl transition-colors"
            >
              <summary className="flex items-center justify-between gap-6 cursor-pointer list-none px-7 py-6 text-left text-xl font-serif font-bold text-foreground hover:text-primary transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded-2xl">
                <span>{faq.question}</span>
                <ChevronDown
                  className="h-5 w-5 text-primary shrink-0 transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="px-7 pb-7 pt-1 text-lg text-foreground/85 leading-relaxed text-pretty border-t border-white/10">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
