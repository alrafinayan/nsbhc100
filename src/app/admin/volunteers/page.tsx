"use client";

import { useState, useEffect } from "react";
import { VolunteerItem } from "@/lib/data-store";
import { deptLabel } from "@/lib/utils";
import toast from "react-hot-toast";

export default function AdminVolunteersPage() {
  const [volunteers, setVolunteers] = useState<VolunteerItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVol, setSelectedVol] = useState<VolunteerItem | null>(null);

  const [dutyForm, setDutyForm] = useState({
    dutyTime: "",
    dutyLocation: "",
    instructions: "",
  });

  const fetchVolunteers = async () => {
    try {
      const res = await fetch("/api/admin/volunteers");
      const data = await res.json();
      if (res.ok && data.volunteers) {
        setVolunteers(data.volunteers);
      }
    } catch {
      toast.error("তথ্য লোড করতে ব্যর্থ হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const handleStatusUpdate = async (
    id: string,
    status: "APPROVED" | "REJECTED" | "PENDING",
    dutyTime?: string,
    dutyLocation?: string,
    instructions?: string
  ) => {
    try {
      const res = await fetch("/api/admin/volunteers", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status, dutyTime, dutyLocation, instructions }),
      });

      if (res.ok) {
        toast.success(`স্ট্যাটাস: ${status === "APPROVED" ? "অনুমোদিত" : "প্রত্যাখ্যাত"}`);
        setSelectedVol(null);
        fetchVolunteers();
      }
    } catch {
      toast.error("ব্যর্থ হয়েছে");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">স্বেচ্ছাসেবক ব্যবস্থাপনা</h1>
          <p className="text-xs text-white/60 mt-1">
            আবেদন অনুমোদন, দায়িত্ব বণ্টন ও নির্দেশনা প্রদান
          </p>
        </div>
      </div>

      <div className="rounded-3xl bg-[#0c0a33] border border-white/10 overflow-hidden shadow-xl">
        {loading ? (
          <div className="text-center py-16 text-white/50">তথ্য লোড হচ্ছে...</div>
        ) : volunteers.length === 0 ? (
          <div className="text-center py-16 text-white/50">কোন স্বেচ্ছাসেবক আবেদন নেই।</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-white/60 uppercase font-semibold border-b border-white/10">
                <tr>
                  <th className="p-4">আইডি</th>
                  <th className="p-4">নাম</th>
                  <th className="p-4">মোবাইল</th>
                  <th className="p-4">বিভাগ</th>
                  <th className="p-4">দায়িত্ব সময়/স্থান</th>
                  <th className="p-4">স্ট্যাটাস</th>
                  <th className="p-4 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {volunteers.map((vol) => (
                  <tr key={vol.id} className="hover:bg-white/[0.02]">
                    <td className="p-4 font-mono font-bold text-amber-400 whitespace-nowrap">
                      {vol.volunteerId}
                    </td>
                    <td className="p-4 font-semibold text-white whitespace-nowrap">
                      {vol.fullName}
                    </td>
                    <td className="p-4 font-mono whitespace-nowrap">{vol.mobileNumber}</td>
                    <td className="p-4 whitespace-nowrap">
                      <span className="px-2 py-1 rounded-md bg-white/10 text-white font-medium">
                        {deptLabel(vol.department)}
                      </span>
                    </td>
                    <td className="p-4 text-xs text-white/70 max-w-xs truncate">
                      {vol.dutyTime ? `${vol.dutyTime} | ${vol.dutyLocation || ""}` : "অনির্ধারিত"}
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          vol.status === "APPROVED"
                            ? "bg-green-500/20 text-green-400 border border-green-500/30"
                            : vol.status === "REJECTED"
                            ? "bg-red-500/20 text-red-400 border border-red-500/30"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/30"
                        }`}
                      >
                        {vol.status === "APPROVED"
                          ? "অনুমোদিত"
                          : vol.status === "REJECTED"
                          ? "প্রত্যাখ্যাত"
                          : "অপেক্ষমান"}
                      </span>
                    </td>
                    <td className="p-4 text-right whitespace-nowrap space-x-2">
                      <button
                        onClick={() => {
                          setSelectedVol(vol);
                          setDutyForm({
                            dutyTime: vol.dutyTime || "সকাল ০৮:০০ - দুপুর ০২:০০",
                            dutyLocation: vol.dutyLocation || "গেস্ট ম্যানেজমেন্ট বুথ",
                            instructions: vol.instructions || "অতিথিদের আসন গ্রহণে সহায়তা করুন।",
                          });
                        }}
                        className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 font-semibold"
                      >
                        দায়িত্ব দিন
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(vol.id, "APPROVED")}
                        className="px-2.5 py-1 rounded-lg bg-green-500/20 text-green-400 hover:bg-green-500/30 font-semibold"
                      >
                        ✓
                      </button>
                      <button
                        onClick={() => handleStatusUpdate(vol.id, "REJECTED")}
                        className="px-2.5 py-1 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 font-semibold"
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Duty Assignment Modal */}
      {selectedVol && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-3xl bg-[#0c0a33] border border-amber-500/30 p-6 sm:p-8 text-white space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-bold text-base">
                দায়িত্ব অর্পণ: {selectedVol.fullName} ({deptLabel(selectedVol.department)})
              </h3>
              <button
                onClick={() => setSelectedVol(null)}
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs font-bengali">
              <div>
                <label className="block text-white/70 mb-1">দায়িত্বের সময়সূচী</label>
                <input
                  type="text"
                  value={dutyForm.dutyTime}
                  onChange={(e) => setDutyForm({ ...dutyForm, dutyTime: e.target.value })}
                  placeholder="যেমন: সকাল ০৭:৩০ - দুপুর ০১:৩০"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white"
                />
              </div>

              <div>
                <label className="block text-white/70 mb-1">দায়িত্বের স্থান / বুথ</label>
                <input
                  type="text"
                  value={dutyForm.dutyLocation}
                  onChange={(e) => setDutyForm({ ...dutyForm, dutyLocation: e.target.value })}
                  placeholder="যেমন: গেট-১ নিবন্ধন ডেস্ক"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white"
                />
              </div>

              <div>
                <label className="block text-white/70 mb-1">বিশেষ নির্দেশনা</label>
                <textarea
                  rows={3}
                  value={dutyForm.instructions}
                  onChange={(e) => setDutyForm({ ...dutyForm, instructions: e.target.value })}
                  placeholder="স্বেচ্ছাসেবকের জন্য সুনির্দিষ্ট করণীয়..."
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  onClick={() => setSelectedVol(null)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white"
                >
                  বাতিল
                </button>
                <button
                  onClick={() =>
                    handleStatusUpdate(
                      selectedVol.id,
                      "APPROVED",
                      dutyForm.dutyTime,
                      dutyForm.dutyLocation,
                      dutyForm.instructions
                    )
                  }
                  className="btn-primary !py-2 !px-5 text-xs font-bold"
                >
                  অনুমোদন ও দায়িত্ব সংরক্ষণ
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
