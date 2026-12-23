"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  CheckCircle2,
  Clock,
  FileText,
  Lock,
  Printer,
  Send,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";

interface StageModule {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  highlights: string[];
  accentLabel: string;
}

const STAGE_MODULES: StageModule[] = [
  {
    id: "attendance",
    index: "01",
    eyebrow: "Real-Time Capture",
    title: "Attendance Engine",
    subtitle:
      "Lightning-fast multi-period roll call with serial roll-number locking. Update any student's profile and their place stays rock-solid.",
    highlights: ["Serial roll lock", "P / A / OD / ML", "Instant cloud sync"],
    accentLabel: "1,248 synced today",
  },
  {
    id: "ledger",
    index: "02",
    eyebrow: "Official Print Studio",
    title: "Master PDF Ledger",
    subtitle:
      "Filter any Department, Year, and Section in seconds. Hit Print PDF for a razor-sharp, formal white-and-black university sheet ready for signatures.",
    highlights: ["Section-wise filter", "Short subject names", "Formal PDF print"],
    accentLabel: "Print-ready A4",
  },
  {
    id: "faculty",
    index: "03",
    eyebrow: "Classroom Velocity",
    title: "Faculty Command",
    subtitle:
      "Zero friction period timelines, automated class counts, and one-tap submission that saves hours across every single department every week.",
    highlights: ["Period timeline", "Batch roll-call", "Auto summary"],
    accentLabel: "Avg. 14s per class",
  },
  {
    id: "analytics",
    index: "04",
    eyebrow: "Predictive Intelligence",
    title: "AI Risk Radar",
    subtitle:
      "Spot statutory <75% attendance shortages weeks before exams. Rank departments, visualize trends, and trigger proactive interventions automatically.",
    highlights: ["<75% early alerts", "Dept comparison", "Live trend curves"],
    accentLabel: "3x faster response",
  },
  {
    id: "parents",
    index: "05",
    eyebrow: "Always Connected",
    title: "Parent & SMS Pulse",
    subtitle:
      "Real-time absent notifications, leave approvals, and SMS gateway delivery logs keep families informed the moment a roll call closes.",
    highlights: ["Push + SMS gateway", "Leave approvals", "Delivery logs"],
    accentLabel: "99.4% delivered",
  },
];

/* ── Rich Visual Mockups Inside the Glass Box ── */
function AttendanceMockup() {
  const rows = [
    { roll: "25AG1A05B8", name: "AENUGU AKSHITHA", status: "P", pct: 100 },
    { roll: "25AG1A05BC", name: "ALLURI ASHRITH", status: "P", pct: 82.8 },
    { roll: "25AG1A05BD", name: "ANIKAM PRADYUMYA", status: "OD", pct: 79.0 },
    { roll: "25AG1A05BE", name: "B RITESH", status: "A", pct: 68.4 },
    { roll: "25AG1A05BF", name: "BANDA VIVEK", status: "P", pct: 88.2 },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-4 text-[#140d09]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#c2410c] font-bold">
            Period 03 · Data Structures
          </div>
          <div className="font-[family-name:var(--font-display)] text-xl font-bold mt-0.5">
            II-I CSE · Section G
          </div>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#140d09] text-white text-[10px] font-mono font-semibold">
          <Lock className="w-3 h-3 text-[#ff7a2f]" />
          ORDER LOCKED
        </div>
      </div>

      <div className="space-y-2 flex-1 flex flex-col justify-center">
        {rows.map((r, i) => (
          <div
            key={r.roll}
            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-2xl bg-white/85 border border-orange-200/70 shadow-sm"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-6 h-6 rounded-lg bg-orange-100 text-[#c2410c] font-mono text-[10px] font-bold flex items-center justify-center shrink-0">
                0{i + 1}
              </span>
              <div className="min-w-0">
                <div className="font-mono text-[11px] font-bold text-[#140d09]">
                  {r.roll}
                </div>
                <div className="text-[10px] text-stone-500 truncate">{r.name}</div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 shrink-0">
              <span
                className={`text-[11px] font-mono font-bold ${
                  r.pct < 75 ? "text-red-600" : "text-stone-600"
                }`}
              >
                {r.pct}%
              </span>
              <span
                className={`w-8 h-7 rounded-xl text-[11px] font-bold flex items-center justify-center shadow-sm ${
                  r.status === "P"
                    ? "bg-gradient-to-br from-[#ff6a26] to-[#ea580c] text-white"
                    : r.status === "OD"
                    ? "bg-[#140d09] text-orange-300"
                    : "bg-red-100 text-red-700 border border-red-300"
                }`}
              >
                {r.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-[#140d09] text-white text-xs">
        <span className="flex items-center gap-2 text-orange-200 font-medium">
          <CheckCircle2 className="w-4 h-4 text-[#ff6a26]" />
          58 / 62 Present · Ready to lock
        </span>
        <span className="px-3 py-1 rounded-full bg-[#ff5a1f] font-bold text-[10px] uppercase tracking-wider">
          Submit
        </span>
      </div>
    </div>
  );
}

function LedgerMockup() {
  const sheetRows = [
    ["1", "25AG1A05B8", "AENUGU AKSHITHA", "14", "21", "22", "15", "134", "100%"],
    ["2", "25AG1A05BC", "ALLURI ASHRITH", "13", "14", "17", "14", "111", "82.8%"],
    ["3", "25AG1A05BD", "ANIKAM PRADYUMYA", "8", "14", "12", "8", "79", "59.0%"],
    ["4", "25AG1A05BE", "B RITESH", "9", "17", "14", "11", "99", "73.9%"],
    ["5", "25AG1A05BF", "BANDA VIVEK", "13", "17", "18", "11", "111", "82.8%"],
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-3.5 text-[#140d09]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-orange-100 text-[#c2410c] text-[10px] font-bold font-mono">
            CSE
          </span>
          <span className="px-2.5 py-1 rounded-full bg-orange-100 text-[#c2410c] text-[10px] font-bold font-mono">
            II-I YEAR
          </span>
          <span className="px-2.5 py-1 rounded-full bg-[#140d09] text-white text-[10px] font-bold font-mono">
            SEC - G
          </span>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#ff6a26] to-[#ea580c] text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
          <Printer className="w-3 h-3" /> Print PDF
        </div>
      </div>

      {/* True-to-paper miniature */}
      <div className="flex-1 bg-white border-2 border-black rounded-xl p-3.5 shadow-inner overflow-hidden flex flex-col justify-center">
        <div className="text-center mb-2.5 border-b border-black/20 pb-2">
          <div className="text-[11px] font-bold uppercase tracking-wider">
            Department of Computer Science &amp; Engineering
          </div>
          <div className="text-[9px] font-mono text-stone-700 mt-0.5">
            II-I CSE - G · ATTENDANCE UPTO DATE: 23/12/2026
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-[9px] border-collapse border border-black font-mono">
            <thead>
              <tr className="bg-stone-100">
                {["S.No", "Roll No", "Name", "DM", "COA", "JAVA", "DBMS", "TOT", "(%)"].map(
                  (h) => (
                    <th
                      key={h}
                      className="border border-black px-1.5 py-1 text-center font-bold"
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
              <tr className="bg-orange-50 font-bold">
                <td colSpan={3} className="border border-black px-1.5 py-1 text-right">
                  TOTAL NO. OF CLASS
                </td>
                {["14", "21", "22", "15", "134", "100"].map((v, idx) => (
                  <td key={idx} className="border border-black px-1.5 py-1 text-center">
                    {v}
                  </td>
                ))}
              </tr>
            </thead>
            <tbody>
              {sheetRows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`border border-black px-1.5 py-1 ${
                        ci === 2
                          ? "text-left whitespace-nowrap font-sans font-semibold"
                          : "text-center"
                      } ${ci === 7 ? "font-bold" : ""} ${
                        ci === 8 && parseFloat(cell) < 75
                          ? "text-red-600 font-bold bg-red-50"
                          : ""
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-medium text-stone-600">
        <span className="flex items-center gap-1.5">
          <FileText className="w-3.5 h-3.5 text-[#ea580c]" />
          Crisp white formal table · Zero dark bleed
        </span>
        <span className="font-mono font-bold text-[#c2410c]">A4 READY</span>
      </div>
    </div>
  );
}

function FacultyMockup() {
  const slots = [
    { time: "09:30", subject: "Discrete Math", sec: "CSE - G", state: "DONE" },
    { time: "10:30", subject: "Java Programming", sec: "CSE - G", state: "LIVE" },
    { time: "11:30", subject: "DBMS Lab", sec: "CSE - B", state: "NEXT" },
    { time: "14:00", subject: "Computer Org.", sec: "IT - A", state: "NEXT" },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-4 text-[#140d09]">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#c2410c] font-bold">
            Faculty Desk
          </div>
          <div className="font-[family-name:var(--font-display)] text-xl font-bold mt-0.5">
            Today&apos;s Teaching Timeline
          </div>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#ff6a26] to-[#ea580c] text-white flex items-center justify-center shadow-lg">
          <Clock className="w-5 h-5" />
        </div>
      </div>

      <div className="space-y-3 flex-1 flex flex-col justify-center">
        {slots.map((s) => (
          <div
            key={s.time}
            className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all ${
              s.state === "LIVE"
                ? "bg-[#140d09] text-white border-orange-500/60 shadow-[0_14px_34px_-12px_rgba(255,90,31,0.55)]"
                : "bg-white/85 border-orange-200/70 text-[#140d09]"
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div
                className={`font-mono text-xs font-bold px-2.5 py-1.5 rounded-xl ${
                  s.state === "LIVE"
                    ? "bg-[#ff5a1f] text-white"
                    : "bg-orange-100 text-[#c2410c]"
                }`}
              >
                {s.time}
              </div>
              <div>
                <div className="text-sm font-bold">{s.subject}</div>
                <div
                  className={`text-[11px] font-mono ${
                    s.state === "LIVE" ? "text-orange-200/80" : "text-stone-500"
                  }`}
                >
                  {s.sec}
                </div>
              </div>
            </div>
            <span
              className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full ${
                s.state === "DONE"
                  ? "bg-emerald-100 text-emerald-700"
                  : s.state === "LIVE"
                  ? "bg-orange-500/25 text-orange-300 border border-orange-400/40"
                  : "bg-stone-100 text-stone-500"
              }`}
            >
              {s.state}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {[
          { k: "Marked", v: "12 / 14" },
          { k: "Speed", v: "14 sec" },
          { k: "Accuracy", v: "100%" },
        ].map((stat) => (
          <div
            key={stat.k}
            className="rounded-xl bg-white/80 border border-orange-200/60 p-2.5 text-center"
          >
            <div className="text-[10px] font-mono uppercase text-stone-500">
              {stat.k}
            </div>
            <div className="font-[family-name:var(--font-display)] text-base font-bold text-[#140d09]">
              {stat.v}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AnalyticsMockup() {
  const depts = [
    { name: "CSE", val: 94 },
    { name: "ECE", val: 88 },
    { name: "IT", val: 91 },
    { name: "MECH", val: 76 },
    { name: "CIVIL", val: 82 },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-4 text-[#140d09]">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#c2410c] font-bold">
            AI Risk Engine
          </div>
          <div className="font-[family-name:var(--font-display)] text-xl font-bold mt-0.5">
            Department Health &amp; Forecast
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-[#c2410c] text-[10px] font-bold font-mono">
          <Sparkles className="w-3 h-3" /> PREDICTIVE
        </span>
      </div>

      {/* Department Bars */}
      <div className="rounded-2xl bg-[#140d09] p-4 text-white border border-orange-500/30 space-y-3 flex-1 flex flex-col justify-center">
        {depts.map((d) => (
          <div key={d.name} className="space-y-1">
            <div className="flex justify-between text-[11px] font-mono">
              <span className="font-bold text-orange-100">{d.name}</span>
              <span className={d.val < 80 ? "text-amber-300 font-bold" : "text-orange-300"}>
                {d.val}%
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div
                style={{ width: `${d.val}%` }}
                className={`h-full rounded-full ${
                  d.val >= 90
                    ? "bg-gradient-to-r from-[#ff5a1f] to-[#ffae75]"
                    : d.val >= 80
                    ? "bg-gradient-to-r from-[#ea580c] to-[#fb923c]"
                    : "bg-gradient-to-r from-amber-500 to-yellow-300"
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Warning Chips */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-red-50 border border-red-200 p-3 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-bold text-red-800">14 Shortage Flags</div>
            <div className="text-[10px] text-red-600">Below 75% threshold</div>
          </div>
        </div>
        <div className="rounded-2xl bg-white/85 border border-orange-200 p-3 flex items-start gap-2.5">
          <TrendingUp className="w-4 h-4 text-[#ea580c] shrink-0 mt-0.5" />
          <div>
            <div className="text-xs font-bold text-[#140d09]">+4.6% Lift</div>
            <div className="text-[10px] text-stone-500">After SMS alerts</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ParentMockup() {
  const alerts = [
    {
      title: "Period 02 Attendance",
      body: "Anikam Pradyumya marked PRESENT in Java Programming.",
      time: "2m ago",
      tag: "SYNCED",
    },
    {
      title: "SMS Gateway Delivered",
      body: "Daily summary dispatched to parent mobile ending ••84.",
      time: "18m ago",
      tag: "SMS OK",
    },
    {
      title: "Leave Approval Updated",
      body: "Medical leave request verified by HoD CSE.",
      time: "1h ago",
      tag: "VERIFIED",
    },
  ];

  return (
    <div className="h-full flex flex-col justify-between gap-4 text-[#140d09]">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-widest text-[#c2410c] font-bold">
            Live Notification Stream
          </div>
          <div className="font-[family-name:var(--font-display)] text-xl font-bold mt-0.5">
            Parent App &amp; SMS Gateway
          </div>
        </div>
        <div className="w-10 h-10 rounded-2xl bg-[#140d09] text-[#ff7a2f] flex items-center justify-center shadow-lg">
          <Bell className="w-5 h-5" />
        </div>
      </div>

      <div className="space-y-3 flex-1 flex flex-col justify-center">
        {alerts.map((a) => (
          <div
            key={a.title}
            className="rounded-2xl bg-white/90 border border-orange-200/80 p-3.5 shadow-sm flex items-start justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#ff6a26] to-[#ea580c] text-white flex items-center justify-center shrink-0 mt-0.5">
                <Send className="w-3.5 h-3.5" />
              </span>
              <div>
                <div className="text-xs font-bold text-[#140d09]">{a.title}</div>
                <div className="text-[11px] text-stone-600 mt-0.5 leading-snug">
                  {a.body}
                </div>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="inline-block px-2 py-0.5 rounded-full bg-orange-100 text-[#c2410c] text-[9px] font-mono font-bold">
                {a.tag}
              </span>
              <div className="text-[9px] font-mono text-stone-400 mt-1">{a.time}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-gradient-to-r from-[#ff6a26] to-[#c2410c] text-white text-xs font-semibold shadow-lg">
        <span className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4" />
          99.4% Gateway Delivery Rate
        </span>
        <span className="font-mono text-[10px] bg-white/20 px-2.5 py-0.5 rounded-full">
          LIVE
        </span>
      </div>
    </div>
  );
}

const MOCKUPS = [
  AttendanceMockup,
  LedgerMockup,
  FacultyMockup,
  AnalyticsMockup,
  ParentMockup,
];

/* Build strictly monotonic [0, ..., 1] keyframe arrays (WAAPI-safe for Framer Motion 12) */
function buildScrollTrack<T extends string | number>(
  stops: Array<[number, T]>,
  clampValue?: (v: T) => T
): { input: number[]; output: T[] } {
  const input: number[] = [];
  const output: T[] = [];

  for (const [rawOffset, rawVal] of stops) {
    const offset = Math.min(1, Math.max(0, Number(rawOffset.toFixed(4))));
    const val = clampValue ? clampValue(rawVal) : rawVal;
    if (input.length === 0 || offset > input[input.length - 1]) {
      input.push(offset);
      output.push(val);
    }
  }

  if (input[0] !== 0) {
    input.unshift(0);
    output.unshift(output[0]);
  }
  if (input[input.length - 1] !== 1) {
    input.push(1);
    output.push(output[output.length - 1]);
  }

  return { input, output };
}

/* ── Individual Sliding Card Inside the Glass Box ── */
function GlassSlideCard({
  index,
  progress,
  total,
}: {
  index: number;
  progress: MotionValue<number>;
  total: number;
}) {
  const step = 1 / (total - 1);
  const center = index * step;
  const start = center - step;
  const end = center + step;

  // Existing slides exit smoothly to the LEFT; incoming slides enter from the RIGHT!
  const xTrack =
    index === 0
      ? buildScrollTrack<string>([
          [0, "0%"],
          [end, "-108%"],
          [1, "-108%"],
        ])
      : index === total - 1
      ? buildScrollTrack<string>([
          [0, "108%"],
          [start, "108%"],
          [1, "0%"],
        ])
      : buildScrollTrack<string>([
          [0, "108%"],
          [start, "108%"],
          [center, "0%"],
          [end, "-108%"],
          [1, "-108%"],
        ]);

  const scaleTrack =
    index === 0
      ? buildScrollTrack<number>([
          [0, 1],
          [end, 0.88],
          [1, 0.88],
        ])
      : index === total - 1
      ? buildScrollTrack<number>([
          [0, 0.88],
          [start, 0.88],
          [1, 1],
        ])
      : buildScrollTrack<number>([
          [0, 0.88],
          [start, 0.88],
          [center, 1],
          [end, 0.88],
          [1, 0.88],
        ]);

  const opacityTrack =
    index === 0
      ? buildScrollTrack<number>([
          [0, 1],
          [center + step * 0.55, 0.85],
          [end, 0],
          [1, 0],
        ])
      : index === total - 1
      ? buildScrollTrack<number>([
          [0, 0],
          [start, 0],
          [center - step * 0.55, 0.85],
          [1, 1],
        ])
      : buildScrollTrack<number>([
          [0, 0],
          [start, 0],
          [center - step * 0.45, 0.85],
          [center, 1],
          [center + step * 0.45, 0.85],
          [end, 0],
          [1, 0],
        ]);

  const rotateTrack =
    index === 0
      ? buildScrollTrack<number>([
          [0, 0],
          [end, -16],
          [1, -16],
        ])
      : index === total - 1
      ? buildScrollTrack<number>([
          [0, 16],
          [start, 16],
          [1, 0],
        ])
      : buildScrollTrack<number>([
          [0, 16],
          [start, 16],
          [center, 0],
          [end, -16],
          [1, -16],
        ]);

  const x = useTransform(progress, xTrack.input, xTrack.output);
  const scale = useTransform(progress, scaleTrack.input, scaleTrack.output);
  const opacity = useTransform(progress, opacityTrack.input, opacityTrack.output);
  const rotateY = useTransform(progress, rotateTrack.input, rotateTrack.output);

  const MockupComponent = MOCKUPS[index];

  return (
    <motion.div
      style={{
        x,
        scale,
        opacity,
        rotateY,
        transformPerspective: 1400,
      }}
      className="absolute inset-0 p-5 sm:p-7 will-change-transform"
    >
      <MockupComponent />
    </motion.div>
  );
}

/* ── Left Editorial Copy Sliding in Sync ── */
function NarrativeSlide({
  mod,
  index,
  progress,
  total,
}: {
  mod: StageModule;
  index: number;
  progress: MotionValue<number>;
  total: number;
}) {
  const step = 1 / (total - 1);
  const center = index * step;
  const start = center - step;
  const end = center + step;

  const opacityTrack =
    index === 0
      ? buildScrollTrack<number>([
          [0, 1],
          [center + step * 0.4, 0.6],
          [end, 0],
          [1, 0],
        ])
      : index === total - 1
      ? buildScrollTrack<number>([
          [0, 0],
          [start, 0],
          [center - step * 0.4, 0.6],
          [1, 1],
        ])
      : buildScrollTrack<number>([
          [0, 0],
          [start, 0],
          [center - step * 0.4, 0.6],
          [center, 1],
          [center + step * 0.4, 0.6],
          [end, 0],
          [1, 0],
        ]);

  const xTrack =
    index === 0
      ? buildScrollTrack<number>([
          [0, 0],
          [end, -56],
          [1, -56],
        ])
      : index === total - 1
      ? buildScrollTrack<number>([
          [0, 40],
          [start, 40],
          [1, 0],
        ])
      : buildScrollTrack<number>([
          [0, 40],
          [start, 40],
          [center, 0],
          [end, -56],
          [1, -56],
        ]);

  const opacity = useTransform(progress, opacityTrack.input, opacityTrack.output);
  const x = useTransform(progress, xTrack.input, xTrack.output);

  return (
    <motion.div
      style={{ opacity, x }}
      className="absolute inset-0 flex flex-col justify-center will-change-transform pointer-events-none"
    >
      <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-400/35 text-orange-300 text-[11px] font-mono font-bold uppercase tracking-[0.2em] mb-5">
        <span>{mod.index}</span>
        <span className="opacity-50">/</span>
        <span>{mod.eyebrow}</span>
      </div>

      <h3 className="font-[family-name:var(--font-display)] font-bold text-4xl sm:text-5xl xl:text-6xl tracking-[-0.035em] leading-[0.98] text-white mb-5">
        {mod.title}
      </h3>

      <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-lg mb-7">
        {mod.subtitle}
      </p>

      <div className="flex flex-wrap gap-2.5 mb-6">
        {mod.highlights.map((h) => (
          <span
            key={h}
            className="px-3.5 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-xs font-medium text-white backdrop-blur-md"
          >
            {h}
          </span>
        ))}
      </div>

      <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#ff8c52]">
        <span>{mod.accentLabel}</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </div>
    </motion.div>
  );
}

export default function GlassBoxShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const barScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(
      STAGE_MODULES.length - 1,
      Math.max(0, Math.round(latest * (STAGE_MODULES.length - 1)))
    );
    if (idx !== activeIndex) setActiveIndex(idx);
  });

  const jumpToModule = (index: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    const targetY = top + (index / (STAGE_MODULES.length - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  };

  return (
    <section
      id="glass-stage"
      ref={containerRef}
      className="relative z-10 w-full h-[460vh]"
    >
      {/* Sticky Pinned Viewport */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden px-5 md:px-8 pt-20 pb-8">
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-6 md:gap-8">
          {/* Top Chapter Rail */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-gradient-to-r from-[#ff6a26] to-[#ea580c] text-white shadow-[0_0_24px_rgba(255,90,31,0.5)]">
                0{activeIndex + 1} / 0{STAGE_MODULES.length}
              </span>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-orange-200/85">
                Scroll to slide inside the glass box
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-full p-1">
              {STAGE_MODULES.map((m, idx) => (
                <button
                  key={m.id}
                  onClick={() => jumpToModule(idx)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer ${
                    activeIndex === idx
                      ? "bg-white text-[#140d09] shadow-md"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {m.index} · {m.title.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Main Split: Left Narrative + Right Signature Glass Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Morphing Copy */}
            <div className="lg:col-span-5 relative h-[220px] sm:h-[260px] lg:h-[420px]">
              {STAGE_MODULES.map((mod, idx) => (
                <NarrativeSlide
                  key={mod.id}
                  mod={mod}
                  index={idx}
                  progress={scrollYProgress}
                  total={STAGE_MODULES.length}
                />
              ))}
            </div>

            {/* Right SIGNATURE GLASS BOX */}
            <div className="lg:col-span-7 relative">
              {/* Outer Molten Halo */}
              <div className="absolute -inset-3 sm:-inset-5 rounded-[2.6rem] bg-gradient-to-tr from-[#ff5a1f]/40 via-white/15 to-[#ff8c42]/35 blur-2xl pointer-events-none" />

              {/* Frosted White + Orange Glass Box Frame */}
              <div className="relative rounded-[2.2rem] glass-white overflow-hidden border-2 border-white/80">
                {/* Chrome Top Bar */}
                <div className="flex items-center justify-between px-5 sm:px-7 py-3.5 bg-gradient-to-r from-white/80 via-orange-50/70 to-white/80 border-b border-orange-950/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff5a1f]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-stone-300" />
                  </div>
                  <div className="text-[10px] font-mono font-bold uppercase tracking-[0.22em] text-stone-600">
                    EduFlow Glass Stage · {STAGE_MODULES[activeIndex].title}
                  </div>
                  <div className="text-[10px] font-mono font-bold text-[#ea580c]">
                    LIVE
                  </div>
                </div>

                {/* Inner Viewport Where Existing Slides LEFT & New Slides IN */}
                <div className="relative h-[400px] sm:h-[440px] w-full overflow-hidden">
                  {STAGE_MODULES.map((mod, idx) => (
                    <GlassSlideCard
                      key={mod.id}
                      index={idx}
                      progress={scrollYProgress}
                      total={STAGE_MODULES.length}
                    />
                  ))}
                </div>

                {/* Bottom Molten Progress Rail */}
                <div className="h-1.5 w-full bg-orange-950/10">
                  <motion.div
                    style={{ scaleX: barScaleX, transformOrigin: "0% 50%" }}
                    className="h-full w-full bg-gradient-to-r from-[#ff9b63] via-[#ff5a1f] to-[#b43b0b]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
