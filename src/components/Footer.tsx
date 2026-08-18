"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t, isEnglish } = useLanguage();

  return (
    <footer className="relative bg-[#070b24]/90 text-slate-300 border-t border-amber-500/20 pt-20 pb-14 overflow-hidden">
      {/* Background Multi-Color Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4/5 h-44 bg-gradient-to-r from-amber-500/10 via-indigo-500/15 to-rose-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-emerald-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Brand & About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-indigo-500 p-[2px] shadow-xl">
                <img
                  src="/images/logo.png"
                  alt="নামোশংকরবাটি উচ্চ বিদ্যালয়"
                  className="w-full h-full rounded-full object-cover bg-white"
                />
              </div>
              <div>
                <h3 className="text-white font-bold text-base font-outfit">
                  {t.schoolName}
                </h3>
                <p className="text-xs text-amber-300/90 font-semibold">
                  {t.schoolSubtitle}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {t.tagline}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-amber-500/30 hover:text-amber-300 border border-white/15 flex items-center justify-center transition-all text-white shadow-sm hover:scale-105"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
              <a
                href="mailto:nsh100celebration@gmail.com"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-amber-500/30 hover:text-amber-300 border border-white/15 flex items-center justify-center transition-all text-white shadow-sm hover:scale-105"
                aria-label="Email"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wider border-l-2 border-amber-400 pl-3 font-outfit uppercase">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/history" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> {t.nav.history}
                </Link>
              </li>
              <li>
                <Link href="/schedule" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> {t.nav.schedule}
                </Link>
              </li>
              <li>
                <Link href="/teachers" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> {t.nav.teachers}
                </Link>
              </li>
              <li>
                <Link href="/alumni" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> {t.nav.alumni}
                </Link>
              </li>
              <li>
                <Link href="/memories" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> {t.nav.memories}
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> {t.nav.gallery}
                </Link>
              </li>
            </ul>
          </div>

          {/* Registration & Support */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wider border-l-2 border-amber-400 pl-3 font-outfit uppercase">
              {isEnglish ? "Registration & Pass" : "নিবন্ধন ও ই-পাস"}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/app" className="hover:text-amber-300 transition-colors flex items-center gap-1.5 text-amber-300 font-bold">
                  <span>📱</span> {isEnglish ? "Mobile App Hub" : "মোবাইল অ্যাপ হাব"}
                </Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> {t.nav.register}
                </Link>
              </li>
              <li>
                <Link href="/verify" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> {t.nav.verify}
                </Link>
              </li>
              <li>
                <Link href="/volunteer" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> {t.nav.volunteer}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber-300 transition-colors flex items-center gap-1.5">
                  <span className="text-amber-400">›</span> {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-amber-300 transition-colors text-amber-400 font-bold flex items-center gap-1.5">
                  <span className="text-amber-400">🔐</span> {t.nav.admin}
                </Link>
              </li>
            </ul>
          </div>

          {/* Event Venue & Contact */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4 tracking-wider border-l-2 border-amber-400 pl-3 font-outfit uppercase">
              {t.footer.helplines}
            </h4>
            <div className="space-y-3.5 text-xs text-slate-300">
              <p className="flex items-start gap-2.5">
                <span className="text-amber-400 mt-0.5 text-sm">📍</span>
                <span>{t.footer.venueAddress}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="text-amber-400 text-sm">📅</span>
                <span className="font-semibold text-white">{t.countdown.eventDay}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="text-amber-400 text-sm">📞</span>
                <span className="text-white font-bold font-mono">+880 1410-435420</span>
              </p>
              <p className="flex items-center gap-2.5">
                <span className="text-amber-400 text-sm">✉️</span>
                <span>nsh100celebration@gmail.com</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © 1927 – 2027 {t.footer.rights}
          </p>
          <p className="text-amber-300 font-bold font-outfit">
            {t.footer.crafted}
          </p>
        </div>
      </div>
    </footer>
  );
}
