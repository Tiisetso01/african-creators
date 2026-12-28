export const SITE_URL = "https://africancreators.co.za";
export const SITE_NAME = "African Creators";
export const LEGAL_DESCRIPTOR =
  "African Creators — Business Systems, Custom Software & Workflow Automation";

export const CONTACT_INFO = {
  phoneDisplay: "+27 76 354 0378",
  phoneE164: "+27763540378",
  whatsappUrl: "https://wa.me/27763540378",
  email: "tiisetso@africancreators.co.za",
  founder: "Tiisetso Mmaboko",
  founderRole: "Founder & Digital Solutions Consultant",
  city: "Cape Town",
  region: "Western Cape",
  country: "South Africa",
  countryCode: "ZA",
  linkedinUrl: "https://www.linkedin.com/company/african-creators/",
  tiktokUrl: "https://www.tiktok.com/@african.creators0",
  tiktokHandle: "@african.creators0",
};

export interface ServiceDefinition {
  slug: string;
  number: string;
  shortTitle: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  summary: string;
  problemTitle: string;
  problems: string[];
  deliverables: {
    title: string;
    description: string;
  }[];
  outcomes: string[];
  keywords: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export interface IndustryDefinition {
  slug: string;
  shortTitle: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  summary: string;
  bottlenecks: string[];
  systemsBuilt: {
    title: string;
    description: string;
  }[];
  keywords: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export const SERVICES: ServiceDefinition[] = [
  {
    slug: "workflow-automation",
    number: "01",
    shortTitle: "Workflow & Back-Office Automation",
    title: "Business Workflow & Back-Office Automation",
    metaTitle: "Business Workflow & Back-Office Automation in South Africa",
    metaDescription:
      "Eliminate manual data entry, slow quoting, and disconnected spreadsheets. African Creators builds custom workflow and back-office automation for South African businesses.",
    eyebrow: "Workflow & Back-Office Automation",
    headline: "Eliminate repetitive admin. Let your operations run automatically.",
    summary:
      "We connect your customer intake, quoting, approvals, documents, and accounting tools into a single reliable workflow — so information is captured once and routed without anyone relying on memory.",
    problemTitle: "Where growing teams lose hours every week",
    problems: [
      "Staff copying the same client details across WhatsApp, email, Excel spreadsheets, and Word templates",
      "Quotes and proposals delayed by hours because one key person is in a meeting or on leave",
      "Proof-of-payment checks, follow-ups, and status updates falling through the cracks during busy weeks",
      "Critical operational processes living inside one employee's head instead of a repeatable system",
    ],
    deliverables: [
      {
        title: "Automated Enquiry & Quoting Pipelines",
        description:
          "Capture enquiries from web forms, email, or WhatsApp, apply your exact pricing rules, and generate accurate branded PDF quotes in seconds.",
      },
      {
        title: "Document & Data Extraction Workflows",
        description:
          "Automatically validate, extract, and file incoming client documents, forms, invoices, and proof-of-payment records into structured folders and databases.",
      },
      {
        title: "Cross-System Task & Approval Routing",
        description:
          "Trigger automatic handoffs, exception alerts, and staff notifications whenever a deal closes, a deposit clears, or an approval is required.",
      },
      {
        title: "Scheduled Reporting & Reconciliations",
        description:
          "Replace manual Friday spreadsheet consolidation with automated daily and weekly operational summaries delivered straight to management.",
      },
    ],
    outcomes: [
      "Faster client response times without hiring extra admin headcount",
      "Consistent execution even when key staff are sick or on leave",
      "Full audit trail of every quote, approval, document, and handoff",
    ],
    keywords: [
      "business workflow automation South Africa",
      "back-office automation Cape Town",
      "automate manual business processes",
      "WhatsApp quoting automation South Africa",
      "document workflow automation",
    ],
    faqs: [
      {
        question: "Do we have to replace the software our staff already use?",
        answer:
          "No. In most engagements we connect and automate around the tools your team already knows — such as your email, spreadsheets, Sage, Xero, or existing databases — and only build new interfaces where a spreadsheet is causing errors.",
      },
      {
        question: "What happens if an automated workflow encounters an unusual edge case?",
        answer:
          "Every system we build includes clear validation rules and human-in-the-loop review queues. Routine cases process automatically, while unusual items are flagged cleanly for a team member to approve with one click.",
      },
    ],
  },
  {
    slug: "custom-business-software",
    number: "02",
    shortTitle: "Custom Business Software",
    title: "Custom Business Software, Internal Tools & CRMs",
    metaTitle: "Custom Business Software & Internal Tools South Africa",
    metaDescription:
      "Bespoke internal software, operational dashboards, and custom CRM systems engineered around how your South African business actually operates.",
    eyebrow: "Custom Business Software",
    headline: "Software built around your process — never the other way around.",
    summary:
      "When your organization outgrows fragile spreadsheets and rigid off-the-shelf SaaS subscriptions, we engineer clean, fast internal platforms tailored to your exact operational rules, roles, and reporting needs.",
    problemTitle: "Why off-the-shelf software and spreadsheets hit a wall",
    problems: [
      "Master spreadsheets breaking as soon as multiple team members edit rows or formulas at the same time",
      "Expensive per-seat SaaS tools that force your staff into clunky workarounds and still miss 30% of your workflow",
      "Zero real-time visibility into active jobs, bottlenecks, margins, or team capacity",
      "Sensitive client and financial data scattered across desktop files with no role-based access control",
    ],
    deliverables: [
      {
        title: "Tailored Operations & Job Management Systems",
        description:
          "End-to-end internal web applications that track every client, job, SLA, deliverable, and team assignment from intake to completion.",
      },
      {
        title: "Custom CRMs & Sales Pipelines",
        description:
          "Lightweight, high-adoption CRMs designed strictly around the fields and stages your sales and operations teams actually use.",
      },
      {
        title: "Executive & Financial Dashboards",
        description:
          "Live operational views pulling real-time metrics from your databases, accounting software, and field operations into one source of truth.",
      },
      {
        title: "Role-Based Staff & Manager Portals",
        description:
          "Secure logins with granular permissions, audit logs, and clean interfaces designed so non-technical staff feel comfortable on day one.",
      },
    ],
    outcomes: [
      "Zero per-user license bloat as your headcount scales",
      "Single source of truth replacing ten disconnected spreadsheets",
      "Full ownership of custom software engineered for speed and clarity",
    ],
    keywords: [
      "custom business software South Africa",
      "custom software development Cape Town",
      "internal business tools South Africa",
      "custom CRM development South Africa",
      "replace spreadsheets with custom software",
    ],
    faqs: [
      {
        question: "How long does it take to build a custom internal tool?",
        answer:
          "Focused operational tools and MVPs typically launch in 3 to 6 weeks. We build in clear milestones so your team can test and use core workflows early rather than waiting months for a big-bang release.",
      },
      {
        question: "Will our staff struggle to learn a custom system?",
        answer:
          "Because we design the interface using your company's exact terminology and remove unnecessary buttons, staff usually adopt custom tools far faster than generic enterprise software. Full training and support are included.",
      },
    ],
  },
  {
    slug: "sage-xero-integrations",
    number: "03",
    shortTitle: "Sage & Xero Accounting Integrations",
    title: "Sage & Xero Accounting Automation & System Integrations",
    metaTitle: "Sage & Xero Integration & Accounting Automation South Africa",
    metaDescription:
      "Connect your quoting, CRM, booking, and operational systems directly to Sage Accounting or Xero. Eliminate manual re-keying and billing errors.",
    eyebrow: "Accounting & ERP Integrations",
    headline: "Connect operations directly to Sage and Xero.",
    summary:
      "Stop re-typing quotes, customer records, and line items into your accounting software at month-end. We bridge your front-line operations directly with Sage Business Cloud, Xero, and payment gateways.",
    problemTitle: "The cost of disconnected finance and operations",
    problems: [
      "Bookkeepers and operations staff manually re-capturing completed jobs into Sage or Xero invoices",
      "Billing leakage where completed work or variations never make it onto a final client invoice",
      "Hours wasted matching bank proof-of-payment PDFs against open invoices before dispatching orders",
      "Delayed month-end reporting because operational records and accounting ledgers do not match",
    ],
    deliverables: [
      {
        title: "Automated Quote-to-Invoice Sync",
        description:
          "Convert approved client quotes, bookings, or completed job cards automatically into draft or issued invoices inside Sage or Xero with correct VAT and ledger codes.",
      },
      {
        title: "Customer & Contact Synchronization",
        description:
          "Keep client details, VAT numbers, credit terms, and billing addresses synchronized across your CRM, portal, and accounting platform.",
      },
      {
        title: "Payment & Reconciliation Workflows",
        description:
          "Integrate PayFast, Peach Payments, Ozow, or automated POP verification so paid deposits immediately update booking and dispatch statuses.",
      },
      {
        title: "Exception & Validation Guardrails",
        description:
          "Catch missing tax fields, duplicate invoice numbers, or pricing mismatches automatically before records ever hit your general ledger.",
      },
    ],
    outcomes: [
      "Eliminate double capture between sales, operations, and finance",
      "Faster invoicing cycles and healthier cash-flow collection",
      "Clean, audit-ready financial data without month-end overtime",
    ],
    keywords: [
      "Sage integration South Africa",
      "Xero integration South Africa",
      "automated invoicing Sage Xero",
      "accounting workflow automation South Africa",
      "custom API integration South Africa",
    ],
    faqs: [
      {
        question: "Can our bookkeeper or accountant still review invoices before they are finalized?",
        answer:
          "Yes. Many clients prefer automated sync to create validated Draft Invoices in Sage or Xero so finance retains final sign-off while saving 95% of the manual data entry.",
      },
      {
        question: "Which accounting and payment platforms do you integrate with?",
        answer:
          "We regularly integrate with Xero, Sage Business Cloud Accounting, PayFast, Ozow, Yoco, Stripe, WhatsApp Cloud API, Google Workspace, and Microsoft 365.",
      },
    ],
  },
  {
    slug: "websites-client-portals",
    number: "04",
    shortTitle: "Websites & Client Portals",
    title: "High-Performance B2B Websites, Booking Engines & Client Portals",
    metaTitle: "B2B Company Websites & Custom Client Portals South Africa",
    metaDescription:
      "Fast, search-optimized company websites, online booking portals, and secure client intake systems engineered in South Africa by African Creators.",
    eyebrow: "Websites & Client Portals",
    headline: "Websites and client portals that actually do operational work.",
    summary:
      "A modern business website should do more than sit online as a digital brochure. We build ultra-fast, search-engineered company websites and self-service client portals connected directly to your back office.",
    problemTitle: "Why standard agency websites underperform",
    problems: [
      "Slow WordPress templates that fail Core Web Vitals and stay invisible on Google and AI search",
      "Contact forms that dump enquiries into a generic email inbox with zero instant quote, routing, or tracking",
      "Clients endlessly emailing or messaging your team to ask for document copies, statements, or job status updates",
      "Manual back-and-forth over email just to collect onboarding documents, KYC/FICA files, or booking details",
    ],
    deliverables: [
      {
        title: "Search-Engineered Company Websites",
        description:
          "Built on modern Next.js architecture with instant load speeds, structured Schema.org data, and clear B2B conversion copy designed to rank.",
      },
      {
        title: "Interactive Quoting & Booking Portals",
        description:
          "Allow clients to scope their requirements, receive live calculated estimates, reserve calendar slots, and pay deposits 24/7.",
      },
      {
        title: "Secure Client Onboarding & Document Portals",
        description:
          "Structured upload portals with automatic checklist tracking and reminders so clients submit complete, valid documentation the first time.",
      },
      {
        title: "Live Status & Self-Service Dashboards",
        description:
          "Give commercial clients a clean login to view project progress, download invoices, and submit service requests without phoning admin.",
      },
    ],
    outcomes: [
      "Sub-second page loads and strong technical SEO foundations",
      "24/7 lead capture, instant quoting, and structured client intake",
      "Fewer inbound status-check calls and missing-document delays",
    ],
    keywords: [
      "client portal development South Africa",
      "B2B website development South Africa",
      "custom booking system South Africa",
      "Next.js web development Cape Town",
      "online quoting portal South Africa",
    ],
    faqs: [
      {
        question: "Can you upgrade our current website or add a portal without changing our domain?",
        answer:
          "Yes. We can either rebuild your main website on your existing domain while preserving SEO equity, or deploy a dedicated client portal on a clean subdomain such as portal.yourcompany.co.za.",
      },
      {
        question: "Are your websites optimized for Google and AI search engines?",
        answer:
          "Every site we engineer ships with server-side rendering, clean semantic HTML, structured Schema.org JSON-LD, XML sitemaps, OpenGraph social cards, and mobile Core Web Vitals optimization.",
      },
    ],
  },
];

export const INDUSTRIES: IndustryDefinition[] = [
  {
    slug: "accounting-finance",
    shortTitle: "Accounting, Tax & Financial Operations",
    title: "Workflow Automation for Accounting Firms & Financial Operations",
    metaTitle: "Accounting & Finance Workflow Automation South Africa",
    metaDescription:
      "Automate client document collection, reconciliations, reporting pipelines, and Sage/Xero workflows for South African accounting firms and finance teams.",
    eyebrow: "Sector Focus • Accounting & Finance",
    headline: "Reclaim billable capacity from document chasing and spreadsheet recon.",
    summary:
      "South African accounting practices, fund administrators, and corporate finance teams lose up to 40% of their week chasing client source documents, cleaning CSVs, and compiling repetitive monthly packs. We automate the operational plumbing around your professional judgment.",
    bottlenecks: [
      "Chasing clients every month over email and WhatsApp for bank statements, supplier invoices, and payroll inputs",
      "Manual data cleaning and VLOOKUP spreadsheets across multiple entities, currencies, or payroll schedules",
      "Repetitive preparation of monthly management packs, fund fact sheets, and compliance checklists",
      "No single dashboard showing which client submissions are complete, blocked, or overdue for filing deadlines",
    ],
    systemsBuilt: [
      {
        title: "Automated Client Document Chasing & Intake Portals",
        description:
          "Scheduled WhatsApp and email reminders tied to a simple upload link that validates files and checks off required items automatically.",
      },
      {
        title: "Reconciliation & Report Compilation Pipelines",
        description:
          "Automated ingestion of bank feeds, ledger exports, and operational data to flag exceptions and generate standardized draft reports in minutes.",
      },
      {
        title: "Practice & Deadline Visibility Dashboards",
        description:
          "Real-time tracking across every client entity, tax deadline, and review stage so partners see bottlenecks before deadlines arrive.",
      },
    ],
    keywords: [
      "accounting practice automation South Africa",
      "finance workflow automation South Africa",
      "automate accounting firm onboarding",
      "financial reporting automation Cape Town",
    ],
    faqs: [
      {
        question: "Does automation replace our accountants' review control?",
        answer:
          "Never. Our systems handle collection, formatting, cross-checking, and draft preparation — presenting clean exception reports so qualified accountants spend their time reviewing and advising.",
      },
    ],
  },
  {
    slug: "healthcare-medical",
    shortTitle: "Medical Practices & Healthcare Admin",
    title: "Operational & Billing Workflow Systems for Medical Practices",
    metaTitle: "Medical Practice Workflow & Admin Automation South Africa",
    metaDescription:
      "Streamline patient intake, medical aid verification workflows, appointment reminders, and billing administration for South African healthcare practices.",
    eyebrow: "Sector Focus • Healthcare & Medical Practices",
    headline: "Less reception paperwork and claim friction. Better patient flow.",
    summary:
      "Receptionists and practice managers in busy South African clinics juggle clipboards, phone queues, medical aid details, and rejected claim follow-ups simultaneously. We build calm, POPIA-conscious digital intake and back-office workflows that cut admin overload.",
    bottlenecks: [
      "Paper patient forms re-typed manually into practice software while waiting rooms back up",
      "Incomplete or inaccurate medical aid membership details causing preventable claim rejections downstream",
      "High patient no-show rates due to manual appointment confirmations",
      "Unstructured tracking of outstanding co-payments, short-paid claims, and follow-up tasks",
    ],
    systemsBuilt: [
      {
        title: "Digital Pre-Arrival Patient Intake",
        description:
          "Mobile-friendly intake links sent before the appointment so demographics, medical aid details, and consent forms arrive clean and complete.",
      },
      {
        title: "Automated WhatsApp & SMS Appointment Workflows",
        description:
          "Two-way confirmation, rescheduling, and preparation reminders that reduce missed consultations without tying up reception phones.",
      },
      {
        title: "Billing & Claim Follow-Up Trackers",
        description:
          "Structured operational queues that surface unpaid balances, rejected claim reasons, and required follow-ups so revenue does not leak quietly.",
      },
    ],
    keywords: [
      "medical practice automation South Africa",
      "healthcare patient intake software South Africa",
      "clinic workflow automation",
      "medical billing admin workflow South Africa",
    ],
    faqs: [
      {
        question: "How do you handle patient privacy and POPIA compliance?",
        answer:
          "We design healthcare workflows with strict data minimization, encrypted transmission, role-based staff permissions, and clear audit trails aligned with South African POPIA requirements.",
      },
    ],
  },
  {
    slug: "field-services-logistics",
    shortTitle: "Field Services, Construction & Logistics",
    title: "Quoting, Dispatch & Invoicing Systems for Field Services & Logistics",
    metaTitle: "Field Service, Logistics & Trade Automation South Africa",
    metaDescription:
      "Turn slow manual quotes and job cards into instant quoting, automated technician scheduling, and Sage/Xero invoicing for South African service businesses.",
    eyebrow: "Sector Focus • Field Services, Trade & Logistics",
    headline: "From enquiry to quote, dispatch, and paid invoice — without delays.",
    summary:
      "In field services, property maintenance, logistics, and contracting, the company that responds first wins the job. We replace slow manual quoting and paper job cards with connected operational systems.",
    bottlenecks: [
      "Losing ready-to-buy leads because the owner can only type up quotes after hours",
      "Technicians or drivers dispatched via scattered WhatsApp voice notes with missing site details",
      "Paper job cards and delivery notes getting lost before finance can raise the invoice",
      "Manual checking of EFT proof-of-payments delaying dispatch and scheduling",
    ],
    systemsBuilt: [
      {
        title: "24/7 Scoped Quoting & Deposit Capture",
        description:
          "Instant rule-based quoting via web or WhatsApp with online deposit collection so jobs lock into your calendar automatically.",
      },
      {
        title: "Mobile Job Cards & Field Sign-Off",
        description:
          "Simple mobile views for field teams to view site instructions, upload before/after photos, capture client signatures, and close jobs on site.",
      },
      {
        title: "Instant Sage / Xero Invoice Triggering",
        description:
          "The moment a job card or delivery is signed off, the final invoice is generated and synced to accounting automatically.",
      },
    ],
    keywords: [
      "field service software South Africa",
      "automated quoting system South Africa",
      "job card and invoicing automation",
      "logistics workflow automation South Africa",
    ],
    faqs: [
      {
        question: "Will this work on basic smartphones for technicians in the field?",
        answer:
          "Yes. Our field interfaces run cleanly in any mobile browser or via structured WhatsApp workflows — no heavy app-store downloads required for your crew.",
      },
    ],
  },
];

export const HOMEPAGE_FAQS = [
  {
    question: "What exactly does African Creators do?",
    answer:
      "African Creators is a South African B2B software engineering and business workflow automation company based in Cape Town (not an influencer or social-media talent agency). We design and build custom internal business software, back-office workflow automations, Sage and Xero integrations, and client portals that eliminate repetitive manual admin for growing companies.",
  },
  {
    question: "Do we need to replace our existing software (like Sage, Xero, or Excel) to automate?",
    answer:
      "No. Business automation is primarily about connecting the tools your team already relies on. We integrate with Sage, Xero, Google Workspace, Microsoft 365, WhatsApp, and existing databases — replacing spreadsheets only where manual files have become a bottleneck or operational risk.",
  },
  {
    question: "What happens during a free Efficiency Audit?",
    answer:
      "In a focused 30-minute walkthrough, you show us the manual process, spreadsheet, or bottleneck slowing your team down. We map where hours and revenue are leaking, tell you honestly what can be automated, and outline a clear system blueprint and fixed scope before you spend a cent.",
  },
  {
    question: "Which industries and company sizes do you work with?",
    answer:
      "We partner with growing SMEs and mid-market operations across South Africa and Africa — particularly in professional services, accounting and financial operations, medical practices, logistics, retail/distribution, property, and field service businesses where admin headcount is struggling to keep up with volume.",
  },
  {
    question: "Where are you based, and do you work with companies outside Cape Town?",
    answer:
      "We are headquartered in Cape Town, South Africa, and work with organizations across Johannesburg, Pretoria, Durban, and pan-African markets both remotely and on-site where needed.",
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getIndustryBySlug(slug: string): IndustryDefinition | undefined {
  return INDUSTRIES.find((ind) => ind.slug === slug);
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["ProfessionalService", "Organization"],
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        legalName: SITE_NAME,
        alternateName: [
          "African Creators Systems",
          "African Creators Software & Automation",
          "African Creators South Africa",
        ],
        url: SITE_URL,
        sameAs: [CONTACT_INFO.linkedinUrl, CONTACT_INFO.tiktokUrl],
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/icon.png`,
        },
        image: `${SITE_URL}/og-image.png`,
        description:
          "South African B2B custom software development and business workflow automation company building internal tools, Sage & Xero integrations, automated quoting systems, and client portals.",
        disambiguatingDescription:
          "B2B custom business software and workflow automation engineering agency in Cape Town, South Africa (africancreators.co.za), distinct from social media content creator or influencer networks.",
        slogan: "Save time. Reduce costs. Enable growth.",
        telephone: CONTACT_INFO.phoneE164,
        email: CONTACT_INFO.email,
        founder: {
          "@type": "Person",
          name: CONTACT_INFO.founder,
          jobTitle: CONTACT_INFO.founderRole,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: CONTACT_INFO.city,
          addressRegion: CONTACT_INFO.region,
          addressCountry: CONTACT_INFO.countryCode,
        },
        areaServed: [
          { "@type": "Country", name: "South Africa" },
          { "@type": "City", name: "Cape Town" },
          { "@type": "City", name: "Johannesburg" },
          { "@type": "City", name: "Pretoria" },
          { "@type": "City", name: "Durban" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: CONTACT_INFO.phoneE164,
            email: CONTACT_INFO.email,
            contactType: "sales",
            areaServed: "ZA",
            availableLanguage: ["English"],
          },
        ],
        knowsAbout: [
          "Business Workflow Automation",
          "Custom Business Software Development",
          "Back-Office Process Automation",
          "Sage Accounting API Integration",
          "Xero API Integration",
          "WhatsApp Business Workflow Automation",
          "Client Portals and B2B Web Applications",
          "Accounting and Medical Practice Admin Automation",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Business Systems & Automation Services",
          itemListElement: SERVICES.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.summary,
              url: `${SITE_URL}/services/${service.slug}`,
            },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: LEGAL_DESCRIPTOR,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-ZA",
      },
    ],
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
