"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BellRing,
  CheckCircle2,
  Flame,
  Printer,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const marqueeItems = [
  "REAL-TIME ATTENDANCE",
  "MASTER PDF LEDGER",
  "SECTION-WISE FILTERING",
  "SERIAL ROLL ORDERING",
  "AI SHORTAGE RADAR",
  "SMART PROMOTION",
  "PARENT SYNC ALERTS",
  "SMS GATEWAY ENGINE",
  "ZERO-LAG TIMETABLE",
];

const barData = [78, 86, 91, 84, 95, 92, 97];

export default function HeroOverlay() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, -64]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.78, 1], [1, 0, 0]);
  const cardX = useTransform(scrollYProgress, [0, 1], [0, -52]);
  const cardRotate = useTransform(scrollYProgress, [0, 1], [0, -3.5]);

  // Direct DOM transform — zero React re-renders on mousemove!
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1200px) rotateX(${py * -9}deg) rotateY(${px * 11}deg)`;
  };

  const resetTilt = () => {
    if (tiltRef.current) {
      tiltRef.current.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <section ref={containerRef} className="relative z-10 w-full pt-28 md:pt-36">
      <div className="max-w-7xl mx-auto px-5 md:px-8 pb-16 md:pb-24 min-h-[88vh] flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <motion.div
            style={{ y: heroY, opacity: heroOpacity }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#1a110b]/90 border border-orange-400/40 shadow-[0_0_24px_rgba(255,90,31,0.24)] mb-7"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#ff6a26] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#ff5a1f]" />
              </span>
              <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-orange-200 font-semibold">
                KevRyn Presents · Campus OS 3.0
              </span>
            </motion.div>

            {/* Monumental Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-display)] font-bold tracking-[-0.045em] leading-[0.92] text-5xl sm:text-7xl xl:text-[6.4rem]"
            >
              <span className="text-white block">The Campus</span>
              <span className="text-gradient-solar block">Reinvented</span>
              <span className="text-white/90 text-3xl sm:text-5xl xl:text-[3.6rem] font-semibold tracking-[-0.03em] block mt-3">
                in molten precision.
              </span>
            </motion.h1>

            {/* Subcopy */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18 }}
              className="mt-7 text-base sm:text-lg text-zinc-300 max-w-xl leading-relaxed"
            >
              EduFlow fuses live multi-period attendance, formal university PDF
              ledgers, AI shortage intelligence, and instant parent SMS sync into
              one blistering-fast command deck.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                href="/setup"
                className="glass-sheen group inline-flex items-center gap-2.5 bg-gradient-to-r from-[#ff6a26] via-[#ff5a1f] to-[#d9480f] text-white px-7 py-4 rounded-2xl text-sm font-bold uppercase tracking-wider shadow-[0_16px_50px_-10px_rgba(255,90,31,0.68)] border border-white/35 transition-all hover:scale-[1.03] active:scale-95"
              >
                <Flame className="w-4 h-4 fill-white/80" />
                Launch Workspace
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <a
                href="#glass-stage"
                className="group inline-flex items-center gap-2.5 bg-white/95 hover:bg-white text-[#140e0a] px-7 py-4 rounded-2xl text-sm font-bold uppercase tracking-wider shadow-[0_18px_48px_-14px_rgba(255,255,255,0.35)] border border-white transition-all hover:scale-[1.02] active:scale-95"
              >
                Experience Glass Scroll
                <ArrowDown className="w-4 h-4 text-[#ea580c] group-hover:translate-y-0.5 transition-transform" />
              </a>
            </motion.div>

            {/* Mini Proof Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.42 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-mono text-zinc-400"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#ff6a26]" />
                <span>SERIAL ROLL LOCK</span>
              </div>
              <div className="flex items-center gap-2">
                <Printer className="w-4 h-4 text-[#ff6a26]" />
                <span>TRUE-TO-PAPER PDF</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#ff6a26]" />
                <span>MULTI-TENANT READY</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Floating White-Glass Live Deck */}
          <motion.div
            style={{ x: cardX, rotate: cardRotate, opacity: heroOpacity }}
            className="lg:col-span-5"
            onMouseMove={handleMouseMove}
            onMouseLeave={resetTilt}
          >
            <motion.div
              ref={tiltRef}
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transform: "perspective(1200px) rotateX(0deg) rotateY(0deg)",
                transition: "transform 0.2s ease-out",
                willChange: "transform",
              }}
              className="relative"
            >
              {/* Crisp Radial Glow Halo (no expensive blur-2xl filter!) */}
              <div
                className="absolute -inset-8 rounded-[3rem] pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,90,31,0.34) 0%, rgba(255,140,66,0.12) 48%, transparent 72%)",
                }}
              />

              {/* Main White-Glass Hero Card */}
              <div className="relative glass-white rounded-[2rem] p-6 text-[#140d09] overflow-hidden">
                {/* Top specular bar */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5a1f]" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#9a3412]">
                      Live Campus Pulse
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#140d09] text-white text-[10px] font-mono font-semibold">
                    II-I CSE · G
                  </span>
                </div>

                {/* Big KPI */}
                <div className="flex items-end justify-between gap-4 pb-5 border-b border-orange-950/10">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Attendance Rate Today
                    </div>
                    <div className="font-[family-name:var(--font-display)] text-5xl font-bold tracking-tight text-[#140d09] mt-1">
                      94.8<span className="text-[#ea580c]">%</span>
                    </div>
                  </div>
                  <div className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#ff6a26] to-[#ea580c] text-white text-xs font-bold shadow-lg shadow-orange-500/30">
                    +3.2% vs wk
                  </div>
                </div>

                {/* Animated Spark Bars */}
                <div className="my-5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-stone-500 mb-3">
                    <span>7-Day Institutional Velocity</span>
                    <span className="font-mono text-[#c2410c]">PEAK 97%</span>
                  </div>
                  <div className="grid grid-cols-7 gap-2 items-end h-24">
                    {barData.map((val, idx) => (
                      <div key={idx} className="flex flex-col items-center gap-1.5 h-full justify-end">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${val}%` }}
                          transition={{
                            duration: 0.9,
                            delay: 0.35 + idx * 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`w-full rounded-t-lg rounded-b-sm ${
                            idx === 6
                              ? "bg-gradient-to-t from-[#c2410c] via-[#ff5a1f] to-[#ff9b63] shadow-[0_0_20px_rgba(255,90,31,0.5)]"
                              : idx >= 4
                              ? "bg-gradient-to-t from-[#ea580c]/85 to-[#fb923c]"
                              : "bg-stone-900/15"
                          }`}
                        />
                        <span className="text-[9px] font-mono text-stone-500">
                          {["M", "T", "W", "T", "F", "S", "T"][idx]}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom live telemetry tiles */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/80 border border-orange-200/70 p-3.5 shadow-sm">
                    <div className="flex items-center gap-2 text-[#ea580c] text-[10px] font-mono uppercase font-bold">
                      <Users className="w-3.5 h-3.5" />
                      Marked Live
                    </div>
                    <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#140d09] mt-1">
                      1,248
                    </div>
                    <div className="text-[11px] text-stone-500">42 active sections</div>
                  </div>
                  <div className="rounded-2xl bg-[#160e0a] text-white p-3.5 border border-orange-500/30 shadow-lg">
                    <div className="flex items-center gap-2 text-orange-300 text-[10px] font-mono uppercase font-bold">
                      <BellRing className="w-3.5 h-3.5" />
                      Parent Alerts
                    </div>
                    <div className="font-[family-name:var(--font-display)] text-2xl font-bold text-white mt-1">
                      99.4%
                    </div>
                    <div className="text-[11px] text-orange-200/75">SMS &amp; App synced</div>
                  </div>
                </div>
              </div>

              {/* Floating Micro Badge */}
              <div className="hidden sm:flex items-center gap-2 absolute -bottom-5 -left-6 bg-[#120b08] text-white border border-orange-400/45 rounded-2xl px-4 py-2.5 shadow-[0_16px_38px_-10px_rgba(0,0,0,0.7)] animate-float-slow">
                <Sparkles className="w-4 h-4 text-[#ff7a2f]" />
                <span className="text-xs font-semibold">AI Shortage Shield Active</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Infinite Kinetic Marquee */}
      <div className="relative border-y border-orange-500/25 bg-[#0e0805]/95 overflow-hidden py-4 contain-layer">
        <div className="animate-marquee items-center">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-7 px-7 text-xs sm:text-sm font-mono font-bold tracking-[0.22em] text-orange-100/90 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-2 h-2 rounded-full bg-[#ff5a1f] shadow-[0_0_12px_rgba(255,90,31,0.9)]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
