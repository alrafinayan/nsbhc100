"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";

export default function AdminLoginPage() {
  const router = useRouter();
  // Clear default inputs (no credentials suggestion on screen)
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      toast.error("অনুগ্রহ করে ফোন নম্বর ও পাসওয়ার্ড লিখুন");
      return;
    }

    setLoading(true);
    try {
      // 1. Direct secure API login (sets session cookie)
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username.trim(),
          password: password.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        // Also sync with NextAuth in background
        try {
          await signIn("credentials", {
            username: username.trim(),
            password: password.trim(),
            redirect: false,
          });
        } catch {}

        toast.success("অ্যাডমিন লগইন সফল হয়েছে! ড্যাশবোর্ডে প্রবেশ করা হচ্ছে...");
        router.push("/admin/dashboard");
        router.refresh();
      } else {
        toast.error(data.error || "ভুল ইউজারনেম বা পাসওয়ার্ড!");
      }
    } catch {
      toast.error("লগইন প্রক্রিয়াকরণে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07061e] text-white flex items-center justify-center p-4 selection:bg-amber-500/30 selection:text-white font-bengali relative overflow-hidden">
      {/* Background Animated Glow Elements */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10">
        {/* Official School Logo & Brand Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3.5 group mb-4">
            <div className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-300 p-[2px] shadow-[0_0_30px_rgba(245,158,11,0.5)] group-hover:scale-105 transition-transform duration-300">
              <img
                src="/images/logo.png"
                alt="নামোশংকরবাটি উচ্চ বিদ্যালয় লোগো"
                className="w-full h-full rounded-full object-cover bg-white"
              />
            </div>
            <div className="text-left">
              <h2 className="font-bold text-lg text-white leading-tight font-bengali">
                নামোশংকরবাটি উচ্চ বিদ্যালয়
              </h2>
              <span className="text-xs text-amber-400 font-semibold tracking-wider font-bengali">
                স্থাপিত : ১৯২৭ • শতবর্ষ অ্যাডমিন কন্ট্রোল
              </span>
            </div>
          </Link>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            অ্যাডমিন প্রবেশদ্বার
          </h1>
          <p className="text-xs text-white/60 mt-1.5">
            নিরাপদ প্রশাসনিক নিয়ন্ত্রণ ও রিয়েল-টাইম ডাটাবেজ
          </p>
        </div>

        {/* Login Box */}
        <div className="rounded-3xl bg-gradient-to-b from-[#0e0c38] to-[#07061e] border-2 border-amber-500/40 p-8 sm:p-10 shadow-[0_0_80px_rgba(245,158,11,0.2)]">
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Phone / Username Input */}
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-2">
                অ্যাডমিন মোবাইল নম্বর / ফোন <span className="text-amber-400">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-amber-400 font-mono tracking-wider"
                />
                <span className="absolute left-3.5 top-3.5 text-base text-white/40">
                  📱
                </span>
              </div>
            </div>

            {/* Password Input with Show/Hide */}
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-2">
                পাসওয়ার্ড <span className="text-amber-400">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full pl-10 pr-12 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/30 text-sm focus:outline-none focus:border-amber-400 font-mono"
                />
                <span className="absolute left-3.5 top-3.5 text-base text-white/40">
                  🔒
                </span>
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-xs text-white/50 hover:text-amber-400 focus:outline-none cursor-pointer"
                >
                  {showPassword ? "লুকান" : "দেখান"}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-white/70 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded bg-white/10 border-white/20 text-amber-500 focus:ring-0 cursor-pointer"
                />
                <span>আমাকে মনে রাখুন</span>
              </label>
              <span className="text-[11px] text-amber-400/80">
                🔒 ২৫৬-বিট এনক্রিপ্টেড
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary !py-4 text-base font-bold cursor-pointer disabled:opacity-50 shadow-[0_4px_25px_rgba(245,158,11,0.4)]"
            >
              {loading ? "যাচাইকরণ চলছে..." : "ড্যাশবোর্ডে প্রবেশ করুন"}
            </button>
          </form>

          {/* Bottom Link */}
          <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between text-xs text-white/50">
            <Link href="/" className="hover:text-amber-400 transition-colors">
              ← মূল ওয়েবসাইটে ফিরে যান
            </Link>
            <span className="text-[11px] text-emerald-400/90 font-semibold">
              ● রিয়েল-টাইম ডাটাবেজ সক্রিয়
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
