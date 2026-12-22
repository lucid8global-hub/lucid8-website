"use client";

import React, { useState } from "react";
import {
  Cpu,
  Code2,
  Database,
  Cloud,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  Layers,
  Workflow,
  TestTube2,
  Lock,
} from "lucide-react";

interface ToolItem {
  name: string;
  category: string;
  badge: string;
  accent: string;
  icon: React.ReactNode;
}

const tabs = [
  "All",
  "Frontend",
  "Backend & DB",
  "AI & Data Science",
  "Mobile & Cloud",
  "Security & QA",
] as const;

const tools: ToolItem[] = [
  // Frontend
  {
    name: "Next.js",
    category: "Frontend",
    badge: "Framework",
    accent: "text-slate-900 bg-slate-100",
    icon: <Code2 className="w-5 h-5" />,
  },
  {
    name: "React",
    category: "Frontend",
    badge: "UI Library",
    accent: "text-sky-600 bg-sky-50",
    icon: <Layers className="w-5 h-5" />,
  },
  {
    name: "TypeScript",
    category: "Frontend",
    badge: "Type Safety",
    accent: "text-blue-600 bg-blue-50",
    icon: <Terminal className="w-5 h-5" />,
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    badge: "Styling",
    accent: "text-teal-600 bg-teal-50",
    icon: <Sparkles className="w-5 h-5" />,
  },

  // Backend & DB
  {
    name: "Node.js",
    category: "Backend & DB",
    badge: "Runtime",
    accent: "text-emerald-600 bg-emerald-50",
    icon: <Cpu className="w-5 h-5" />,
  },
  {
    name: "Spring Boot",
    category: "Backend & DB",
    badge: "Java Enterprise",
    accent: "text-green-700 bg-green-50",
    icon: <Workflow className="w-5 h-5" />,
  },
  {
    name: "PostgreSQL",
    category: "Backend & DB",
    badge: "Relational DB",
    accent: "text-indigo-600 bg-indigo-50",
    icon: <Database className="w-5 h-5" />,
  },
  {
    name: "Redis",
    category: "Backend & DB",
    badge: "Caching & Locks",
    accent: "text-rose-600 bg-rose-50",
    icon: <Database className="w-5 h-5" />,
  },

  // AI & Data Science
  {
    name: "Python",
    category: "AI & Data Science",
    badge: "AI Core",
    accent: "text-amber-700 bg-amber-50",
    icon: <Code2 className="w-5 h-5" />,
  },
  {
    name: "PyTorch",
    category: "AI & Data Science",
    badge: "Deep Learning",
    accent: "text-orange-600 bg-orange-50",
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    name: "TensorFlow",
    category: "AI & Data Science",
    badge: "ML Pipelines",
    accent: "text-amber-600 bg-amber-50",
    icon: <Cpu className="w-5 h-5" />,
  },
  {
    name: "Computer Vision",
    category: "AI & Data Science",
    badge: "Vision Models",
    accent: "text-teal-700 bg-teal-50",
    icon: <Workflow className="w-5 h-5" />,
  },

  // Mobile & Cloud
  {
    name: "Flutter",
    category: "Mobile & Cloud",
    badge: "Cross-Platform",
    accent: "text-sky-600 bg-sky-50",
    icon: <Smartphone className="w-5 h-5" />,
  },
  {
    name: "AWS",
    category: "Mobile & Cloud",
    badge: "Cloud Infra",
    accent: "text-slate-800 bg-slate-100",
    icon: <Cloud className="w-5 h-5" />,
  },
  {
    name: "Docker",
    category: "Mobile & Cloud",
    badge: "Containers",
    accent: "text-blue-600 bg-blue-50",
    icon: <Layers className="w-5 h-5" />,
  },
  {
    name: "Kubernetes",
    category: "Mobile & Cloud",
    badge: "Orchestration",
    accent: "text-indigo-600 bg-indigo-50",
    icon: <Cloud className="w-5 h-5" />,
  },

  // Security & QA
  {
    name: "OWASP Testing",
    category: "Security & QA",
    badge: "Security Audits",
    accent: "text-teal-700 bg-teal-50",
    icon: <ShieldCheck className="w-5 h-5" />,
  },
  {
    name: "Playwright",
    category: "Security & QA",
    badge: "E2E Automation",
    accent: "text-emerald-700 bg-emerald-50",
    icon: <TestTube2 className="w-5 h-5" />,
  },
  {
    name: "Selenium",
    category: "Security & QA",
    badge: "QA Regression",
    accent: "text-slate-700 bg-slate-100",
    icon: <TestTube2 className="w-5 h-5" />,
  },
  {
    name: "Secure SDLC",
    category: "Security & QA",
    badge: "Threat Modeling",
    accent: "text-cyan-700 bg-cyan-50",
    icon: <Lock className="w-5 h-5" />,
  },
];

export default function HomeTechMatrix() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>("All");

  const visibleTools =
    activeTab === "All"
      ? tools
      : tools.filter((tool) => tool.category === activeTab);

  return (
    <div className="space-y-10">
      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-200 pb-4">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-[#111827] text-white shadow-xs"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {visibleTools.map((tool) => (
          <div
            key={tool.name}
            className="group bg-white border border-slate-200 rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2.5 hover:border-brand-cyan/50 hover:shadow-md transition-all duration-200"
          >
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center ${tool.accent} transition-transform duration-200 group-hover:scale-105`}
            >
              {tool.icon}
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 font-jakarta">
                {tool.name}
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">
                {tool.badge}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
