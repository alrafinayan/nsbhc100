"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegistrationCard from "@/components/RegistrationCard";
import { RegistrationItem } from "@/lib/data-store";
import toast from "react-hot-toast";

function VerifyContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [registration, setRegistration] = useState<RegistrationItem | null>(null);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    const idFromUrl = searchParams.get("id") || searchParams.get("mobile");
    if (idFromUrl) {
      setQuery(idFromUrl);
      handleSearch(idFromUrl);
    }
  }, [searchParams]);

  const handleSearch = async (searchTerm?: string) => {
    const term = searchTerm || query;
    if (!term.trim()) {
      toast.error("মোবাইল নম্বর অথবা নিবন্ধন আইডি লিখুন");
      return;
    }

    setLoading(true);
    setSearched(true);
    try {
      const res = await fetch(`/api/verify?query=${encodeURIComponent(term.trim())}`);
      const data = await res.json();

      if (res.ok && data.registration) {
        setRegistration(data.registration);
        toast.success("নিবন্ধন খুঁজে পাওয়া গেছে!");
      } else {
        setRegistration(null);
        toast.error(data.error || "কোন নিবন্ধন খুঁজে পাওয়া যায়নি।");
      }
    } catch {
      setRegistration(null);
      toast.error("যাচাইকরণে সার্ভার সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase mb-3">
          <span>🔍</span>
          <span>নিবন্ধন যাচাই ও প্রবেশপত্র ডাউনলোড</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-3">
          আপনার ই-পাস খুঁজুন
        </h1>
        <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
          আপনার নিবন্ধিত মোবাইল নম্বর অথবা নিবন্ধন আইডি (যেমন: NSH-100-00001) দিয়ে অনুসন্ধান করুন।
        </p>
      </div>

      {/* Search Bar Box */}
      <div className="max-w-2xl mx-auto mb-10 rounded-2xl bg-white/[0.04] border border-amber-500/30 p-4 sm:p-6 shadow-xl">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="মোবাইল নম্বর (017...) অথবা NSH-100-XXXXX"
            className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 font-mono"
          />
          <button
            type="submit"
            disabled={loading}
            className="btn-primary !py-3 !px-6 text-sm font-bold cursor-pointer disabled:opacity-50 whitespace-nowrap"
          >
            {loading ? "অনুসন্ধান চলছে..." : "ই-পাস দেখুন"}
          </button>
        </form>
      </div>

      {/* Search Results */}
      {registration ? (
        <div className="space-y-6 animate-fadeIn">
          <RegistrationCard
            registration={registration}
            onClose={() => setRegistration(null)}
          />
        </div>
      ) : searched && !loading ? (
        <div className="max-w-md mx-auto text-center p-8 rounded-2xl bg-red-500/10 border border-red-500/20 text-white/80 space-y-3">
          <span className="text-3xl">⚠️</span>
          <h4 className="font-bold text-white text-base">নিবন্ধন পাওয়া যায়নি</h4>
          <p className="text-xs text-white/60">
            প্রদত্ত তথ্য দিয়ে কোন নিবন্ধন খুঁজে পাওয়া যায়নি। অনুগ্রহ করে সঠিক মোবাইল নম্বর বা আইডি নিশ্চিত করুন অথবা নতুন নিবন্ধন করুন।
          </p>
          <div className="pt-2">
            <a href="/register" className="btn-primary text-xs !py-2 !px-4">
              অনলাইনে নিবন্ধন করুন
            </a>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export default function VerifyPage() {
  return (
    <div className="min-h-screen bg-[#07061e] text-white selection:bg-amber-500/30 selection:text-white font-bengali">
      <Navbar />
      <Suspense fallback={<div className="text-center py-40 text-white/50">ই-পাস লোড হচ্ছে...</div>}>
        <VerifyContent />
      </Suspense>
      <Footer />
    </div>
  );
}
