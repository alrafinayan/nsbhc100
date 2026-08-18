"use client";

import { useState, useEffect } from "react";
import { MemoryItem } from "@/lib/data-store";
import { toBengaliNumerals } from "@/lib/utils";
import toast from "react-hot-toast";

export default function AdminMemoriesPage() {
  const [memories, setMemories] = useState<MemoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMemories = async () => {
    try {
      const res = await fetch("/api/admin/memories");
      const data = await res.json();
      if (res.ok && data.memories) {
        setMemories(data.memories);
      }
    } catch {
      toast.error("তথ্য লোড করতে ব্যর্থ হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMemories();
  }, []);

  const handleStatus = async (id: string, status: "APPROVED" | "REJECTED", isFeatured?: boolean) => {
    try {
      const res = await fetch("/api/admin/memories", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status, isFeatured }),
      });
      if (res.ok) {
        toast.success("মডারেশন সম্পন্ন হয়েছে!");
        fetchMemories();
      }
    } catch {
      toast.error("ব্যর্থ হয়েছে");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">স্মৃতি প্রাচীর মডারেশন প্যানেল</h1>
        <p className="text-xs text-white/60 mt-1">
          অংশগ্রহণকারী ও প্রাক্তন শিক্ষার্থীদের জমা দেওয়া স্মৃতিকথা প্রকাশ ও নিয়ন্ত্রণ
        </p>
      </div>

      <div className="rounded-3xl bg-[#0c0a33] border border-white/10 overflow-hidden shadow-xl">
        {loading ? (
          <div className="text-center py-16 text-white/50">তথ্য লোড হচ্ছে...</div>
        ) : memories.length === 0 ? (
          <div className="text-center py-16 text-white/50">কোন স্মৃতিচারণ পাওয়া যায়নি।</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-white/60 uppercase font-semibold border-b border-white/10">
                <tr>
                  <th className="p-4">লেখক</th>
                  <th className="p-4">ব্যাচ</th>
                  <th className="p-4">শিরোনাম</th>
                  <th className="p-4">বিবরণ</th>
                  <th className="p-4">স্ট্যাটাস</th>
                  <th className="p-4 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {memories.map((mem) => (
                  <tr key={mem.id} className="hover:bg-white/[0.02]">
                    <td className="p-4 font-semibold text-white whitespace-nowrap">{mem.fullName}</td>
                    <td className="p-4 font-mono font-bold text-amber-400 whitespace-nowrap">
                      {mem.passingYear ? `${toBengaliNumerals(parseInt(mem.passingYear) || 0)}` : "—"}
                    </td>
                    <td className="p-4 font-bold text-white max-w-xs truncate">{mem.title}</td>
                    <td className="p-4 text-white/70 max-w-md line-clamp-2">{mem.description}</td>
                    <td className="p-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          mem.status === "APPROVED"
                            ? "bg-green-500/20 text-green-400 border border-green-500/30"
                            : "bg-red-500/20 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {mem.status === "APPROVED" ? "অনুমোদিত" : "প্রত্যাখ্যাত"}
                      </span>
                    </td>
                    <td className="p-4 text-right whitespace-nowrap space-x-2">
                      <button
                        onClick={() => handleStatus(mem.id, "APPROVED", true)}
                        className="px-2 py-1 rounded-lg bg-amber-500/20 text-amber-300 font-semibold cursor-pointer"
                        title="মূল পাতায় ফিচার করুন"
                      >
                        ⭐ ফিচার
                      </button>
                      <button
                        onClick={() => handleStatus(mem.id, "APPROVED")}
                        className="px-2.5 py-1 rounded-lg bg-green-500/20 text-green-400 font-semibold cursor-pointer"
                      >
                        ✓ অনুমোদন
                      </button>
                      <button
                        onClick={() => handleStatus(mem.id, "REJECTED")}
                        className="px-2.5 py-1 rounded-lg bg-red-500/20 text-red-400 font-semibold cursor-pointer"
                      >
                        ✕ বাতিল
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
