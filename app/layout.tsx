import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adrianmercer.example.com"),
  title: {
    default: "Adrian Mercer — Founder & Group Chief Executive | Meridian House",
    template: "%s | Adrian Mercer",
  },
  description:
    "Illustrative executive digital presence for Adrian Mercer, Founder & Group Chief Executive of Meridian House. Strategic investment, responsible innovation, and long-term value creation.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    locale: "en_GB",
    url: "https://adrianmercer.example.com",
    siteName: "Adrian Mercer — Executive Edition",
    title: "Adrian Mercer — Founder & Group Chief Executive",
    description:
      "Building institutions. Creating lasting value. An illustrative executive digital identity and GEO/AEO architecture demonstration.",
    images: [
      {
        url: "/images/hero-architecture.jpg",
        width: 1600,
        height: 900,
        alt: "European architectural skyline at sunrise",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adrian Mercer — Founder & Group Chief Executive",
    description:
      "Building institutions. Creating lasting value. Illustrative executive digital identity.",
    images: ["/images/hero-architecture.jpg"],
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
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-ink font-sans antialiased">
        <Navigation />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
