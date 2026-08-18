"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, X, Smartphone, Share2, PlusSquare } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function AppInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    // Check if already in standalone app mode
    const inStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;

    setIsStandalone(inStandalone);
    if (inStandalone) return;

    // Detect iOS
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIosDevice = /iphone|ipad|ipod/.test(userAgent);
    setIsIOS(isIosDevice);

    const dismissed = sessionStorage.getItem("nsh100_install_dismissed");
    if (dismissed) return;

    // Android/Desktop PWA install prompt handler
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setShowPrompt(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    // Show prompt after a short delay on iOS if not dismissed
    if (isIosDevice && !inStandalone && !dismissed) {
      const timer = setTimeout(() => {
        setShowPrompt(true);
      }, 4000);
      return () => clearTimeout(timer);
    }

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === "accepted") {
        setShowPrompt(false);
      }
      setDeferredPrompt(null);
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setShowIOSGuide(false);
    sessionStorage.setItem("nsh100_install_dismissed", "true");
  };

  if (isStandalone || !showPrompt) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 50, opacity: 0 }}
        className="fixed bottom-20 sm:bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-40"
      >
        <div className="relative rounded-2xl bg-gradient-to-r from-navy-950/95 via-indigo-950/95 to-slate-950/95 backdrop-blur-2xl border border-amber-500/40 p-4 shadow-[0_15px_40px_rgba(0,0,0,0.6)] flex items-center justify-between gap-3.5">
          {/* Glowing Aura */}
          <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-amber-500/30 via-rose-500/20 to-indigo-500/30 blur-sm -z-10" />

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 p-0.5 flex-shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.4)]">
              <img
                src="/images/logo.png"
                alt="NSH 100 App"
                className="w-full h-full object-cover rounded-[10px] bg-white"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="text-sm font-extrabold text-white">
                  NSH 100 মোবাইল অ্যাপ
                </h4>
                <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  PWA
                </span>
              </div>
              <p className="text-[11px] text-white/70">
                ইন্টারনেট ছাড়াই ই-পাস দেখতে অ্যাপ ইনস্টল করুন
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={handleInstallClick}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-navy-950 font-black text-xs shadow-[0_0_15px_rgba(245,158,11,0.5)] transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>ইনস্টল</span>
            </button>
            <button
              onClick={handleDismiss}
              className="p-1 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              title="বন্ধ করুন"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* iOS Guide Modal */}
        {showIOSGuide && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-2 p-4 rounded-2xl bg-[#090b20] border border-amber-500/30 text-white text-xs space-y-2 shadow-2xl"
          >
            <div className="flex justify-between items-center font-bold text-amber-300">
              <span className="flex items-center gap-1">
                <Smartphone className="w-4 h-4" /> আইফোনে ইনস্টল করার নিয়ম:
              </span>
              <button
                onClick={() => setShowIOSGuide(false)}
                className="text-white/50 hover:text-white"
              >
                ✕
              </button>
            </div>
            <ol className="list-decimal list-inside space-y-1.5 text-white/80 text-[11px]">
              <li className="flex items-center gap-1">
                Safari ব্রাউজারের নিচে <Share2 className="w-3.5 h-3.5 text-amber-400 inline" /> (Share) বাটনে চাপ দিন।
              </li>
              <li className="flex items-center gap-1">
                একটু নিচে স্ক্রোল করে <PlusSquare className="w-3.5 h-3.5 text-amber-400 inline" /> <b>&quot;Add to Home Screen&quot;</b> চাপুন।
              </li>
              <li>উপরে ডানে <b>&quot;Add&quot;</b> চাপলেই অ্যাপ হোমস্ক্রিনে চলে আসবে!</li>
            </ol>
          </motion.div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
