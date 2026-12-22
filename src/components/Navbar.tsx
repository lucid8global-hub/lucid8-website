"use client";

import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  X,
  Search,
  Cpu,
  Shield,
  Globe,
  ArrowRight,
  ChevronLeft,
} from "lucide-react";

const servicesGroups = [
  {
    title: "Software Engineering",
    icon: <Cpu className="w-4 h-4 text-brand-blue" />,
    items: [
      {
        name: "Software Development",
        href: "/services/software-development",
        desc: "Enterprise systems & architectures",
      },
      {
        name: "Custom Software",
        href: "/services/custom-software",
        desc: "Tailored business software solutions",
      },
      {
        name: "Web Development",
        href: "/services/web-development",
        desc: "Premium Next.js & React web apps",
      },
      {
        name: "Mobile App Dev",
        href: "/services/mobile-app-development",
        desc: "Native & cross-platform Flutter apps",
      },
      {
        name: "SaaS Development",
        href: "/services/saas-development",
        desc: "Multi-tenant cloud architectures",
      },
      {
        name: "API & Backend",
        href: "/services/api-backend-development",
        desc: "Scalable backend & database layers",
      },
    ],
  },
  {
    title: "AI & Innovation",
    icon: <Globe className="w-4 h-4 text-brand-cyan" />,
    items: [
      {
        name: "AI Development",
        href: "/services/ai-development",
        desc: "Generative AI, LLMs & agents",
      },
      {
        name: "AI & Machine Learning",
        href: "/services/ai-machine-learning",
        desc: "Predictive modeling & pipelines",
      },
      {
        name: "E-Commerce Development",
        href: "/services/ecommerce-development",
        desc: "Multi-vendor marketplaces & stores",
      },
      {
        name: "E-Learning Platforms",
        href: "/services/e-learning-development",
        desc: "Custom LMS & learning portals",
      },
      {
        name: "Automation Solutions",
        href: "/services/automation-solutions",
        desc: "Workflow & process automation",
      },
      {
        name: "Digital Transformation",
        href: "/services/digital-transformation",
        desc: "Legacy modernization & strategy",
      },
    ],
  },
  {
    title: "Cybersecurity & Quality",
    icon: <Shield className="w-4 h-4 text-brand-purple" />,
    items: [
      {
        name: "Cybersecurity",
        href: "/services/cybersecurity",
        desc: "Enterprise protection & strategy",
      },
      {
        name: "Security Testing",
        href: "/services/security-testing",
        desc: "Penetration audits & vulnerability review",
      },
      {
        name: "Software Testing",
        href: "/services/software-testing",
        desc: "QA engineering & automation suites",
      },
      {
        name: "Cloud & DevOps",
        href: "/services/cloud-devops",
        desc: "CI/CD pipelines & AWS setups",
      },
    ],
  },
];

const industries = [
  { name: "Fintech", href: "/industries/fintech" },
  { name: "Healthcare", href: "/industries/healthcare" },
  { name: "Education", href: "/industries/education" },
  { name: "E-commerce", href: "/industries/ecommerce" },
  { name: "Startups", href: "/industries/startups" },
  { name: "Enterprises", href: "/industries/enterprises" },
];

const primaryLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

const drawerItems: Array<{
  name: string;
  href: string;
  submenuKey?: "services" | "industries" | "locations";
}> = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", submenuKey: "services" },
  { name: "Industries", href: "/industries", submenuKey: "industries" },
  { name: "Case Studies", href: "/case-studies" },
  { name: "Careers", href: "/careers" },
  { name: "Contact", href: "/contact" },
];

const locationQuickLinks = [
  { name: "Kerala Hub", href: "/locations/kerala" },
  { name: "Kochi", href: "/locations/kochi" },
  { name: "Bangalore Hub", href: "/locations/bangalore" },
  { name: "All Locations", href: "/locations" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<
    "services" | "industries" | "locations" | null
  >(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuStateRef = useRef({ menuOpen: false, isClosing: false });

  const pathname = usePathname() ?? "/";

  useEffect(() => {
    menuStateRef.current = { menuOpen, isClosing };
  }, [menuOpen, isClosing]);

  const openMenu = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setSearchOpen(false);
    setActiveSubmenu(null);
    setIsClosing(false);
    setMenuOpen(true);
  }, []);

  const closeMenuSmooth = useCallback(() => {
    const { menuOpen: isOpen, isClosing: closing } = menuStateRef.current;
    if (!isOpen || closing) return;
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
    }
    setIsClosing(true);
    closeTimerRef.current = setTimeout(() => {
      setMenuOpen(false);
      setIsClosing(false);
      setActiveSubmenu(null);
      closeTimerRef.current = null;
    }, 1780);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 20;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    handleScroll();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        closeMenuSmooth();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [closeMenuSmooth]);

  useEffect(() => {
    if (menuOpen || searchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, searchOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, []);

  const allSearchItems = useMemo(() => {
    const serviceItems = servicesGroups.flatMap((group) =>
      group.items.map((item) => ({
        name: item.name,
        desc: item.desc,
        href: item.href,
        category: group.title,
      }))
    );
    const industryItems = industries.map((ind) => ({
      name: `${ind.name} Solutions`,
      desc: `Industry software & AI solutions for ${ind.name}`,
      href: ind.href,
      category: "Industries",
    }));
    const pageItems = primaryLinks.map((link) => ({
      name: link.name,
      desc: `Navigate to ${link.name}`,
      href: link.href,
      category: "Pages",
    }));

    return [...serviceItems, ...industryItems, ...pageItems];
  }, []);

  const filteredSearchItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return allSearchItems.slice(0, 8);
    return allSearchItems.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [allSearchItems, searchQuery]);

  const closeAll = () => {
    setSearchOpen(false);
    closeMenuSmooth();
  };

  const isDrawerVisuallyOpen = menuOpen && !isClosing;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-16 sm:h-[72px] flex items-center transition-all duration-300 ${
          scrolled
            ? "bg-white/70 backdrop-blur-xl border-b border-slate-200/60 shadow-[0_8px_30px_rgba(15,23,42,0.06)]"
            : "bg-white/25 backdrop-blur-xl border-b border-white/30 shadow-[0_4px_24px_rgba(15,23,42,0.04)]"
        }`}
      >
        <div className="w-full px-4 sm:px-10 lg:px-16">
          {/* 3-Slot Editorial Bar: Left Spacer | Center Logo | Right Finder */}
          <div className="grid grid-cols-3 items-center">
            {/* LEFT SLOT SPACER (occupied by fixed constant Menu/Close trigger) */}
            <div aria-hidden="true" className="h-9" />

            {/* CENTER SLOT: BRAND WORDMARK -> LOGO ON SCROLL */}
            <div className="flex items-center justify-center">
              <Link
                href="/"
                onClick={closeAll}
                className="relative inline-flex items-center justify-center h-9 sm:h-10 min-w-[90px] sm:min-w-[110px] group"
                aria-label="Lucid8 Technologies - Home"
              >
                <span
                  className={`text-lg sm:text-2xl lg:text-[26px] font-bold tracking-[-0.03em] text-slate-900 font-jakarta transition-all duration-300 group-hover:text-slate-700 ${
                    scrolled
                      ? "opacity-0 scale-90 pointer-events-none"
                      : "opacity-100 scale-100"
                  }`}
                >
                  Lucid<span className="text-[#d97706]">8</span>
                </span>
                <Image
                  src="/lucid8-logo-amber.png"
                  alt="Lucid8"
                  width={80}
                  height={44}
                  priority
                  className={`absolute inset-0 m-auto h-7 sm:h-9 w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
                    scrolled
                      ? "opacity-100 scale-100"
                      : "opacity-0 scale-90 pointer-events-none"
                  }`}
                />
              </Link>
            </div>

            {/* RIGHT SLOT: ASK LUCY AI */}
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => {
                  closeMenuSmooth();
                  setSearchOpen(true);
                }}
                aria-label="Ask Lucy AI"
                className="inline-flex items-center p-[2px] sm:p-[3px] rounded-full bg-slate-200/85 border border-slate-300/70 shadow-xs hover:bg-slate-300/80 transition-all duration-200 focus:outline-none group"
              >
                <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-gradient-to-b from-[#2a2d34] to-[#0b0c0e] text-white text-[11px] sm:text-[13px] font-medium tracking-tight whitespace-nowrap shadow-inner">
                  <Search className="hidden sm:block w-3.5 h-3.5 text-slate-200 stroke-[2] group-hover:scale-105 transition-transform" />
                  <span>Ask Lucy AI</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* =======================================================
          CONSTANT FIXED MENU / CLOSE TOGGLE (NEVER SHIFTS)
      ======================================================== */}
      <div className="fixed top-0 left-0 z-[60] h-16 sm:h-[72px] px-4 sm:px-10 lg:px-16 flex items-center pointer-events-none">
        <button
          type="button"
          onClick={() => {
            setSearchOpen(false);
            if (isDrawerVisuallyOpen) {
              closeMenuSmooth();
            } else {
              openMenu();
            }
          }}
          aria-expanded={isDrawerVisuallyOpen}
          aria-label={isDrawerVisuallyOpen ? "Close navigation menu" : "Open navigation menu"}
          className={`pointer-events-auto inline-flex items-center gap-2 sm:gap-3 py-1 transition-colors duration-500 focus:outline-none group ${
            isDrawerVisuallyOpen
              ? "text-white/95 hover:text-white"
              : isClosing
              ? "text-white/70 delay-500"
              : "text-[#111827] hover:text-[#0f766e]"
          }`}
        >
          {/* Constant-position morphing icon (3 bars <-> X) */}
          <span className="relative block w-5 h-3.5 flex-shrink-0">
            <span
              className={`absolute left-0 block h-[1.5px] bg-current transition-all duration-300 ease-out ${
                isDrawerVisuallyOpen
                  ? "top-1/2 -translate-y-1/2 rotate-45 w-5"
                  : "top-0 w-5 group-hover:w-4"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 -translate-y-1/2 block h-[1.5px] bg-current transition-all duration-300 ease-out ${
                isDrawerVisuallyOpen
                  ? "opacity-0 w-0"
                  : "opacity-100 w-3.5 group-hover:w-5"
              }`}
            />
            <span
              className={`absolute left-0 block h-[1.5px] bg-current transition-all duration-300 ease-out ${
                isDrawerVisuallyOpen
                  ? "top-1/2 -translate-y-1/2 -rotate-45 w-5"
                  : "bottom-0 w-5"
              }`}
            />
          </span>
          <span className="w-[46px] sm:w-[52px] text-left text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] sm:tracking-[0.2em] font-jakarta">
            {isDrawerVisuallyOpen ? "Close" : "Menu"}
          </span>
        </button>
      </div>

      {/* =======================================================
          LUXURY LEFT FROSTED NAVIGATION DRAWER (MENU)
      ======================================================== */}
      {menuOpen && (
        <div
          className={`fixed inset-0 z-50 flex ${
            isClosing ? "pointer-events-none" : ""
          }`}
        >
          {/* Right-side dimmed backdrop keeping page subtly visible */}
          <div
            onClick={closeAll}
            className={`fixed inset-0 bg-slate-950/25 backdrop-blur-[2px] ${
              isClosing ? "animate-drawer-backdrop-out" : "animate-drawer-backdrop"
            }`}
          />

          {/* Primary Left Frosted Panel */}
          <aside
            className={`relative z-10 w-full sm:w-[400px] lg:w-[42vw] max-w-[520px] h-full bg-[#0d121a]/92 backdrop-blur-2xl border-r border-white/10 text-slate-300 overflow-y-auto overflow-x-hidden flex flex-col justify-between shadow-2xl ${
              isClosing ? "animate-drawer-panel-out" : "animate-drawer-panel"
            }`}
          >
            {/* Subtle radial glass glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-44 bg-gradient-to-l from-sky-900/20 via-teal-900/10 to-transparent"
            />

            {/* Rotated LUCID8 Vertical Wordmark filling left vacant space */}
            <div
              aria-hidden="true"
              className={`pointer-events-none select-none absolute left-4 sm:left-8 lg:left-12 top-24 bottom-8 flex items-center justify-center transition-opacity duration-500 ${
                isClosing ? "opacity-0" : "opacity-100"
              }`}
            >
              <span className="[writing-mode:vertical-rl] rotate-180 text-[52px] sm:text-[72px] lg:text-[88px] font-black uppercase tracking-[0.22em] leading-none text-white/[0.08] font-jakarta">
                Lucid<span className="text-amber-400/30">8</span>
              </span>
            </div>

            <div className="relative z-10 flex-1 flex flex-col justify-center py-20">
              {/* Right-Aligned Uppercase Editorial Navigation List */}
              <nav
                aria-label="Primary Drawer Navigation"
                className="pl-24 sm:pl-32 pr-6 sm:pr-14 flex flex-col items-end space-y-4 sm:space-y-6 text-right"
              >
                {drawerItems.map((item, idx) => {
                  const reverseIndex = drawerItems.length - 1 - idx;
                  const delayMs = isClosing
                    ? idx * 85
                    : 260 + reverseIndex * 95;
                  const animClass = isClosing
                    ? "animate-menu-item-rtl"
                    : "animate-menu-item-ltr";

                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  const isSubmenuOpen =
                    item.submenuKey && activeSubmenu === item.submenuKey;

                  if (item.submenuKey) {
                    return (
                      <button
                        key={item.href}
                        type="button"
                        onClick={() =>
                          setActiveSubmenu(
                            isSubmenuOpen ? null : item.submenuKey!
                          )
                        }
                        style={{ animationDelay: `${delayMs}ms` }}
                        className={`${animClass} text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] transition-colors focus:outline-none ${
                          isSubmenuOpen || isActive
                            ? "text-white"
                            : "text-slate-300/90 hover:text-white"
                        }`}
                      >
                        {item.name}
                      </button>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeAll}
                      style={{ animationDelay: `${delayMs}ms` }}
                      className={`${animClass} text-xs sm:text-[13px] font-medium uppercase tracking-[0.22em] transition-colors ${
                        isActive
                          ? "text-white"
                          : "text-slate-300/90 hover:text-white"
                      }`}
                    >
                      {item.name}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </aside>

          {/* Secondary Frosted Submenu Panel */}
          {activeSubmenu && (
            <div
              className={`fixed sm:static inset-0 z-20 sm:z-10 w-full sm:w-[340px] lg:w-[380px] h-full bg-[#131924]/95 backdrop-blur-2xl border-r border-white/10 text-slate-300 overflow-y-auto px-5 pb-8 pt-20 sm:p-10 shadow-2xl ${
                isClosing ? "animate-submenu-panel-out" : "animate-drawer-panel"
              }`}
            >
              <div className="flex items-center justify-between mb-8">
                <button
                  type="button"
                  onClick={() => setActiveSubmenu(null)}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-teal-400">
                  {activeSubmenu}
                </span>
              </div>

              {activeSubmenu === "services" && (
                <div className="space-y-7">
                  <Link
                    href="/services"
                    onClick={closeAll}
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white hover:text-teal-300 transition-colors"
                  >
                    <span>All Services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {servicesGroups.map((group) => (
                    <div key={group.title} className="space-y-2.5">
                      <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-white/10 pb-1.5">
                        {group.title}
                      </div>
                      <ul className="space-y-2">
                        {group.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={closeAll}
                              className="block py-1 text-xs font-medium text-slate-300 hover:text-white transition-colors"
                            >
                              {item.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {activeSubmenu === "industries" && (
                <div className="space-y-3">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-white/10 pb-2 mb-4">
                    Target Sectors
                  </div>
                  <ul className="space-y-3">
                    {industries.map((ind) => (
                      <li key={ind.href}>
                        <Link
                          href={ind.href}
                          onClick={closeAll}
                          className="block py-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-300 hover:text-white transition-colors"
                        >
                          {ind.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeSubmenu === "locations" && (
                <div className="space-y-3">
                  <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 border-b border-white/10 pb-2 mb-4">
                    Regional Hubs
                  </div>
                  <ul className="space-y-3">
                    {locationQuickLinks.map((loc) => (
                      <li key={loc.href}>
                        <Link
                          href={loc.href}
                          onClick={closeAll}
                          className="block py-1 text-xs font-medium uppercase tracking-[0.18em] text-slate-300 hover:text-white transition-colors"
                        >
                          {loc.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* =======================================================
          ASK LUCY AI MODAL
      ======================================================== */}
      {searchOpen && (
        <div className="fixed inset-0 z-[70] flex items-start justify-center pt-16 sm:pt-28 px-3 sm:px-4">
          <div
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-slate-900/35 backdrop-blur-xs"
          />
          <div className="relative z-10 w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden animate-fade-in-up">
            <div className="flex items-center px-4 py-3.5 border-b border-slate-200 gap-3">
              <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center flex-shrink-0">
                <Search className="w-3.5 h-3.5 text-slate-700" />
              </div>
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ask Lucy AI about services, AI solutions, industries, or pages..."
                className="w-full text-sm text-slate-900 placeholder-slate-400 bg-transparent focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-md"
                aria-label="Close Lucy AI"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
              {filteredSearchItems.length > 0 ? (
                filteredSearchItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-50 transition-colors group"
                  >
                    <div>
                      <div className="text-sm font-semibold text-slate-900 group-hover:text-[#0f766e]">
                        {item.name}
                      </div>
                      <div className="text-xs text-slate-500">{item.desc}</div>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                  </Link>
                ))
              ) : (
                <div className="px-5 py-10 text-center text-sm text-slate-500">
                  No matching services or pages found for &quot;{searchQuery}&quot;.
                </div>
              )}
            </div>

            <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
              <span>Press Esc to close</span>
              <Link
                href="/contact"
                onClick={closeAll}
                className="font-semibold text-[#0f766e] hover:underline"
              >
                Need custom consulting? Contact Us →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
