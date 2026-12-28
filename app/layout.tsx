import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { buildOrganizationJsonLd, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "African Creators | Business Systems, Custom Software & Workflow Automation (South Africa)",
    template: "%s | African Creators — Business Systems & Software",
  },
  description:
    "South African B2B software & workflow automation agency in Cape Town. We build custom business software, Sage & Xero integrations, WhatsApp quoting automations, and client portals.",
  applicationName: "African Creators",
  category: "Business Software & Workflow Automation",
  keywords: [
    "African Creators",
    "African Creators South Africa",
    "African Creators systems",
    "African Creators software",
    "business workflow automation South Africa",
    "custom business software South Africa",
    "custom software development Cape Town",
    "back-office automation South Africa",
    "Sage integration South Africa",
    "Xero integration South Africa",
    "WhatsApp quoting and invoicing automation",
    "business systems agency South Africa",
    "client portal development South Africa",
    "business efficiency audit South Africa",
  ],
  authors: [{ name: "African Creators", url: SITE_URL }],
  creator: "African Creators",
  publisher: "African Creators",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/icon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: SITE_URL,
    title:
      "African Creators | Business Systems, Custom Software & Workflow Automation",
    description:
      "We build custom business software, automated workflows, Sage/Xero integrations, and client portals tailored around how South African organizations operate.",
    siteName: "African Creators",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "African Creators — Custom Business Software, Workflow Automation & Systems (South Africa)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "African Creators | Business Systems, Custom Software & Workflow Automation",
    description:
      "Custom business software, back-office workflow automation, Sage/Xero integrations, and client portals built for growing organizations in South Africa.",
    images: [`${SITE_URL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en-ZA" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${playfair.variable} antialiased bg-background text-foreground min-h-screen flex flex-col font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
