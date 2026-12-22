"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

interface AnimatedProductDemoProps {
  prompt: string;
  analysisTitle: string;
  analysisText: string;
  inputPlaceholder: string;
  months: string[];
  points: number[]; // values 0..100
  accentColor?: string;
}

export default function AnimatedProductDemo({
  prompt,
  analysisTitle,
  analysisText,
  inputPlaceholder,
  months,
  points,
  accentColor = "#d97706",
}: AnimatedProductDemoProps) {
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    // Cycle: 0 = prompt, 1 = analysis text, 2 = chart drawing, 3 = hold
    const timers: ReturnType<typeof setTimeout>[] = [];

    const runCycle = () => {
      setStep(0);
      timers.push(setTimeout(() => setStep(1), 500));
      timers.push(setTimeout(() => setStep(2), 1150));
      timers.push(setTimeout(() => setStep(3), 2300));
    };

    runCycle();
    const interval = setInterval(runCycle, 6000);

    return () => {
      clearInterval(interval);
      timers.forEach(clearTimeout);
    };
  }, []);

  // Build SVG polyline coordinates inside 280x70 viewBox
  const width = 280;
  const height = 64;
  const padX = 14;
  const padY = 10;
  const coords = points.map((val, idx) => {
    const x =
      padX + (idx / Math.max(points.length - 1, 1)) * (width - padX * 2);
    const y = height - padY - (val / 100) * (height - padY * 2);
    return { x, y };
  });

  const pathD = coords
    .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(" ");

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-[0_18px_45px_rgba(15,23,42,0.08)] overflow-hidden flex min-h-[295px]">
      {/* Left Slim App Sidebar */}
      <div className="w-11 sm:w-12 bg-slate-50 border-r border-slate-200/80 py-3.5 px-2 flex flex-col items-center gap-3 flex-shrink-0">
        <div className="w-7 h-7 rounded-full bg-white border border-slate-200 shadow-2xs flex items-center justify-center">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: accentColor }}
          />
        </div>
        <div className="w-full space-y-2 pt-1">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-3.5 w-full rounded bg-slate-200/70"
            />
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between gap-3.5 min-w-0">
        <div className="space-y-3.5">
          {/* Prompt Bubble */}
          <div className="flex justify-end">
            <div
              className={`bg-[#112240] text-white text-[11px] sm:text-xs font-medium px-3.5 py-2 rounded-xl rounded-tr-sm shadow-xs max-w-[92%] transition-all duration-500 ${
                step >= 0
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2"
              }`}
            >
              {prompt}
            </div>
          </div>

          {/* Analysis Results */}
          <div
            className={`space-y-1.5 transition-all duration-500 ${
              step >= 1
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-2"
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className="w-0.5 h-3.5 rounded-full"
                style={{ backgroundColor: accentColor }}
              />
              <span className="text-xs font-bold text-slate-900 font-jakarta">
                {analysisTitle}
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-600 leading-relaxed">
              {analysisText}
            </p>
          </div>

          {/* Visual Output Chart Box */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 space-y-1.5">
            <div className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Visual Output
            </div>

            <div className="relative">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full h-16 overflow-visible"
              >
                {/* Subtle horizontal grid lines */}
                {[18, 36, 54].map((gy) => (
                  <line
                    key={gy}
                    x1={padX}
                    y1={gy}
                    x2={width - padX}
                    y2={gy}
                    stroke="#e2e8f0"
                    strokeWidth="0.75"
                  />
                ))}

                {/* Animated Line Path */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={accentColor}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="400"
                  strokeDashoffset={step >= 2 ? 0 : 400}
                  style={{
                    transition: "stroke-dashoffset 1.15s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />

                {/* Animated Data Nodes */}
                {coords.map((pt, idx) => (
                  <circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r="3.2"
                    fill="#ffffff"
                    stroke={accentColor}
                    strokeWidth="2"
                    style={{
                      opacity: step >= 2 ? 1 : 0,
                      transformOrigin: `${pt.x}px ${pt.y}px`,
                      transition: `opacity 0.35s ease ${idx * 120}ms`,
                    }}
                  />
                ))}
              </svg>

              {/* X-Axis Month Labels */}
              <div className="flex items-center justify-between px-1 pt-0.5">
                {months.map((m, idx) => (
                  <span
                    key={m}
                    className="text-[9px] font-semibold uppercase tracking-wider text-slate-400 transition-opacity duration-300"
                    style={{
                      opacity: step >= 2 ? 1 : 0.35,
                      transitionDelay: `${idx * 90}ms`,
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Prompt Input Bar */}
        <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-2xs">
          <span className="text-[11px] text-slate-400 truncate pr-2">
            {inputPlaceholder}
          </span>
          <span
            className="w-6 h-6 rounded-full flex items-center justify-center text-white flex-shrink-0"
            style={{ backgroundColor: accentColor }}
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
