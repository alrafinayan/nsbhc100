"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { RegistrationItem } from "@/lib/data-store";
import { genderLabel, toBengaliNumerals } from "@/lib/utils";
import toast from "react-hot-toast";

interface RegistrationCardProps {
  registration: RegistrationItem;
  onClose?: () => void;
}

export default function RegistrationCard({ registration, onClose }: RegistrationCardProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    QRCode.toDataURL(registration.qrData || registration.registrationId, {
      width: 200,
      margin: 1,
      color: {
        dark: "#07061e",
        light: "#ffffff",
      },
    })
      .then((url) => setQrDataUrl(url))
      .catch((err) => console.error("QR Code Error:", err));
  }, [registration]);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(registration.registrationId);
    toast.success("নিবন্ধন আইডি কপি করা হয়েছে!");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator
        .share({
          title: "নামোশংকরবাটি উচ্চ বিদ্যালয় — ১০০ বছর পূর্তি ই-পাস",
          text: `আমার ১০০ বছর পূর্তি উৎসবের নিবন্ধন আইডি: ${registration.registrationId}`,
          url: `${window.location.origin}/verify?id=${registration.registrationId}`,
        })
        .catch(() => {});
    } else {
      handleCopyId();
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Action Buttons Header */}
      <div className="flex items-center justify-between gap-3 mb-4 print:hidden">
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs font-bengali transition-colors shadow-lg cursor-pointer"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            প্রিন্ট / PDF সংরক্ষণ
          </button>
          <button
            onClick={handleCopyId}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bengali transition-colors"
          >
            📋 আইডি কপি
          </button>
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bengali transition-colors"
          >
            📤 শেয়ার
          </button>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/70 hover:text-white"
          >
            ✕
          </button>
        )}
      </div>

      {/* The Printable Digital ID Card / E-Ticket */}
      <div
        ref={cardRef}
        id="printable-ticket"
        className="relative overflow-hidden rounded-3xl border-2 border-amber-500/50 bg-gradient-to-br from-[#0c0a33] via-[#07061e] to-[#120f4c] p-6 sm:p-8 shadow-[0_0_50px_rgba(245,158,11,0.25)] text-white"
      >
        {/* Decorative corner ornaments */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-amber-500/30 pb-5 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-300 p-[2px] shadow-[0_0_15px_rgba(245,158,11,0.4)]">
              <img
                src="/images/logo.png"
                alt="নামোশংকরবাটি উচ্চ বিদ্যালয়"
                className="w-full h-full rounded-full object-cover bg-white"
              />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg text-white font-bengali">
                নামোশংকরবাটি উচ্চ বিদ্যালয়
              </h3>
              <p className="text-xs text-amber-400 font-bengali">
                স্থাপিত : ১৯২৭ • শতবর্ষ অফিশিয়াল প্রবেশপত্র (E-Pass)
              </p>
            </div>
          </div>

          <div className="text-right">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-green-500/20 text-green-400 border border-green-500/40 font-bengali">
              {registration.isCheckedIn ? "✓ প্রবেশ নিশ্চিত" : "নিবন্ধিত"}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
          {/* Left Details */}
          <div className="sm:col-span-2 space-y-3 font-bengali">
            <div>
              <span className="text-[11px] text-white/50 block">অংশগ্রহণকারীর পূর্ণ নাম</span>
              <h4 className="text-xl font-bold text-white tracking-wide">
                {registration.fullName}
              </h4>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <span className="text-[11px] text-white/50 block">নিবন্ধন নম্বর</span>
                <span className="text-sm font-bold font-mono text-amber-400">
                  {registration.registrationId}
                </span>
              </div>
              <div>
                <span className="text-[11px] text-white/50 block">মোবাইল নম্বর</span>
                <span className="text-sm font-medium font-mono text-white/90">
                  {registration.mobileNumber}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {registration.passingYear && (
                <div>
                  <span className="text-[11px] text-white/50 block">এসএসসি/পাসের সাল</span>
                  <span className="text-sm font-semibold text-white">
                    {toBengaliNumerals(registration.passingYear)} ব্যাচ
                  </span>
                </div>
              )}
              <div>
                <span className="text-[11px] text-white/50 block">লিঙ্গ</span>
                <span className="text-sm text-white/90">
                  {genderLabel(registration.gender)}
                </span>
              </div>
            </div>

            {registration.profession && (
              <div>
                <span className="text-[11px] text-white/50 block">পেশা</span>
                <span className="text-xs text-white/80">{registration.profession}</span>
              </div>
            )}

            <div>
              <span className="text-[11px] text-white/50 block">বর্তমান ঠিকানা</span>
              <span className="text-xs text-white/70 line-clamp-1">
                {registration.currentAddress}
              </span>
            </div>
          </div>

          {/* Right QR Code Box */}
          <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white text-slate-950 shadow-xl border-2 border-amber-400">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt="Registration QR Code"
                className="w-32 h-32 object-contain"
              />
            ) : (
              <div className="w-32 h-32 bg-gray-100 animate-pulse rounded-lg flex items-center justify-center text-xs text-gray-400">
                QR লোড হচ্ছে...
              </div>
            )}
            <span className="text-[10px] font-mono font-bold text-slate-700 mt-1">
              গেটে স্ক্যান করুন
            </span>
          </div>
        </div>

        {/* Card Footer */}
        <div className="mt-6 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] font-bengali text-white/50 gap-2">
          <span>📍 অনুষ্ঠানস্থল: বিদ্যালয় প্রাঙ্গণ, চাঁপাইনবাবগঞ্জ</span>
          <span>📅 তারিখ: ৩১ ডিসেম্বর ২০২৬ | সময়: সকাল ৮:৩০</span>
        </div>
      </div>
    </div>
  );
}
