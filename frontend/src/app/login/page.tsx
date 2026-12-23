"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Flame, Lock, ShieldCheck } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlError = searchParams?.get("error");

  const [username, setUsername] = useState("");
  const [error, setError] = useState(
    urlError ? `Authentication Error: ${urlError}. Please try again.` : ""
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const res = await signIn("credentials", {
        redirect: false,
        username,
      });

      if (res?.error) {
        setError("User not found in system. Please contact your administrator.");
      } else {
        router.push("/dashboard");
      }
    } catch {
      setError("An unexpected error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#070b08] text-[#faf5e8] flex items-center justify-center p-4 sm:p-8">
      {/* Ambient Molten Orange Orbs + Architectural Grid */}
      <div
        className="pointer-events-none absolute -top-32 -left-24 w-[52vw] h-[52vw] rounded-full blur-[130px] opacity-45"
        style={{
          background:
            "radial-gradient(circle, rgba(132,190,96,0.72) 0%, rgba(180,52,10,0.22) 50%, transparent 72%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-24 w-[48vw] h-[48vw] rounded-full blur-[140px] opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(255,140,70,0.6) 0%, transparent 70%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-grid-ember opacity-40" />
      <div className="pointer-events-none absolute inset-0 noise-overlay" />

      {/* Back Link */}
      <Link
        href="/"
        className="absolute top-6 left-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill-nav text-xs font-semibold text-[#e8ece0] hover:text-[#faf5e8] transition-all"
      >
        <ArrowLeft className="w-3.5 h-3.5 text-[#93c572]" />
        Back to Home
      </Link>

      {/* Main Split Glass Portal */}
      <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 rounded-[2.4rem] overflow-hidden border border-white/15 shadow-[0_40px_120px_-24px_rgba(132,190,96,0.35)]">
        {/* Left Brand Showcase */}
        <div className="hidden lg:flex lg:col-span-6 glass-obsidian p-12 flex-col justify-between relative overflow-hidden">
          <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full bg-[#7ab456]/30 blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#93c572] to-[#294d18] flex items-center justify-center shadow-[0_0_24px_rgba(132,190,96,0.6)]">
                <span className="font-[family-name:var(--font-display)] font-bold text-xl text-[#faf5e8]">
                  E
                </span>
              </div>
              <div>
                <div className="font-[family-name:var(--font-display)] font-bold text-xl tracking-tight text-[#faf5e8] leading-none">
                  EduFlow AI
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#b6de96] mt-1">
                  KevRyn Campus OS
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#74ac52]/15 border border-[#93c572]/30 text-[#b6de96] text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-5">
              <Flame className="w-3 h-3 fill-[#93c572]" />
              Command Portal
            </div>

            <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-[-0.035em] leading-[1.04]">
              Every classroom, <br />
              <span className="text-gradient-solar">synced in real time.</span>
            </h2>

            <p className="mt-4 text-sm text-[#dce3d2] leading-relaxed max-w-sm">
              Sign in to access live attendance capture, section-wise Master PDF
              Ledgers, AI shortage alerts, and parent notification streams.
            </p>
          </div>

          <div className="relative z-10 space-y-3 pt-8 border-t border-white/10">
            {[
              { icon: CheckCircle2, text: "Serial roll-number locked ordering" },
              { icon: ShieldCheck, text: "Multi-tenant role-based security" },
              { icon: Lock, text: "Instant Google & email SSO" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2.5 text-xs font-medium text-[#e8ece0]"
              >
                <item.icon className="w-4 h-4 text-[#93c572]" />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Crisp White-Glass Form */}
        <div className="lg:col-span-6 glass-white p-8 sm:p-12 text-[#162419] flex flex-col justify-center">
          <div className="flex flex-col items-center lg:items-start mb-8">
            <div className="lg:hidden w-12 h-12 rounded-2xl bg-gradient-to-br from-[#93c572] to-[#294d18] flex items-center justify-center mb-4 shadow-lg shadow-[#74ac52]/30">
              <span className="font-[family-name:var(--font-display)] text-[#faf5e8] font-bold text-2xl">
                E
              </span>
            </div>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#162419]">
              Welcome back
            </h1>
            <p className="text-stone-600 text-sm mt-1.5">
              Sign in to your EduFlow workspace
            </p>
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-700 p-3 rounded-xl text-sm mb-6 text-center font-medium">
              {error}
            </div>
          )}

          <button
            onClick={handleGoogleSignIn}
            className="w-full flex items-center justify-center gap-2.5 bg-white hover:bg-[#f5f2e4]/70 border border-stone-200 text-[#162419] font-semibold py-3 px-4 rounded-xl transition-all shadow-sm hover:shadow-md mb-6 cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>

          <div className="relative flex items-center py-2 mb-6">
            <div className="flex-grow border-t border-stone-300/80" />
            <span className="flex-shrink-0 mx-4 text-stone-500 text-[11px] font-mono uppercase tracking-wider font-semibold">
              Or sign in with email
            </span>
            <div className="flex-grow border-t border-stone-300/80" />
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label
                className="text-xs font-bold uppercase tracking-wider text-stone-700"
                htmlFor="username"
              >
                Email address
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="faculty@university.edu"
                className="w-full bg-[#faf5e8]/95 border border-stone-300 rounded-xl px-4 py-3 text-sm text-[#162419] placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#7ab456] focus:border-transparent transition-all"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="glass-sheen w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#6ea84b] via-[#7ab456] to-[#356021] text-[#faf5e8] font-bold py-3.5 px-4 rounded-xl shadow-[0_14px_34px_-10px_rgba(132,190,96,0.65)] transition-all hover:scale-[1.01] active:scale-[0.99] mt-4 disabled:opacity-70 cursor-pointer"
            >
              {isLoading ? (
                "Signing in..."
              ) : (
                <>
                  Sign In <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-center text-xs text-stone-500 mt-6">
            New institution?{" "}
            <Link
              href="/setup"
              className="font-bold text-[#508434] hover:text-[#356021] underline underline-offset-4"
            >
              Create your workspace
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#070b08] text-[#d5e8be] flex items-center justify-center font-mono text-sm">
          Loading EduFlow...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
