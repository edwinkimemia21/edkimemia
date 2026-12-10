import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import "@uiw/react-md-editor/markdown-editor.css";
import Navbar from "@/components/Navbar";
import YouTubeBanner from "@/components/YouTubeBanner";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Script from "next/script";
import { personJsonLd } from "@/lib/content";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://edkimemia.co.ke";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ED Kimemia | Advancing Kidney Health Through Knowledge and Evidence",
    template: "%s | ED Kimemia",
  },
  description:
    "Exploring nephrology, kidney health and chronic disease management through evidence-based medical education, research and professional insights.",
  keywords: [
    "ED Kimemia",
    "Kidney health Kenya",
    "Nephrology education",
    "Chronic kidney disease education",
    "Hypertension and kidney disease",
    "Diabetes and kidney health",
    "Nephrology resources Africa",
  ],
  authors: [{ name: "ED Kimemia", url: SITE_URL }],
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "ED Kimemia",
    title: "ED Kimemia | Advancing Kidney Health Through Knowledge and Evidence",
    description:
      "Exploring nephrology, kidney health and chronic disease management through evidence-based medical education.",
    images: [{ url: "/og-cover.svg", width: 1200, height: 630, alt: "ED Kimemia — Advancing Kidney Health" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ED Kimemia | Advancing Kidney Health Through Knowledge and Evidence",
    description: "Nephrology, kidney health and chronic disease education.",
    images: ["/og-cover.svg"],
  },
  robots: { index: true, follow: true },
  verification: {
    google: "wfZtmQZlajOjdtzQ91A3P5nE-tsE49WnlV_B8HyjgDs",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${inter.variable}`}>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1165378217849279"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd()) }}
        />
        <YouTubeBanner />
        <Navbar />
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
