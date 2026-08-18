"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AlumniItem } from "@/lib/data-store";
import { toBengaliNumerals, genderLabel } from "@/lib/utils";
import toast from "react-hot-toast";

export default function AlumniPage() {
  const [alumniList, setAlumniList] = useState<AlumniItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedYear, setSelectedYear] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    gender: "MALE",
    currentAddress: "",
    passingYear: "2008",
    profession: "",
    organization: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchAlumni = async () => {
    try {
      let url = `/api/alumni?`;
      if (selectedYear !== "ALL") url += `year=${selectedYear}&`;
      if (searchQuery.trim()) url += `query=${encodeURIComponent(searchQuery.trim())}&`;

      const res = await fetch(url);
      const data = await res.json();
      if (res.ok && data.alumni) {
        setAlumniList(data.alumni);
      }
    } catch {
      toast.error("তথ্য লোড করতে ব্যর্থ হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlumni();
  }, [selectedYear, searchQuery]);

  const handleAlumniSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.mobileNumber || !formData.currentAddress || !formData.passingYear) {
      toast.error("সবগুলো আবশ্যকীয় তথ্য প্রদান করুন।");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/alumni", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "প্রাক্তন ডিরেক্টরিতে অন্তর্ভুক্ত হয়েছে!");
        setModalOpen(false);
        setFormData({
          fullName: "",
          mobileNumber: "",
          email: "",
          gender: "MALE",
          currentAddress: "",
          passingYear: "2008",
          profession: "",
          organization: "",
        });
        fetchAlumni();
      } else {
        toast.error(data.error || "সংরক্ষণ করতে ব্যর্থ হয়েছে।");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি।");
    } finally {
      setSubmitting(false);
    }
  };

  const years = [
    "ALL",
    "1960", "1970", "1975", "1980", "1982", "1985", "1990", "1992", "1995",
    "1998", "2000", "2002", "2004", "2006", "2008", "2010", "2012", "2014",
    "2016", "2018", "2020", "2022", "2024", "2025"
  ];

  return (
    <div className="min-h-screen bg-[#07061e] text-white selection:bg-amber-500/30 selection:text-white font-bengali">
      <Navbar />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase mb-3">
              <span>🎓</span>
              <span>প্রাক্তন শিক্ষার্থী ফোরাম ও ডিরেক্টরি</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              শতবর্ষের প্রাক্তন শিক্ষার্থী পরিবার
            </h1>
            <p className="text-white/60 text-sm sm:text-base mt-1">
              ব্যাচ ও সালভিত্তিক প্রাক্তন শিক্ষার্থীদের তথ্য ও পরিচিতি সন্ধান
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="btn-primary text-sm !py-3 !px-6 cursor-pointer whitespace-nowrap"
          >
            + নিজের তথ্য যুক্ত করুন
          </button>
        </div>

        {/* Search & Batch Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="md:col-span-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="নাম, পেশা, প্রতিষ্ঠান বা এলাকা দিয়ে খুঁজুন..."
              className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#0c0a33] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
            >
              <option value="ALL">সকল ব্যাচ (All Batches)</option>
              {years.filter((y) => y !== "ALL").map((yr) => (
                <option key={yr} value={yr}>
                  {toBengaliNumerals(parseInt(yr))} ব্যাচ
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Alumni List Cards */}
        {loading ? (
          <div className="text-center py-16 text-white/50">লোড হচ্ছে...</div>
        ) : alumniList.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-3xl bg-white/[0.02] border border-white/10 text-white/60">
            কোন প্রাক্তন শিক্ষার্থীর তথ্য খুঁজে পাওয়া যায়নি। আপনি নিজেই প্রথম তথ্য যুক্ত করতে পারেন!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {alumniList.map((alm) => (
              <div
                key={alm.id}
                className="p-6 rounded-3xl bg-gradient-to-b from-[#0c0a33] to-[#07061e] border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 font-bold text-xs font-mono">
                      {toBengaliNumerals(alm.passingYear)} ব্যাচ
                    </span>
                    <span className="text-xs text-white/40">
                      {genderLabel(alm.gender)}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{alm.fullName}</h3>

                  {alm.profession && (
                    <p className="text-xs text-amber-300 font-medium mb-1">
                      💼 {alm.profession}
                    </p>
                  )}

                  {alm.organization && (
                    <p className="text-xs text-white/70 mb-2">
                      🏢 {alm.organization}
                    </p>
                  )}

                  <p className="text-xs text-white/50 mb-2">
                    📍 {alm.currentAddress}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-white/40">
                  <span>নামোশংকরবাটি এলামনাই</span>
                  <span>স্বীকৃত সদস্য</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Add Alumni Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#0c0a33] border border-amber-500/30 p-6 sm:p-8 shadow-[0_0_50px_rgba(245,158,11,0.2)] text-white">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <h3 className="font-bold text-lg font-bengali">
                প্রাক্তন শিক্ষার্থী ডিরেক্টরিতে তথ্য যুক্ত করুন
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAlumniSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1">
                  পূর্ণ নাম <span className="text-amber-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="যেমন: ডা: মো: শফিউল আলম"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1">
                    মোবাইল নম্বর <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.mobileNumber}
                    onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                    placeholder="017XXXXXXXX"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1">
                    পাসের সাল (ব্যাচ) <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="number"
                    min="1940"
                    max="2030"
                    required
                    value={formData.passingYear}
                    onChange={(e) => setFormData({ ...formData, passingYear: e.target.value })}
                    placeholder="2008"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1">
                    পেশা / পদবী
                  </label>
                  <input
                    type="text"
                    value={formData.profession}
                    onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                    placeholder="যেমন: সিনিয়র ডাক্তার"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1">
                    প্রতিষ্ঠান / কর্মক্ষেত্র
                  </label>
                  <input
                    type="text"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    placeholder="যেমন: ঢাকা মেডিকেল"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1">
                  বর্তমান ঠিকানা <span className="text-amber-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.currentAddress}
                  onChange={(e) => setFormData({ ...formData, currentAddress: e.target.value })}
                  placeholder="যেমন: ঢাকা / চাঁপাইনবাবগঞ্জ"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-semibold"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary !py-2 !px-5 text-xs font-bold disabled:opacity-50"
                >
                  {submitting ? "সংরক্ষণ হচ্ছে..." : "ডিরেক্টরিতে যুক্ত করুন"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
