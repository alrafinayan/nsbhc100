"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { toBengaliNumerals } from "@/lib/utils";

export default function HistoryPage() {
  const [selectedDecade, setSelectedDecade] = useState<string>("ALL");

  const timelineEvents = [
    {
      year: 1926,
      decade: "1920s",
      title: "শুভ সূচনা ও বিদ্যালয়ের প্রতিষ্ঠা",
      desc: "চাঁপাইনবাবগঞ্জের মহকুমা সদরের সন্নিকটে নামোশংকরবাটি গ্রামে স্থানীয় সমাজহিতৈষী ও শিক্ষানুরাগীদের অক্লান্ত পরিশ্রমে প্রতিষ্ঠিত হয় বিদ্যালয়টি। প্রতিষ্ঠাতা প্রধান শিক্ষক মৌলভী আব্দুল কাদেরের নেতৃত্বে হাতে গোনা কয়েকজন শিক্ষার্থী নিয়ে শিক্ষার প্রদীপ প্রজ্জ্বলিত হয়।",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop&q=80",
    },
    {
      year: 1935,
      decade: "1930s",
      title: "প্রথম পাকা ভবন ও শিক্ষা বোর্ডের স্বীকৃতি",
      desc: "তৎকালীন কলকাতা বিশ্ববিদ্যালয়ের মেট্রিকুলেশন শিক্ষা বোর্ড কর্তৃক স্থায়ী স্বীকৃতি লাভ এবং বিদ্যালয়ের লাল ইটের ঐতিহাসিক দোতলা মূল প্রশাসনিক ভবন নির্মিত হয়।",
      image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=800&auto=format&fit=crop&q=80",
    },
    {
      year: 1952,
      decade: "1950s",
      title: "মহান ভাষা আন্দোলন ও সাংস্কৃতিক জাগরণ",
      desc: "১৯৫২ সালের ঐতিহাসিক ভাষা আন্দোলনে বিদ্যালয়ের শিক্ষক ও ছাত্রদের সক্রিয় অবস্থান ছিল প্রশংসনীয়। বিদ্যালয় প্রাঙ্গণে প্রথম শহীদ মিনার গড়ে তোলার মাধ্যমে বাংলা ভাষার মর্যাদা রক্ষার অঙ্গীকার ব্যক্ত করা হয়।",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80",
    },
    {
      year: 1971,
      decade: "1970s",
      title: "মহান মুক্তিযুদ্ধে অবিস্মরণীয় আত্মত্যাগ",
      desc: "১৯৭১ সালের রক্তঝরা মুক্তিযুদ্ধে বিদ্যালয়ের অসংখ্য নির্ভীক শিক্ষক ও দামাল শিক্ষার্থী অস্ত্র হাতে রণাঙ্গনে ঝাঁপিয়ে পড়েন। বিদ্যালয়টি ছিল মুক্তিকামী বীরদের সংগঠিত হওয়ার অন্যতম নিরাপদ আশ্রয়স্থল।",
      image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop&q=80",
    },
    {
      year: 1986,
      decade: "1980s",
      title: "সুবর্ণ জয়ন্তী (৫০ বছর পূর্তি) মহোৎসব",
      desc: "প্রতিষ্ঠার সুবর্ণ জয়ন্তী উপলক্ষে আয়োজিত হয় চাঁপাইনবাবগঞ্জ জেলার ইতিহাসে স্মরণীয় এক পুনর্মিলনী উৎসব। প্রকাশিত হয় ৫০ বছরের অমূল্য স্মৃতি সংকলন 'সুবর্ণ সৌরভ'।",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80",
    },
    {
      year: 2005,
      decade: "2000s",
      title: "বিজ্ঞানাগার ও আধুনিকীকরণ",
      desc: "ডিজিটাল বাংলাদেশ বিনির্মাণে অত্যাধুনিক কম্পিউটার ল্যাব, সমৃদ্ধ বিজ্ঞানাগার ও আধুনিক লাইব্রেরি সংযোজনের মাধ্যমে একবিংশ শতাব্দীর চ্যালেঞ্জ মোকাবেলায় বিদ্যালয়ের নবযাত্রা।",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
    },
    {
      year: 2026,
      decade: "2020s",
      title: "১০০ বছর পূর্তি — এক শতাব্দীর ঐতিহাসিক মিলনমেলা",
      desc: "এক শতাব্দীর অবিস্মরণীয় ইতিহাস, ঐতিহ্য, আত্মত্যাগ ও সাফল্যের মাহেন্দ্রক্ষণে দেশ-বিদেশের লক্ষাধিক প্রাক্তন শিক্ষার্থীর মহা উৎসব।",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80",
    },
  ];

  const filteredEvents =
    selectedDecade === "ALL"
      ? timelineEvents
      : timelineEvents.filter((e) => e.decade === selectedDecade);

  return (
    <div className="min-h-screen bg-[#07061e] text-white selection:bg-amber-500/30 selection:text-white font-bengali">
      <Navbar />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        {/* Header Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase mb-3">
            <span>📜</span>
            <span>ঐতিহাসিক আর্কাইভ ও ১০০ বছরের পথচলা</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            এক শতাব্দীর ইতিহাস (১৯২৬ – ২০২৬)
          </h1>
          <p className="text-white/70 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            ১৯২৬ সালে শুরু হওয়া এই ক্ষুদ্র শিক্ষায়তন আজ এক মহীরুহ। জেনে নিন আমাদের প্রিয় বিদ্যালয়ের শতবর্ষের রোমাঞ্চকর ইতিহাস, লড়াই ও অর্জনের গল্প।
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {["ALL", "1920s", "1930s", "1950s", "1970s", "1980s", "2000s", "2020s"].map((dec) => (
            <button
              key={dec}
              onClick={() => setSelectedDecade(dec)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedDecade === dec
                  ? "bg-amber-500 text-slate-950 font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                  : "bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
              }`}
            >
              {dec === "ALL" ? "সকল যুগ (All Decades)" : `${toBengaliNumerals(parseInt(dec))} এর দশক`}
            </button>
          ))}
        </div>

        {/* Interactive Timeline Tree */}
        <div className="relative border-l-2 border-amber-500/30 ml-4 sm:ml-32 space-y-12 pb-8">
          {filteredEvents.map((item, idx) => (
            <div key={idx} className="relative pl-6 sm:pl-10 group">
              {/* Year Marker Badge */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-gradient-to-tr from-amber-600 to-yellow-400 p-[2px] shadow-[0_0_15px_rgba(245,158,11,0.5)]">
                <div className="w-full h-full bg-[#07061e] rounded-full flex items-center justify-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                </div>
              </div>

              {/* Year Tag on Left (Desktop) */}
              <div className="hidden sm:block absolute -left-32 top-1 w-24 text-right">
                <span className="font-display font-black text-2xl text-amber-400 font-mono">
                  {toBengaliNumerals(item.year)}
                </span>
                <span className="block text-[11px] text-white/40 font-mono">
                  {item.year} AD
                </span>
              </div>

              {/* Event Content Card */}
              <div className="rounded-3xl bg-gradient-to-br from-[#0c0a33] to-[#07061e] border border-amber-500/20 group-hover:border-amber-500/50 p-6 sm:p-8 transition-all duration-300 shadow-xl">
                <div className="sm:hidden mb-2">
                  <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-400 font-bold text-xs font-mono">
                    {toBengaliNumerals(item.year)} খ্রিস্টাব্দ
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  {item.title}
                </h3>

                <p className="text-white/70 text-sm sm:text-base leading-relaxed mb-6">
                  {item.desc}
                </p>

                <div className="rounded-2xl overflow-hidden border border-white/10 h-56 sm:h-72">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Bottom Box */}
        <div className="mt-16 text-center p-10 rounded-3xl bg-gradient-to-r from-amber-500/10 via-[#0c0a33] to-amber-500/10 border border-amber-500/30">
          <h3 className="text-2xl font-bold text-white mb-3">
            আপনিও কি এই ১০০ বছরের ইতিহাসের অংশ?
          </h3>
          <p className="text-white/70 text-sm mb-6 max-w-xl mx-auto">
            আপনার প্রাক্তন স্মৃতি শেয়ার করুন অথবা শতবর্ষের অফিশিয়াল ই-পাস সংগ্রহ করুন।
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/register" className="btn-primary">
              নিবন্ধন করুন (Get E-Pass)
            </Link>
            <Link href="/memories" className="btn-secondary">
              স্মৃতিচারণ পড়ুন
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
