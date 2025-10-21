import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";

const inter = Inter({ subsets: ["latin"] });

const fallbackSiteUrl = "https://acmeauto.example.com";
const resolvedSiteUrl = (() => {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) {
    return fallbackSiteUrl;
  }
  try {
    return new URL(value).toString();
  } catch (error) {
    console.warn("Invalid NEXT_PUBLIC_SITE_URL provided, falling back to default.", error);
    return fallbackSiteUrl;
  }
})();

const ogImage =
  process.env.NEXT_PUBLIC_OG_IMAGE_URL ||
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80";

export const metadata: Metadata = {
  metadataBase: new URL(resolvedSiteUrl),
  title: "Acme Auto | Quality New & Used Cars",
  description:
    "Discover premium new and pre-owned vehicles at Acme Auto. Flexible financing, trade-in support, and exceptional service tailored to you.",
  keywords: [
    "car dealership",
    "Acme Auto",
    "new cars",
    "used cars",
    "auto financing",
    "trade-in"
  ],
  openGraph: {
    title: "Acme Auto | Quality New & Used Cars",
    description:
      "Discover premium new and pre-owned vehicles at Acme Auto. Flexible financing, trade-in support, and exceptional service tailored to you.",
    url: resolvedSiteUrl,
    siteName: "Acme Auto",
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: "Acme Auto dealership lot"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Acme Auto | Quality New & Used Cars",
    description:
      "Discover premium new and pre-owned vehicles at Acme Auto. Flexible financing, trade-in support, and exceptional service tailored to you.",
    images: [ogImage]
  },
  themeColor: "#1e3a8a",
  viewport: {
    width: "device-width",
    initialScale: 1
  },
  alternates: {
    canonical: resolvedSiteUrl
  }
};

export default function RootLayout({
  children
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} flex min-h-screen flex-col bg-slate-50`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
