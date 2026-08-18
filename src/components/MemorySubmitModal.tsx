"use client";

import { useState } from "react";
import toast from "react-hot-toast";

interface MemorySubmitModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function MemorySubmitModal({ isOpen, onClose, onSuccess }: MemorySubmitModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    passingYear: "",
    title: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.title || !formData.description) {
      toast.error("দয়া করে সবগুলো আবশ্যকীয় তথ্য দিন।");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/memories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || "আপনার স্মৃতিচারণ সফলভাবে প্রকাশিত হয়েছে!");
        setFormData({ fullName: "", passingYear: "", title: "", description: "" });
        onSuccess();
        onClose();
      } else {
        toast.error(data.error || "স্মৃতি জমা দিতে ব্যর্থ হয়েছে।");
      }
    } catch {
      toast.error("সার্ভারে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#0c0a33] border border-amber-500/30 p-6 sm:p-8 shadow-[0_0_50px_rgba(245,158,11,0.2)] text-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-xl">✍️</span>
            <h3 className="font-bold text-lg sm:text-xl font-bengali text-white">
              আপনার ফেলে আসা সোনালী স্মৃতি লিখুন
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 font-bengali">
          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">
              আপনার নাম <span className="text-amber-400">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder="যেমন: ডা: মো: শফিউল আলম"
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">
              এসএসসি বা পাসের সাল / ব্যাচ
            </label>
            <input
              type="number"
              min="1930"
              max="2030"
              value={formData.passingYear}
              onChange={(e) => setFormData({ ...formData, passingYear: e.target.value })}
              placeholder="যেমন: 1998"
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">
              স্মৃতির শিরোনাম <span className="text-amber-400">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="যেমন: স্কুলের বটগাছ আর বন্ধুদের আড্ডা"
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/70 mb-1.5">
              স্মৃতিচারণের বিস্তারিত বিবরণ <span className="text-amber-400">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="স্কুলের প্রিয় শিক্ষক, ক্লাসরুম, টিফিন পর্ব বা ক্রীড়া প্রতিযোগিতার কোনো অবিস্মরণীয় ঘটনা লিখুন..."
              className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-sm focus:outline-none focus:border-amber-400 resize-none"
            />
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold transition-colors"
            >
              বাতিল
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary !py-2.5 !px-6 text-sm font-semibold cursor-pointer disabled:opacity-50"
            >
              {loading ? "জমা হচ্ছে..." : "স্মৃতি প্রাচীরে প্রকাশ করুন"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
