"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  GraduationCap,
  FileText,
  LogOut,
  Settings,
  BookOpen,
  Shield,
  Smartphone,
  Sparkles,
  Zap,
  Menu,
  X,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { data: session } = useSession();
  const role = (session as any)?.role || "STUDENT";

  const navItems = [
    { name: "SaaS Admin", href: "/dashboard/superadmin", icon: Shield, roles: ["SUPERADMIN"] },
    { name: "Overview", href: "/dashboard/principal", icon: LayoutDashboard, roles: ["MANAGEMENT"] },
    { name: "Attendance", href: "/dashboard/faculty", icon: CalendarCheck, roles: ["FACULTY"] },
    { name: "Staff & Faculty", href: "/dashboard/admin/staff", icon: Users, roles: ["MANAGEMENT"] },
    { name: "Students", href: "/dashboard/student", icon: GraduationCap, roles: ["MANAGEMENT", "FACULTY", "STUDENT"] },
    { name: "Timetable Setup", href: "/dashboard/timetable", icon: CalendarCheck, roles: ["MANAGEMENT"] },
    { name: "SMS Gateway", href: "/dashboard/admin/sms-gateway", icon: Smartphone, roles: ["MANAGEMENT"] },
    { name: "SMS Logs", href: "/dashboard/admin/sms-logs", icon: FileText, roles: ["MANAGEMENT"] },
    { name: "Reports", href: "/dashboard/admin/reports", icon: FileText, roles: ["MANAGEMENT", "SUPERADMIN"] },
    { name: "Master Ledger", href: "/dashboard/management/attendance-sheet", icon: BookOpen, roles: ["MANAGEMENT", "SUPERADMIN", "ADMIN"] },
    { name: "AI Analytics", href: "/dashboard/management/analytics", icon: Sparkles, roles: ["MANAGEMENT", "SUPERADMIN", "ADMIN"] },
    { name: "Smart Promotion", href: "/dashboard/management/smart-transition", icon: Zap, roles: ["MANAGEMENT", "SUPERADMIN", "ADMIN"] },
  ].filter((item) => item.roles.includes(role));

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-dashboard-mesh print:bg-white print:block">
      {/* Mobile Glass Header */}
      <div className="md:hidden print:hidden sticky top-0 z-40 px-4 py-3 flex items-center justify-between bg-[#101a12]/90 backdrop-blur-xl border-b border-[#74ac52]/20 text-[#faf5e8]">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#93c572] to-[#294d18] flex items-center justify-center shadow-lg shadow-[#74ac52]/30">
            <span className="font-[family-name:var(--font-display)] font-bold text-lg text-[#faf5e8]">
              E
            </span>
          </div>
          <span className="font-[family-name:var(--font-display)] font-bold text-lg tracking-tight">
            EduFlow
          </span>
        </Link>
        <button
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-label="Toggle sidebar"
          className="w-9 h-9 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden print:hidden fixed inset-x-0 top-[61px] bottom-0 z-30 bg-[#0d160f]/95 backdrop-blur-2xl p-4 overflow-y-auto text-[#faf5e8] border-t border-[#74ac52]/20">
          <nav className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? "bg-gradient-to-r from-[#6ea84b] to-[#508434] text-[#faf5e8] shadow-lg shadow-[#74ac52]/30"
                      : "text-[#dce3d2] hover:bg-[#fdf9ee]/10 hover:text-[#faf5e8]"
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
            <div className="border-t border-white/10 my-3" />
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-red-400 hover:bg-red-500/10"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </Link>
          </nav>
        </div>
      )}

      {/* Desktop Obsidian × Molten Orange Glass Sidebar */}
      <aside className="print:hidden w-68 bg-gradient-to-b from-[#131f15] via-[#101a12] to-[#090f0a] text-[#faf5e8] border-r border-[#74ac52]/15 flex-col h-screen sticky top-0 hidden md:flex shadow-[12px_0_40px_-20px_rgba(0,0,0,0.6)]">
        <div className="p-6 flex items-center justify-between border-b border-white/10">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#93c572] via-[#7ab456] to-[#294d18] flex items-center justify-center shadow-[0_0_24px_rgba(132,190,96,0.5)] group-hover:scale-105 transition-transform">
              <span className="font-[family-name:var(--font-display)] font-bold text-xl text-[#faf5e8]">
                E
              </span>
            </div>
            <div>
              <span className="font-[family-name:var(--font-display)] font-bold text-lg tracking-tight text-[#faf5e8] block leading-none">
                EduFlow
              </span>
              <span className="text-[9px] font-mono uppercase tracking-[0.22em] text-[#b2dc94]/90 mt-1 block">
                {role}
              </span>
            </div>
          </Link>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          <div className="text-[10px] font-mono font-bold text-[#b2dc94]/70 uppercase tracking-[0.22em] mb-3 px-3">
            Workspace
          </div>
          <nav className="flex flex-col gap-1.5 mb-6">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? "bg-gradient-to-r from-[#6ea84b] to-[#508434] text-[#faf5e8] font-semibold shadow-[0_10px_28px_-8px_rgba(132,190,96,0.65)] border border-white/25"
                      : "text-[#dce3d2] hover:text-[#faf5e8] hover:bg-[#fdf9ee]/[0.07]"
                  }`}
                >
                  <item.icon className={`w-4 h-4 ${active ? "text-[#faf5e8]" : "text-[#b2dc94]/75"}`} />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 mt-auto border-t border-white/10">
          <nav className="flex flex-col gap-1">
            <Link
              href="#"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-[#dce3d2] hover:text-[#faf5e8] hover:bg-[#fdf9ee]/[0.07] transition-colors"
            >
              <Settings className="w-4 h-4 text-[#b2dc94]/75" /> Settings
            </Link>
            <Link
              href="/login"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" /> Sign Out
            </Link>
          </nav>
        </div>
      </aside>

      <main className="flex-1 p-4 md:p-8 overflow-y-auto max-h-screen print:p-0 print:max-h-none print:overflow-visible">
        <div className="max-w-7xl mx-auto print:max-w-none">{children}</div>
      </main>
    </div>
  );
}
