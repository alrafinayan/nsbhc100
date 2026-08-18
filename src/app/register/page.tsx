"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegistrationCard from "@/components/RegistrationCard";
import { RegistrationItem } from "@/lib/data-store";
import toast from "react-hot-toast";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    gender: "MALE",
    currentAddress: "",
    passingYear: "",
    profession: "",
    tshirtSize: "L",
  });

  const [loading, setLoading] = useState(false);
  const [createdRegistration, setCreatedRegistration] = useState<RegistrationItem | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName.trim()) {
      toast.error("আপনার পূর্ণ নাম লিখুন");
      return;
    }

    if (!formData.mobileNumber.trim()) {
      toast.error("১১ ডিজিটের মোবাইল নম্বর লিখুন");
      return;
    }

    if (!formData.currentAddress.trim()) {
      toast.error("বর্তমান ঠিকানা লিখুন");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success(data.message || "নিবন্ধন সফল হয়েছে!");
        setCreatedRegistration(data.registration);
      } else if (res.status === 409 && data.registration) {
        toast(data.error || "ইতোমধ্যেই নিবন্ধিত!", { icon: "ℹ️" });
        setCreatedRegistration(data.registration);
      } else {
        toast.error(data.error || "নিবন্ধন সম্পন্ন করতে ব্যর্থ হয়েছে।");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি। অনুগ্রহ করে পুনরায় চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07061e] text-white selection:bg-amber-500/30 selection:text-white font-bengali">
      <Navbar />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Header Title */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase mb-3">
            <span>🎟️</span>
            <span>১০০ বছর পূর্তি অফিশিয়াল রেজিস্ট্রেশন</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3">
            শতবর্ষের ডিজিটাল ই-পাস সংগ্রহ
          </h1>
          <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
            নিবন্ধন সম্পন্ন করার সাথে সাথেই আপনার কিউআর কোডযুক্ত ডিজিটাল প্রবেশপত্র ও আইডি কার্ড তৈরি হবে।
          </p>
        </div>

        {createdRegistration ? (
          /* Success Registration Pass Display */
          <div className="space-y-6 animate-fadeIn">
            <div className="p-4 rounded-2xl bg-green-500/15 border border-green-500/30 text-green-300 text-center text-sm font-semibold max-w-xl mx-auto">
              🎉 অভিনন্দন! আপনার ১০০ বছর পূর্তি নিবন্ধন সফলভাবে সম্পন্ন হয়েছে।
            </div>

            <RegistrationCard
              registration={createdRegistration}
              onClose={() => setCreatedRegistration(null)}
            />

            <div className="text-center pt-6">
              <button
                onClick={() => {
                  setCreatedRegistration(null);
                  setFormData({
                    fullName: "",
                    mobileNumber: "",
                    email: "",
                    gender: "MALE",
                    currentAddress: "",
                    passingYear: "",
                    profession: "",
                    tshirtSize: "L",
                  });
                }}
                className="text-xs text-amber-400 hover:underline"
              >
                + অন্য কারো জন্য নতুন নিবন্ধন করুন
              </button>
            </div>
          </div>
        ) : (
          /* Registration Form */
          <div className="max-w-2xl mx-auto rounded-3xl bg-gradient-to-b from-[#0c0a33] to-[#07061e] border border-amber-500/30 p-6 sm:p-10 shadow-[0_0_50px_rgba(245,158,11,0.15)]">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-2">
                  পূর্ণ নাম (বাংলায় অথবা ইংরেজিতে) <span className="text-amber-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="যেমন: তানভীর হাসান রাফি"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
                />
              </div>

              {/* Mobile Number & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-2">
                    ১১ ডিজিটের মোবাইল নম্বর <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.mobileNumber}
                    onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                    placeholder="যেমন: 017XXXXXXXX"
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

              {/* Gender & Passing Year */}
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
                    এসএসসি / পাসের সাল (প্রাক্তন হলে)
                  </label>
                  <input
                    type="number"
                    min="1930"
                    max="2030"
                    value={formData.passingYear}
                    onChange={(e) => setFormData({ ...formData, passingYear: e.target.value })}
                    placeholder="যেমন: 2008"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 font-mono"
                  />
                </div>
              </div>

              {/* Profession & T-Shirt */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-2">
                    পেশা / কর্মসংস্থান (ঐচ্ছিক)
                  </label>
                  <input
                    type="text"
                    value={formData.profession}
                    onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                    placeholder="যেমন: শিক্ষক / প্রকৌশলী / ছাত্র"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-2">
                    টি-শার্ট সাইজ (স্মারক উপহারের জন্য)
                  </label>
                  <select
                    value={formData.tshirtSize}
                    onChange={(e) => setFormData({ ...formData, tshirtSize: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#0c0a33] border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
                  >
                    <option value="M">M (Chest 38")</option>
                    <option value="L">L (Chest 40")</option>
                    <option value="XL">XL (Chest 42")</option>
                    <option value="XXL">XXL (Chest 44")</option>
                  </select>
                </div>
              </div>

              {/* Current Address */}
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-2">
                  বর্তমান ঠিকানা <span className="text-amber-400">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={formData.currentAddress}
                  onChange={(e) => setFormData({ ...formData, currentAddress: e.target.value })}
                  placeholder="যেমন: চাঁপাইনবাবগঞ্জ সদর / ঢাকা"
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 resize-none"
                />
              </div>

              {/* Notice */}
              <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-300/90 leading-relaxed">
                📌 নিবন্ধন ফি ফ্রি। ফরম জমা দেওয়ার সাথে সাথে প্রাপ্ত ডিজিটাল আইডি ও QR কোড সম্বলিত কার্ডটি ডাউনলোড বা স্ক্রিনশট দিয়ে সংরক্ষণ করুন।
              </div>

              {/* Submit CTA */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary !py-3.5 text-base font-bold cursor-pointer disabled:opacity-50"
                >
                  {loading ? "নিবন্ধন সম্পন্ন হচ্ছে..." : "নিবন্ধন নিশ্চিত করুন ও ই-পাস নিন"}
                </button>
              </div>

              {/* Verify Link */}
              <div className="text-center pt-2">
                <span className="text-xs text-white/50">ইতোমধ্যে নিবন্ধন করেছেন? </span>
                <Link href="/verify" className="text-xs text-amber-400 font-semibold hover:underline">
                  আপনার ই-পাস যাচাই করুন
                </Link>
              </div>
            </form>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
