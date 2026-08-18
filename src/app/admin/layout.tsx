"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { useLanguage } from "@/context/LanguageContext";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLanguage, t, isEnglish } = useLanguage();

  // If on login page, don't show admin sidebar/header layout
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const navItems = [
    { label: t.adminNav.dashboard, href: "/admin/dashboard", icon: "📊" },
    { label: t.adminNav.contentCms, href: "/admin/content", icon: "📝" },
    { label: t.adminNav.registrations, href: "/admin/registrations", icon: "👥" },
    { label: t.adminNav.scanner, href: "/admin/scanner", icon: "📷" },
    { label: t.adminNav.volunteers, href: "/admin/volunteers", icon: "🤝" },
    { label: t.adminNav.alumni, href: "/admin/alumni", icon: "🎓" },
    { label: t.adminNav.memories, href: "/admin/memories", icon: "💬" },
    { label: t.adminNav.settings, href: "/admin/settings", icon: "⚙️" },
  ];

  return (
    <div className="min-h-screen bg-[#060517] text-white flex flex-col md:flex-row">
      {/* Mobile Header Bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#0a0826] border-b border-white/10 sticky top-0 z-40">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 to-yellow-400 p-[1.5px]">
            <img
              src="/images/logo.png"
              alt="Logo"
              className="w-full h-full rounded-full object-cover bg-white"
            />
          </div>
          <span className="font-bold text-sm text-white">{t.adminNav.portalTitle}</span>
        </Link>
        <div className="flex items-center gap-2">
          {/* Language Switcher in Mobile Header */}
          <button
            onClick={toggleLanguage}
            className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center gap-1 transition-all cursor-pointer"
            aria-label="Toggle Language"
          >
            <span>{isEnglish ? "🇧🇩 বাংলা" : "🇬🇧 EN"}</span>
          </button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-white"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Sidebar Navigation */}
      <aside
        className={`fixed md:sticky top-0 left-0 h-screen w-64 bg-[#0a0826] border-r border-white/10 flex flex-col justify-between p-5 z-50 transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="space-y-5 overflow-y-auto">
          {/* Brand */}
          <div className="flex items-center gap-3 pb-4 border-b border-white/10">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-600 to-yellow-400 p-[2px] shadow-[0_0_15px_rgba(245,158,11,0.4)]">
              <img
                src="/images/logo.png"
                alt="নামোশংকরবাটি উচ্চ বিদ্যালয়"
                className="w-full h-full rounded-full object-cover bg-white"
              />
            </div>
            <div>
              <h2 className="font-bold text-sm text-white leading-tight">
                {isEnglish ? "Namoshankarbati" : "নামোশংকরবাটি"}
              </h2>
              <span className="text-[11px] text-amber-400 font-semibold">
                {t.adminNav.estSubtitle}
              </span>
            </div>
          </div>

          {/* Language Switcher Button in Sidebar */}
          <div className="p-2.5 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
            <span className="text-xs text-white/60 font-medium">
              🌐 {t.adminNav.switchLang}:
            </span>
            <button
              onClick={toggleLanguage}
              className="px-3 py-1 rounded-xl bg-gradient-to-r from-amber-500/20 to-yellow-500/20 hover:from-amber-500/30 hover:to-yellow-500/30 border border-amber-500/40 text-amber-300 font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
              title={isEnglish ? "Switch to Bangla" : "ইংরেজিতে পরিবর্তন করুন"}
            >
              <span>{isEnglish ? "🇧🇩 বাংলা" : "🇬🇧 English"}</span>
            </button>
          </div>

          {/* Nav Items */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? "bg-amber-500/20 text-amber-400 border border-amber-500/30 font-bold shadow-[0_0_15px_rgba(245,158,11,0.15)]"
                      : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span className="text-base">{item.icon}</span>
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Footer & Logout */}
        <div className="pt-4 border-t border-white/10 space-y-3">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-xs font-bold text-amber-300">
              A
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{t.adminNav.leadCoordinator}</p>
              <p className="text-[10px] text-white/50 truncate">{t.adminNav.superAdmin}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/"
              className="px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/70 hover:text-white text-center text-xs transition-colors"
            >
              🌐 {t.adminNav.website}
            </Link>
            <button
              onClick={async () => {
                try {
                  await fetch("/api/admin/logout", { method: "POST" });
                } catch {}
                try {
                  await signOut({ callbackUrl: "/admin/login" });
                } catch {
                  window.location.href = "/admin/login";
                }
              }}
              className="px-3 py-2 rounded-lg bg-red-500/15 hover:bg-red-500/25 text-red-300 text-center text-xs transition-colors cursor-pointer font-bold"
            >
              {t.adminNav.logout}
            </button>
          </div>
        </div>
      </aside>

      {/* Main Admin Content */}
      <div className="flex-1 min-w-0 flex flex-col min-h-screen">
        {/* Admin Top Bar with Realtime Status & Language Switcher */}
        <header className="hidden md:flex items-center justify-between px-8 py-4 bg-[#080724] border-b border-white/10">
          <div className="flex items-center gap-3">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-xs text-emerald-400 font-semibold">
              {t.adminNav.realtimeActive}
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Top Bar Language Switcher Button */}
            <button
              onClick={toggleLanguage}
              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/15 to-yellow-500/15 hover:from-amber-500/25 hover:to-yellow-500/25 border border-amber-500/30 text-amber-300 font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-sm hover:scale-105"
            >
              <span>🌐</span>
              <span>{isEnglish ? "Language: English [বাংলা]" : "ভাষা: বাংলা [English]"}</span>
            </button>

            <Link
              href="/"
              target="_blank"
              className="text-xs text-white/70 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span>{t.adminNav.website}</span>
              <span>↗</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
