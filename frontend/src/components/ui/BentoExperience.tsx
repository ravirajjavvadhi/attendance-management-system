"use client";

import { motion } from "framer-motion";
import { useRef } from "react";
import {
  ArrowUpRight,
  CalendarClock,
  Filter,
  Lock,
  Printer,
  Shield,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

interface BentoItem {
  title: string;
  desc: string;
  tag: string;
  icon: React.ComponentType<{ className?: string }>;
  variant: "white" | "orange" | "obsidian";
  span: string;
}

const ITEMS: BentoItem[] = [
  {
    title: "True-to-Paper Master PDF Ledger",
    desc: "Generate formal, crisp white university attendance sheets with department, year, section, date, subject names, and conducted class totals ready for HoD sign-off.",
    tag: "PRINT STUDIO",
    icon: Printer,
    variant: "white",
    span: "md:col-span-7",
  },
  {
    title: "Smart Semester Promotion",
    desc: "One-click term transitions archive historical attendance, port timetables, and notify parents automatically.",
    tag: "AUTOMATION",
    icon: Zap,
    variant: "orange",
    span: "md:col-span-5",
  },
  {
    title: "Serial Roll Ordering Lock",
    desc: "Edit student names, emails, or parent phone numbers without disturbing their exact serial sequence in roll calls.",
    tag: "PRECISION",
    icon: Lock,
    variant: "obsidian",
    span: "md:col-span-4",
  },
  {
    title: "Persistent Section Filters",
    desc: "Drill down by Department, Year, and Section once—your selection stays pinned while you inspect or update students.",
    tag: "UX ENGINE",
    icon: Filter,
    variant: "white",
    span: "md:col-span-4",
  },
  {
    title: "Zero-Lag Timetable Matrix",
    desc: "Faculty allocations, lab blocks, and live subject periods stay perfectly synchronized across every dashboard.",
    tag: "SCHEDULER",
    icon: CalendarClock,
    variant: "obsidian",
    span: "md:col-span-4",
  },
  {
    title: "AI Shortage Prediction",
    desc: "Detect students drifting toward statutory 75% shortage thresholds before exams hit, with automatic intervention badges.",
    tag: "INTELLIGENCE",
    icon: Sparkles,
    variant: "obsidian",
    span: "md:col-span-5",
  },
  {
    title: "Parent Mobile + SMS Gateway",
    desc: "Instant push alerts, swipeable notification logs, leave approval sync, and live SMS delivery confirmation.",
    tag: "OMNICHANNEL",
    icon: Smartphone,
    variant: "white",
    span: "md:col-span-4",
  },
  {
    title: "Enterprise Multi-Tenant Shield",
    desc: "Strict tenant isolation across campuses, role-based access control, and full audit logging from day one.",
    tag: "SECURITY",
    icon: Shield,
    variant: "orange",
    span: "md:col-span-3",
  },
];

function SpotlightCard({ item, index }: { item: BentoItem; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - rect.left) / rect.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - rect.top) / rect.height) * 100}%`);
  };

  const Icon = item.icon;

  const surfaceClass =
    item.variant === "white"
      ? "glass-white text-[#162419]"
      : item.variant === "orange"
      ? "glass-orange text-[#faf5e8]"
      : "glass-obsidian text-[#faf5e8]";

  const spotlightColor =
    item.variant === "white"
      ? "rgba(132, 190, 96, 0.16)"
      : item.variant === "orange"
      ? "rgba(255, 255, 255, 0.22)"
      : "rgba(147, 197, 114, 0.22)";

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.06 }}
      onMouseMove={handleMove}
      className={`${item.span} ${surfaceClass} contain-layer relative rounded-[2rem] p-7 overflow-hidden group transition-transform duration-200 hover:-translate-y-1 flex flex-col justify-between min-h-[240px]`}
    >
      {/* Pure CSS Cursor-tracking Spotlight (Zero React re-renders!) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        style={{
          background: `radial-gradient(340px circle at var(--mx, 50%) var(--my, 50%), ${spotlightColor}, transparent 68%)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className={`text-[10px] font-mono font-bold tracking-[0.22em] px-3 py-1 rounded-full ${
            item.variant === "white"
              ? "bg-[#e5f0d6] text-[#356021]"
              : item.variant === "orange"
              ? "bg-white/20 text-[#faf5e8] border border-white/30"
              : "bg-[#74ac52]/15 text-[#b6de96] border border-[#93c572]/25"
          }`}
        >
          {item.tag}
        </span>

        <div
          className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 ${
            item.variant === "white"
              ? "bg-[#162419] text-[#93c572]"
              : item.variant === "orange"
              ? "bg-[#faf5e8] text-[#508434]"
              : "bg-gradient-to-br from-[#6ea84b] to-[#508434] text-[#faf5e8]"
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="relative z-10 mt-8">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-[1.65rem] font-bold tracking-tight leading-tight">
            {item.title}
          </h3>
          <ArrowUpRight
            className={`w-5 h-5 shrink-0 mt-1 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ${
              item.variant === "white" ? "text-[#508434]" : "text-[#faf5e8]"
            }`}
          />
        </div>
        <p
          className={`mt-3 text-sm leading-relaxed ${
            item.variant === "white"
              ? "text-stone-600"
              : item.variant === "orange"
              ? "text-[#f6f2e4]"
              : "text-[#dce3d2]"
          }`}
        >
          {item.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function BentoExperience() {
  return (
    <section id="bento" className="relative z-10 py-28 md:py-36 px-5 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="inline-block text-[11px] font-mono font-bold uppercase tracking-[0.25em] text-[#b2dc94] mb-3">
              Engineered To Dominate
            </span>
            <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] text-[#faf5e8] leading-[0.98]">
              Every layer, <br />
              <span className="text-gradient-solar">built like glass &amp; steel.</span>
            </h2>
          </div>
          <p className="text-[#dce3d2] text-sm sm:text-base max-w-md leading-relaxed">
            A bold fusion of crisp frosted cream workspaces and lush pista-green
            command surfaces—every tile built for real campus workflows.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {ITEMS.map((item, idx) => (
            <SpotlightCard key={item.title} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
