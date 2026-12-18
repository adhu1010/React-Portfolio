import "./globals.css";
import type { Metadata } from "next";

import { Analytics } from "@vercel/analytics/next";

import { Toaster } from "sonner";

import { inter, mono, nasalization, syne } from "./fonts";

import { keywords } from "@/constant";
import {
  generatePersonStructuredData,
  generateWebsiteStructuredData,
  generateOrganizationStructuredData,
} from "@/lib/structured-data";

export const metadata: Metadata = {
  applicationName: "Adhwaith K P",
  title: "Adhwaith K P | AI Engineer & Full-Stack Developer",
  description:
    "Adhwaith K P is an AI Engineer and Full-Stack Developer building Agentic RAG systems, fine-tuned BERT models, and modern React/Next.js applications.",
  authors: [
    {
      name: "Adhwaith K P",
      url: "https://adhwaith.vercel.app",
    },
  ],
  creator: "Adhwaith K P",
  referrer: "origin-when-cross-origin",
  category: "Portfolio",
  classification: "Artificial Intelligence & Software Engineering",
  keywords: keywords,
  metadataBase: new URL("https://adhwaith.vercel.app"),

  alternates: {
    canonical: "https://adhwaith.vercel.app",
    languages: {
      "en-US": "https://adhwaith.vercel.app",
    },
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
  verification: {
    other: {
      me: ["mailto:adhwaithkp8@gmail.com"],
    },
  },
  appleWebApp: {
    capable: true,
    title: "Adhwaith K P",
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
    date: false,
    address: false,
    email: false,
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      {
        rel: "android-chrome-192x192",
        url: "/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        rel: "android-chrome-512x512",
        url: "/android-chrome-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  },
  manifest: "/manifest.json",

  openGraph: {
    title: "Adhwaith K P | Software & AI Engineer",
    description:
      "Explore Adhwaith K P's portfolio featuring PyCodeLab, Agentic RAG for Medical QA, ClinicalBERT/MEDIBERT, and Cognizant AI/NPN Analyst internship work.",
    url: "https://adhwaith.vercel.app",
    siteName: "Adhwaith K P",
    images: [
      {
        url: "/images/me.png",
        width: 1200,
        height: 1600,
        alt: "Adhwaith K P — Software & AI Engineer Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Adhwaith K P | Software & AI Engineer",
    description:
      "Portfolio of Adhwaith K P — Backend Systems, Applied AI, AWS/PySpark, Agentic RAG, and React/Next.js projects.",
    images: ["/images/me.png"],
    creator: "@_adhu46",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personStructuredData = generatePersonStructuredData();
  const websiteStructuredData = generateWebsiteStructuredData();
  const organizationStructuredData = generateOrganizationStructuredData();

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${syne.variable} ${mono.variable} ${nasalization.variable} font-sans`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personStructuredData),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteStructuredData),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationStructuredData),
          }}
        />
        {children}
        <Toaster position="bottom-right" theme="dark" richColors closeButton />
        <Analytics />
      </body>
    </html>
  );
}
