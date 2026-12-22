"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

const STORAGE_KEY = "lucid8_cookie_consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (!saved) {
          setVisible(true);
        }
      } catch {
        // Ignore storage access errors in restricted environments
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleChoice = (choice: "all" | "essential") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage access errors
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-4 left-4 right-4 sm:left-6 sm:right-auto sm:max-w-md z-50 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-xl p-4 sm:p-5 animate-fade-in-up"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-slate-900 font-bold text-sm font-jakarta">
          <Cookie className="w-4 h-4 text-amber-600 flex-shrink-0" />
          <span>We use cookies</span>
        </div>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          aria-label="Close cookie banner"
          className="text-slate-400 hover:text-slate-700 p-0.5 rounded-md transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-2 text-xs text-slate-600 leading-relaxed">
        We use essential cookies to keep the site reliable and analytics cookies to improve your experience.{" "}
        <Link href="/privacy-policy" className="text-amber-700 font-semibold hover:underline">
          Privacy Policy
        </Link>
      </p>

      <div className="mt-4 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => handleChoice("all")}
          className="flex-1 px-4 py-2 rounded-lg text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors"
        >
          Accept All
        </button>
        <button
          type="button"
          onClick={() => handleChoice("essential")}
          className="flex-1 px-4 py-2 rounded-lg text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-colors"
        >
          Essential Only
        </button>
      </div>
    </div>
  );
}
