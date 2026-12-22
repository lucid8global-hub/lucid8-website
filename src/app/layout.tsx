import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CookieConsent from "../components/CookieConsent";
import JsonLd, { getOrganizationSchema, getWebSiteSchema } from "../components/JsonLd";
import { siteConfig } from "../data/seo/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Software & AI Development Company in Kerala | Lucid8 Technologies",
    template: "%s | Lucid8 Technologies"
  },
  description: siteConfig.description,
  keywords: [
    "Lucid8 Technologies",
    "Software Development Company in Kerala",
    "AI Development Company in Bangalore",
    "Custom Software Development",
    "Web Application Development",
    "CRM & ERP Solutions",
    "Cybersecurity Services",
    "Oxyfied",
    "oxyfied.com"
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  openGraph: {
    title: "Software & AI Development Company in Kerala | Lucid8 Technologies",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/lucid8-logo-amber.png",
        width: 1200,
        height: 630,
        alt: "Lucid8 Technologies"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Software & AI Development Company in Kerala | Lucid8 Technologies",
    description: siteConfig.description,
    images: ["/lucid8-logo-amber.png"]
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased scroll-smooth`}>
      <head>
        <JsonLd schema={[getOrganizationSchema(), getWebSiteSchema()]} />
      </head>
      <body className="min-h-full flex flex-col bg-white text-slate-900 selection:bg-amber-200 selection:text-slate-900">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}

