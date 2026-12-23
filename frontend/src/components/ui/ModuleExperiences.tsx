"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Flame } from "lucide-react";
import GlassBoxShowcase from "./GlassBoxShowcase";
import BentoExperience from "./BentoExperience";
import PersonaRail from "./PersonaRail";

export default function ModuleExperiences() {
  return (
    <div className="relative z-10 w-full">
      {/* 1. Signature Pinned Glass-Box Scroll Showcase */}
      <GlassBoxShowcase />

      {/* 2. Cursor-Spotlight White & Orange Bento Matrix */}
      <BentoExperience />

      {/* 3. Horizontal Scroll Parallax Personas + White Solar Metrics Slab */}
      <PersonaRail />

      {/* 4. Grand Finale Portal CTA */}
      <section className="relative z-10 px-5 md:px-8 pt-12 pb-24">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[2.8rem] glass-orange p-10 sm:p-14 md:p-20 text-center overflow-hidden"
          >
            {/* Geometric sheen overlay */}
            <div className="absolute inset-0 bg-grid-ember opacity-30 pointer-events-none" />
            <div
              className="absolute -top-32 left-1/2 -translate-x-1/2 w-[560px] h-[300px] rounded-full pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,255,255,0.34) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/35 text-white text-[11px] font-mono font-bold uppercase tracking-[0.22em] mb-6">
                <Flame className="w-3.5 h-3.5 fill-white" />
                Ready For Lift-Off
              </div>

              <h2 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] text-white leading-[1.02]">
                Every Classroom. <br />
                Every Department. <br />
                Every Decision. <br />
                <span className="text-[#140d09]">One Intelligence.</span>
              </h2>

              <p className="mt-6 text-base sm:text-lg text-orange-50 max-w-xl mx-auto leading-relaxed">
                Step into a campus operating system designed to look extraordinary
                and perform effortlessly from day one.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/setup"
                  className="glass-sheen inline-flex items-center gap-2 bg-white text-[#140d09] hover:bg-orange-50 px-8 py-4 rounded-2xl text-sm font-bold uppercase tracking-wider shadow-2xl transition-all hover:scale-[1.03] active:scale-95"
                >
                  Get Started Free
                  <ArrowUpRight className="w-4 h-4 text-[#ea580c]" />
                </Link>
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 bg-[#140d09]/90 hover:bg-[#140d09] text-white px-8 py-4 rounded-2xl text-sm font-bold uppercase tracking-wider border border-white/25 transition-all hover:scale-[1.02] active:scale-95"
                >
                  Sign In To Workspace
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Architectural Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#080504]/95">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff7a2f] to-[#b43b0b] flex items-center justify-center text-white font-[family-name:var(--font-display)] font-bold text-lg shadow-lg">
              E
            </div>
            <div>
              <div className="font-[family-name:var(--font-display)] font-bold text-white leading-none">
                EduFlow AI
              </div>
              <div className="text-[11px] font-mono text-zinc-400 mt-1">
                Crafted by KevRyn · The Living Campus
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-mono uppercase tracking-widest text-zinc-400">
            <a href="#glass-stage" className="hover:text-orange-300 transition-colors">
              Showcase
            </a>
            <a href="#bento" className="hover:text-orange-300 transition-colors">
              Capabilities
            </a>
            <a href="#personas" className="hover:text-orange-300 transition-colors">
              Personas
            </a>
            <Link href="/login" className="hover:text-orange-300 transition-colors">
              Login
            </Link>
            <Link href="/setup" className="hover:text-orange-300 transition-colors">
              Setup
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
