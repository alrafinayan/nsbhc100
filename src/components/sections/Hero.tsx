"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import CentenaryHero3D from "@/components/3d/CentenaryHero3D";
import Card3DTilt from "@/components/3d/Card3DTilt";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t, isEnglish } = useLanguage();

  return (
    <section className="relative min-h-[94vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Interactive 3D Orbiting Particle Canvas */}
      <CentenaryHero3D />

      {/* Atmospheric Multi-Color Vibrant Aura Beams */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-gradient-to-tr from-amber-500/25 via-indigo-600/25 to-rose-500/20 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse-glow" />
      <div className="absolute top-10 left-10 w-[450px] h-[450px] bg-blue-600/20 rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-emerald-500/18 rounded-full blur-[140px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        {/* Top Centenary Milestone Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500/25 via-indigo-500/20 to-rose-500/25 border border-amber-400/50 text-amber-300 text-xs sm:text-sm font-black shadow-[0_0_35px_rgba(245,158,11,0.35)] backdrop-blur-xl mb-6"
        >
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-80"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-400"></span>
          </span>
          <span className="tracking-wider uppercase font-outfit">{t.hero.badge}</span>
        </motion.div>

        {/* Central 3D Rotating Crest Emblem with Official School Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="relative my-4"
        >
          <Card3DTilt maxTilt={16} glare={true} className="cursor-pointer">
            <div
              className="relative flex items-center justify-center p-8 sm:p-10 rounded-full border-2 border-amber-400/60 shadow-[0_0_100px_rgba(245,158,11,0.5)]"
              style={{
                width: "clamp(240px, 35vw, 350px)",
                height: "clamp(240px, 35vw, 350px)",
                background:
                  "radial-gradient(circle, rgba(245,158,11,0.25) 0%, rgba(30,27,75,0.92) 55%, rgba(8,12,36,0.98) 100%)",
              }}
            >
              {/* Concentric Pulsing Gold Halo Rings */}
              <div className="absolute inset-0 rounded-full border border-amber-400/30 animate-ping duration-[4500ms] pointer-events-none" />

              <div className="text-center flex flex-col items-center">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-gradient-to-tr from-amber-400 via-yellow-200 to-amber-600 shadow-[0_0_30px_rgba(245,158,11,0.7)] mb-2">
                  <img
                    src="/images/logo.png"
                    alt="নামোশংকরবাটি উচ্চ বিদ্যালয়"
                    className="w-full h-full rounded-full object-cover bg-white"
                  />
                </div>
                <span
                  className="block font-black font-display leading-none tracking-tight text-gold-shimmer drop-shadow-[0_4px_25px_rgba(245,158,11,0.6)]"
                  style={{
                    fontSize: "clamp(3.8rem, 12vw, 5.8rem)",
                  }}
                >
                  {isEnglish ? "100" : "১০০"}
                </span>
                <span className="block text-amber-200 font-extrabold text-xs sm:text-sm uppercase tracking-[0.25em] mt-1 font-outfit">
                  {isEnglish ? "Centenary • 1927-2027" : "শতবর্ষ পূর্তি • ১৯২৭-২০২৭"}
                </span>
              </div>
            </div>
          </Card3DTilt>
        </motion.div>

        {/* Main Headline with Aurora Sheen */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-3xl sm:text-5xl lg:text-7xl font-black text-white leading-[1.15] max-w-5xl tracking-tight mt-5 font-outfit"
        >
          {t.hero.titleMain}
        </motion.h1>

        {/* Subtitle & Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="text-base sm:text-xl text-slate-200/90 max-w-3xl mt-5 leading-relaxed font-normal"
        >
          {t.hero.description}
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-10"
        >
          <Link
            href="/register"
            className="btn-primary !py-4 !px-8 text-base font-bold shadow-[0_8px_35px_rgba(245,158,11,0.5)]"
          >
            <span>🎟️</span>
            <span>{t.hero.registerBtn}</span>
          </Link>
          <Link
            href="/verify"
            className="btn-secondary !py-4 !px-8 text-base font-bold"
          >
            <span>🔍</span>
            <span>{t.hero.verifyBtn}</span>
          </Link>
          <Link
            href="/schedule"
            className="btn-outline-gold !py-4 !px-8 text-base font-bold"
          >
            <span>📅</span>
            <span>{t.hero.scheduleBtn}</span>
          </Link>
        </motion.div>

        {/* Multi-Billion Centenary Metric Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-16 max-w-5xl w-full"
        >
          {[
            { number: isEnglish ? "100" : "১০০", label: t.hero.statYears, icon: "🏛️", accent: "from-amber-500/20 to-yellow-500/10" },
            { number: isEnglish ? "50,000+" : "৫০,০০০+", label: t.hero.statAlumni, icon: "🎓", accent: "from-indigo-500/20 to-blue-500/10" },
            { number: isEnglish ? "100+" : "১০০+", label: t.hero.statTeachers, icon: "👨‍🏫", accent: "from-emerald-500/20 to-teal-500/10" },
            { number: isEnglish ? "10,000+" : "১০,০০০+", label: t.hero.statAttendees, icon: "✨", accent: "from-rose-500/20 to-pink-500/10" },
          ].map((stat, i) => (
            <Card3DTilt key={i} maxTilt={12} glare={true}>
              <div className={`glass-royal-card p-6 rounded-3xl text-center space-y-1.5 border border-white/15 bg-gradient-to-br ${stat.accent}`}>
                <span className="text-3xl block mb-1">{stat.icon}</span>
                <span className="text-3xl sm:text-4xl font-black text-amber-300 font-display block tracking-tight">
                  {stat.number}
                </span>
                <span className="text-xs sm:text-sm text-slate-200 font-bold block">
                  {stat.label}
                </span>
              </div>
            </Card3DTilt>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
