"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const heroSlides = [
  {
    badge: "Software & AI",
    title: "Engineering Secure Software & Intelligent AI",
    ctaLabel: "Discuss Your Project",
    ctaHref: "/contact",
  },
  {
    badge: "Production Work",
    title: "Real Platforms Built for Scale & Speed",
    ctaLabel: "Explore Our Work",
    ctaHref: "/projects",
  },
  {
    badge: "Kerala & Bangalore",
    title: "Your Dedicated Engineering Partner",
    ctaLabel: "Explore Services",
    ctaHref: "/services",
  },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = heroSlides[activeSlide];

  return (
    <section className="relative mt-20 sm:mt-[84px] mx-1.5 sm:mx-3 lg:mx-4 rounded-2xl sm:rounded-3xl border border-slate-200/70 shadow-sm min-h-[calc(100vh-5.5rem)] sm:min-h-[calc(100vh-6rem)] flex flex-col justify-end pt-12 pb-4 sm:pb-5 overflow-hidden bg-gradient-to-b from-[#5c6a7a] via-[#c7d3df] to-[#ffffff]">
      {/* Translucent Overlapping Glass Lenses (Infosys-inspired backdrop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden flex items-center justify-center"
      >
        {/* Left tilted glass petal */}
        <div className="absolute -left-16 sm:left-[8%] top-[22%] w-[320px] sm:w-[440px] h-[380px] sm:h-[500px] rounded-[50%] bg-gradient-to-br from-white/35 via-sky-100/20 to-transparent border border-white/40 backdrop-blur-md -rotate-12 shadow-[inset_0_1px_24px_rgba(255,255,255,0.45)]" />

        {/* Center upright glass petal */}
        <div className="absolute top-[6%] w-[340px] sm:w-[480px] h-[440px] sm:h-[580px] rounded-[50%] bg-gradient-to-b from-white/40 via-sky-100/25 to-white/5 border border-white/50 backdrop-blur-lg rotate-6 shadow-[0_20px_60px_rgba(15,23,42,0.08),inset_0_1px_30px_rgba(255,255,255,0.6)]" />

        {/* Right tilted glass petal */}
        <div className="absolute -right-16 sm:right-[10%] top-[18%] w-[300px] sm:w-[430px] h-[390px] sm:h-[520px] rounded-[50%] bg-gradient-to-bl from-white/35 via-teal-50/20 to-transparent border border-white/40 backdrop-blur-md rotate-[22deg] shadow-[inset_0_1px_24px_rgba(255,255,255,0.45)]" />

        {/* Soft bottom white fade for crisp text contrast */}
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-white via-white/85 to-transparent" />
      </div>

      {/* Centered Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pb-8 sm:pb-10">
        {/* Small Dark Pill Badge */}
        <div className="flex justify-center">
          <span className="inline-flex items-center px-3.5 py-1 rounded-md bg-[#141748] text-white text-xs font-semibold tracking-wide shadow-xs">
            {current.badge}
          </span>
        </div>

        {/* Light-Weight Centered Display Headline */}
        <h1
          key={current.title}
          className="text-3xl sm:text-5xl lg:text-[54px] font-light tracking-[-0.02em] text-[#111827] leading-[1.16] font-jakarta animate-fade-in-up"
        >
          {current.title}
        </h1>

        {/* Dark Glossy Pill CTA */}
        <div className="pt-1">
          <Link
            href={current.ctaHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-medium text-white bg-gradient-to-b from-[#252830] to-[#0b0c0e] hover:from-[#30343e] hover:to-[#111827] shadow-[0_10px_25px_rgba(15,23,42,0.18)] transition-all duration-200"
          >
            <span>{current.ctaLabel}</span>
            <ArrowUpRight className="w-4 h-4 text-slate-300" />
          </Link>
        </div>
      </div>

      {/* 3-Segment Bottom Progress Indicator */}
      <div className="relative z-10 w-full max-w-2xl mx-auto px-6">
        <div className="grid grid-cols-3 gap-3 sm:gap-4">
          {heroSlides.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <button
                key={slide.badge}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Show slide ${idx + 1}: ${slide.badge}`}
                className="group py-2 focus:outline-none"
              >
                <div className="h-1.5 w-full rounded-full bg-[#c7d2fe]/80 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      isActive
                        ? "w-full bg-[#1e3a8a]"
                        : "w-0 bg-[#1e3a8a]/50 group-hover:w-1/3"
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
