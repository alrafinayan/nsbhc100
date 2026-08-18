"use client";

import { useState, useEffect, useRef } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import { RegistrationItem } from "@/lib/data-store";
import RegistrationCard from "@/components/RegistrationCard";
import toast from "react-hot-toast";

export default function AdminScannerPage() {
  const [manualInput, setManualInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [scannedAttendee, setScannedAttendee] = useState<RegistrationItem | null>(null);
  const [lastMessage, setLastMessage] = useState<string | null>(null);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const scanner = new Html5QrcodeScanner(
          "admin-scanner-box",
          {
            fps: 10,
            qrbox: { width: 260, height: 260 },
            rememberLastUsedCamera: true,
          },
          false
        );

        scanner.render(
          (text) => {
            playBeep(true);
            handleCheckInProcess(text);
          },
          () => {}
        );

        scannerRef.current = scanner;
      } catch (err) {
        console.error("Scanner error:", err);
      }
    }, 400);

    return () => {
      clearTimeout(timer);
      if (scannerRef.current) {
        scannerRef.current.clear().catch(() => {});
      }
    };
  }, []);

  const playBeep = (success = true) => {
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = success ? "sine" : "sawtooth";
      osc.frequency.setValueAtTime(success ? 880 : 300, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (success ? 0.15 : 0.4));
    } catch {}
  };

  const handleCheckInProcess = async (identifier: string) => {
    if (!identifier.trim() || loading) return;
    setLoading(true);

    try {
      const res = await fetch("/api/admin/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: identifier.trim() }),
      });

      const data = await res.json();

      if (res.ok) {
        setScannedAttendee(data.registration);
        setLastMessage(`✓ সফল চেক-ইন: ${data.registration.fullName}`);
        toast.success(data.message || "চেক-ইন সফল হয়েছে!");
      } else if (res.status === 409) {
        playBeep(false);
        setScannedAttendee(data.registration);
        setLastMessage(`⚠️ ডুপ্লিকেট স্ক্যান: ইতোমধ্যে চেক-ইন করা হয়েছে!`);
        toast.error(data.error || "ইতোমধ্যেই চেক-ইন করা!");
      } else {
        playBeep(false);
        setLastMessage(`❌ ত্রুটি: ${data.error}`);
        toast.error(data.error || "নিবন্ধন খুঁজে পাওয়া যায়নি!");
      }
    } catch {
      playBeep(false);
      toast.error("চেক-ইন প্রক্রিয়াকরণে সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <span>📷</span>
          <span>লাইভ QR কোড স্ক্যানার ও প্রবেশ ডেস্ক</span>
        </h1>
        <p className="text-xs text-white/60 mt-1">
          অনুষ্ঠানস্থলের গেট এন্ট্রি বুথে আগত অতিথিদের কিউআর কোড স্ক্যান করে তাৎক্ষণিক প্রবেশ নিশ্চিত করুন
        </p>
      </div>

      {/* Camera & Scanner Box */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-3xl bg-[#0c0a33] border border-amber-500/30 p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-amber-400 flex items-center gap-2">
            <span>📹</span>
            <span>ক্যামেরা স্ক্যানার (Live Camera Feed)</span>
          </h3>

          <div className="overflow-hidden rounded-2xl bg-black/40 border border-white/10 p-2">
            <div id="admin-scanner-box" className="w-full text-slate-900" />
          </div>

          {/* Manual Input Fallback */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleCheckInProcess(manualInput);
              setManualInput("");
            }}
            className="space-y-2 pt-2"
          >
            <label className="block text-xs text-white/70">
              অথবা হাতে লিখে চেক-ইন করুন:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={manualInput}
                onChange={(e) => setManualInput(e.target.value)}
                placeholder="রেজিস্ট্রেশন আইডি / মোবাইল"
                className="flex-1 px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-xs focus:outline-none focus:border-amber-400 font-mono"
              />
              <button
                type="submit"
                disabled={loading}
                className="btn-primary !py-2.5 !px-5 text-xs font-bold disabled:opacity-50"
              >
                চেক-ইন
              </button>
            </div>
          </form>

          {lastMessage && (
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-center font-bold text-amber-300 animate-fadeIn">
              {lastMessage}
            </div>
          )}
        </div>

        {/* Scanned Attendee Card Display */}
        <div className="rounded-3xl bg-[#0c0a33] border border-white/10 p-6 shadow-xl space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <span>👤</span>
              <span>সর্বশেষ স্ক্যানকৃত অংশগ্রহণকারীর তথ্য</span>
            </h3>

            {scannedAttendee ? (
              <div className="space-y-4 animate-fadeIn">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-amber-400 text-sm">
                      {scannedAttendee.registrationId}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/30">
                      ✓ প্রবেশ নিশ্চিত
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-white">
                    {scannedAttendee.fullName}
                  </h4>

                  <div className="grid grid-cols-2 gap-2 text-xs text-white/70 pt-2 border-t border-white/10">
                    <p>📱 {scannedAttendee.mobileNumber}</p>
                    <p>
                      🎓 {scannedAttendee.passingYear ? `${scannedAttendee.passingYear} ব্যাচ` : "সাধারণ"}
                    </p>
                    <p>👕 টি-শার্ট: <strong className="text-amber-300">{scannedAttendee.tshirtSize || "L"}</strong></p>
                    <p>📍 {scannedAttendee.currentAddress}</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-300 text-xs text-center font-semibold">
                  🎁 উপহার সামগ্রী ও ব্যাজ প্রদান করুন!
                </div>
              </div>
            ) : (
              <div className="text-center py-20 text-white/40 text-xs space-y-2">
                <span className="text-4xl block">🎫</span>
                <p>এখনও কোনো কার্ড স্ক্যান করা হয়নি।</p>
                <p>ক্যামেরার সামনে QR কোড ধরুন অথবা আইডি লিখে সাবমিট করুন।</p>
              </div>
            )}
          </div>

          {scannedAttendee && (
            <button
              onClick={() => setScannedAttendee(null)}
              className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-white transition-colors"
            >
              পরবর্তী স্ক্যানের জন্য প্রস্তুত হন
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
