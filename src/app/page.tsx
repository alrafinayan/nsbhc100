"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/sections/Hero";
import Countdown from "@/components/Countdown";
import MemorySubmitModal from "@/components/MemorySubmitModal";
import Card3DTilt from "@/components/3d/Card3DTilt";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [memoryModalOpen, setMemoryModalOpen] = useState(false);
  const [activeDecade, setActiveDecade] = useState("1920s");
  const { t, isEnglish } = useLanguage();

  useEffect(() => {
    const hasSeenPreloader = sessionStorage.getItem("nsh100_preloader_seen");
    if (hasSeenPreloader) {
      setLoading(false);
    }
  }, []);

  const handlePreloaderComplete = () => {
    sessionStorage.setItem("nsh100_preloader_seen", "true");
    setLoading(false);
  };

  const decades = [
    {
      id: "1920s",
      year: isEnglish ? "1927" : "১৯২৭",
      title: isEnglish ? "Foundation & Inception" : "শুভ সূচনা ও ভিত্তিপ্রস্তর",
      desc: isEnglish
        ? "Established in 1927 on the banks of Mahananda river to illuminate Chapainawabganj with the torch of knowledge."
        : "১৯২৭ সালে চাঁপাইনবাবগঞ্জের প্রত্যন্ত অঞ্চলে জ্ঞানের প্রদীপ জ্বালাতে স্থানীয় শিক্ষানুরাগীদের মহতী উদ্যোগে নামোশংকরবাটি উচ্চ বিদ্যালয় আত্মপ্রকাশ করে।",
      image: "/images/campus.jpg",
      badge: "🏛️ 1927 Foundation",
    },
    {
      id: "1950s",
      year: isEnglish ? "1952" : "১৯৫২",
      title: isEnglish ? "Language Movement & Science" : "ভাষা আন্দোলন ও মুক্তবুদ্ধির চর্চা",
      desc: isEnglish
        ? "Active involvement of students and teachers in the historic Language Movement of 1952."
        : "বায়ান্নর ভাষা আন্দোলনে বিদ্যালয়ের শিক্ষক ও ছাত্রদের সক্রিয় অংশগ্রহণ এবং অঞ্চলে বিজ্ঞান শিক্ষার সূচনা ঘটে।",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80",
      badge: "🗣️ 1952 Language Era",
    },
    {
      id: "1970s",
      year: isEnglish ? "1971" : "১৯৭১",
      title: isEnglish ? "Liberation War of Bangladesh" : "মহান মুক্তিযুদ্ধে বীরত্বগাঁথা",
      desc: isEnglish
        ? "Heroic sacrifice and armed participation of alumni in the 1971 Liberation War for freedom."
        : "১৯৭১ সালে মাতৃভূমির স্বাধীনতা রক্ষায় এই বিদ্যালয়ের অগণিত দামাল তরুণ মুক্তিযুদ্ধে ঝাঁপিয়ে পড়েন।",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop&q=80",
      badge: "🇧🇩 1971 Liberation War",
    },
    {
      id: "1980s",
      year: isEnglish ? "1986" : "১৯৮৬",
      title: isEnglish ? "Golden Jubilee Celebration" : "সুবর্ণ জয়ন্তী মহোৎসব",
      desc: isEnglish
        ? "50th Anniversary Golden Jubilee and publication of the first historic souvenir."
        : "বিদ্যালয় প্রতিষ্ঠার ৫০ বছর পূর্তিতে জমকালো সুবর্ণ জয়ন্তী ও প্রথম ঐতিহাসিক স্মারক সংকলন প্রকাশিত হয়।",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80",
      badge: "✨ 1986 Golden Jubilee",
    },
    {
      id: "2020s",
      year: isEnglish ? "2027" : "২০২৭",
      title: isEnglish ? "Centenary 100 Years Grand Festival" : "১০০ বছর পূর্তি — মহাকাব্যের মিলনমেলা",
      desc: isEnglish
        ? "Celebrating 100 illustrious years (1927–2027) uniting alumni across the world in an epic jubilee."
        : "এক শতাব্দীর অহংকার বুকে নিয়ে দেশ-বিদেশের হাজার হাজার প্রাক্তন শিক্ষার্থীর মহা মিলনমেলা।",
      image: "/images/campus.jpg",
      badge: "🎉 2027 Centenary",
    },
  ];

  const currentDecadeData = decades.find((d) => d.id === activeDecade) || decades[0];

  const teachers = [
    {
      name: isEnglish ? "Late Moulvi Abdul Quader" : "মরহুম মৌলভী আব্দুল কাদের",
      role: isEnglish ? "Founder Headmaster (1927-1941)" : "প্রতিষ্ঠাতা প্রধান শিক্ষক (১৯২৭-১৯৪১)",
      quote: isEnglish
        ? "Visionary founder who laid the sacred cornerstone of modern education."
        : "বিদ্যালয়ের স্বপ্নদ্রষ্টা ও প্রথম প্রধান শিক্ষক। তাঁর দূরদর্শী নেতৃত্বে বিদ্যালয় জ্ঞানের এক অনন্য পাদপীঠ হয়ে ওঠে।",
    },
    {
      name: isEnglish ? "Late Rafiqul Islam B.Sc" : "মরহুম রফিকুল ইসলাম বিএসসি",
      role: isEnglish ? "Former Headmaster (1962-1985)" : "প্রাক্তন প্রধান শিক্ষক (১৯৬২-১৯৮৫)",
      quote: isEnglish
        ? "Legendary educator and mathematician whose discipline inspired thousands of graduates."
        : "কিংবদন্তি শিক্ষক ও গণিতবিদ। তাঁর শৃঙ্খলাবোধ ও আদর্শ আজও শিক্ষার্থীদের পথ দেখায়।",
    },
    {
      name: isEnglish ? "Md. Anwarul Haque" : "জনাব মো: আনোয়ারুল হক",
      role: isEnglish ? "Current Headmaster" : "বর্তমান প্রধান শিক্ষক",
      quote: isEnglish
        ? "Heartiest greetings to every beloved student and teacher on our centenary milestone."
        : "শতবর্ষের এই ঐতিহাসিক ক্ষণে প্রিয় বিদ্যাপীঠের প্রতিটি প্রাক্তন ও বর্তমান সদস্যকে জানাই আন্তরিক অভিনন্দন।",
    },
  ];

  const scheduleHighlights = [
    { time: isEnglish ? "08:30 AM" : "সকাল ০৮:৩০", title: isEnglish ? "Grand Centenary Rally & Procession" : "শতবর্ষ বর্ণাঢ্য আনন্দ শোভাযাত্রা ও র‍্যালি", place: isEnglish ? "Main Gate" : "বিদ্যালয় মূল গেট", icon: "🚩" },
    { time: isEnglish ? "10:00 AM" : "সকাল ১০:০০", title: isEnglish ? "National Flag Hoisting & Pigeon Release" : "জাতীয় পতাকা উত্তোলন, বেলুন ও পায়রা উড্ডয়ন", place: isEnglish ? "Central Stage" : "কেন্দ্রীয় মঞ্চ", icon: "🕊️" },
    { time: isEnglish ? "11:00 AM" : "সকাল ১১:০০", title: isEnglish ? "Centenary Souvenir 'Shatabdi' Launch" : "শতবর্ষ স্মারক গ্রন্থ 'শতাব্দী'র মোড়ক উন্মোচন", place: isEnglish ? "Central Stage" : "কেন্দ্রীয় মঞ্চ", icon: "📖" },
    { time: isEnglish ? "11:45 AM" : "সকাল ১১:৪৫", title: isEnglish ? "Honoring Senior & Former Teachers" : "শ্রদ্ধেয় প্রবীণ শিক্ষকদের শতবর্ষ সম্মাননা স্মারক", place: isEnglish ? "Central Stage" : "কেন্দ্রীয় মঞ্চ", icon: "🎖️" },
    { time: isEnglish ? "01:15 PM" : "দুপুর ০১:১৫", title: isEnglish ? "Traditional Grand Feast & Batch Meet" : "ঐতিহ্যবাহী মধ্যাহ্ন প্রীতিভোজ ও ব্যাচ পুনর্মিলনী", place: isEnglish ? "School Ground" : "বিদ্যালয় মাঠ", icon: "🍛" },
    { time: isEnglish ? "03:15 PM" : "বিকাল ০৩:১৫", title: isEnglish ? "Nostalgia Session: 'Remembering Golden Days'" : "আবেগঘন স্মৃতিচারণ সভা: 'ফিরে দেখা সোনালী দিন'", place: isEnglish ? "Central Stage" : "কেন্দ্রীয় মঞ্চ", icon: "🎤" },
    { time: isEnglish ? "05:30 PM" : "সন্ধ্যা ০৫:৩০", title: isEnglish ? "Grand Cultural Evening & Star Concert" : "গ্র্যান্ড সাংস্কৃতিক সন্ধ্যা ও তারকা কনসার্ট", place: isEnglish ? "Central Stage" : "কেন্দ্রীয় মঞ্চ", icon: "🎸" },
    { time: isEnglish ? "09:00 PM" : "রাত ০৯:০০", title: isEnglish ? "Mega Fireworks Display & Closing" : "জমকালো শতবর্ষ আতশবাজি ও সমাপনী", place: isEnglish ? "Main Field" : "মূল মাঠ", icon: "🎆" },
  ];

  const featuredMemories = [
    {
      name: isEnglish ? "Dr. Md. Shafiul Alam" : "ডা: মো: শফিউল আলম",
      batch: isEnglish ? "Batch 1982" : "১৯৮২ ব্যাচ",
      title: isEnglish ? "The Banyan Tree & Tiffin Bell" : "বিদ্যালয়ের বিশাল বটগাছ আর টিফিনের ঘন্টি",
      text: isEnglish
        ? "Sitting under the old banyan tree during tiffin break remains the sweetest memory of my life. Greetings on 100 years!"
        : "আমাদের স্কুলের সেই বটগাছের ছায়ায় বসে বন্ধুদের সাথে আড্ডা আর টিফিনের ঘণ্টার শব্দ আজও কানে বাজে। শতবর্ষে সবাইকে মোবারকবাদ!",
      avatar: "👨‍⚕️",
    },
    {
      name: isEnglish ? "Engr. Farhana Akter" : "প্রকৌশলী ফারহানা আক্তার",
      batch: isEnglish ? "Batch 2004" : "২০০৪ ব্যাচ",
      title: isEnglish ? "District Science Fair Victory" : "বিজ্ঞান মেলা আর শিক্ষকদের অনুপ্রেরণা",
      text: isEnglish
        ? "Winning first place at the District Science Fair with guidance from our teachers shaped my career in engineering."
        : "জেলা বিজ্ঞান মেলায় আমাদের স্কুলের প্রজেক্ট ১ম স্থান অর্জন করেছিল। স্যারদের সেই ভালোবাসা আজও মনে পড়ে।",
      avatar: "👩‍🔬",
    },
    {
      name: isEnglish ? "Barrister Tareq Zaman" : "ব্যারিস্টার তারেক জামান",
      batch: isEnglish ? "Batch 1995" : "১৯৯৫ ব্যাচ",
      title: isEnglish ? "School Assembly & Debate Club" : "রবিবারের অ্যাসেম্বলি ও বিতর্ক ক্লাব",
      text: isEnglish
        ? "National Anthem during Sunday assembly and debate club sessions taught me courage and leadership."
        : "প্রতি রবিবারের পিটি ও জাতীয় সঙ্গীত গাওয়ার সেই দিনগুলো জীবনের শ্রেষ্ঠ অধ্যায়। প্রিয় স্কুলকে লাল গোলাপ শুভেচ্ছা।",
      avatar: "👨‍⚖️",
    },
  ];

  if (loading) {
    return <Preloader onComplete={handlePreloaderComplete} />;
  }

  return (
    <div className="min-h-screen text-slate-100 selection:bg-amber-500/30 selection:text-white">
      {/* Navigation */}
      <Navbar />

      {/* Main 3D Hero Section */}
      <Hero />

      {/* Live Countdown Section with Multi-Color Atmosphere */}
      <section className="relative py-16 bg-gradient-to-b from-transparent via-[#0c1035]/80 to-transparent border-y border-amber-500/25 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <Countdown targetDate="2027-12-31T09:00:00" />
        </div>
      </section>

      {/* About & Centenary Significance */}
      <section className="py-24 relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-[130px] pointer-events-none" />
        <div className="absolute top-1/2 right-0 w-96 h-96 bg-indigo-500/15 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left 3D Card Showcase */}
            <div className="lg:col-span-5 relative">
              <Card3DTilt maxTilt={15} glare={true}>
                <div className="relative rounded-3xl overflow-hidden border-2 border-amber-400/50 shadow-[0_0_70px_rgba(245,158,11,0.3)]">
                  <img
                    src="/images/campus.jpg"
                    alt="নামোশংকরবাটি উচ্চ বিদ্যালয় প্রাঙ্গণ"
                    className="w-full h-[420px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080c28] via-[#080c28]/30 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-[#0e133e]/90 backdrop-blur-2xl border border-amber-400/40 shadow-2xl">
                    <span className="text-amber-300 font-extrabold text-xs uppercase tracking-wider block font-outfit">
                      {isEnglish ? "Est. 1927 • Chapainawabganj" : "প্রতিষ্ঠা: ১৯২৭ • চাঁপাইনবাবগঞ্জ"}
                    </span>
                    <p className="text-xs text-slate-100 mt-1.5 font-medium leading-relaxed">
                      {isEnglish
                        ? "100 Years of Enlightenment, Progress & Nation Building"
                        : "এক শতাব্দী ধরে আলোর পথপ্রদর্শক প্রিয় বিদ্যাপীঠ"}
                    </p>
                  </div>
                </div>
              </Card3DTilt>
            </div>

            {/* Right Story & Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500/20 to-indigo-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <span>🏛️</span>
                <span>{t.about.badge}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight tracking-tight font-outfit">
                {t.about.title}
              </h2>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                {t.about.p1}
              </p>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed">
                {t.about.p2}
              </p>

              <div className="pt-4">
                <Link
                  href="/history"
                  className="btn-outline-gold !py-3.5 !px-8 text-sm font-bold flex items-center gap-2 w-fit shadow-lg"
                >
                  <span>{t.about.readMore}</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 100-Year Historical Journey */}
      <section className="py-24 bg-[#090e30]/80 border-y border-amber-500/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <span>⏳</span>
              <span>{t.timeline.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black text-white tracking-tight font-outfit">
              {t.timeline.title}
            </h2>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
              {t.timeline.subtitle}
            </p>
          </div>

          {/* Decade Selector Tabs */}
          <div className="flex justify-center gap-2.5 sm:gap-3.5 flex-wrap mb-12">
            {decades.map((d) => (
              <button
                key={d.id}
                onClick={() => setActiveDecade(d.id)}
                className={`px-6 sm:px-8 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                  activeDecade === d.id
                    ? "bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 shadow-[0_0_35px_rgba(245,158,11,0.6)] scale-108 font-black"
                    : "bg-white/[0.06] hover:bg-white/15 text-slate-200 hover:text-white border border-white/15"
                }`}
              >
                {d.year} {isEnglish ? "" : "সাল"}
              </button>
            ))}
          </div>

          {/* Active Decade 3D Card Display */}
          <Card3DTilt maxTilt={10} glare={true} className="max-w-4xl mx-auto">
            <div className="glass-card-gold p-6 sm:p-10 rounded-3xl flex flex-col md:flex-row items-center gap-8 border-2 border-amber-400/40">
              <div className="w-full md:w-1/2 rounded-2xl overflow-hidden shadow-2xl border border-white/20">
                <img
                  src={currentDecadeData.image}
                  alt={currentDecadeData.title}
                  className="w-full h-68 object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-4 text-left">
                <div className="inline-block px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold border border-amber-400/30">
                  {currentDecadeData.badge}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-outfit">
                  {currentDecadeData.title}
                </h3>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  {currentDecadeData.desc}
                </p>
                <div className="pt-2">
                  <Link
                    href="/history"
                    className="text-xs sm:text-sm text-amber-300 font-bold hover:underline inline-flex items-center gap-1.5"
                  >
                    <span>{t.timeline.viewFull}</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </Card3DTilt>
        </div>
      </section>

      {/* Teachers Tribute Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <span>👨‍🏫</span>
              <span>{t.teachers.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-outfit">
              {t.teachers.title}
            </h2>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
              {t.teachers.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teachers.map((tch, idx) => (
              <Card3DTilt key={idx} maxTilt={12} glare={true}>
                <div className="glass-royal-card p-8 rounded-3xl flex flex-col justify-between h-full space-y-4 border border-amber-400/30">
                  <div className="space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400/25 to-indigo-500/25 border border-amber-400/40 flex items-center justify-center text-2xl shadow-inner">
                      👨‍🏫
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white font-outfit">{tch.name}</h4>
                      <p className="text-xs text-amber-300 font-semibold mt-1">{tch.role}</p>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                      "{tch.quote}"
                    </p>
                  </div>
                </div>
              </Card3DTilt>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/teachers" className="btn-secondary text-sm !py-3.5 !px-8 font-bold">
              {t.teachers.viewAll} →
            </Link>
          </div>
        </div>
      </section>

      {/* Schedule Highlights */}
      <section className="py-24 bg-[#090e30]/80 border-y border-amber-500/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <span>📅</span>
              <span>{t.schedule.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-outfit">
              {t.schedule.title}
            </h2>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
              {t.schedule.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {scheduleHighlights.map((sch, i) => (
              <Card3DTilt key={i} maxTilt={10} glare={false}>
                <div className="glass-royal-card p-6 rounded-2xl transition-all space-y-3 h-full flex flex-col justify-between border border-white/15 hover:border-amber-400/60">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="font-mono font-bold text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-400/30">{sch.time}</span>
                      <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/10 text-slate-200">
                        {sch.place}
                      </span>
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-white mt-2 flex items-start gap-1.5">
                      <span>{sch.icon}</span>
                      <span>{sch.title}</span>
                    </h4>
                  </div>
                </div>
              </Card3DTilt>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/schedule" className="btn-outline-gold text-sm !py-3.5 !px-8 font-bold">
              {t.schedule.viewAll} →
            </Link>
          </div>
        </div>
      </section>

      {/* Memories Wall Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <span>💬</span>
              <span>{t.memories.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-outfit">
              {t.memories.title}
            </h2>
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto">
              {t.memories.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredMemories.map((mem, i) => (
              <Card3DTilt key={i} maxTilt={12} glare={true}>
                <div className="glass-royal-card p-8 rounded-3xl flex flex-col justify-between h-full space-y-4 border border-white/15">
                  <div className="space-y-3">
                    <span className="text-xs px-3.5 py-1 rounded-full bg-amber-500/25 text-amber-200 font-bold border border-amber-400/40">
                      {mem.batch}
                    </span>
                    <h4 className="text-lg font-bold text-white mt-1.5 font-outfit">{mem.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                      "{mem.text}"
                    </p>
                  </div>
                  <div className="pt-4 border-t border-white/10 flex items-center gap-2">
                    <span className="text-xl">{mem.avatar}</span>
                    <span className="text-xs sm:text-sm font-bold text-amber-300 block">{mem.name}</span>
                  </div>
                </div>
              </Card3DTilt>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-12">
            <button
              onClick={() => setMemoryModalOpen(true)}
              className="btn-primary text-sm !py-3.5 !px-8 cursor-pointer"
            >
              ✍️ {t.memories.submitBtn}
            </button>
            <Link href="/memories" className="btn-secondary text-sm !py-3.5 !px-8 font-bold">
              {t.memories.viewAll} →
            </Link>
          </div>
        </div>
      </section>

      {/* High-Impact Multi-Billion Registration CTA Banner */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4">
          <Card3DTilt maxTilt={8} glare={true}>
            <div className="p-10 sm:p-16 rounded-3xl bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-slate-950 text-center shadow-[0_0_100px_rgba(245,158,11,0.65)] border-2 border-white/80 space-y-6">
              <h2 className="text-3xl sm:text-5xl font-black leading-tight tracking-tight font-outfit">
                {t.cta.title}
              </h2>
              <p className="text-slate-950/90 text-base sm:text-xl font-bold max-w-2xl mx-auto leading-relaxed">
                {t.cta.description}
              </p>
              <div className="pt-3 flex flex-wrap justify-center gap-4">
                <Link
                  href="/register"
                  className="px-9 py-4 rounded-2xl bg-[#080c28] text-white font-black text-base hover:bg-[#11184a] transition-all shadow-2xl hover:scale-105"
                >
                  🎟️ {t.cta.btn}
                </Link>
                <Link
                  href="/verify"
                  className="px-8 py-4 rounded-2xl bg-black/20 hover:bg-black/30 text-slate-950 font-black text-base transition-all border border-black/30"
                >
                  🔍 {t.nav.verify}
                </Link>
              </div>
              <p className="text-xs sm:text-sm font-black text-slate-900/80 pt-2 font-mono">
                {t.cta.helpline}
              </p>
            </div>
          </Card3DTilt>
        </div>
      </section>

      {/* Memory Submit Modal */}
      <MemorySubmitModal
        isOpen={memoryModalOpen}
        onClose={() => setMemoryModalOpen(false)}
        onSuccess={() => {
          setMemoryModalOpen(false);
        }}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
