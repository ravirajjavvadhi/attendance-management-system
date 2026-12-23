"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { BookOpenCheck, GraduationCap, HeartHandshake, Landmark } from "lucide-react";

const PERSONAS = [
  {
    role: "Management & Principal",
    tag: "EXECUTIVE DECK",
    icon: Landmark,
    tone: "white" as const,
    points: [
      "Institution-wide live attendance KPIs",
      "Department & section Master PDF Ledgers",
      "One-click Smart Semester Promotion",
      "SMS gateway & shortage oversight",
    ],
  },
  {
    role: "Faculty & HoDs",
    tag: "CLASSROOM SPEED",
    icon: BookOpenCheck,
    tone: "obsidian" as const,
    points: [
      "14-second batch roll-call capture",
      "Locked serial roll-number ordering",
      "Subject-wise conducted totals",
      "Instant period timetable sync",
    ],
  },
  {
    role: "Students",
    tag: "CLARITY PORTAL",
    icon: GraduationCap,
    tone: "orange" as const,
    points: [
      "Live subject-wise percentage tracking",
      "Early <75% shortage warnings",
      "OD & Medical Leave visibility",
      "Verified digital attendance history",
    ],
  },
  {
    role: "Parents & Guardians",
    tag: "TRUST LOOP",
    icon: HeartHandshake,
    tone: "white" as const,
    points: [
      "Real-time absent & period alerts",
      "SMS & mobile app notification feed",
      "Transparent leave approval updates",
      "Zero-delay semester summaries",
    ],
  },
];

const METRICS = [
  { value: "100%", label: "Print-Ready Ledger Precision", sub: "White & black formal A4" },
  { value: "99.4%", label: "Parent Alert Delivery", sub: "Push + SMS gateway sync" },
  { value: "< 15s", label: "Average Roll Call Time", sub: "Multi-period optimized" },
  { value: "4", label: "Unified Role Workspaces", sub: "One real-time database" },
];

export default function PersonaRail() {
  const railRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start end", "end start"],
  });

  // Smooth horizontal drift as the user scrolls vertically
  const trackX = useTransform(scrollYProgress, [0, 1], ["6%", "-18%"]);

  return (
    <>
      {/* Horizontal Scroll Parallax Persona Deck */}
      <section id="personas" ref={railRef} className="relative z-10 py-24 md:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 md:px-8 mb-12">
          <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#b2dc94] mb-3">
            Connected Ecosystem
          </span>
          <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] text-[#faf5e8]">
            Every Persona. <span className="text-gradient-orange">One Pulse.</span>
          </h2>
        </div>

        <motion.div
          style={{ x: trackX }}
          className="flex gap-6 px-5 md:px-12 w-max will-change-transform"
        >
          {PERSONAS.map((p) => {
            const Icon = p.icon;
            const cls =
              p.tone === "white"
                ? "glass-white text-[#162419]"
                : p.tone === "orange"
                ? "glass-orange text-[#faf5e8]"
                : "glass-obsidian text-[#faf5e8]";

            return (
              <div
                key={p.role}
                className={`${cls} w-[300px] sm:w-[360px] shrink-0 rounded-[2.2rem] p-8 flex flex-col justify-between min-h-[340px]`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`text-[10px] font-mono font-bold tracking-[0.2em] px-3 py-1 rounded-full ${
                        p.tone === "white"
                          ? "bg-[#e5f0d6] text-[#356021]"
                          : p.tone === "orange"
                          ? "bg-white/20 text-[#faf5e8]"
                          : "bg-[#74ac52]/15 text-[#b6de96] border border-[#93c572]/25"
                      }`}
                    >
                      {p.tag}
                    </span>
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        p.tone === "white"
                          ? "bg-[#162419] text-[#93c572]"
                          : p.tone === "orange"
                          ? "bg-[#faf5e8] text-[#508434]"
                          : "bg-[#7ab456] text-[#faf5e8]"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight mb-5">
                    {p.role}
                  </h3>
                </div>

                <ul className="space-y-2.5">
                  {p.points.map((pt) => (
                    <li
                      key={pt}
                      className={`text-sm flex items-center gap-2.5 ${
                        p.tone === "white"
                          ? "text-stone-700"
                          : p.tone === "orange"
                          ? "text-[#f6f2e4]"
                          : "text-[#dce3d2]"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          p.tone === "white" ? "bg-[#508434]" : "bg-white"
                        }`}
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </motion.div>
      </section>

      {/* High-Contrast White & Orange Solar Impact Slab */}
      <section id="impact" className="relative z-10 py-16 md:py-24 px-5 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass-white rounded-[2.6rem] p-8 sm:p-12 md:p-16 text-[#162419] relative overflow-hidden"
          >
            {/* Subtle warm radial glows (zero blur-3xl lag!) */}
            <div
              className="absolute -top-24 -right-24 w-96 h-96 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(122,180,86,0.2) 0%, transparent 70%)",
              }}
            />
            <div
              className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(196,228,170,0.24) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {METRICS.map((m, idx) => (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                  className="flex flex-col border-l-2 border-[#7ab456]/40 pl-5"
                >
                  <div className="font-[family-name:var(--font-display)] text-5xl sm:text-6xl font-bold tracking-tight text-gradient-orange leading-none">
                    {m.value}
                  </div>
                  <div className="font-bold text-sm text-[#162419] mt-3">
                    {m.label}
                  </div>
                  <div className="text-xs font-mono text-stone-500 mt-1">
                    {m.sub}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
