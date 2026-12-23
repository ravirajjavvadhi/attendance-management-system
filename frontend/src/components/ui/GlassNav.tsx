"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Showcase", href: "#glass-stage" },
  { label: "Capabilities", href: "#bento" },
  { label: "Personas", href: "#personas" },
  { label: "Impact", href: "#impact" },
];

export default function GlassNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 pt-4 md:pt-5 pointer-events-none">
      <div
        className={`max-w-7xl mx-auto pointer-events-auto transition-all duration-300 rounded-full px-4 md:px-6 py-2.5 flex items-center justify-between ${
          scrolled
            ? "glass-pill-nav border-[#93c572]/25 shadow-[0_18px_46px_-14px_rgba(132,190,96,0.32)]"
            : "bg-[#0e1710]/75 border border-white/12"
        }`}
      >
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#93c572] via-[#7ab456] to-[#294d18] flex items-center justify-center shadow-[0_0_24px_rgba(132,190,96,0.65)] group-hover:scale-105 transition-transform">
            <span className="font-[family-name:var(--font-display)] font-bold text-lg text-[#faf5e8] leading-none">
              E
            </span>
            <span className="absolute inset-0 rounded-xl border border-white/40 pointer-events-none" />
          </div>
          <div className="flex flex-col">
            <span className="font-[family-name:var(--font-display)] font-bold text-base md:text-lg tracking-tight text-[#faf5e8] leading-none">
              EduFlow
            </span>
            <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-[#b2dc94]/90 mt-0.5">
              by KevRyn
            </span>
          </div>
        </Link>

        {/* Center links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/[0.05] border border-white/10 rounded-full px-2 py-1">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide text-[#e8ece0] hover:text-[#faf5e8] hover:bg-[#fdf9ee]/10 transition-all"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/login"
            className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest text-[#e8ece0] hover:text-[#faf5e8] hover:bg-[#fdf9ee]/10 transition-all"
          >
            Log In
          </Link>
          <Link
            href="/setup"
            className="glass-sheen flex items-center gap-1.5 bg-gradient-to-r from-[#6ea84b] to-[#508434] hover:from-[#9fd07e] hover:to-[#f97316] text-[#faf5e8] px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-[0_0_28px_rgba(132,190,96,0.5)] border border-white/30 transition-all hover:scale-[1.03] active:scale-95"
          >
            Get Started
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          className="md:hidden w-9 h-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#faf5e8]"
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden pointer-events-auto mt-3 max-w-sm mx-auto glass-obsidian rounded-3xl p-4 border border-[#93c572]/25 flex flex-col gap-2">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-2.5 rounded-2xl text-sm font-medium text-zinc-100 hover:bg-[#74ac52]/20 transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="border-t border-white/10 my-1" />
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="px-4 py-2.5 rounded-2xl text-sm font-semibold text-center text-[#faf5e8] bg-white/10"
          >
            Log In
          </Link>
          <Link
            href="/setup"
            onClick={() => setMobileOpen(false)}
            className="px-4 py-2.5 rounded-2xl text-sm font-bold text-center text-[#faf5e8] bg-gradient-to-r from-[#6ea84b] to-[#508434]"
          >
            Get Started
          </Link>
        </div>
      )}
    </header>
  );
}
