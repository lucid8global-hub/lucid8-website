import React from "react";
import { ShoppingBag, BookOpen, Ticket, CheckCircle2, Globe, Sparkles } from "lucide-react";

interface ProjectMockupPreviewProps {
  slug: string;
  title: string;
  category: string;
  technologies: string[];
}

export default function ProjectMockupPreview({
  slug,
  title,
  category,
  technologies,
}: ProjectMockupPreviewProps) {
  if (slug === "reddx-thrifty") {
    return (
      <div className="relative h-[300px] sm:h-[340px] w-full bg-gradient-to-br from-slate-100 via-white to-teal-50/50 rounded-2xl border border-slate-200 overflow-hidden p-5 flex items-center justify-center">
        {/* Back Window */}
        <div className="hidden sm:block absolute -left-6 top-8 w-56 bg-white rounded-xl border border-slate-200 shadow-lg p-3.5 -rotate-6 opacity-90">
          <div className="flex items-center space-x-1.5 mb-3">
            <span className="w-2 h-2 rounded-full bg-slate-300" />
            <span className="w-2 h-2 rounded-full bg-slate-300" />
            <span className="w-2 h-2 rounded-full bg-slate-300" />
          </div>
          <div className="space-y-2">
            <div className="h-2 w-20 bg-slate-200 rounded" />
            <div className="grid grid-cols-2 gap-2">
              <div className="h-14 bg-rose-50 border border-rose-100 rounded-lg" />
              <div className="h-14 bg-slate-100 rounded-lg" />
            </div>
            <div className="h-2 w-28 bg-slate-100 rounded" />
          </div>
        </div>

        {/* Main Center Storefront Window */}
        <div className="relative z-10 w-full max-w-[300px] bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-400" />
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <span className="text-[10px] font-mono text-slate-400">reddxthrifty.com</span>
            <ShoppingBag className="w-3.5 h-3.5 text-brand-cyan" />
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-900">{title}</div>
                <div className="text-[10px] text-slate-500">Multi-Vendor Marketplace</div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-[10px] font-semibold text-emerald-700">
                Live
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {["Curated", "Apparel", "Vintage"].map((tag) => (
                <div
                  key={tag}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-center"
                >
                  <div className="h-8 bg-gradient-to-br from-rose-100/70 to-orange-100/50 rounded mb-1.5" />
                  <span className="text-[9px] font-semibold text-slate-700">{tag}</span>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between pt-1 border-t border-slate-100">
              <div className="flex gap-1">
                {technologies.map((t) => (
                  <span key={t} className="text-[9px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>
              <span className="text-[10px] font-bold text-brand-cyan">Checkout →</span>
            </div>
          </div>
        </div>

        {/* Right Floating Seller Card */}
        <div className="hidden sm:block absolute -right-4 bottom-6 w-48 bg-white rounded-xl border border-slate-200 shadow-lg p-3 rotate-3">
          <div className="text-[10px] font-bold text-slate-800 mb-1.5">Vendor Dashboard</div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-[9px] text-slate-500">
              <span>Catalog Sync</span>
              <span className="text-emerald-600 font-semibold">Active</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full w-4/5 bg-brand-cyan rounded-full" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "oxyfied") {
    return (
      <div className="relative h-[300px] sm:h-[340px] w-full bg-gradient-to-br from-sky-50 via-white to-teal-50 rounded-2xl border border-slate-200 overflow-hidden p-5 flex items-center justify-center">
        {/* Back Course Outline Card */}
        <div className="hidden sm:block absolute -left-5 bottom-8 w-52 bg-white rounded-xl border border-slate-200 shadow-lg p-3.5 -rotate-6">
          <div className="text-[10px] font-bold text-slate-800 mb-2">Curriculum Modules</div>
          <div className="space-y-1.5">
            {["Module 01: Foundations", "Module 02: Practice Lab", "Module 03: Assessment"].map(
              (m) => (
                <div key={m} className="flex items-center space-x-1.5 text-[9px] text-slate-600">
                  <CheckCircle2 className="w-3 h-3 text-brand-cyan flex-shrink-0" />
                  <span className="truncate">{m}</span>
                </div>
              )
            )}
          </div>
        </div>

        {/* Main Center LMS Window */}
        <div className="relative z-10 w-full max-w-[300px] bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="w-2 h-2 rounded-full bg-slate-300" />
              <span className="w-2 h-2 rounded-full bg-slate-300" />
            </div>
            <span className="text-[10px] font-mono text-slate-400">oxyfied.com</span>
            <BookOpen className="w-3.5 h-3.5 text-sky-600" />
          </div>
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-slate-900">{title}</div>
                <div className="text-[10px] text-slate-500">Digital Learning Platform</div>
              </div>
              <span className="px-2 py-0.5 rounded bg-sky-50 border border-sky-200 text-[10px] font-semibold text-sky-700">
                LMS
              </span>
            </div>
            <div className="bg-slate-900 rounded-lg p-3 text-white space-y-2">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-teal-300 font-semibold">Interactive Lesson</span>
                <span className="text-slate-400">HD Stream</span>
              </div>
              <div className="h-10 rounded bg-slate-800 flex items-center justify-center">
                <div className="w-6 h-6 rounded-full bg-teal-500/20 border border-teal-400 flex items-center justify-center">
                  <div className="w-0 h-0 border-l-[6px] border-l-teal-300 border-y-[4px] border-y-transparent ml-0.5" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-1">
              <div className="flex gap-1">
                {technologies.map((t) => (
                  <span key={t} className="text-[9px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                    {t}
                  </span>
                ))}
              </div>
              <span className="text-[10px] font-bold text-sky-600">Next.js SSR</span>
            </div>
          </div>
        </div>

        {/* Right Floating Progress Badge */}
        <div className="hidden sm:block absolute -right-4 top-8 w-44 bg-white rounded-xl border border-slate-200 shadow-lg p-3 rotate-6">
          <div className="flex items-center space-x-1.5 text-[10px] font-bold text-slate-800">
            <Sparkles className="w-3.5 h-3.5 text-brand-cyan" />
            <span>Course Progress</span>
          </div>
          <div className="mt-2 h-1.5 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-sky-500 rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[300px] sm:h-[340px] w-full bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 rounded-2xl border border-slate-200 overflow-hidden p-5 flex items-center justify-center">
      {/* Back Event Card */}
      <div className="hidden sm:block absolute -left-4 top-8 w-52 bg-white/95 rounded-xl border border-slate-200 shadow-lg p-3.5 -rotate-6">
        <div className="text-[10px] font-bold text-slate-900 mb-1">Event Discovery</div>
        <div className="text-[9px] text-slate-500 mb-2">Live Reservation Engine</div>
        <div className="h-12 rounded-lg bg-gradient-to-r from-indigo-500/20 to-teal-500/20 border border-slate-200" />
      </div>

      {/* Main Center Ticketing Window */}
      <div className="relative z-10 w-full max-w-[300px] bg-white rounded-xl border border-slate-200 shadow-2xl overflow-hidden">
        <div className="px-3.5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-300" />
            <span className="w-2 h-2 rounded-full bg-slate-300" />
            <span className="w-2 h-2 rounded-full bg-slate-300" />
          </div>
          <span className="text-[10px] font-mono text-slate-400">ticket.moonglade.live</span>
          <Ticket className="w-3.5 h-3.5 text-brand-cyan" />
        </div>
        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold text-slate-900">{title}</div>
              <div className="text-[10px] text-slate-500">{category}</div>
            </div>
            <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-[10px] font-semibold text-emerald-700">
              Live
            </span>
          </div>
          <div className="border border-dashed border-slate-300 rounded-lg p-3 bg-slate-50 space-y-2">
            <div className="flex justify-between items-center text-[10px]">
              <span className="font-bold text-slate-800">PASS #MG-2026</span>
              <span className="text-brand-cyan font-semibold">Verified Entry</span>
            </div>
            <div className="flex items-center justify-between text-[9px] text-slate-500">
              <span>Instant QR Pass</span>
              <span>Booking Confirmation</span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1">
            <div className="flex gap-1">
              {technologies.map((t) => (
                <span key={t} className="text-[9px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                  {t}
                </span>
              ))}
            </div>
            <Globe className="w-3.5 h-3.5 text-slate-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
