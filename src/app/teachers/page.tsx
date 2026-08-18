"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TeachersPage() {
  const [filter, setFilter] = useState<"ALL" | "HEADMASTER" | "FORMER" | "CURRENT">("ALL");

  const teachers = [
    {
      name: "মরহুম মৌলভী আব্দুল কাদের",
      designation: "প্রতিষ্ঠাতা প্রধান শিক্ষক (১৯২৬-১৯৪১)",
      service: "১৫ বছর",
      category: "HEADMASTER",
      bio: "বিদ্যালয়ের স্বপ্নদ্রষ্টা ও প্রথম প্রধান শিক্ষক। তাঁর দূরদর্শী নেতৃত্বে কঠিন সময়েও বিদ্যালয় জ্ঞানের এক অনন্য পাদপীঠ হয়ে ওঠে। চাঁপাইনবাবগঞ্জে শিক্ষার আলো বিস্তারে তাঁর অবদান চিরস্মরণীয়।",
      tribute: "তাঁর সততা, নিষ্ঠা ও শিক্ষার প্রতি অগাধ অনুরাগ আমাদের চিরন্তন প্রেরণার উৎস।",
      image: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&auto=format&fit=crop&q=80",
    },
    {
      name: "মরহুম রফিকুল ইসলাম বিএসসি",
      designation: "প্রাক্তন প্রধান শিক্ষক (১৯৬২-১৯৮৫)",
      service: "২৩ বছর",
      category: "HEADMASTER",
      bio: "একজন কিংবদন্তি গণিতবিদ ও আদর্শ শিক্ষক। তিনি শিক্ষার্থীদের মধ্যে শৃঙ্খলার ও নীতিশিক্ষার উজ্জ্বল দৃষ্টান্ত স্থাপন করেন। তাঁর বলিষ্ঠ নেতৃত্বে বিদ্যালয় শতভাগ পাশের গৌরব অর্জন করে।",
      tribute: "তাঁর স্নেহধন্য ছাত্ররা আজ দেশ-বিদেশের শীর্ষ পদে স্বমহিমায় অধিষ্ঠিত।",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    },
    {
      name: "জনাব মো: গোলাম মোস্তফা",
      designation: "প্রাক্তন সিনিয়র শিক্ষক (ইংরেজি)",
      service: "৩২ বছর",
      category: "FORMER",
      bio: "ইংরেজি ভাষার পাঠদানে তাঁর ছন্দময় ও সাবলীল উপস্থাপনা ছিল শিক্ষার্থীদের কাছে অত্যন্ত প্রিয়। ক্লাসে তিনি প্রতিটি ছাত্রকে পরম স্নেহে দিকনির্দেশনা দিতেন।",
      tribute: "ভাষার গভীরতা ও ভালোবাসার এক অবিস্মরণীয় পথপ্রদর্শক।",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
    },
    {
      name: "বেগম শামসুন্নাহার",
      designation: "প্রাক্তন সিনিয়র শিক্ষিকা (বিজ্ঞান)",
      service: "২৮ বছর",
      category: "FORMER",
      bio: "বিজ্ঞানমনস্ক জাতি গঠনে তাঁর অবদান অনস্বীকার্য। বহু ছাত্রী তাঁর অনুপ্রেরণায় বিজ্ঞান বিভাগে উচ্চশিক্ষা গ্রহণ করেছে এবং দেশমাতৃকার সেবায় নিয়োজিত হয়েছে।",
      tribute: "স্নেহময়ী মা ও আদর্শ শিক্ষাগুরু হিসেবে তিনি চিরভাস্বর।",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
    },
    {
      name: "জনাব মো: আব্দুল হান্নান",
      designation: "প্রাক্তন সহকারী প্রধান শিক্ষক (সামাজিক বিজ্ঞান)",
      service: "২৫ বছর",
      category: "FORMER",
      bio: "ইতিহাস ও ভূগোলের জীবন্ত বিশ্বকোষ। তিনি শিক্ষার্থীদের দেশপ্রেম ও মানবিক মূল্যবোধের শিক্ষায় দীক্ষিত করেছিলেন।",
      tribute: "নীতি ও আদর্শের এক অনুপম বাতিঘর।",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
    },
    {
      name: "জনাব আনোয়ারুল হক",
      designation: "বর্তমান প্রধান শিক্ষক",
      service: "১৮ বছর",
      category: "CURRENT",
      bio: "আধুনিক ডিজিটাল শিক্ষা ব্যবস্থার রূপকার এবং শতবর্ষ উদযাপন কমিটির অন্যতম প্রধান সমন্বয়ক। বিদ্যালয়ের সামগ্রিক পরিবেশ উন্নয়ন ও শিক্ষার মানোন্নয়নে তিনি নিরলস কাজ করে যাচ্ছেন।",
      tribute: "শতবর্ষের এই ঐতিহাসিক ক্ষণে বিদ্যালয়কে এগিয়ে নেওয়ার সুযোগ্য কান্ডারী।",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80",
    },
    {
      name: "জনাব কামরুল হাসান",
      designation: "সহকারী শিক্ষক (গণিত ও তথ্যপ্রযুক্তি)",
      service: "১২ বছর",
      category: "CURRENT",
      bio: "তরুণ প্রজন্মের মধ্যে প্রোগ্রামিং, বিজ্ঞান ও প্রযুক্তিভিত্তিক উদ্ভাবনী মানসিকতা তৈরিতে সার্বক্ষণিক দিকনির্দেশনা প্রদান করেন।",
      tribute: "প্রযুক্তিমনস্ক ভবিষ্যতের দিশারী।",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80",
    },
    {
      name: "বেগম দিলরুবা জাহান",
      designation: "সহকারী শিক্ষিকা (বাংলা ভাষা ও সাহিত্য)",
      service: "১৪ বছর",
      category: "CURRENT",
      bio: "বাংলা সাহিত্য চর্চা, বিতর্ক ও সাংস্কৃতিক কর্মকাণ্ডে শিক্ষার্থীদের অনুপ্রেরণার উৎস। বহু বছর ধরে বিদ্যালয়ের বার্ষিক সাংস্কৃতিক প্রতিযোগিতার আহ্বায়ক।",
      tribute: "সাংস্কৃতিক ঐতিহ্যের প্রাণস্পন্দন।",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80",
    },
  ];

  const filteredTeachers =
    filter === "ALL" ? teachers : teachers.filter((t) => t.category === filter);

  return (
    <div className="min-h-screen bg-[#07061e] text-white selection:bg-amber-500/30 selection:text-white font-bengali">
      <Navbar />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase mb-3">
            <span>🌸</span>
            <span>শ্রদ্ধাঞ্জলি ও সম্মাননা</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            স্মরণীয় ও শ্রদ্ধেয় শিক্ষকবৃন্দ
          </h1>
          <p className="text-white/70 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            এক শতাব্দীর প্রতিটি অধ্যায়ে যে মহান শিক্ষাগুরুরা নিজের জীবন উৎসর্গ করে শিক্ষার্থীদের মেধা ও মনুষ্যত্ব গঠনে ভূমিকা রেখেছেন, তাঁদের প্রতি বিনম্র শ্রদ্ধা।
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: "ALL", label: "সকল শিক্ষকবৃন্দ" },
            { id: "HEADMASTER", label: "প্রধান শিক্ষকবৃন্দ" },
            { id: "FORMER", label: "প্রাক্তন শিক্ষকবৃন্দ" },
            { id: "CURRENT", label: "বর্তমান শিক্ষকমণ্ডলী" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                filter === tab.id
                  ? "bg-amber-500 text-slate-950 font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                  : "bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Teachers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTeachers.map((t, idx) => (
            <div
              key={idx}
              className="rounded-3xl bg-gradient-to-b from-[#0e0c38] to-[#07061e] border border-amber-500/20 hover:border-amber-500/50 p-6 sm:p-8 transition-all duration-300 shadow-xl hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div>
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-amber-400/80 mx-auto mb-5 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                </div>

                <div className="text-center mb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1">{t.name}</h3>
                  <p className="text-xs text-amber-400 font-semibold mb-1">{t.designation}</p>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/10 text-[10px] text-white/70 font-mono">
                    কর্মকাল: {t.service}
                  </span>
                </div>

                <p className="text-xs text-white/70 leading-relaxed mb-4">{t.bio}</p>

                <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/15">
                  <span className="text-[11px] text-amber-400 font-semibold block mb-1">
                    শ্রদ্ধার্ঘ্য উক্তি:
                  </span>
                  <p className="text-xs text-white/80 italic">"{t.tribute}"</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 text-center">
                <span className="text-[11px] text-white/40 font-bengali">
                  • শতবর্ষের অবিনাশী স্মৃতি •
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
