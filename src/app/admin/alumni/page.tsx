"use client";

import { useState, useEffect } from "react";
import { AlumniItem } from "@/lib/data-store";
import { toBengaliNumerals, genderLabel } from "@/lib/utils";
import toast from "react-hot-toast";

export default function AdminAlumniPage() {
  const [alumni, setAlumni] = useState<AlumniItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchAlumni = async () => {
    try {
      const res = await fetch("/api/admin/alumni");
      const data = await res.json();
      if (res.ok && data.alumni) {
        setAlumni(data.alumni);
      }
    } catch {
      toast.error("তথ্য লোড করতে ব্যর্থ হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlumni();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">প্রাক্তন শিক্ষার্থী ডিরেক্টরি ব্যবস্থাপনা</h1>
        <p className="text-xs text-white/60 mt-1">
          মোট নিবন্ধিত প্রাক্তন শিক্ষার্থী: {toBengaliNumerals(alumni.length)} জন
        </p>
      </div>

      <div className="rounded-3xl bg-[#0c0a33] border border-white/10 overflow-hidden shadow-xl">
        {loading ? (
          <div className="text-center py-16 text-white/50">তথ্য লোড হচ্ছে...</div>
        ) : alumni.length === 0 ? (
          <div className="text-center py-16 text-white/50">কোন প্রাক্তন শিক্ষার্থীর তথ্য নেই।</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-white/60 uppercase font-semibold border-b border-white/10">
                <tr>
                  <th className="p-4">নাম</th>
                  <th className="p-4">মোবাইল</th>
                  <th className="p-4">পাসের সাল/ব্যাচ</th>
                  <th className="p-4">পেশা ও পদবী</th>
                  <th className="p-4">প্রতিষ্ঠান</th>
                  <th className="p-4">ঠিকানা</th>
                  <th className="p-4">স্ট্যাটাস</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {alumni.map((alm) => (
                  <tr key={alm.id} className="hover:bg-white/[0.02]">
                    <td className="p-4 font-semibold text-white">{alm.fullName}</td>
                    <td className="p-4 font-mono">{alm.mobileNumber}</td>
                    <td className="p-4 font-mono font-bold text-amber-400">
                      {toBengaliNumerals(alm.passingYear)} ব্যাচ
                    </td>
                    <td className="p-4">{alm.profession || "—"}</td>
                    <td className="p-4">{alm.organization || "—"}</td>
                    <td className="p-4 text-white/60">{alm.currentAddress}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-green-500/20 text-green-400 border border-green-500/30">
                        সক্রিয় সদস্য
                      </span>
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
