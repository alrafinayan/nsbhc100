"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Ticket,
  UserPlus,
  QrCode,
  Users,
  MessageSquareHeart,
  Sparkles,
  Wifi,
  WifiOff,
  Download,
  Share2,
  CheckCircle2,
  Search,
  Camera,
  RefreshCw,
  Info,
  Calendar,
  Clock,
  MapPin,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegistrationCard from "@/components/RegistrationCard";
import QRScannerModal from "@/components/QRScannerModal";
import { useRealtime } from "@/hooks/useRealtime";
import { RegistrationItem } from "@/lib/data-store";
import toast from "react-hot-toast";
import Link from "next/link";

function AppContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") || "epass";
  const [activeTab, setActiveTab] = useState<"epass" | "register" | "scanner" | "live" | "install">(
    initialTab as any
  );

  // Realtime hook
  const { isConnected, stats, lastEvent } = useRealtime((event) => {
    if (event.type === "REGISTRATION_CREATED") {
      toast.success(`নতুন নিবন্ধন: ${event.payload?.fullName || "একজন সদস্য"}!`, {
        icon: "🎉",
      });
    }
  });

  // E-Pass State
  const [searchQuery, setSearchQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [savedPass, setSavedPass] = useState<RegistrationItem | null>(null);
  const [scannerOpen, setScannerOpen] = useState(false);

  // Registration Form State
  const [regForm, setRegForm] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    gender: "MALE" as "MALE" | "FEMALE" | "OTHER",
    currentAddress: "",
    passingYear: "",
    profession: "",
    tshirtSize: "L",
  });
  const [submittingReg, setSubmittingReg] = useState(false);

  // Load cached offline pass from localStorage
  useEffect(() => {
    try {
      const cached = localStorage.getItem("nsh100_offline_pass");
      if (cached) {
        setSavedPass(JSON.parse(cached));
      }
    } catch {}
  }, []);

  // Update tab if query changes
  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab && ["epass", "register", "scanner", "live", "install"].includes(tab)) {
      setActiveTab(tab as any);
    }
  }, [searchParams]);

  // Search E-Pass
  const handleSearchPass = async (queryToUse?: string) => {
    const q = queryToUse || searchQuery;
    if (!q.trim()) {
      toast.error("মোবাইল নম্বর অথবা নিবন্ধন আইডি লিখুন");
      return;
    }
    setSearching(true);
    try {
      const res = await fetch(`/api/verify?query=${encodeURIComponent(q.trim())}`);
      const data = await res.json();
      if (res.ok && data.registration) {
        setSavedPass(data.registration);
        localStorage.setItem("nsh100_offline_pass", JSON.stringify(data.registration));
        toast.success("ই-পাস খুঁজে পাওয়া গেছে এবং অফলাইনে সেভ হয়েছে!");
      } else {
        toast.error(data.error || "নিবন্ধন খুঁজে পাওয়া যায়নি");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি, পুনরায় চেষ্টা করুন");
    } finally {
      setSearching(false);
    }
  };

  // Submit Registration from App
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.fullName || !regForm.mobileNumber || !regForm.currentAddress) {
      toast.error("সবগুলো আবশ্যকীয় ঘর পূরণ করুন");
      return;
    }
    setSubmittingReg(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(regForm),
      });
      const data = await res.json();
      if (res.ok && data.registration) {
        setSavedPass(data.registration);
        localStorage.setItem("nsh100_offline_pass", JSON.stringify(data.registration));
        toast.success(data.message || "নিবন্ধন সফল হয়েছে!");
        setActiveTab("epass");
      } else if (res.status === 409 && data.registration) {
        setSavedPass(data.registration);
        localStorage.setItem("nsh100_offline_pass", JSON.stringify(data.registration));
        toast.success("আপনি ইতোমধ্যে নিবন্ধিত! আপনার ই-পাসটি লোড করা হলো।");
        setActiveTab("epass");
      } else {
        toast.error(data.error || "নিবন্ধন ব্যর্থ হয়েছে");
      }
    } catch {
      toast.error("নেটওয়ার্ক ত্রুটি");
    } finally {
      setSubmittingReg(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07061e] text-white pt-24 pb-28 px-3 sm:px-6 max-w-4xl mx-auto font-bengali">
      {/* App Header & Live Pulse */}
      <div className="rounded-3xl bg-gradient-to-r from-indigo-950/80 via-[#0b0f34]/90 to-navy-950/90 border border-amber-500/30 p-4 sm:p-6 mb-6 shadow-2xl backdrop-blur-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 to-rose-500 p-[2px] shadow-[0_0_25px_rgba(245,158,11,0.5)] flex-shrink-0">
              <img
                src="/images/logo.png"
                alt="NSH 100 App"
                className="w-full h-full object-cover rounded-[14px] bg-white"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-white">
                  NSH ১০০ সেন্টেনারি অ্যাপ
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-500/20 text-amber-300 border border-amber-400/40 animate-pulse">
                  v1.0 LIVE
                </span>
              </div>
              <p className="text-xs text-white/70">
                একই ডাটাবেস ও লাইভ রিয়েল-টাইম ক্লাউড সিঙ্ক
              </p>
            </div>
          </div>

          {/* Realtime Live Pulse Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-xs font-semibold">
            {isConnected ? (
              <>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-emerald-300 font-bold flex items-center gap-1">
                  <Wifi className="w-3.5 h-3.5" /> ক্লাউড সিঙ্ক সক্রিয়
                </span>
              </>
            ) : (
              <>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                <span className="text-amber-300 flex items-center gap-1">
                  <WifiOff className="w-3.5 h-3.5" /> অফলাইন মোড
                </span>
              </>
            )}
          </div>
        </div>

        {/* Real-time Mini Stats Bar */}
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mt-5 pt-4 border-t border-white/10 text-center">
          <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
            <span className="text-lg sm:text-xl font-black text-amber-400">
              {stats.totalRegistrations}
            </span>
            <p className="text-[10px] text-white/60">মোট নিবন্ধন</p>
          </div>
          <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
            <span className="text-lg sm:text-xl font-black text-emerald-400">
              {stats.checkedInCount}
            </span>
            <p className="text-[10px] text-white/60">গেট চেক-ইন</p>
          </div>
          <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
            <span className="text-lg sm:text-xl font-black text-indigo-400">
              {stats.totalAlumni}
            </span>
            <p className="text-[10px] text-white/60">প্রাক্তন ডিরেক্টরি</p>
          </div>
          <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5">
            <span className="text-lg sm:text-xl font-black text-rose-400">
              {stats.totalMemories}
            </span>
            <p className="text-[10px] text-white/60">স্মৃতিচারণ</p>
          </div>
          <div className="p-2 rounded-xl bg-white/[0.03] border border-white/5 col-span-3 sm:col-span-1">
            <span className="text-lg sm:text-xl font-black text-yellow-300">
              {stats.totalVolunteers}
            </span>
            <p className="text-[10px] text-white/60">স্বেচ্ছাসেবক</p>
          </div>
        </div>
      </div>

      {/* Modern App Segment Tabs */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/[0.05] border border-white/10 backdrop-blur-xl mb-6 overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab("epass")}
          className={`flex-1 min-w-[100px] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "epass"
              ? "bg-gradient-to-r from-amber-500 to-amber-600 text-navy-950 shadow-[0_0_20px_rgba(245,158,11,0.5)] font-extrabold"
              : "text-white/70 hover:text-white hover:bg-white/5"
          }`}
        >
          <Ticket className="w-4 h-4" />
          <span>আমার ই-পাস</span>
        </button>
        <button
          onClick={() => setActiveTab("register")}
          className={`flex-1 min-w-[100px] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "register"
              ? "bg-gradient-to-r from-amber-500 to-amber-600 text-navy-950 shadow-[0_0_20px_rgba(245,158,11,0.5)] font-extrabold"
              : "text-white/70 hover:text-white hover:bg-white/5"
          }`}
        >
          <UserPlus className="w-4 h-4" />
          <span>দ্রুত নিবন্ধন</span>
        </button>
        <button
          onClick={() => setActiveTab("scanner")}
          className={`flex-1 min-w-[100px] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "scanner"
              ? "bg-gradient-to-r from-amber-500 to-amber-600 text-navy-950 shadow-[0_0_20px_rgba(245,158,11,0.5)] font-extrabold"
              : "text-white/70 hover:text-white hover:bg-white/5"
          }`}
        >
          <QrCode className="w-4 h-4" />
          <span>গেট স্ক্যানার</span>
        </button>
        <button
          onClick={() => setActiveTab("install")}
          className={`flex-1 min-w-[100px] flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "install"
              ? "bg-gradient-to-r from-amber-500 to-amber-600 text-navy-950 shadow-[0_0_20px_rgba(245,158,11,0.5)] font-extrabold"
              : "text-white/70 hover:text-white hover:bg-white/5"
          }`}
        >
          <Download className="w-4 h-4" />
          <span>মোবাইল ইনস্টল</span>
        </button>
      </div>

      {/* TAB 1: E-PASS & OFFLINE WALLET */}
      {activeTab === "epass" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Search Pass Box */}
          <div className="p-4 sm:p-6 rounded-2xl bg-white/[0.03] border border-amber-500/30">
            <h3 className="text-base font-extrabold text-white mb-2 flex items-center gap-2">
              <Search className="w-4 h-4 text-amber-400" />
              <span>ই-পাস অনুসন্ধান বা অফলাইন লোড</span>
            </h3>
            <p className="text-xs text-white/60 mb-4">
              মোবাইল নম্বর অথবা আইডি দিলে পাসটি সাথে সাথে অ্যাপে সেভ হয়ে যাবে।
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="মোবাইল নম্বর (017...) বা NSH-100-XXXXX"
                className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-xs font-mono placeholder-white/40 focus:outline-none focus:border-amber-400"
              />
              <button
                onClick={() => handleSearchPass()}
                disabled={searching}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-navy-950 font-bold text-xs hover:scale-105 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
              >
                {searching ? "খোঁজা হচ্ছে..." : "লোড করুন"}
              </button>
            </div>
          </div>

          {/* Render Digital Pass */}
          {savedPass ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> অফলাইনে সংরক্ষিত ডিজিটাল পাস
                </span>
                <button
                  onClick={() => {
                    localStorage.removeItem("nsh100_offline_pass");
                    setSavedPass(null);
                    toast.success("পাস ক্যাশ ক্লিয়ার করা হয়েছে");
                  }}
                  className="text-[11px] text-red-400/80 hover:text-red-300 underline cursor-pointer"
                >
                  পাস মুছুন
                </button>
              </div>

              <RegistrationCard
                registration={savedPass}
                onClose={() => setSavedPass(null)}
              />
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 text-center space-y-3">
              <Ticket className="w-12 h-12 text-amber-400/50 mx-auto" />
              <h4 className="font-bold text-white text-sm">কোন ই-পাস লোড করা নেই</h4>
              <p className="text-xs text-white/60 max-w-sm mx-auto">
                উপরে আপনার মোবাইল নম্বর দিয়ে অনুসন্ধান করুন অথবা &quot;দ্রুত নিবন্ধন&quot; ট্যাব থেকে নতুন নিবন্ধন করুন।
              </p>
            </div>
          )}
        </motion.div>
      )}

      {/* TAB 2: QUICK REGISTRATION */}
      {activeTab === "register" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 sm:p-7 rounded-3xl bg-white/[0.03] border border-amber-500/30 backdrop-blur-xl"
        >
          <div className="mb-5">
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-amber-400" />
              <span>শতবর্ষে তাৎক্ষণিক নিবন্ধন</span>
            </h3>
            <p className="text-xs text-white/60">
              অ্যাপ থেকে নিবন্ধন করলে ওয়েবসাইট এবং গেট স্ক্যানারে তাৎক্ষণিক সিঙ্ক হয়ে যাবে।
            </p>
          </div>

          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1">
                  পূর্ণ নাম *
                </label>
                <input
                  type="text"
                  required
                  value={regForm.fullName}
                  onChange={(e) => setRegForm({ ...regForm, fullName: e.target.value })}
                  placeholder="আপনার নাম লিখুন"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-xs placeholder-white/40 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1">
                  মোবাইল নম্বর * (১১ ডিজিট)
                </label>
                <input
                  type="tel"
                  required
                  value={regForm.mobileNumber}
                  onChange={(e) => setRegForm({ ...regForm, mobileNumber: e.target.value })}
                  placeholder="017XXXXXXXX"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-xs font-mono placeholder-white/40 focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1">
                  এসএসসি পাশের বছর (প্রাক্তন হলে)
                </label>
                <input
                  type="number"
                  min="1927"
                  max="2027"
                  value={regForm.passingYear}
                  onChange={(e) => setRegForm({ ...regForm, passingYear: e.target.value })}
                  placeholder="যেমন: 2012"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-xs font-mono placeholder-white/40 focus:outline-none focus:border-amber-400"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1">
                  টি-শার্ট সাইজ
                </label>
                <select
                  value={regForm.tshirtSize}
                  onChange={(e) => setRegForm({ ...regForm, tshirtSize: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-white text-xs focus:outline-none focus:border-amber-400"
                >
                  <option value="M">M (Medium)</option>
                  <option value="L">L (Large)</option>
                  <option value="XL">XL (Extra Large)</option>
                  <option value="XXL">XXL (Double XL)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-white/80 mb-1">
                  লিঙ্গ
                </label>
                <select
                  value={regForm.gender}
                  onChange={(e) => setRegForm({ ...regForm, gender: e.target.value as any })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-white/15 text-white text-xs focus:outline-none focus:border-amber-400"
                >
                  <option value="MALE">পুরুষ (Male)</option>
                  <option value="FEMALE">মহিলা (Female)</option>
                  <option value="OTHER">অন্যান্য</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1">
                বর্তমান ঠিকানা *
              </label>
              <input
                type="text"
                required
                value={regForm.currentAddress}
                onChange={(e) => setRegForm({ ...regForm, currentAddress: e.target.value })}
                placeholder="গ্রাম / এলাকা, থানা, জেলা"
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white text-xs placeholder-white/40 focus:outline-none focus:border-amber-400"
              />
            </div>

            <button
              type="submit"
              disabled={submittingReg}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-navy-950 font-black text-sm shadow-[0_0_30px_rgba(245,158,11,0.5)] hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer disabled:opacity-50"
            >
              {submittingReg ? "নিবন্ধন সম্পন্ন হচ্ছে..." : "নিবন্ধন নিশ্চিত ও ই-পাস তৈরি করুন"}
            </button>
          </form>
        </motion.div>
      )}

      {/* TAB 3: GATE QR SCANNER */}
      {activeTab === "scanner" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-3xl bg-white/[0.03] border border-amber-500/30 text-center space-y-4"
        >
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center mx-auto text-amber-300">
            <Camera className="w-8 h-8 animate-bounce" />
          </div>
          <h3 className="text-lg font-extrabold text-white">
            অনুষ্ঠান গেট কিউআর স্ক্যানার
          </h3>
          <p className="text-xs text-white/70 max-w-md mx-auto">
            গেট ভলান্টিয়ার বা অ্যাডমিন হিসেবে উপস্থিত নিবন্ধিত সদস্যদের ই-পাস স্ক্যান করে প্রবেশ নিশ্চিত করুন।
          </p>

          <div className="pt-2">
            <button
              onClick={() => setScannerOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-navy-950 font-black text-sm shadow-[0_0_25px_rgba(245,158,11,0.5)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              <span>ক্যামেরা স্ক্যানার চালু করুন</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* TAB 4: APP INSTALLATION & DIRECT APK DOWNLOAD */}
      {activeTab === "install" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Direct APK Download Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-500/20 via-indigo-950/80 to-slate-950/90 border-2 border-amber-400/50 space-y-4 shadow-[0_0_35px_rgba(245,158,11,0.25)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 flex-shrink-0 flex items-center justify-center text-navy-950 shadow-[0_0_20px_rgba(245,158,11,0.4)]">
                  <Download className="w-7 h-7 animate-bounce" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-black text-white">
                      অফিশিয়াল Android APK ফাইল
                    </h3>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-400 text-navy-950">
                      v1.0.0 APK
                    </span>
                  </div>
                  <p className="text-xs text-white/70">
                    যেকোনো অ্যান্ড্রয়েড ফোনে সরাসরি ইনস্টল করে ব্যবহার করুন
                  </p>
                </div>
              </div>

              <a
                href="/apk/nsh-100-app.apk"
                download="nsh-100-app.apk"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-navy-950 font-black text-sm shadow-[0_0_25px_rgba(245,158,11,0.6)] hover:scale-105 active:scale-95 transition-all text-center"
              >
                <Download className="w-4 h-4" />
                <span>APK ফাইল ডাউনলোড (Direct APK)</span>
              </a>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-950/70 to-slate-950/90 border border-amber-500/30 space-y-4">
            <div className="flex items-center gap-3">
              <Download className="w-6 h-6 text-amber-400" />
              <div>
                <h3 className="text-base font-extrabold text-white">
                  ব্রাউজার থেকে তাৎক্ষণিক PWA ইনস্টল
                </h3>
                <p className="text-xs text-white/60">
                  প্লে-স্টোরের কোনো ঝামেলা ছাড়াই যেকোনো অ্যান্ড্রয়েড বা আইফোনে ইনস্টলযোগ্য
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                <h4 className="text-xs font-bold text-amber-300">🤖 Android ফোন:</h4>
                <p className="text-[11px] text-white/70">
                  Chrome ব্রাউজারের উপরে থ্রি-ডট মেন্যু <span className="text-amber-400 font-mono">⋮</span> থেকে <b>&quot;Install app&quot;</b> বা <b>&quot;Add to Home Screen&quot;</b> চাপুন।
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2">
                <h4 className="text-xs font-bold text-amber-300">🍎 iPhone / iPad:</h4>
                <p className="text-[11px] text-white/70">
                  Safari ব্রাউজারের নিচে শেয়ার বাটন <Share2 className="w-3 h-3 inline text-amber-400" /> চেপে <b>&quot;Add to Home Screen&quot;</b> চাপুন।
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-white/80 space-y-1">
              <p className="font-bold text-amber-300">💡 মোবাইল অ্যাপের বিশেষ সুবিধাসমূহ:</p>
              <ul className="list-disc list-inside space-y-0.5 text-[11px] text-white/70">
                <li>ইন্টারনেট না থাকলেও গেটে ই-পাস ও QR কোড প্রদর্শনের সুবিধা</li>
                <li>নতুন ব্যাচমেট ও স্মৃতিচারণ প্রকাশ হলে তাৎক্ষণিক লাইভ নোটিফিকেশন</li>
                <li>একই হোস্ট ও সেন্ট্রাল ডাটাবেস — কোন ডুপ্লিকেট ডাটা নেই</li>
              </ul>
            </div>
          </div>
        </motion.div>
      )}

      {/* QR Scanner Modal */}
      {scannerOpen && (
        <QRScannerModal
          isOpen={scannerOpen}
          onClose={() => setScannerOpen(false)}
          onScanSuccess={(code) => {
            setScannerOpen(false);
            handleSearchPass(code);
            setActiveTab("epass");
          }}
        />
      )}
    </div>
  );
}

export default function AppPage() {
  return (
    <div className="min-h-screen bg-[#07061e] text-white selection:bg-amber-500/30 selection:text-white">
      <Navbar />
      <Suspense fallback={<div className="text-center py-40 text-white/50">অ্যাপ লোড হচ্ছে...</div>}>
        <AppContent />
      </Suspense>
      <Footer />
    </div>
  );
}
