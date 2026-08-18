"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { deptLabel } from "@/lib/utils";
import toast from "react-hot-toast";

export default function VolunteerPage() {
  const [activeTab, setActiveTab] = useState<"APPLY" | "CHECK">("APPLY");
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    gender: "MALE",
    currentAddress: "",
    department: "REGISTRATION_DESK",
  });
  const [loading, setLoading] = useState(false);
  const [submittedVolunteer, setSubmittedVolunteer] = useState<any>(null);

  // Status check states
  const [checkMobile, setCheckMobile] = useState("");
  const [checkLoading, setCheckLoading] = useState(false);
  const [foundVolunteers, setFoundVolunteers] = useState<any[] | null>(null);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.mobileNumber || !formData.currentAddress) {
      toast.error("সবগুলো আবশ্যকীয় ঘর পূরণ করুন।");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/volunteer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "আবেদন সফল হয়েছে!");
        setSubmittedVolunteer(data.volunteer);
      } else {
        toast.error(data.error || "আবেদন সম্পন্ন করা যায়নি।");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি।");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckStatus = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkMobile.trim()) {
      toast.error("মোবাইল নম্বর লিখুন");
      return;
    }

    setCheckLoading(true);
    try {
      const res = await fetch(`/api/volunteer?mobile=${encodeURIComponent(checkMobile.trim())}`);
      const data = await res.json();
      if (res.ok && data.volunteers) {
        setFoundVolunteers(data.volunteers);
        if (data.volunteers.length === 0) {
          toast("কোন আবেদন খুঁজে পাওয়া যায়নি।", { icon: "ℹ️" });
        } else {
          toast.success("আবেদনের তথ্য পাওয়া গেছে!");
        }
      }
    } catch {
      toast.error("যাচাইকরণে ত্রুটি হয়েছে।");
    } finally {
      setCheckLoading(false);
    }
  };

  const departments = [
    { id: "REGISTRATION_DESK", label: "নিবন্ধন ডেস্ক ও কিট বিতরণ দল" },
    { id: "GUEST_MANAGEMENT", label: "অতিথি ও শিক্ষক ব্যবস্থাপনা দল" },
    { id: "STAGE_MANAGEMENT", label: "মঞ্চ ও অনুষ্ঠান সঞ্চালনা দল" },
    { id: "TECHNICAL_TEAM", label: "তথ্যপ্রযুক্তি ও সাউন্ড কন্ট্রোল দল" },
    { id: "FOOD_MANAGEMENT", label: "খাদ্য ও আপ্যায়ন ব্যবস্থাপনা দল" },
    { id: "SECURITY_ASSISTANCE", label: "শৃঙ্খলা ও নিরাপত্তা সহায়তা দল" },
    { id: "DECORATION", label: "সাজসজ্জা ও আলোকসজ্জা দল" },
    { id: "PHOTOGRAPHY_TEAM", label: "ফটোগ্রাফি ও মিডিয়া দল" },
    { id: "GENERAL_VOLUNTEER", label: "সাধারণ স্বেচ্ছাসেবী দল" },
  ];

  return (
    <div className="min-h-screen bg-[#07061e] text-white selection:bg-amber-500/30 selection:text-white font-bengali">
      <Navbar />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase mb-3">
            <span>🤝</span>
            <span>শতবর্ষ স্বেচ্ছাসেবক ব্রিগেড</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3">
            উৎসবের স্বেচ্ছাসেবক নিবন্ধন
          </h1>
          <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
            ১০০ বছর পূর্তি মহোৎসব সফল করতে আপনার মেধা ও শ্রম দিয়ে যুক্ত হোন অন্যতম মর্যাদাপূর্ণ দায়িত্বে।
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-3 mb-8">
          <button
            onClick={() => {
              setActiveTab("APPLY");
              setSubmittedVolunteer(null);
            }}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === "APPLY"
                ? "bg-amber-500 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                : "bg-white/5 text-white/80 hover:bg-white/10"
            }`}
          >
            নতুন স্বেচ্ছাসেবক আবেদন
          </button>
          <button
            onClick={() => setActiveTab("CHECK")}
            className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
              activeTab === "CHECK"
                ? "bg-amber-500 text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                : "bg-white/5 text-white/80 hover:bg-white/10"
            }`}
          >
            আবেদনের অবস্থা জানুন
          </button>
        </div>

        {activeTab === "APPLY" ? (
          submittedVolunteer ? (
            <div className="p-8 rounded-3xl bg-gradient-to-b from-[#0c0a33] to-[#07061e] border border-green-500/40 text-center space-y-4 shadow-2xl">
              <span className="text-4xl">🎉</span>
              <h3 className="text-2xl font-bold text-white">আবেদন সফলভাবে গৃহীত হয়েছে!</h3>
              <p className="text-sm text-white/70 max-w-md mx-auto">
                ধন্যবাদ <span className="text-amber-400 font-bold">{submittedVolunteer.fullName}</span>। আপনার আবেদন আইডি: <span className="font-mono text-amber-300 font-bold">{submittedVolunteer.volunteerId}</span>
              </p>
              <div className="p-4 rounded-2xl bg-white/5 max-w-md mx-auto text-left text-xs space-y-1.5 border border-white/10">
                <p><strong>বিভাগ:</strong> {deptLabel(submittedVolunteer.department)}</p>
                <p><strong>মোবাইল:</strong> {submittedVolunteer.mobileNumber}</p>
                <p><strong>স্ট্যাটাস:</strong> <span className="text-amber-400 font-bold">অপেক্ষমান (Pending Review)</span></p>
              </div>
              <button
                onClick={() => setSubmittedVolunteer(null)}
                className="btn-primary text-xs !py-2 !px-4 mt-2"
              >
                আরেকটি আবেদন করুন
              </button>
            </div>
          ) : (
            <div className="rounded-3xl bg-gradient-to-b from-[#0c0a33] to-[#07061e] border border-amber-500/30 p-6 sm:p-10 shadow-xl">
              <form onSubmit={handleApply} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-2">
                    আপনার পূর্ণ নাম <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="যেমন: মাহমুদুল হাসান সিয়াম"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-2">
                      মোবাইল নম্বর <span className="text-amber-400">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.mobileNumber}
                      onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                      placeholder="017XXXXXXXX"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-2">
                      ইমেইল ঠিকানা (ঐচ্ছিক)
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="example@gmail.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-2">
                      লিঙ্গ <span className="text-amber-400">*</span>
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0c0a33] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
                    >
                      <option value="MALE">পুরুষ (Male)</option>
                      <option value="FEMALE">মহিলা (Female)</option>
                      <option value="OTHER">অন্যান্য (Other)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-2">
                      যে বিভাগে কাজ করতে ইচ্ছুক <span className="text-amber-400">*</span>
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#0c0a33] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
                    >
                      {departments.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {dept.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-2">
                    বর্তমান ঠিকানা / এলাকা <span className="text-amber-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={formData.currentAddress}
                    onChange={(e) => setFormData({ ...formData, currentAddress: e.target.value })}
                    placeholder="যেমন: নামোশংকরবাটি / চাঁপাইনবাবগঞ্জ সদর"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary !py-3.5 text-base font-bold cursor-pointer disabled:opacity-50"
                  >
                    {loading ? "আবেদন জমা হচ্ছে..." : "স্বেচ্ছাসেবক আবেদন জমা দিন"}
                  </button>
                </div>
              </form>
            </div>
          )
        ) : (
          /* Check Application Status Tab */
          <div className="space-y-6">
            <div className="p-6 rounded-3xl bg-[#0c0a33] border border-amber-500/30">
              <form onSubmit={handleCheckStatus} className="flex gap-3">
                <input
                  type="tel"
                  value={checkMobile}
                  onChange={(e) => setCheckMobile(e.target.value)}
                  placeholder="আপনার আবেদনকৃত মোবাইল নম্বর লিখুন (017...)"
                  className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 font-mono"
                />
                <button
                  type="submit"
                  disabled={checkLoading}
                  className="btn-primary !py-3 !px-6 text-sm font-bold disabled:opacity-50"
                >
                  {checkLoading ? "খোঁজা হচ্ছে..." : "অবস্থা দেখুন"}
                </button>
              </form>
            </div>

            {foundVolunteers && (
              <div className="space-y-4">
                {foundVolunteers.length === 0 ? (
                  <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-center text-sm text-white/60">
                    এই নম্বরে কোনো আবেদন পাওয়া যায়নি।
                  </div>
                ) : (
                  foundVolunteers.map((vol) => (
                    <div
                      key={vol.id}
                      className="p-6 rounded-3xl bg-gradient-to-br from-[#0c0a33] to-[#07061e] border border-amber-500/30 space-y-3 shadow-xl"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-amber-400">
                          {vol.volunteerId}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            vol.status === "APPROVED"
                              ? "bg-green-500/20 text-green-400 border border-green-500/40"
                              : vol.status === "REJECTED"
                              ? "bg-red-500/20 text-red-400 border border-red-500/40"
                              : "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                          }`}
                        >
                          {vol.status === "APPROVED"
                            ? "✓ অনুমোদিত (Approved)"
                            : vol.status === "REJECTED"
                            ? "প্রত্যাখ্যাত"
                            : "অপেক্ষমান (Under Review)"}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white">{vol.fullName}</h3>
                      <p className="text-xs text-white/70">
                        <strong>বিভাগ:</strong> {deptLabel(vol.department)}
                      </p>

                      {vol.dutyTime && (
                        <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs space-y-1">
                          <p className="text-amber-300 font-semibold">
                            ⏰ দায়িত্ব সময়: {vol.dutyTime}
                          </p>
                          {vol.dutyLocation && (
                            <p className="text-white/80">📍 দায়িত্বের স্থান: {vol.dutyLocation}</p>
                          )}
                          {vol.instructions && (
                            <p className="text-white/70">📝 নির্দেশনা: {vol.instructions}</p>
                          )}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
