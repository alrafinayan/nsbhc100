"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function SchedulePage() {
  const scheduleEvents = [
    {
      time: "সকাল ০৭:৩০ - ০৮:৩০",
      title: "নিবন্ধন ডেস্ক ও শতবর্ষ কিট/উপহার সামগ্রী বিতরণ",
      location: "বিদ্যালয় মূল গেট ও বুথ ১-৫",
      category: "প্রস্তুতি",
      desc: "নিবন্ধিত অতিথিবৃন্দের ই-পাস ও QR কোড স্ক্যান করে ব্যাজ, স্মরণিকা, শতবর্ষ টি-শার্ট ও ফুড কুপন প্রদান।",
    },
    {
      time: "সকাল ০৮:৩০ - ০৯:৪৫",
      title: "শতবর্ষের বর্ণাঢ্য আনন্দ শোভাযাত্রা (Grand Rally)",
      location: "বিদ্যালয় মূল গেট হতে শহর প্রদক্ষিণ",
      category: "র‍্যালি",
      desc: "বিদ্যালয়ের প্রাক্তন ও বর্তমান শিক্ষক, শিক্ষার্থী, ব্যান্ডপার্টি ও অতিথিবৃন্দের অংশগ্রহণে শহরের প্রধান সড়কে উৎসবমুখর র‍্যালি।",
    },
    {
      time: "সকাল ১০:০০ - ১০:৪৫",
      title: "জাতীয় পতাকা উত্তোলন, শান্তির প্রতীক পায়রা ও বেলুন উড্ডয়ন",
      location: "কেন্দ্রীয় মঞ্চ ও মুক্তাঙ্গন",
      category: "আনুষ্ঠানিক",
      desc: "জাতীয় সঙ্গীত পরিবেশনের মধ্য দিয়ে অনুষ্ঠানের শুভ উদ্বোধন ঘোষণা ও উদ্বোধনী ভাষণ।",
    },
    {
      time: "সকাল ১০:৪৫ - ১১:৪৫",
      title: "শতবর্ষ স্মারক গ্রন্থ 'শতাব্দী'র মোড়ক উন্মোচন ও আলোচনা",
      location: "কেন্দ্রীয় মঞ্চ",
      category: "প্রকাশনা",
      desc: "১০০ বছরের ইতিহাস ও শত শত প্রাক্তন শিক্ষার্থীর স্মৃতিকথা সমৃদ্ধ স্মারক গ্রন্থের আনুষ্ঠানিক উন্মোচন।",
    },
    {
      time: "সকাল ১১:৪৫ - ০১:০০",
      title: "প্রবীণ শিক্ষাগুরু ও বিশিষ্ট গুণীজন সম্মাননা প্রদান",
      location: "কেন্দ্রীয় মঞ্চ",
      category: "শ্রদ্ধাঞ্জলি",
      desc: "বিদ্যালয়ের প্রাক্তন ও বর্তমান আদর্শ শিক্ষক এবং সমাজে প্রতিষ্ঠিত কৃতি প্রাক্তন শিক্ষার্থীদের বিশেষ সম্মাননা স্মারক প্রদান।",
    },
    {
      time: "দুপুর ০১:১৫ - ০৩:০০",
      title: "ঐতিহ্যবাহী মধ্যাহ্ন প্রীতিভোজ ও ব্যাচভিত্তিক পুনর্মিলনী",
      location: "বিদ্যালয় খেলার মাঠ ও প্যান্ডেল",
      category: "মধ্যাহ্নভোজ",
      desc: "ব্যাচভিত্তিক নির্ধারিত বুথে সুস্বাদু প্রীতিভোজ, ফেলে আসা দিনের স্মৃতি রোমন্থন ও বন্ধুদের সাথে ফটোসেশন।",
    },
    {
      time: "বিকাল ০৩:১৫ - ০৫:০০",
      title: "আবেগঘন উন্মুক্ত স্মৃতিচারণ সভা: 'ফিরে দেখা সোনালী দিন'",
      location: "কেন্দ্রীয় মঞ্চ",
      category: "স্মৃতিচারণ",
      desc: "বিভিন্ন ব্যাচ ও দশকের প্রাক্তন শিক্ষার্থীদের বিদ্যালয়ের ফেলে আসা দিনগুলোর আবেগাপ্লুত গল্প ও স্মৃতিচারণ।",
    },
    {
      time: "সন্ধ্যা ০৫:৩০ - রাত ০৯:০০",
      title: "মহতী সাংস্কৃতিক সন্ধ্যা ও তারকা শিল্পীদের কনসার্ট",
      location: "কেন্দ্রীয় মঞ্চ",
      category: "সাংস্কৃতিক",
      desc: "বিদ্যালয়ের কৃতী শিক্ষার্থী এবং দেশবরেণ্য খ্যাতনামা শিল্পীদের পরিবেশনায় গান, নাটক, নৃত্য ও কনসার্ট।",
    },
    {
      time: "রাত ০৯:০০ - ০৯:৩০",
      title: "গ্র্যান্ড আতশবাজি, লেজার শো ও সমাপনী ধন্যবাদ জ্ঞাপন",
      location: "মূল খেলার মাঠ",
      category: "সমাপনী",
      desc: "শতবর্ষের আলোয় আলোকিত মহাকাব্যিক আতশবাজি প্রদর্শনী ও উৎসবের সফল সমাপ্তি ঘোষণা।",
    },
  ];

  return (
    <div className="min-h-screen bg-[#07061e] text-white selection:bg-amber-500/30 selection:text-white font-bengali">
      <Navbar />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase mb-3">
            <span>📅</span>
            <span>অনুষ্ঠান বিবরণী • ৩১ ডিসেম্বর ২০২৬</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            শতবর্ষ মহোৎসবের পূর্ণাঙ্গ অনুষ্ঠানসূচী
          </h1>
          <p className="text-white/70 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            দিনব্যাপী বর্ণাঢ্য আনন্দ শোভাযাত্রা, স্মৃতিচারণ সভা, প্রীতিভোজ ও মনোজ্ঞ সাংস্কৃতিক অনুষ্ঠানের সময়সূচী ও স্থান।
          </p>
        </div>

        {/* Schedule List */}
        <div className="space-y-4 mb-16">
          {scheduleEvents.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-gradient-to-r from-[#0c0a33] via-[#090826] to-[#0c0a33] border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4 flex-1">
                <div className="flex-shrink-0 px-3.5 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-400 font-bold text-xs font-mono">
                  {item.time}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] text-white/80 font-semibold">
                      {item.category}
                    </span>
                    <span className="text-xs text-amber-400 font-medium">📍 {item.location}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-white/70 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guidelines for Guests */}
        <div className="p-8 rounded-3xl bg-amber-500/5 border border-amber-500/20 space-y-4">
          <h3 className="text-lg font-bold text-amber-400 flex items-center gap-2">
            <span>ℹ️</span>
            <span>আমন্ত্রিত অতিথিদের জন্য সাধারণ নির্দেশিকা</span>
          </h3>
          <ul className="space-y-2 text-xs text-white/80 leading-relaxed list-disc list-inside">
            <li>অনুষ্ঠানে প্রবেশের সময় অনুগ্রহ করে আপনার ডিজিটাল ই-পাস বা প্রিন্ট কপি সঙ্গে রাখুন।</li>
            <li>গেট-১ ও গেট-২ এ নির্ধারিত বুথ থেকে আপনার শতবর্ষ আইডি কার্ড ও উপহার ব্যাগ সংগ্রহ করুন।</li>
            <li>বিদ্যালয় প্রাঙ্গণে শৃঙ্খলা ও পরিচ্ছন্নতা বজায় রাখতে সহায়তা করুন।</li>
            <li>যেকোনো জরুরি প্রয়োজনে হেল্পডেস্ক বা স্বেচ্ছাসেবক দলের সাথে যোগাযোগ করুন।</li>
          </ul>
          <div className="pt-2 flex gap-4">
            <Link href="/register" className="btn-primary text-xs !py-2 !px-4">
              ই-পাস সংগ্রহ করুন
            </Link>
            <Link href="/verify" className="btn-secondary text-xs !py-2 !px-4">
              পাস যাচাই করুন
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
