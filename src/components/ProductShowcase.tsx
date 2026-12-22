"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Users,
  TrendingUp,
  Boxes,
  ShieldCheck,
  Lock,
  Activity,
} from "lucide-react";
import AnimatedProductDemo from "./AnimatedProductDemo";

function AnimatedCrmVisual() {
  const [activeBar, setActiveBar] = useState(4);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBar((prev) => (prev + 1) % 6);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  const bars = [
    { month: "JAN", val: 38, rev: "$18k" },
    { month: "FEB", val: 52, rev: "$26k" },
    { month: "MAR", val: 48, rev: "$24k" },
    { month: "APR", val: 72, rev: "$39k" },
    { month: "MAY", val: 88, rev: "$52k" },
    { month: "JUN", val: 96, rev: "$64k" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_18px_45px_rgba(15,23,42,0.08)] p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-[#b45309]">
            <Users className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900">AI Revenue &amp; Lead Velocity</div>
            <div className="text-[10px] text-slate-500">Predictive Deal Scoring</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
          <TrendingUp className="w-3 h-3" />
          {bars[activeBar].rev}
        </span>
      </div>

      {/* Animated Vertical Bar Chart */}
      <div className="rounded-xl bg-slate-50/80 border border-slate-200/80 p-4">
        <div className="h-28 flex items-end justify-between gap-2.5">
          {bars.map((bar, idx) => {
            const isSelected = idx === activeBar;
            return (
              <div key={bar.month} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                <div className="w-full flex items-end justify-center h-20">
                  <div
                    className={`w-full max-w-[26px] rounded-t-md transition-all duration-500 ${
                      isSelected ? "bg-[#d97706] shadow-sm" : "bg-amber-200/80"
                    }`}
                    style={{ height: `${bar.val}%` }}
                  />
                </div>
                <span
                  className={`text-[9px] font-bold tracking-wider ${
                    isSelected ? "text-[#b45309]" : "text-slate-400"
                  }`}
                >
                  {bar.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-600 px-1">
        <span>AI Lead Match: <strong className="text-slate-900">94%</strong></span>
        <span className="text-[#b45309] font-semibold">Auto Follow-Up Active</span>
      </div>
    </div>
  );
}

function AnimatedErpVisual() {
  const [filled, setFilled] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      setFilled((prev) => !prev);
    }, 2600);
    return () => clearInterval(timer);
  }, []);

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = filled ? circumference * 0.08 : circumference * 0.24;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_18px_45px_rgba(15,23,42,0.08)] p-5 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#111827] flex items-center justify-center text-amber-400">
            <Boxes className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900">ERP Fulfillment &amp; Ledger</div>
            <div className="text-[10px] text-slate-500">Multi-Warehouse Sync</div>
          </div>
        </div>
        <span className="text-[10px] font-mono font-semibold text-[#b45309] bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
          ACID Sync
        </span>
      </div>

      <div className="flex items-center gap-5 bg-slate-50/80 border border-slate-200/80 rounded-xl p-4">
        {/* Animated Radial SVG Gauge */}
        <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
          <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="7"
            />
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="#d97706"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={targetOffset}
              style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1)" }}
            />
          </svg>
          <div className="absolute text-center">
            <div className="text-xs font-extrabold text-slate-900">
              {filled ? "98.4%" : "92.0%"}
            </div>
            <div className="text-[8px] uppercase tracking-wider text-slate-500">
              Synced
            </div>
          </div>
        </div>

        {/* Live Ledger Stream */}
        <div className="flex-1 space-y-2 text-[11px] min-w-0">
          <div className="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-2.5 py-1.5">
            <span className="font-medium text-slate-700 truncate">PO #4092 · Kochi</span>
            <span className="text-emerald-700 font-semibold text-[10px]">Approved</span>
          </div>
          <div className="flex items-center justify-between bg-white border border-slate-200 rounded-lg px-2.5 py-1.5">
            <span className="font-medium text-slate-700 truncate">INV #8821 · BLR</span>
            <span className="text-[#b45309] font-semibold text-[10px]">Reconciled</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnimatedSecurityVisual() {
  const [scanIndex, setScanIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setScanIndex((prev) => (prev + 1) % 3);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const checks = [
    { label: "OWASP API Audit", status: "PASS" },
    { label: "JWT & RBAC Guard", status: "VERIFIED" },
    { label: "Playwright E2E", status: "42/42" },
  ];

  return (
    <div className="bg-[#0b101b] text-white rounded-2xl border border-slate-800 shadow-xl p-5 space-y-4 relative overflow-hidden">
      <div className="flex items-center justify-between border-b border-white/10 pb-3 relative z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-bold text-white">SecuAI Radar</div>
            <div className="text-[10px] text-slate-400">Continuous Threat &amp; QA</div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 px-2.5 py-0.5 rounded-full">
          <Activity className="w-3 h-3 animate-pulse" />
          0 Critical
        </span>
      </div>

      <div className="flex items-center gap-4 relative z-10">
        {/* Animated Concentric Security Radar */}
        <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-emerald-400/20 animate-ping" />
          <span className="absolute inset-2 rounded-full border border-emerald-400/30" />
          <span className="absolute inset-4 rounded-full border border-amber-400/40 animate-pulse" />
          <ShieldCheck className="w-5 h-5 text-emerald-300 relative z-10" />
        </div>

        <div className="flex-1 space-y-2 text-[11px] min-w-0">
          {checks.map((item, idx) => {
            const isScanning = idx === scanIndex;
            return (
              <div
                key={item.label}
                className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 border transition-all duration-300 ${
                  isScanning
                    ? "bg-white/10 border-amber-400/40"
                    : "bg-white/5 border-white/10"
                }`}
              >
                <span className="flex items-center gap-1.5 text-slate-200 truncate">
                  <Lock
                    className={`w-3 h-3 flex-shrink-0 ${
                      isScanning ? "text-amber-400 animate-pulse" : "text-slate-400"
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="text-emerald-300 font-mono font-semibold text-[10px] ml-2">
                  {item.status}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const products = [
  {
    id: "lucid8-ai-studio",
    badge: "Flagship AI",
    name: "Lucid8 AI Studio",
    tagline: "Autonomous Agents, Private RAG & Workflow Copilots",
    desc: "Deploy private enterprise AI assistants, document-intelligence pipelines, and automated customer support agents with strict access control and zero data leakage.",
    highlights: [
      "Private RAG over company docs & SQL/vector DBs",
      "WhatsApp & web conversational agents",
      "Guardrails, audit trails & multi-model routing",
    ],
    stack: ["Python", "PyTorch", "Next.js", "OWASP"],
    href: "/services/ai-development",
    visual: (
      <AnimatedProductDemo
        prompt="Summarize Q4 automation savings & agent throughput"
        analysisTitle="Analysis Results"
        analysisText="Automated workflows scaled from 1,240 tasks in Jan to 4,890 in May, cutting manual processing time by 68%."
        inputPlaceholder="Ask Lucid8 AI about your workflows..."
        months={["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL"]}
        points={[22, 48, 56, 70, 92, 84, 96]}
        accentColor="#d97706"
      />
    ),
  },
  {
    id: "lucid8-ai-crm",
    badge: "AI-Powered CRM",
    name: "Lucid8 AI CRM",
    tagline: "Predictive Lead Scoring, Pipeline & Auto Follow-Ups",
    desc: "An intelligent CRM built for high-velocity sales teams — featuring AI lead scoring, automated WhatsApp & email follow-ups, deal stage forecasting, and role-based analytics.",
    highlights: [
      "AI lead scoring & next-best-action prompts",
      "Automated WhatsApp & email timeline sync",
      "Real-time revenue forecasting & custom reports",
    ],
    stack: ["Next.js", "Node.js", "PostgreSQL", "Redis"],
    href: "/services/custom-software",
    visual: <AnimatedCrmVisual />,
  },
  {
    id: "lucid8-ai-erp",
    badge: "AI-Driven ERP",
    name: "Lucid8 AI ERP",
    tagline: "Predictive Inventory, Procurement & Ledger Automation",
    desc: "Unified enterprise resource planning with AI demand forecasting — connecting multi-warehouse stock, vendor procurement, GST-ready invoicing, and automated ledger reconciliation.",
    highlights: [
      "AI demand forecasting & auto reorder alerts",
      "Automated invoicing & ACID ledger sync",
      "Departmental approvals & full audit logs",
    ],
    stack: ["Spring Boot", "PostgreSQL", "Docker", "AWS"],
    href: "/services/software-development",
    visual: <AnimatedErpVisual />,
  },
  {
    id: "lucid8-secuai",
    badge: "AI Cybersecurity",
    name: "Lucid8 SecuAI",
    tagline: "Automated Threat Detection, OWASP Audits & QA",
    desc: "Continuous AI-assisted security monitoring and automated QA engineering — detecting API anomalies, enforcing OWASP Top 10 compliance, and running Playwright regression gates.",
    highlights: [
      "Automated OWASP Top 10 & API threat scans",
      "AI anomaly detection on auth & ledger logs",
      "Playwright & Selenium CI/CD release gates",
    ],
    stack: ["OWASP", "Playwright", "Python", "GitHub Actions"],
    href: "/services/cybersecurity",
    visual: <AnimatedSecurityVisual />,
  },
];

export default function ProductShowcase() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b45309]">
            Flagship AI Products
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111827] tracking-tight font-jakarta">
            AI, CRM, ERP &amp; Security Products Built for Scale
          </h2>
          <p className="text-sm sm:text-base text-slate-500">
            Intelligent enterprise software products engineered to streamline operations, automate workflows, and protect business data.
          </p>
        </div>

        <div className="space-y-10">
          {products.map((prod, idx) => (
            <div
              key={prod.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-slate-50/70 border border-slate-200 rounded-3xl p-6 sm:p-8 hover:border-[#d97706]/40 transition-colors"
            >
              <div
                className={`lg:col-span-6 ${
                  idx % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                {prod.visual}
              </div>

              <div
                className={`lg:col-span-6 space-y-4 ${
                  idx % 2 === 1 ? "lg:order-1 lg:pr-4" : "lg:pl-4"
                }`}
              >
                <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-50 border border-amber-200 text-[#b45309]">
                  {prod.badge}
                </span>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#111827] tracking-tight font-jakarta">
                    {prod.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#b45309] mt-1">
                    {prod.tagline}
                  </p>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {prod.desc}
                </p>

                <ul className="space-y-2 pt-1">
                  {prod.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#d97706] flex-shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80">
                  <div className="flex flex-wrap gap-1.5">
                    {prod.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded bg-white border border-slate-200 text-[11px] font-mono text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={prod.href}
                    className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg text-xs font-semibold text-white bg-[#111827] hover:bg-slate-800 transition-colors"
                  >
                    <span>Request Demo</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
