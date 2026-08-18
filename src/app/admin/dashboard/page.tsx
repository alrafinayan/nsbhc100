"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { toBengaliNumerals } from "@/lib/utils";
import RegistrationCard from "@/components/RegistrationCard";
import { RegistrationItem } from "@/lib/data-store";
import { useLanguage } from "@/context/LanguageContext";
import * as XLSX from "xlsx";
import toast from "react-hot-toast";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string>("");
  const [selectedPass, setSelectedPass] = useState<RegistrationItem | null>(null);
  const prevCountRef = useRef<number>(0);
  const { t, isEnglish } = useLanguage();

  const fetchStats = async (isManual = false) => {
    if (isManual) setIsRefreshing(true);
    try {
      const res = await fetch("/api/admin/live");
      const data = await res.json();
      if (res.ok && data.stats) {
        if (prevCountRef.current > 0 && data.stats.totalRegistrations > prevCountRef.current) {
          toast(
            isEnglish
              ? "🔔 New participant registered!"
              : "🔔 নতুন অংশগ্রহণকারী নিবন্ধন করেছেন!",
            { icon: "🎉" }
          );
        }
        prevCountRef.current = data.stats.totalRegistrations;

        setStats(data.stats);
        setLastSyncTime(new Date().toLocaleTimeString(isEnglish ? "en-US" : "bn-BD"));
      }
    } catch {
      // ignore transient poll error
    } finally {
      setLoading(false);
      if (isManual) {
        setTimeout(() => setIsRefreshing(false), 500);
        toast.success(
          isEnglish
            ? "Real-time database sync completed!"
            : "রিয়েল-টাইম ডাটাবেজ আপডেট সম্পন্ন!"
        );
      }
    }
  };

  useEffect(() => {
    fetchStats();
    const interval = setInterval(() => {
      fetchStats();
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleToggleCheckIn = async (id: string) => {
    try {
      const res = await fetch("/api/admin/registrations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "toggle_checkin" }),
      });
      if (res.ok) {
        toast.success(
          isEnglish ? "Check-in status updated!" : "চেক-ইন অবস্থা পরিবর্তিত হয়েছে!"
        );
        fetchStats();
      }
    } catch {
      toast.error(isEnglish ? "Action failed" : "ব্যর্থ হয়েছে");
    }
  };

  const handleExportExcel = () => {
    if (!stats?.recentRegistrations) return;
    try {
      const rows = stats.recentRegistrations.map((r: any) => ({
        ID: r.registrationId,
        Name: r.fullName,
        Mobile: r.mobileNumber,
        Batch: r.passingYear || "",
        "T-Shirt": r.tshirtSize || "L",
        Address: r.currentAddress,
        "Check-In Status": r.isCheckedIn ? "Checked In" : "Pending",
        Date: new Date(r.createdAt).toLocaleString(isEnglish ? "en-US" : "bn-BD"),
      }));

      const worksheet = XLSX.utils.json_to_sheet(rows);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Registrations");
      XLSX.writeFile(workbook, `NSH100_Dashboard_Report_${Date.now()}.xlsx`);
      toast.success(
        isEnglish ? "Excel report downloaded!" : "এক্সেল রিপোর্ট ডাউনলোড হয়েছে!"
      );
    } catch {
      toast.error(isEnglish ? "Export failed." : "এক্সেল এক্সপোর্টে সমস্যা হয়েছে।");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-4">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-white/70 text-sm">
          {isEnglish
            ? "Connecting to Real-time Database..."
            : "রিয়েল-টাইম ডাটাবেজের সাথে সংযোগ স্থাপিত হচ্ছে..."}
        </p>
      </div>
    );
  }

  const statCards = [
    {
      title: isEnglish ? "Total Registered Participants" : "মোট নিবন্ধিত অংশগ্রহণকারী",
      value: stats?.totalRegistrations || 0,
      icon: "👥",
      color: "from-blue-600/20 via-indigo-600/10 to-blue-900/30",
      border: "border-blue-500/40",
      textColor: "text-blue-400",
      badge: isEnglish ? "Live Database" : "লাইভ ডাটাবেজ",
    },
    {
      title: isEnglish ? "Venue Checked-In (Gate Pass)" : "অনুষ্ঠানস্থলে প্রবেশ নিশ্চিত (Checked-In)",
      value: stats?.checkedInCount || 0,
      icon: "🎟️",
      color: "from-green-600/20 via-emerald-600/10 to-green-900/30",
      border: "border-green-500/40",
      textColor: "text-green-400",
      badge: `${stats?.checkInPercentage || 0}% ${isEnglish ? "Turnout" : "উপস্থিতি"}`,
    },
    {
      title: isEnglish ? "Approved Volunteers" : "অনুমোদিত স্বেচ্ছাসেবক দল",
      value: isEnglish
        ? `${stats?.approvedVolunteers || 0} / ${stats?.totalVolunteers || 0}`
        : `${toBengaliNumerals(stats?.approvedVolunteers || 0)} / ${toBengaliNumerals(stats?.totalVolunteers || 0)}`,
      icon: "🤝",
      color: "from-amber-600/20 via-yellow-600/10 to-amber-900/30",
      border: "border-amber-500/40",
      textColor: "text-amber-400",
      badge: isEnglish ? "Duty Roster" : "ডিউটি রোস্টার",
    },
    {
      title: isEnglish ? "Memory Wall Submissions" : "স্মৃতি প্রাচীর পোস্ট (Memories)",
      value: stats?.totalMemories || 0,
      icon: "💬",
      color: "from-purple-600/20 via-pink-600/10 to-purple-900/30",
      border: "border-purple-500/40",
      textColor: "text-purple-400",
      badge: isEnglish ? "Community Wall" : "কমিউনিটি ওয়াল",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Header & Live Real-Time Status Indicator */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              {isEnglish ? "Centenary Festival Live Dashboard" : "শতবর্ষ মহোৎসব ড্যাশবোর্ড"}
            </h1>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>{isEnglish ? "Real-time Live Sync" : "রিয়েল-টাইম ডাটাবেজ লাইভ"}</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-white/60">
            {isEnglish ? "Last Synced: " : "শেষ সিঙ্ক: "}
            <strong className="text-amber-400 font-mono">{lastSyncTime || (isEnglish ? "Just now" : "এইমাত্র")}</strong>
            {" • "}
            {isEnglish ? "Auto-updating every 4 seconds" : "প্রতি ৪ সেকেন্ডে স্বয়ংক্রিয়ভাবে আপডেট হচ্ছে"}
          </p>
        </div>

        {/* Header Action Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => fetchStats(true)}
            disabled={isRefreshing}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
          >
            <span className={isRefreshing ? "animate-spin" : ""}>🔄</span>
            <span>{isEnglish ? "Refresh" : "রিফ্রেশ"}</span>
          </button>
          <button
            onClick={handleExportExcel}
            className="px-4 py-2.5 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg"
          >
            <span>📥</span>
            <span>{isEnglish ? "Export Excel" : "Excel রিপোর্ট"}</span>
          </button>
          <Link
            href="/admin/scanner"
            className="btn-primary !py-2.5 !px-5 text-xs font-bold flex items-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.4)]"
          >
            <span>📷</span>
            <span>{isEnglish ? "Gate QR Scanner" : "গেট QR স্ক্যানার"}</span>
          </Link>
        </div>
      </div>

      {/* Main Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((c, i) => (
          <div
            key={i}
            className={`p-6 rounded-3xl bg-gradient-to-br ${c.color} border ${c.border} shadow-xl relative overflow-hidden transition-all duration-300 hover:-translate-y-1`}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-3xl">{c.icon}</span>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/10 text-white/80">
                {c.badge}
              </span>
            </div>
            <div className={`text-3xl sm:text-4xl font-black ${c.textColor} font-display mb-1`}>
              {typeof c.value === "number"
                ? isEnglish
                  ? c.value
                  : toBengaliNumerals(c.value)
                : c.value}
            </div>
            <p className="text-xs sm:text-sm text-white/80 font-bold">{c.title}</p>
          </div>
        ))}
      </div>

      {/* Progress & Live Activity Stream Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Check-in Progress & T-shirt Distribution */}
        <div className="lg:col-span-7 space-y-6">
          {/* Check-In Rate Meter */}
          <div className="p-6 rounded-3xl bg-[#0c0a33] border border-white/10 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                <span>📍</span>
                <span>{isEnglish ? "Venue Gate Check-in Progress" : "অনুষ্ঠান প্রাঙ্গণে প্রবেশ হার (Gate Attendance)"}</span>
              </h3>
              <span className="font-mono font-bold text-emerald-400 text-sm">
                {stats?.checkedInCount || 0} / {stats?.totalRegistrations || 0}
              </span>
            </div>

            {/* Visual Bar */}
            <div className="w-full bg-white/10 h-4 rounded-full overflow-hidden p-[2px]">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-green-400 rounded-full transition-all duration-700 shadow-[0_0_15px_rgba(16,185,129,0.5)]"
                style={{ width: `${stats?.checkInPercentage || 0}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-white/60">
              <span>{isEnglish ? "Pending Gate Pass Entry" : "অপেক্ষমাণ প্রবেশার্থী"}</span>
              <span className="font-bold text-white font-mono">
                {stats?.checkInPercentage || 0}% {isEnglish ? "Checked-In" : "উপস্থিত"}
              </span>
            </div>
          </div>

          {/* T-Shirt Size Distribution */}
          <div className="p-6 rounded-3xl bg-[#0c0a33] border border-white/10 shadow-xl space-y-4">
            <h3 className="font-bold text-base text-white flex items-center gap-2">
              <span>👕</span>
              <span>{isEnglish ? "Centenary Gift T-Shirt Distribution" : "শতবর্ষ স্মারক টি-শার্ট সাইজ অনুপাত"}</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {Object.entries(stats?.tshirtCounts || { M: 0, L: 0, XL: 0, XXL: 0, S: 0 }).map(
                ([size, count]: [string, any]) => (
                  <div
                    key={size}
                    className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-center space-y-1 hover:border-amber-400/40 transition-colors"
                  >
                    <span className="text-xs font-bold text-amber-400">{size} Size</span>
                    <div className="text-xl font-bold font-mono text-white">
                      {isEnglish ? count : toBengaliNumerals(count)}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* Right: Live Activity Stream */}
        <div className="lg:col-span-5">
          <div className="p-6 rounded-3xl bg-[#0c0a33] border border-white/10 shadow-xl space-y-4 h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-base text-white flex items-center gap-2">
                  <span>⚡</span>
                  <span>{isEnglish ? "Live Activity Stream" : "লাইভ অ্যাক্টিভিটি স্ট্রিম"}</span>
                </h3>
                <span className="text-[11px] text-emerald-400 font-mono animate-pulse">
                  ● {isEnglish ? "Active" : "সক্রিয়"}
                </span>
              </div>

              {/* Activity List */}
              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1">
                {(stats?.activities || []).map((act: any) => (
                  <div
                    key={act.id}
                    className="p-3 rounded-2xl bg-white/5 border border-white/5 flex items-start gap-3 hover:bg-white/[0.08] transition-colors"
                  >
                    <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-sm shrink-0">
                      {act.type === "CHECK_IN" ? "🎟️" : act.type === "REGISTRATION" ? "👤" : act.type === "SETTING" ? "⚙️" : "💬"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <p className="text-xs font-bold text-white truncate">{act.title}</p>
                        <span className="text-[10px] text-white/40 font-mono shrink-0">
                          {new Date(act.timestamp).toLocaleTimeString(isEnglish ? "en-US" : "bn-BD", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                      <p className="text-[11px] text-white/60 truncate mt-0.5">{act.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 text-center">
              <Link
                href="/admin/registrations"
                className="text-xs text-amber-400 hover:text-amber-300 font-bold inline-flex items-center gap-1"
              >
                <span>{isEnglish ? "View All Registrations" : "সম্পূর্ণ নিবন্ধন তালিকা দেখুন"}</span>
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Registrations Live Table */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#0c0a33] border border-white/10 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-lg text-white flex items-center gap-2">
              <span>👥</span>
              <span>{isEnglish ? "Recent Registrations" : "সাম্প্রতিক নিবন্ধনসমূহ"}</span>
            </h3>
            <p className="text-xs text-white/60">
              {isEnglish
                ? "Real-time list of registered participants"
                : "রিয়েল-টাইমে ডাটাবেজে যুক্ত হওয়া সর্বশেষ অংশগ্রহণকারী"}
            </p>
          </div>
          <Link
            href="/admin/registrations"
            className="btn-outline-gold !py-2 !px-4 text-xs font-bold w-fit"
          >
            {isEnglish ? "Manage All" : "সব দেখুন ও পরিচালনা করুন"} →
          </Link>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-white/50">
                <th className="pb-3 font-semibold">{isEnglish ? "Reg ID" : "নিবন্ধন আইডি"}</th>
                <th className="pb-3 font-semibold">{isEnglish ? "Name" : "নাম"}</th>
                <th className="pb-3 font-semibold">{isEnglish ? "Mobile" : "মোবাইল"}</th>
                <th className="pb-3 font-semibold">{isEnglish ? "Batch / Year" : "ব্যাচ / সাল"}</th>
                <th className="pb-3 font-semibold">{isEnglish ? "T-Shirt" : "টি-শার্ট"}</th>
                <th className="pb-3 font-semibold">{isEnglish ? "Gate Status" : "প্রবেশ অবস্থা"}</th>
                <th className="pb-3 font-semibold text-right">{isEnglish ? "Action" : "অ্যাকশন"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {(stats?.recentRegistrations || []).map((reg: RegistrationItem) => (
                <tr key={reg.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3.5 font-mono font-bold text-amber-400">
                    {reg.registrationId}
                  </td>
                  <td className="py-3.5 font-bold text-white">
                    {reg.fullName}
                  </td>
                  <td className="py-3.5 font-mono text-white/70">
                    {reg.mobileNumber}
                  </td>
                  <td className="py-3.5 text-white/70">
                    {reg.passingYear ? (isEnglish ? reg.passingYear : toBengaliNumerals(reg.passingYear)) : "—"}
                  </td>
                  <td className="py-3.5">
                    <span className="px-2 py-0.5 rounded-md bg-white/10 text-amber-300 font-mono font-bold text-[10px]">
                      {reg.tshirtSize || "L"}
                    </span>
                  </td>
                  <td className="py-3.5">
                    <button
                      onClick={() => handleToggleCheckIn(reg.id)}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold transition-all cursor-pointer ${
                        reg.isCheckedIn
                          ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 hover:bg-emerald-500/30"
                          : "bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20"
                      }`}
                    >
                      {reg.isCheckedIn
                        ? isEnglish ? "✓ Checked In" : "✓ প্রবেশ নিশ্চিত"
                        : isEnglish ? "○ Pending Entry" : "○ অপেক্ষমাণ"}
                    </button>
                  </td>
                  <td className="py-3.5 text-right">
                    <button
                      onClick={() => setSelectedPass(reg)}
                      className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-[11px] transition-colors cursor-pointer"
                    >
                      🎫 {isEnglish ? "View E-Pass" : "ই-পাস"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Pass Modal */}
      {selectedPass && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-xl">
            <RegistrationCard
              registration={selectedPass}
              onClose={() => setSelectedPass(null)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
