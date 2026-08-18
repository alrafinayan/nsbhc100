"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { lang, toggleLang, t, isEnglish } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: "/" },
    { name: isEnglish ? "📱 Mobile App" : "📱 অ্যাপ হাব", href: "/app" },
    { name: t.nav.history, href: "/history" },
    { name: t.nav.schedule, href: "/schedule" },
    { name: t.nav.teachers, href: "/teachers" },
    { name: t.nav.alumni, href: "/alumni" },
    { name: t.nav.memories, href: "/memories" },
    { name: t.nav.gallery, href: "/gallery" },
    { name: t.nav.volunteer, href: "/volunteer" },
    { name: t.nav.contact, href: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-[#080c28]/85 backdrop-blur-2xl border-b border-white/15 shadow-[0_15px_40px_rgba(0,0,0,0.5)] py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand with Vibrant Aura */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-indigo-500 p-[2px] shadow-[0_0_30px_rgba(245,158,11,0.5)] group-hover:scale-108 transition-all duration-300">
              <img
                src="/images/logo.png"
                alt="নামোশংকরবাটি উচ্চ বিদ্যালয়"
                className="w-full h-full rounded-full object-cover bg-white"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-lg text-white leading-tight group-hover:text-amber-300 transition-colors font-outfit">
                {t.schoolName}
              </span>
              <span className="text-[11px] font-semibold bg-gradient-to-r from-amber-300 to-yellow-200 bg-clip-text text-transparent tracking-wider">
                {t.schoolSubtitle}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links (Floating Glass Pill) */}
          <nav className="hidden xl:flex items-center gap-1 p-1.5 rounded-full bg-slate-900/60 border border-white/15 backdrop-blur-xl shadow-inner">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs font-bold px-3.5 py-1.5 rounded-full transition-all duration-300 relative ${
                    isActive
                      ? "text-slate-950 font-black bg-gradient-to-r from-yellow-300 via-amber-400 to-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.6)] scale-105"
                      : "text-slate-200 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs & Language Switcher */}
          <div className="hidden sm:flex items-center gap-2.5">
            {/* Language Switcher Pill */}
            <button
              onClick={toggleLang}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-indigo-500/20 via-amber-500/20 to-rose-500/20 hover:from-indigo-500/30 hover:to-amber-500/30 border border-amber-400/40 text-xs font-extrabold text-amber-300 transition-all cursor-pointer shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:scale-105 active:scale-95"
              title="Toggle Language (English / বাংলা)"
            >
              <span>{isEnglish ? "🇬🇧 EN" : "🇧🇩 বাংলা"}</span>
              <span className="text-white/30">|</span>
              <span className="text-amber-200 text-[10px] uppercase font-mono">
                {isEnglish ? "বাং" : "EN"}
              </span>
            </button>

            <Link
              href="/app"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 hover:bg-amber-500/30 text-xs font-bold transition-all shadow-[0_0_15px_rgba(245,158,11,0.2)]"
            >
              <span>📱</span>
              <span>{isEnglish ? "App" : "অ্যাপ"}</span>
            </Link>

            <Link
              href="/verify"
              className="btn-secondary !py-2 !px-3.5 text-xs font-bold"
            >
              {t.nav.verify}
            </Link>
            <Link
              href="/register"
              className="btn-primary !py-2 !px-3.5 text-xs font-bold"
            >
              {t.nav.register}
            </Link>
          </div>

          {/* Mobile Right Bar with Language Toggle + Hamburger */}
          <div className="flex items-center gap-2 xl:hidden">
            <button
              onClick={toggleLang}
              className="px-2.5 py-1.5 rounded-xl bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-extrabold"
            >
              {isEnglish ? "🇬🇧 EN" : "🇧🇩 বাংলা"}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/10 border border-white/15 text-white hover:text-amber-300 focus:outline-none"
              aria-label="Open navigation menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 bg-[#080c28]/95 backdrop-blur-2xl border-b border-amber-500/30 p-6 xl:hidden max-h-[85vh] overflow-y-auto shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-gradient-to-r from-amber-500/30 to-indigo-500/30 text-amber-300 font-bold border border-amber-400/40"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}

              <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-3">
                <Link
                  href="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-primary text-center w-full !py-3"
                >
                  {t.nav.register}
                </Link>
                <Link
                  href="/verify"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-secondary text-center w-full !py-3"
                >
                  {t.nav.verify}
                </Link>
                <Link
                  href="/admin/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-center text-xs text-amber-300 font-semibold pt-2"
                >
                  🔐 {t.nav.admin}
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
