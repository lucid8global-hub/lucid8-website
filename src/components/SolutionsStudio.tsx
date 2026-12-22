"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Code2,
  Database,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const pillars = [
  {
    id: "ai",
    label: "AI & Automation",
    eyebrow: "Generative AI · Agents · ML",
    title: "Production AI Systems & Autonomous Workflows",
    desc: "We build custom LLM applications, RAG knowledge engines, computer vision pipelines, and intelligent workflow automation wired safely into your business APIs.",
    deliverables: [
      "Custom AI Agents & Support Assistants",
      "Document Extraction & RAG Pipelines",
      "Predictive Analytics & Model Routing",
      "Human-in-the-Loop Guardrails & Logging",
    ],
    stack: ["Python", "PyTorch", "TensorFlow", "OpenAI / Gemini", "Vector DBs"],
    href: "/services/ai-development",
    icon: <Sparkles className="w-4 h-4" />,
  },
  {
    id: "software",
    label: "Custom Software & SaaS",
    eyebrow: "Full-Stack · Multi-Tenant · APIs",
    title: "Scalable Web, Mobile & SaaS Platforms",
    desc: "From multi-tenant SaaS architectures to high-speed Next.js portals and Flutter mobile apps, we engineer maintainable codebases built for concurrency.",
    deliverables: [
      "Multi-Tenant SaaS & Subscription Billing",
      "Next.js Web Apps & Executive Dashboards",
      "Cross-Platform Flutter iOS & Android Apps",
      "High-Throughput REST & GraphQL APIs",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "Flutter", "PostgreSQL"],
    href: "/services/software-development",
    icon: <Code2 className="w-4 h-4" />,
  },
  {
    id: "crm-erp",
    label: "CRM & ERP Systems",
    eyebrow: "Operations · Inventory · Finance",
    title: "Tailored Enterprise CRM & ERP Platforms",
    desc: "Replace fragmented spreadsheets and rigid off-the-shelf tools with custom CRM, ERP, inventory, billing, and role-based operational portals.",
    deliverables: [
      "Custom Lead, Pipeline & Client CRM",
      "Inventory, Procurement & Warehouse ERP",
      "Automated Invoicing & Ledger Reconciliation",
      "Role-Based Access & Real-Time Reporting",
    ],
    stack: ["Spring Boot", "Node.js", "PostgreSQL", "Redis", "AWS"],
    href: "/services/custom-software",
    icon: <Database className="w-4 h-4" />,
  },
  {
    id: "cybersecurity",
    label: "Cybersecurity & QA",
    eyebrow: "OWASP · Pen-Testing · Automation",
    title: "Security-by-Design & Automated Quality",
    desc: "Every release is hardened with OWASP Top 10 security reviews, penetration testing, encrypted data layers, and automated Playwright/Selenium regression suites.",
    deliverables: [
      "OWASP Vulnerability & API Security Audits",
      "Penetration Testing & Threat Modeling",
      "Playwright & Selenium E2E Test Suites",
      "CI/CD Security Gates & Load Testing",
    ],
    stack: ["OWASP", "Playwright", "Selenium", "Docker", "GitHub Actions"],
    href: "/services/cybersecurity",
    icon: <ShieldCheck className="w-4 h-4" />,
  },
];

export default function SolutionsStudio() {
  const [activeId, setActiveId] = useState("ai");
  const current = pillars.find((p) => p.id === activeId) ?? pillars[0];

  return (
    <section className="py-24 bg-[#0b101b] text-white relative overflow-hidden">
      {/* Subtle architectural glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-1/4 w-[500px] h-[500px] rounded-full bg-amber-500/10 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 w-[420px] h-[420px] rounded-full bg-sky-500/10 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-2xl space-y-3 mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-400">
            Enterprise Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-jakarta">
            Engineered Across AI, Software, CRM/ERP &amp; Security
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Select a core division to inspect our architecture, deliverables, and technology stack.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Interactive Division Tabs */}
          <div className="lg:col-span-4 space-y-2.5">
            {pillars.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 flex items-center justify-between ${
                    isActive
                      ? "bg-white/10 border-amber-400/50 text-white shadow-lg shadow-amber-950/30"
                      : "bg-white/[0.03] border-white/10 text-slate-400 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                        isActive
                          ? "bg-amber-400/20 text-amber-300"
                          : "bg-white/5 text-slate-400"
                      }`}
                    >
                      {item.icon}
                    </span>
                    <span className="text-sm font-semibold font-jakarta">
                      {item.label}
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 transition-transform duration-200 ${
                      isActive ? "text-amber-300 translate-x-0.5" : "text-slate-600"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Dynamic Blueprint Panel */}
          <div className="lg:col-span-8 bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-9 space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-400">
                {current.eyebrow}
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white font-jakarta">
                {current.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {current.desc}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {current.deliverables.map((del) => (
                <div
                  key={del}
                  className="flex items-start gap-2.5 bg-white/[0.03] border border-white/10 rounded-xl p-3.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-slate-200">
                    {del}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {current.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <Link
                href={current.href}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-semibold text-[#0b101b] bg-amber-400 hover:bg-amber-300 transition-colors whitespace-nowrap"
              >
                <span>Explore {current.label}</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
