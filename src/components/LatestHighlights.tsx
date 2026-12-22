import React from "react";
import Link from "next/link";
import { Play, ExternalLink } from "lucide-react";

const rightHighlights = [
  {
    meta: "Cybersecurity | Aug 12, 2026",
    title: "Why Secure Software Development Matters for Modern Businesses",
    href: "/insights/secure-software-development",
  },
  {
    meta: "AI & Innovation | Aug 08, 2026",
    title: "How AI Is Transforming Business Automation Across Enterprises",
    href: "/insights/ai-business-automation",
  },
  {
    meta: "Security Testing | Jul 29, 2026",
    title: "Web Application Security Best Practices & OWASP Standards",
    href: "/insights/web-app-security-best-practices",
  },
  {
    meta: "Enterprise CRM & ERP | 2026",
    title: "Custom CRM, ERP & Cloud Operations Built for Growing Teams",
    href: "/services/custom-software",
  },
];

export default function LatestHighlights() {
  return (
    <section className="py-16 sm:py-24 bg-gradient-to-br from-[#d9dfef] via-[#e8ebf7] to-[#e1ddf2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <h2 className="text-3xl sm:text-4xl font-light tracking-[-0.02em] text-[#111827] font-jakarta mb-8 sm:mb-10">
          Latest Highlights
        </h2>

        {/* 3-Column Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* =====================================================
              LEFT COLUMN: 2 STACKED CASE STUDY / MEDIA CARDS
          ====================================================== */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            {/* Card 1 */}
            <Link
              href="/case-studies/distributed-transaction-middleware"
              className="group flex-1 flex flex-col rounded-xl overflow-hidden bg-white/80 backdrop-blur-md border border-white/80 shadow-xs hover:bg-white hover:shadow-md transition-all duration-200"
            >
              <div className="relative h-36 bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#4f46e5] p-4 flex flex-col justify-between overflow-hidden">
                <div className="text-[10px] font-bold uppercase tracking-widest text-sky-200/90">
                  FINTECH · ARCHITECTURE
                </div>
                <div className="text-sm font-bold text-white/95 leading-snug max-w-[80%]">
                  AI &amp; Ledger Concurrency
                </div>
                <div className="absolute right-3 bottom-3 w-8 h-8 rounded-full bg-white/90 text-[#111827] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-[#1d4ed8] block">
                    Technology
                  </span>
                  <h3 className="text-sm font-semibold text-[#111827] leading-snug group-hover:text-[#1d4ed8] transition-colors">
                    Speed meets security in the AI-powered enterprise
                  </h3>
                </div>
                <span className="text-xs text-slate-500">Case Study</span>
              </div>
            </Link>

            {/* Card 2 */}
            <Link
              href="/case-studies/telehealth-scheduling-core"
              className="group flex-1 flex flex-col rounded-xl overflow-hidden bg-white/80 backdrop-blur-md border border-white/80 shadow-xs hover:bg-white hover:shadow-md transition-all duration-200"
            >
              <div className="relative h-36 bg-gradient-to-br from-[#0284c7] via-[#0369a1] to-[#1e3a8a] p-4 flex flex-col justify-between overflow-hidden">
                <div className="text-[10px] font-bold uppercase tracking-widest text-sky-100/90">
                  HEALTHCARE · TELEHEALTH
                </div>
                <div className="grid grid-cols-3 gap-1.5 opacity-90">
                  <div className="h-10 rounded bg-white/15 border border-white/25" />
                  <div className="h-10 rounded bg-white/25 border border-white/30" />
                  <div className="h-10 rounded bg-white/15 border border-white/25" />
                </div>
                <div className="absolute right-3 bottom-3 w-8 h-8 rounded-full bg-white/90 text-[#111827] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <span className="text-xs font-medium text-[#1d4ed8] block">
                    Healthcare
                  </span>
                  <h3 className="text-sm font-semibold text-[#111827] leading-snug group-hover:text-[#1d4ed8] transition-colors">
                    &ldquo;...HIPAA-aligned booking &amp; real-time telehealth core&rdquo;
                  </h3>
                </div>
                <span className="text-xs text-slate-500">Architecture</span>
              </div>
            </Link>
          </div>

          {/* =====================================================
              CENTER COLUMN: LARGE FEATURED HIGHLIGHT CARD
          ====================================================== */}
          <div className="lg:col-span-6">
            <Link
              href="/services/ai-development"
              className="group h-full flex flex-col rounded-xl overflow-hidden bg-white/85 backdrop-blur-md border border-white/90 shadow-xs hover:bg-white hover:shadow-lg transition-all duration-300"
            >
              {/* Abstract Blue-to-Peach Geometric Wireframe Banner */}
              <div className="relative h-64 sm:h-72 lg:h-[310px] bg-gradient-to-br from-[#0066cc] via-[#4f8ce8] to-[#f4a27e] overflow-hidden">
                <svg
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-full w-4/5 text-white/45 pointer-events-none"
                  viewBox="0 0 400 300"
                  fill="none"
                >
                  {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <rect
                      key={i}
                      x={120 + i * 16}
                      y={-20 + i * 14}
                      width={260}
                      height={260}
                      rx={28}
                      stroke="currentColor"
                      strokeWidth="1.25"
                      transform={`rotate(${-14 + i * 2} 260 150)`}
                    />
                  ))}
                </svg>
              </div>

              {/* Center Card Copy */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-center space-y-3">
                <span className="text-xs font-medium text-slate-500">
                  Engineering
                </span>
                <h3 className="text-xl sm:text-2xl font-medium text-[#111827] leading-snug font-jakarta group-hover:text-[#1d4ed8] transition-colors">
                  Lucid8 Pulse: Purpose-built to accelerate AI-led software transformation...
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  A dedicated engineering team supporting startups and enterprises across Kerala and Bangalore with custom software, generative AI agents, web apps, and scalable cloud systems.
                </p>
              </div>
            </Link>
          </div>

          {/* =====================================================
              RIGHT COLUMN: 4 COMPACT INSIGHT / NEWS CARDS
          ====================================================== */}
          <div className="lg:col-span-3 flex flex-col gap-4 justify-between">
            {rightHighlights.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex-1 bg-white/80 backdrop-blur-md border border-white/80 rounded-xl p-5 flex flex-col justify-between gap-3 hover:bg-white hover:shadow-md transition-all duration-200"
              >
                <div className="space-y-1.5">
                  <div className="text-[11px] text-slate-500">{item.meta}</div>
                  <h3 className="text-sm font-semibold text-[#111827] leading-snug group-hover:text-[#1d4ed8] transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1d4ed8]">
                  <span>Learn more</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
