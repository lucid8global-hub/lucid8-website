import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  MapPin,
} from "lucide-react";
import HeroSection from "../components/HeroSection";
import LatestHighlights from "../components/LatestHighlights";
import SolutionsStudio from "../components/SolutionsStudio";
import ProductShowcase from "../components/ProductShowcase";
import Reveal from "../components/Reveal";
import ScrollReveal from "../components/ScrollReveal";
import { siteConfig } from "../data/seo/site";

export const metadata: Metadata = {
  title: "Software & AI Development Company in Kerala | Lucid8 Technologies",
  description:
    "Lucid8 Technologies is a software and AI development company in Kerala and Bangalore building custom software, web applications, mobile apps, AI solutions, e-commerce platforms, e-learning systems and digital products.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Software & AI Development Company in Kerala | Lucid8 Technologies",
    description:
      "Lucid8 Technologies is a software and AI development company in Kerala and Bangalore building custom software, web applications, mobile apps, AI solutions, e-commerce platforms, e-learning systems and digital products.",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Software & AI Development Company in Kerala | Lucid8 Technologies",
    description:
      "Lucid8 Technologies is a software and AI development company in Kerala and Bangalore building custom software, web applications, mobile apps, AI solutions, e-commerce platforms, e-learning systems and digital products.",
  },
};

const marqueeCapabilities = [
  "AI & Autonomous Agents",
  "Custom ERP Systems",
  "Enterprise CRM",
  "Cybersecurity & OWASP",
  "Multi-Tenant SaaS",
  "Next.js & React",
  "Flutter Mobile Apps",
  "Cloud & DevOps",
  "E-Commerce Marketplaces",
  "E-Learning LMS",
];

const engagementModels = [
  {
    tag: "Fast Launch",
    title: "MVP & Product Sprint",
    timeline: "4–8 Weeks",
    desc: "Go from idea to production-ready web, mobile, or AI MVP with clean architecture and automated QA.",
    points: [
      "Next.js / Flutter full-stack build",
      "Core AI workflow or API integration",
      "CI/CD pipeline & cloud deployment",
    ],
    featured: false,
  },
  {
    tag: "Most Popular",
    title: "Dedicated Engineering Pod",
    timeline: "Monthly Retainer",
    desc: "Embed senior software, AI, and QA engineers directly into your roadmap with weekly releases.",
    points: [
      "Full-stack, AI & DevOps specialists",
      "Direct Slack & WhatsApp architect access",
      "Continuous OWASP & Playwright testing",
    ],
    featured: true,
  },
  {
    tag: "Enterprise",
    title: "CRM, ERP & Security Audit",
    timeline: "Custom Scope",
    desc: "Modernize legacy systems, deploy custom CRM/ERP modules, or run deep penetration & code audits.",
    points: [
      "Custom CRM, ERP & ledger modules",
      "OWASP Top 10 & API security review",
      "Zero-downtime cloud migration",
    ],
    featured: false,
  },
];

export default function Home() {
  return (
    <div className="bg-white text-slate-900">
      {/* 1. HERO SECTION (PRESERVED SLIDER) */}
      <HeroSection />

      {/* 2. KINETIC CAPABILITIES MARQUEE */}
      <section className="py-5 bg-white border-y border-slate-200/80 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...marqueeCapabilities, ...marqueeCapabilities].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-wide text-slate-700 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#d97706]" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. LATEST HIGHLIGHTS BENTO */}
      <Reveal>
        <LatestHighlights />
      </Reveal>

      {/* 4. INTERACTIVE SOLUTIONS STUDIO (AI · SOFTWARE · CRM/ERP · CYBERSECURITY) */}
      <Reveal>
        <SolutionsStudio />
      </Reveal>

      {/* 5. FLAGSHIP CRM, ERP & AI PRODUCTS */}
      <Reveal>
        <ProductShowcase />
      </Reveal>

      {/* 6. INSIGHTS & REGIONAL LOCATIONS */}
      <section className="py-24 bg-slate-50/70 border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <Reveal>
            <div>
              <ScrollReveal variant="blur-in" className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b45309]">
                  Engagement Models
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111827] font-jakarta">
                  Flexible Ways to Partner With Lucid8
                </h2>
                <p className="text-sm text-slate-600">
                  Choose the delivery model that matches your product stage, timeline, and engineering goals.
                </p>
              </ScrollReveal>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {engagementModels.map((model, idx) => (
                  <ScrollReveal
                    key={model.title}
                    variant={idx === 0 ? "slide-left" : idx === 1 ? "zoom-in" : "slide-right"}
                    delay={idx * 100}
                    className={`rounded-2xl p-7 flex flex-col justify-between border transition-all duration-300 ${
                      model.featured
                        ? "bg-[#0b101b] text-white border-amber-400/50 shadow-xl ring-1 ring-amber-400/30"
                        : "bg-white text-slate-900 border-slate-200 shadow-xs hover:border-[#d97706]/50 hover:shadow-md"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            model.featured
                              ? "bg-amber-400/20 text-amber-300 border border-amber-400/30"
                              : "bg-amber-50 text-[#b45309] border border-amber-200"
                          }`}
                        >
                          {model.tag}
                        </span>
                        <span
                          className={`text-xs font-mono font-semibold ${
                            model.featured ? "text-amber-300" : "text-slate-500"
                          }`}
                        >
                          {model.timeline}
                        </span>
                      </div>

                      <h3
                        className={`text-xl font-bold font-jakarta ${
                          model.featured ? "text-white" : "text-[#111827]"
                        }`}
                      >
                        {model.title}
                      </h3>

                      <p
                        className={`text-xs sm:text-sm leading-relaxed ${
                          model.featured ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {model.desc}
                      </p>

                      <ul className="space-y-2 pt-2">
                        {model.points.map((pt) => (
                          <li
                            key={pt}
                            className={`flex items-center gap-2 text-xs ${
                              model.featured ? "text-slate-200" : "text-slate-700"
                            }`}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#d97706] flex-shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-6 mt-6 border-t border-current/10">
                      <Link
                        href="/contact"
                        className={`w-full inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                          model.featured
                            ? "bg-amber-400 text-[#0b101b] hover:bg-amber-300"
                            : "bg-[#111827] text-white hover:bg-slate-800"
                        }`}
                      >
                        <span>Start Engagement</span>
                        <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                      </Link>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Service Regions Strip */}
          <Reveal delay={80}>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-600">
                <MapPin className="w-4 h-4 text-brand-cyan flex-shrink-0" />
                <span>Serving Businesses Across Kerala &amp; Bangalore:</span>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                {[
                  { name: "Kerala", href: "/locations/kerala" },
                  { name: "Kochi", href: "/locations/kochi" },
                  { name: "Kannur", href: "/locations/kannur" },
                  { name: "Kozhikode", href: "/locations/kozhikode" },
                  { name: "Thiruvananthapuram", href: "/locations/thiruvananthapuram" },
                  { name: "Thrissur", href: "/locations/thrissur" },
                  { name: "Bangalore", href: "/locations/bangalore" },
                  { name: "Indiranagar", href: "/locations/bangalore/indiranagar" },
                ].map((loc) => (
                  <Link
                    key={loc.href}
                    href={loc.href}
                    className="bg-white border border-slate-200 hover:border-brand-cyan/50 hover:text-brand-cyan text-slate-700 px-3 py-1.5 rounded-lg font-medium transition-colors"
                  >
                    {loc.name}
                  </Link>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 10. FINAL CTA */}
      <section className="py-24 bg-slate-50/70 border-t border-slate-200">
        <Reveal>
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111827] leading-tight font-jakarta">
              Have a technology challenge? <br />
              <span className="text-gradient">Let&apos;s build the solution.</span>
            </h2>
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Partner with Lucid8&apos;s consulting engineers to audit systems, design AI automation, build custom CRM/ERP platforms, and launch web or mobile products.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-semibold text-white bg-[#111827] hover:bg-slate-800 transition-colors shadow-xs"
              >
                Talk to an Expert
              </Link>
              <a
                href="https://wa.me/918281184608?text=Hello%20Lucid8%2C%20I%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
