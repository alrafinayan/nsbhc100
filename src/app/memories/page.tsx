"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MemorySubmitModal from "@/components/MemorySubmitModal";
import { MemoryItem } from "@/lib/data-store";
import { toBengaliNumerals } from "@/lib/utils";

export default function MemoriesPage() {
  const [memories, setMemories] = useState<MemoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const fetchMemories = async () => {
    try {
      const res = await fetch("/api/memories");
      const data = await res.json();
      if (res.ok && data.memories) {
        setMemories(data.memories);
      }
    } catch {
      console.error("Failed to load memories");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMemories();
  }, []);

  return (
    <div className="min-h-screen bg-[#07061e] text-white selection:bg-amber-500/30 selection:text-white font-bengali">
      <Navbar />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase mb-3">
              <span>💭</span>
              <span>স্মৃতিচারণ প্রাচীর • Memory Wall</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white">
              ফিরে দেখা সোনালী দিনগুলো
            </h1>
            <p className="text-white/60 text-sm sm:text-base mt-2">
              বিদ্যালয় জীবনের দুষ্টুমি, প্রিয় শিক্ষক, ক্লাসরুম, টিফিন পর্ব আর খেলার মাঠের মধুর স্মৃতিকথা
            </p>
          </div>

          <button
            onClick={() => setModalOpen(true)}
            className="btn-primary text-sm !py-3 !px-6 cursor-pointer whitespace-nowrap"
          >
            ✍️ আপনার স্মৃতি শেয়ার করুন
          </button>
        </div>

        {/* Memories Grid */}
        {loading ? (
          <div className="text-center py-20 text-white/50">স্মৃতি লোড হচ্ছে...</div>
        ) : memories.length === 0 ? (
          <div className="text-center py-16 p-8 rounded-3xl bg-white/[0.02] border border-white/10 text-white/60">
            এখনও কোনো স্মৃতি প্রকাশিত হয়নি। আপনিই প্রথম স্মৃতিচারণ লিখে প্রাচীর সাজান!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {memories.map((mem) => (
              <div
                key={mem.id}
                className="p-6 rounded-3xl bg-gradient-to-br from-[#0c0a33] to-[#07061e] border border-amber-500/20 hover:border-amber-500/50 transition-all duration-300 shadow-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    {mem.passingYear ? (
                      <span className="px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 font-bold text-xs font-mono">
                        {toBengaliNumerals(parseInt(mem.passingYear) || 0)} ব্যাচ
                      </span>
                    ) : (
                      <span className="text-xs text-amber-400/70">স্মৃতিকথা</span>
                    )}
                    <span className="text-xl">🌸</span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                    {mem.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-white/70 leading-relaxed italic whitespace-pre-line mb-4">
                    "{mem.description}"
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="font-semibold text-amber-300">
                    — {mem.fullName}
                  </span>
                  <span className="text-[11px] text-white/40">
                    {new Date(mem.createdAt).toLocaleDateString("bn-BD")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <MemorySubmitModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSuccess={fetchMemories}
      />

      <Footer />
    </div>
  );
}
