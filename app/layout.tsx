import type { Metadata } from "next";
import { Geist, Geist_Mono, Outfit, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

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
  metadataBase: new URL("https://africancreators.co.za"),
  title: {
    default: "African Creators | Custom Software, Workflow Automation & Websites",
    template: "%s | African Creators",
  },
  description:
    "We build custom business software, automated workflows, and websites tailored around how your organization operates — turning hours of manual work into minutes.",
  keywords: [
    "African Creators",
    "custom business software South Africa",
    "workflow automation",
    "back-office automation",
    "business systems South Africa",
    "company websites and client portals",
  ],
  authors: [{ name: "African Creators", url: "https://africancreators.co.za" }],
  creator: "African Creators",
  publisher: "African Creators",
  alternates: {
    canonical: "/",
  },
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
    url: "https://africancreators.co.za",
    title: "African Creators | Custom Software, Workflow Automation & Websites",
    description:
      "We build custom business software, automated workflows, and websites tailored around how your organization operates.",
    siteName: "African Creators",
    images: [
      {
        url: "https://africancreators.co.za/og-image.png",
        width: 1200,
        height: 630,
        alt: "African Creators — Custom Software, Automation & Business Systems",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "African Creators | Custom Software, Workflow Automation & Websites",
    description:
      "We build custom business software, automated workflows, and websites tailored around how your organization operates.",
    images: ["https://africancreators.co.za/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${playfair.variable} antialiased bg-background text-foreground min-h-screen flex flex-col font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "African Creators",
              image: "https://africancreators.co.za/og-image.png",
              "@id": "https://africancreators.co.za/#organization",
              url: "https://africancreators.co.za",
              telephone: "+27763540378",
              email: "tiisetso@africancreators.co.za",
              address: {
                "@type": "PostalAddress",
                addressCountry: "ZA",
              },
              areaServed: {
                "@type": "Country",
                name: "South Africa",
              },
              description:
                "Custom business software, back-office workflow automation, and websites tailored around how organizations operate.",
            }),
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
