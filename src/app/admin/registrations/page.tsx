"use client";

import { useState, useEffect } from "react";
import { RegistrationItem } from "@/lib/data-store";
import { toBengaliNumerals, genderLabel } from "@/lib/utils";
import RegistrationCard from "@/components/RegistrationCard";
import * as XLSX from "xlsx";
import toast from "react-hot-toast";

export default function AdminRegistrationsPage() {
  const [registrations, setRegistrations] = useState<RegistrationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [checkinFilter, setCheckinFilter] = useState("all");
  const [selectedPass, setSelectedPass] = useState<RegistrationItem | null>(null);

  const fetchRegistrations = async () => {
    try {
      let url = `/api/admin/registrations?`;
      if (search) url += `search=${encodeURIComponent(search)}&`;
      if (checkinFilter !== "all") url += `checkin=${checkinFilter}&`;

      const res = await fetch(url);
      const data = await res.json();
      if (res.ok && data.registrations) {
        setRegistrations(data.registrations);
      }
    } catch {
      toast.error("তথ্য লোড করতে ব্যর্থ হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
  }, [search, checkinFilter]);

  const handleToggleCheckIn = async (id: string) => {
    try {
      const res = await fetch("/api/admin/registrations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, action: "toggle_checkin" }),
      });
      if (res.ok) {
        toast.success("চেক-ইন স্ট্যাটাস হালনাগাদ হয়েছে");
        fetchRegistrations();
      }
    } catch {
      toast.error("ব্যর্থ হয়েছে");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("আপনি কি নিশ্চিত এই নিবন্ধনটি মুছে ফেলতে চান?")) return;

    try {
      const res = await fetch(`/api/admin/registrations?id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("নিবন্ধন মুছে ফেলা হয়েছে");
        fetchRegistrations();
      }
    } catch {
      toast.error("মুছে ফেলতে ব্যর্থ হয়েছে");
    }
  };

  const handleExportExcel = () => {
    try {
      const rows = registrations.map((r) => ({
        "রেজিস্ট্রেশন আইডি": r.registrationId,
        "নাম": r.fullName,
        "মোবাইল নম্বর": r.mobileNumber,
        "ইমেইল": r.email || "",
        "লিঙ্গ": genderLabel(r.gender),
        "পাসের সাল/ব্যাচ": r.passingYear || "",
        "পেশা": r.profession || "",
        "টি-শার্ট সাইজ": r.tshirtSize || "",
        "বর্তমান ঠিকানা": r.currentAddress,
        "চেক-ইন অবস্থা": r.isCheckedIn ? "Checked In" : "Not Checked",
        "চেক-ইন সময়": r.checkedInAt ? new Date(r.checkedInAt).toLocaleString("bn-BD") : "",
        "নিবন্ধনের তারিখ": new Date(r.createdAt).toLocaleString("bn-BD"),
      }));

      const worksheet = XLSX.utils.json_to_sheet(rows);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Registrations");
      XLSX.writeFile(workbook, `NSH100_Registrations_${Date.now()}.xlsx`);
      toast.success("এক্সেল ফাইল সফলভাবে ডাউনলোড হয়েছে!");
    } catch {
      toast.error("এক্সেল এক্সপোর্ট করতে ব্যর্থ হয়েছে।");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">অংশগ্রহণকারী নিবন্ধন তালিকা</h1>
          <p className="text-xs text-white/60 mt-1">
            মোট উপস্থিতি: {toBengaliNumerals(registrations.length)} জন নিবন্ধিত
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleExportExcel}
            className="px-4 py-2.5 rounded-xl bg-green-600 hover:bg-green-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>📥</span>
            <span>Excel Export (.xlsx)</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sm:col-span-2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="নাম, মোবাইল বা আইডি দিয়ে অনুসন্ধান করুন..."
            className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-white/40 text-xs focus:outline-none focus:border-amber-400"
          />
        </div>

        <div>
          <select
            value={checkinFilter}
            onChange={(e) => setCheckinFilter(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-[#0c0a33] border border-white/15 text-white text-xs focus:outline-none focus:border-amber-400"
          >
            <option value="all">সকল চেক-ইন অবস্থা</option>
            <option value="checked">প্রবেশ নিশ্চিত (Checked In)</option>
            <option value="unchecked">প্রবেশ বাকি (Not Checked)</option>
          </select>
        </div>
      </div>

      {/* Registrations Data Table */}
      <div className="rounded-3xl bg-[#0c0a33] border border-white/10 overflow-hidden shadow-xl">
        {loading ? (
          <div className="text-center py-16 text-white/50">তথ্য লোড হচ্ছে...</div>
        ) : registrations.length === 0 ? (
          <div className="text-center py-16 text-white/50">কোন তথ্য পাওয়া যায়নি।</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-white/5 text-white/60 uppercase font-semibold border-b border-white/10">
                <tr>
                  <th className="p-4">আইডি</th>
                  <th className="p-4">নাম</th>
                  <th className="p-4">মোবাইল</th>
                  <th className="p-4">ব্যাচ</th>
                  <th className="p-4">টি-শার্ট</th>
                  <th className="p-4">ঠিকানা</th>
                  <th className="p-4">চেক-ইন অবস্থা</th>
                  <th className="p-4 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white/80">
                {registrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-white/[0.02]">
                    <td className="p-4 font-mono font-bold text-amber-400 whitespace-nowrap">
                      {reg.registrationId}
                    </td>
                    <td className="p-4 font-semibold text-white whitespace-nowrap">
                      {reg.fullName}
                    </td>
                    <td className="p-4 font-mono whitespace-nowrap">{reg.mobileNumber}</td>
                    <td className="p-4 whitespace-nowrap">
                      {reg.passingYear ? `${toBengaliNumerals(reg.passingYear)} ব্যাচ` : "—"}
                    </td>
                    <td className="p-4 font-mono font-bold text-amber-300">
                      {reg.tshirtSize || "L"}
                    </td>
                    <td className="p-4 text-white/60 max-w-xs truncate">{reg.currentAddress}</td>
                    <td className="p-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          reg.isCheckedIn
                            ? "bg-green-500/20 text-green-400 border border-green-500/30"
                            : "bg-amber-500/15 text-amber-300 border border-amber-500/30"
                        }`}
                      >
                        {reg.isCheckedIn ? "✓ প্রবেশ নিশ্চিত" : "অপেক্ষমান"}
                      </span>
                    </td>
                    <td className="p-4 text-right whitespace-nowrap space-x-2">
                      <button
                        onClick={() => setSelectedPass(reg)}
                        className="px-2.5 py-1 rounded-lg bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 font-semibold cursor-pointer"
                        title="ই-পাস দেখুন"
                      >
                        পাস
                      </button>
                      <button
                        onClick={() => handleToggleCheckIn(reg.id)}
                        className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold cursor-pointer"
                      >
                        {reg.isCheckedIn ? "আনচেক" : "চেক-ইন"}
                      </button>
                      <button
                        onClick={() => handleDelete(reg.id)}
                        className="px-2.5 py-1 rounded-lg bg-red-500/20 text-red-300 hover:bg-red-500/30 cursor-pointer"
                        title="মুছে ফেলুন"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* View Pass Modal */}
      {selectedPass && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="relative w-full max-w-xl">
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
