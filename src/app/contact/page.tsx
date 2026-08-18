"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import toast from "react-hot-toast";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.mobileNumber || !formData.message) {
      toast.error("সবগুলো আবশ্যকীয় তথ্য প্রদান করুন।");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "বার্তা সফলভাবে পাঠানো হয়েছে!");
        setFormData({ fullName: "", mobileNumber: "", email: "", message: "" });
      } else {
        toast.error(data.error || "বার্তা পাঠাতে ব্যর্থ হয়েছে।");
      }
    } catch {
      toast.error("সার্ভার সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  const committeeMembers = [
    { role: "সভাপতি, শতবর্ষ উদযাপন কমিটি", name: "জনাব মোহাম্মদ আব্দুল লতিফ", phone: "+৮৮০ ১৭XXXXXXXX" },
    { role: "সদস্য সচিব ও প্রধান সমন্বয়ক", name: "জনাব মো: আনোয়ারুল হক (প্রধান শিক্ষক)", phone: "+৮৮০ ১৪১০-৪৩৫৪২০" },
    { role: "আহ্বায়ক, নিবন্ধন ও তথ্যপ্রযুক্তি", name: "প্রকৌশলী তানভীর আহমেদ", phone: "+৮৮০ ১৯XXXXXXXX" },
    { role: "আহ্বায়ক, সাংস্কৃতিক উপ-কমিটি", name: "বেগম দিলরুবা জাহান", phone: "+৮৮০ ১৮XXXXXXXX" },
    { role: "আহ্বায়ক, আপ্যায়ন উপ-কমিটি", name: "জনাব রফিকুল ইসলাম", phone: "+৮৮০ ১৭XXXXXXXX" },
  ];

  return (
    <div className="min-h-screen bg-[#07061e] text-white selection:bg-amber-500/30 selection:text-white font-bengali">
      <Navbar />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase mb-3">
            <span>📞</span>
            <span>যোগাযোগ ও হেল্পডেস্ক</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            আমাদের সাথে যোগাযোগ করুন
          </h1>
          <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
            ১০০ বছর পূর্তি মহোৎসব সংক্রান্ত যেকোনো জিজ্ঞাসা, পরামর্শ বা সহায়তার জন্য উদযাপন কমিটির সাথে যোগাযোগ করুন।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Info & Committee */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#0c0a33] to-[#07061e] border border-amber-500/30 space-y-4 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span>🏛️</span>
                <span>বিদ্যালয়ের অফিশিয়াল ঠিকানা ও ভেন্যু</span>
              </h3>
              <p className="text-sm text-white/80 leading-relaxed">
                <strong>নামোশংকরবাটি উচ্চ বিদ্যালয়</strong> <br />
                ডাকঘর: নামোশংকরবাটি, উপজেলা: চাঁপাইনবাবগঞ্জ সদর <br />
                জেলা: চাঁপাইনবাবগঞ্জ, রাজশাহী বিভাগ, বাংলাদেশ।
              </p>
              <div className="pt-2 space-y-2 text-sm text-white/80 border-t border-white/10">
                <p>📞 <strong>জরুরি হটলাইন:</strong> +৮৮০ ১৪১০-৪৩৫৪২০</p>
                <p>✉️ <strong>ইমেইল:</strong> nsh100celebration@gmail.com</p>
                <p>📅 <strong>উৎসবের তারিখ:</strong> ৩১ ডিসেম্বর ২০২৬</p>
              </div>
            </div>

            {/* Committee Directory */}
            <div className="p-8 rounded-3xl bg-[#0c0a33] border border-white/10 space-y-4">
              <h3 className="text-lg font-bold text-amber-400 mb-2">
                শতবর্ষ উদযাপন নির্বাহী কমিটি
              </h3>
              <div className="space-y-3">
                {committeeMembers.map((m, idx) => (
                  <div key={idx} className="pb-3 border-b border-white/5 last:border-0 last:pb-0">
                    <span className="text-[11px] text-amber-400 font-semibold block">{m.role}</span>
                    <h4 className="text-sm font-bold text-white">{m.name}</h4>
                    <span className="text-xs text-white/60 font-mono">{m.phone}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-6">
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#0c0a33] to-[#07061e] border border-amber-500/30 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-2">
                বার্তা পাঠান
              </h3>
              <p className="text-xs text-white/60 mb-6">
                আপনার বার্তাটি সরাসরি শতবর্ষ সচিবালয়ের কাছে পৌঁছে যাবে।
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1.5">
                    আপনার পূর্ণ নাম <span className="text-amber-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="যেমন: তানভীর হাসান"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1.5">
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
                    <label className="block text-xs font-semibold text-white/80 mb-1.5">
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

                <div>
                  <label className="block text-xs font-semibold text-white/80 mb-1.5">
                    আপনার বার্তা বা পরামর্শ <span className="text-amber-400">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="আপনার অনুসন্ধান, স্পন্সরশিপ প্রস্তাবনা বা পরামর্শ এখানে লিখুন..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary !py-3.5 text-base font-bold cursor-pointer disabled:opacity-50"
                  >
                    {loading ? "বার্তা পাঠানো হচ্ছে..." : "বার্তা পাঠান"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
