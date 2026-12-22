"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
}

export default function FAQ({ items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-4">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm transition-all duration-300"
          >
            <button
              onClick={() => toggle(idx)}
              className="flex justify-between items-center w-full px-5 py-4 text-left font-semibold text-slate-900 hover:bg-slate-50 transition-colors focus:outline-none"
              aria-expanded={isOpen}
            >
              <span className="text-sm md:text-base pr-4 text-slate-900">
                {item.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-slate-500 flex-shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180 text-brand-cyan" : ""
                }`}
              />
            </button>
            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                isOpen ? "max-h-96 border-t border-slate-200 bg-slate-50/70" : "max-h-0"
              }`}
            >
              <div className="px-5 py-4 text-sm text-slate-600 leading-relaxed">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
