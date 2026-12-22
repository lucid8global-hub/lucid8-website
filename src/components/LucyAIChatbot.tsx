"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { X, Send, Sparkles, ArrowRight, Phone, Mail, MapPin } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  links?: Array<{ label: string; href: string; external?: boolean }>;
}

interface LucyAIChatbotProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_PROMPTS = [
  "What services do you offer?",
  "Tell me about your AI & CRM/ERP products",
  "Contact & Corporate HQ",
  "Request a Demo",
];

function generateLucyResponse(input: string): Omit<ChatMessage, "id" | "role"> {
  const q = input.toLowerCase();

  if (
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("whatsapp") ||
    q.includes("email") ||
    q.includes("address") ||
    q.includes("hq") ||
    q.includes("office") ||
    q.includes("location") ||
    q.includes("bangalore") ||
    q.includes("kerala")
  ) {
    return {
      text:
        "You can reach Lucid8 Technologies directly:\n" +
        "• Phone / WhatsApp: +91 82811 84608\n" +
        "• Email: lucid8global@gmail.com\n" +
        "• Corporate HQ: B203, Vijayalakshmi Apartments, No. 14, No. 17, Kaggadasapura, Bangalore North, Bangalore, Karnataka, 560093, India\n" +
        "We serve clients across Kerala (Kochi, Kannur, Kozhikode, Trivandrum, Thrissur) and Bangalore.",
      links: [
        { label: "Contact Us", href: "/contact" },
        { label: "Chat on WhatsApp", href: "https://wa.me/918281184608", external: true },
      ],
    };
  }

  if (q.includes("demo") || q.includes("quote") || q.includes("price") || q.includes("cost") || q.includes("consult")) {
    return {
      text:
        "We'd be happy to schedule a personalized demo or technical consultation with our architects. You can request a demo online or message us directly on WhatsApp.",
      links: [
        { label: "Request Demo", href: "/contact?type=demo" },
        { label: "Chat on WhatsApp", href: "https://wa.me/918281184608", external: true },
      ],
    };
  }

  if (q.includes("oxyfied") || q.includes("portfolio") || q.includes("work") || q.includes("case")) {
    return {
      text:
        "Lucid8 Technologies has engineered high-performance web platforms and enterprise systems, including oxyfied.com, along with custom AI, CRM, ERP, e-commerce, and cybersecurity solutions.",
      links: [
        { label: "View Case Studies", href: "/case-studies" },
        { label: "Explore Services", href: "/services" },
      ],
    };
  }

  if (q.includes("product") || q.includes("crm") || q.includes("erp")) {
    return {
      text:
        "We build AI-powered enterprise products built for scale, including:\n" +
        "• Intelligent CRM & Customer Operations\n" +
        "• Modular ERP & Inventory/Finance Systems\n" +
        "• AI Agents, Automation & Analytics\n" +
        "• Enterprise Cybersecurity & Compliance Suites",
      links: [
        { label: "Request Product Demo", href: "/contact?type=demo" },
        { label: "AI Development", href: "/services/ai-development" },
      ],
    };
  }

  if (q.includes("security") || q.includes("cyber") || q.includes("test") || q.includes("audit")) {
    return {
      text:
        "Our Cybersecurity & Quality practice covers vulnerability assessments, penetration testing (VAPT), security architecture, and automated QA testing for web, mobile, and cloud platforms.",
      links: [
        { label: "Cybersecurity", href: "/services/cybersecurity" },
        { label: "Security Testing", href: "/services/security-testing" },
      ],
    };
  }

  if (
    q.includes("service") ||
    q.includes("software") ||
    q.includes("web") ||
    q.includes("mobile") ||
    q.includes("app") ||
    q.includes("saas") ||
    q.includes("ai") ||
    q.includes("ml") ||
    q.includes("ecommerce") ||
    q.includes("e-commerce") ||
    q.includes("e-learning") ||
    q.includes("automation")
  ) {
    return {
      text:
        "Lucid8 Technologies offers end-to-end engineering across:\n" +
        "• Software Engineering: Custom Software, Web Development, Mobile Apps, SaaS, API & Backend\n" +
        "• AI & Innovation: AI Development, Machine Learning, E-Commerce, E-Learning, Automation & Digital Transformation\n" +
        "• Cybersecurity & Quality: Cybersecurity Strategy & Security Testing",
      links: [
        { label: "All Services", href: "/services" },
        { label: "Request Demo", href: "/contact?type=demo" },
      ],
    };
  }

  return {
    text:
      "I'm Lucy AI, Lucid8 Technologies' virtual assistant. I can help you with our Software, AI, CRM/ERP, and Cybersecurity services, our developed platforms (like oxyfied.com), demo requests, or our Corporate HQ & contact details.",
    links: [
      { label: "Explore Services", href: "/services" },
      { label: "Request Demo", href: "/contact?type=demo" },
      { label: "Contact Us", href: "/contact" },
    ],
  };
}

export default function LucyAIChatbot({ open, onClose }: LucyAIChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text:
        "Hi! I'm Lucy AI from Lucid8 Technologies. Ask me anything about our Software, AI, CRM/ERP, Cybersecurity services, or how to reach our team.",
      links: [
        { label: "All Services", href: "/services" },
        { label: "Request Demo", href: "/contact?type=demo" },
      ],
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const msgCounterRef = useRef(0);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  if (!open) return null;

  const handleSend = (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isTyping) return;

    msgCounterRef.current += 1;
    const userMsg: ChatMessage = {
      id: `u-${msgCounterRef.current}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    timerRef.current = setTimeout(() => {
      const reply = generateLucyResponse(trimmed);
      msgCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${msgCounterRef.current}`,
          role: "assistant",
          ...reply,
        },
      ]);
      setIsTyping(false);
    }, 350);
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center pt-14 sm:pt-24 px-3 sm:px-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
      />
      <div className="relative z-10 w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] animate-fade-in-up">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-900 text-white border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <div className="text-sm font-bold font-jakarta">Lucy AI</div>
              <div className="text-[11px] text-slate-300">Lucid8 Technologies Assistant</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg transition-colors"
            aria-label="Close Lucy AI"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50/70">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === "user"
                    ? "bg-slate-900 text-white rounded-br-sm"
                    : "bg-white border border-slate-200 text-slate-700 rounded-bl-sm shadow-xs"
                }`}
              >
                <p>{msg.text}</p>
                {msg.links && msg.links.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3 pt-2 border-t border-slate-100">
                    {msg.links.map((link) =>
                      link.external ? (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100 transition-colors"
                        >
                          {link.label}
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      ) : (
                        <Link
                          key={link.label}
                          href={link.href}
                          onClick={onClose}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
                        >
                          {link.label}
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-4 py-2.5 text-xs text-slate-500 shadow-xs">
                Lucy AI is typing...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Quick Prompts */}
        <div className="px-4 py-2 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleSend(prompt)}
              className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 hover:bg-amber-50 hover:text-amber-700 border border-slate-200 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2 px-4 py-3 bg-white border-t border-slate-200"
        >
          <input
            type="text"
            autoFocus
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Lucy AI about services, products, oxyfied.com, or contact..."
            className="flex-1 text-sm text-slate-900 placeholder-slate-400 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-amber-600 text-white hover:bg-amber-700 disabled:opacity-40 transition-colors"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        {/* Footer Info */}
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Phone className="w-3 h-3 text-amber-600" /> +91 82811 84608
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3 h-3 text-amber-600" /> lucid8global@gmail.com
            </span>
          </div>
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3 h-3 text-amber-600" /> Bangalore HQ
          </span>
        </div>
      </div>
    </div>
  );
}
