"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { toBengaliNumerals } from "@/lib/utils";

type TabType = "settings" | "timeline" | "teachers" | "schedule" | "gallery";

export default function AdminContentPage() {
  const [activeTab, setActiveTab] = useState<TabType>("settings");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Content state
  const [settings, setSettings] = useState<any>({});
  const [timeline, setTimeline] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);
  const [schedule, setSchedule] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);

  // Modal forms state
  const [modalType, setModalType] = useState<TabType | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [formData, setFormData] = useState<any>({});

  const fetchContent = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/content");
      const data = await res.json();
      if (res.ok) {
        setSettings(data.settings || {});
        setTimeline(data.timeline || []);
        setTeachers(data.teachers || []);
        setSchedule(data.schedule || []);
        setGallery(data.gallery || []);
      }
    } catch {
      toast.error("তথ্য লোড করতে সমস্যা হয়েছে।");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContent();
  }, []);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        toast.success("ইভেন্ট ও সাধারণ তথ্য সফলভাবে সংরক্ষিত হয়েছে!");
      } else {
        toast.error("সংরক্ষণ ব্যর্থ হয়েছে।");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি");
    } finally {
      setSaving(false);
    }
  };

  const openModal = (type: TabType, item: any = null) => {
    setModalType(type);
    setEditingItem(item);
    setFormData(item || {});
  };

  const closeModal = () => {
    setModalType(null);
    setEditingItem(null);
    setFormData({});
  };

  const handleSaveItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalType) return;
    setSaving(true);

    try {
      const method = editingItem ? "PATCH" : "POST";
      const payload = editingItem
        ? { type: modalType, id: editingItem.id, data: formData }
        : { type: modalType, data: formData };

      const res = await fetch("/api/admin/content", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        toast.success(editingItem ? "তথ্য সফলভাবে আপডেট হয়েছে!" : "নতুন তথ্য যুক্ত হয়েছে!");
        closeModal();
        fetchContent();
      } else {
        toast.error("সংরক্ষণ করা যায়নি।");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteItem = async (type: TabType, id: string) => {
    if (!confirm("আপনি কি নিশ্চিতভাবে এই তথ্যটি মুছে ফেলতে চান?")) return;
    try {
      const res = await fetch(`/api/admin/content?type=${type}&id=${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        toast.success("সফলভাবে মুছে ফেলা হয়েছে!");
        fetchContent();
      }
    } catch {
      toast.error("মুছতে সমস্যা হয়েছে।");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-4">
        <div className="w-12 h-12 border-4 border-amber-400 border-t-transparent rounded-full animate-spin" />
        <p className="text-white/70 text-sm font-bengali">পেজ কনটেন্ট ডাটাবেজ থেকে লোড হচ্ছে...</p>
      </div>
    );
  }

  const tabs = [
    { id: "settings", label: "ইভেন্ট ও সাধারণ তথ্য", icon: "⚙️" },
    { id: "timeline", label: "১০০ বছরের টাইমলাইন", icon: "⏳", count: timeline.length },
    { id: "teachers", label: "শিক্ষক ও গুণীজন", icon: "👨‍🏫", count: teachers.length },
    { id: "schedule", label: "অনুষ্ঠানসূচী (Schedule)", icon: "📅", count: schedule.length },
    { id: "gallery", label: "ছবি ও ভিডিও গ্যালারি", icon: "🖼️", count: gallery.length },
  ];

  return (
    <div className="space-y-8 font-bengali">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            পেজ কনটেন্ট ম্যানেজমেন্ট (Page Content CMS)
          </h1>
          <p className="text-xs sm:text-sm text-white/60 mt-1">
            ওয়েবসাইটের সকল পেজের টেক্সট, টাইমলাইন, শিক্ষক তালিকা, অনুষ্ঠানসূচী ও গ্যালারি পরিবর্তন করুন
          </p>
        </div>

        <button
          onClick={fetchContent}
          className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-semibold flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <span>🔄</span>
          <span>রিফ্রেশ কনটেন্ট</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-white/5 border border-white/10">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id as TabType)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              activeTab === t.id
                ? "bg-gradient-to-r from-amber-500 to-amber-600 text-[#07061e] shadow-lg"
                : "text-white/70 hover:bg-white/5 hover:text-white"
            }`}
          >
            <span>{t.icon}</span>
            <span>{t.label}</span>
            {typeof t.count === "number" && (
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-black/20 text-white font-mono">
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab 1: General Event Settings */}
      {activeTab === "settings" && (
        <form onSubmit={handleSaveSettings} className="p-6 sm:p-8 rounded-3xl bg-[#0c0a33] border border-amber-500/30 shadow-xl space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <span>⚙️</span>
            <span>ওয়েবসাইটের প্রধান তথ্য ও সেটিংস সম্পাদনা</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-2">
                বিদ্যালয়ের নাম (বাংলা)
              </label>
              <input
                type="text"
                value={settings.schoolName || ""}
                onChange={(e) => setSettings({ ...settings, schoolName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:border-amber-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-2">
                অনুষ্ঠানের শিরোনাম
              </label>
              <input
                type="text"
                value={settings.eventName || ""}
                onChange={(e) => setSettings({ ...settings, eventName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:border-amber-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-2">
                উৎসবের স্লোগান / ট্যাগলাইন
              </label>
              <input
                type="text"
                value={settings.tagline || ""}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:border-amber-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-2">
                অনুষ্ঠানস্থল / ভেন্যু
              </label>
              <input
                type="text"
                value={settings.venue || ""}
                onChange={(e) => setSettings({ ...settings, venue: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:border-amber-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-2">
                সহায়তা হেল্পলাইন নম্বর
              </label>
              <input
                type="text"
                value={settings.contactPhone || ""}
                onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm font-mono focus:border-amber-400 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-2">
                অফিসিয়াল ইমেইল
              </label>
              <input
                type="email"
                value={settings.contactEmail || ""}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm font-mono focus:border-amber-400 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/80 mb-2">
              শতাব্দীর বার্তা ও শতবর্ষের সংক্ষিপ্ত বিবরণ (About Text)
            </label>
            <textarea
              rows={4}
              value={settings.aboutText || ""}
              onChange={(e) => setSettings({ ...settings, aboutText: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:border-amber-400 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="btn-primary !py-3.5 !px-8 text-sm font-bold cursor-pointer disabled:opacity-50"
          >
            {saving ? "সংরক্ষণ করা হচ্ছে..." : "পরিবর্তনগুলো সংরক্ষণ করুন"}
          </button>
        </form>
      )}

      {/* Tab 2: Timeline Management */}
      {activeTab === "timeline" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-white">
              ১০০ বছরের ঐতিহাসিক মাইলফলক তালিকা ({toBengaliNumerals(timeline.length)} টি)
            </h3>
            <button
              onClick={() => openModal("timeline")}
              className="btn-primary !py-2 !px-4 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <span>➕</span>
              <span>নতুন মাইলফলক যোগ করুন</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {timeline.map((item) => (
              <div key={item.id} className="p-5 rounded-2xl bg-[#0c0a33] border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 font-bold font-mono">
                      {item.year} সাল • {item.decade} দশক
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-white/60 line-clamp-3">{item.description}</p>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-white/5">
                  <button
                    onClick={() => openModal("timeline", item)}
                    className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-xs font-bold hover:bg-amber-500/30 cursor-pointer"
                  >
                    সম্পাদনা
                  </button>
                  <button
                    onClick={() => handleDeleteItem("timeline", item.id)}
                    className="px-3 py-1 rounded-lg bg-red-500/15 text-red-300 text-xs font-bold hover:bg-red-500/25 cursor-pointer"
                  >
                    মুছুন
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Teachers Management */}
      {activeTab === "teachers" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-white">
              স্মরণীয় শিক্ষক ও শিক্ষিকা তালিকা ({toBengaliNumerals(teachers.length)} জন)
            </h3>
            <button
              onClick={() => openModal("teachers")}
              className="btn-primary !py-2 !px-4 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <span>➕</span>
              <span>নতুন শিক্ষক যোগ করুন</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {teachers.map((tch) => (
              <div key={tch.id} className="p-5 rounded-2xl bg-[#0c0a33] border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-lg">
                      👨‍🏫
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white">{tch.name}</h4>
                      <p className="text-xs text-amber-400">{tch.designation}</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-white/50 mb-1">
                    কার্যকাল: <strong className="text-white/80">{tch.period}</strong> • বিষয়: {tch.subject || "সাধারণ"}
                  </p>
                  <p className="text-xs text-white/70 line-clamp-2">{tch.bio}</p>
                </div>

                <div className="flex justify-end gap-2 pt-3 mt-3 border-t border-white/5">
                  <button
                    onClick={() => openModal("teachers", tch)}
                    className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-xs font-bold hover:bg-amber-500/30 cursor-pointer"
                  >
                    সম্পাদনা
                  </button>
                  <button
                    onClick={() => handleDeleteItem("teachers", tch.id)}
                    className="px-3 py-1 rounded-lg bg-red-500/15 text-red-300 text-xs font-bold hover:bg-red-500/25 cursor-pointer"
                  >
                    মুছুন
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Schedule Management */}
      {activeTab === "schedule" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-white">
              অনুষ্ঠানসূচীর ইভেন্ট তালিকা ({toBengaliNumerals(schedule.length)} টি)
            </h3>
            <button
              onClick={() => openModal("schedule")}
              className="btn-primary !py-2 !px-4 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <span>➕</span>
              <span>নতুন ইভেন্ট যোগ করুন</span>
            </button>
          </div>

          <div className="space-y-3">
            {schedule.map((item) => (
              <div key={item.id} className="p-4 rounded-2xl bg-[#0c0a33] border border-white/10 hover:border-amber-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start sm:items-center gap-3">
                  <span className="text-2xl">{item.icon || "⏰"}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-amber-400 text-xs">{item.time}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-white/70">{item.location}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white mt-0.5">{item.title}</h4>
                    <p className="text-xs text-white/60">{item.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => openModal("schedule", item)}
                    className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-xs font-bold hover:bg-amber-500/30 cursor-pointer"
                  >
                    সম্পাদনা
                  </button>
                  <button
                    onClick={() => handleDeleteItem("schedule", item.id)}
                    className="px-3 py-1 rounded-lg bg-red-500/15 text-red-300 text-xs font-bold hover:bg-red-500/25 cursor-pointer"
                  >
                    মুছুন
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Gallery Management */}
      {activeTab === "gallery" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-base font-bold text-white">
              গ্যালারির ছবি ও ভিডিও তালিকা ({toBengaliNumerals(gallery.length)} টি)
            </h3>
            <button
              onClick={() => openModal("gallery")}
              className="btn-primary !py-2 !px-4 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <span>➕</span>
              <span>নতুন ছবি/ভিডিও যোগ করুন</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gallery.map((item) => (
              <div key={item.id} className="p-4 rounded-2xl bg-[#0c0a33] border border-white/10 hover:border-amber-500/30 transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-bold mb-2 inline-block">
                    {item.category}
                  </span>
                  <h4 className="text-sm font-bold text-white">{item.title}</h4>
                  <p className="text-xs text-white/60 mt-1">{item.caption}</p>
                </div>

                <div className="flex justify-end gap-2 pt-3 mt-3 border-t border-white/5">
                  <button
                    onClick={() => openModal("gallery", item)}
                    className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 text-xs font-bold hover:bg-amber-500/30 cursor-pointer"
                  >
                    সম্পাদনা
                  </button>
                  <button
                    onClick={() => handleDeleteItem("gallery", item.id)}
                    className="px-3 py-1 rounded-lg bg-red-500/15 text-red-300 text-xs font-bold hover:bg-red-500/25 cursor-pointer"
                  >
                    মুছুন
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CRUD Modal for Timeline, Teachers, Schedule, Gallery */}
      {modalType && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-lg rounded-3xl bg-[#0c0a33] border border-amber-500/40 p-6 sm:p-8 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-lg font-bold text-white">
                {editingItem ? "তথ্য সম্পাদনা করুন" : "নতুন তথ্য যুক্ত করুন"}
              </h3>
              <button onClick={closeModal} className="text-white/50 hover:text-white text-lg">
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveItem} className="space-y-4">
              {modalType === "timeline" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">সাল (Year)</label>
                    <input
                      type="number"
                      required
                      value={formData.year || ""}
                      onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">দশক (Decade, e.g. 1920s)</label>
                    <input
                      type="text"
                      required
                      value={formData.decade || ""}
                      onChange={(e) => setFormData({ ...formData, decade: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">শিরোনাম (Title)</label>
                    <input
                      type="text"
                      required
                      value={formData.title || ""}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">বিবরণ (Description)</label>
                    <textarea
                      rows={3}
                      required
                      value={formData.description || ""}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                </>
              )}

              {modalType === "teachers" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">শিক্ষকের নাম (Name)</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ""}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">পদবি (Designation)</label>
                    <input
                      type="text"
                      required
                      value={formData.designation || ""}
                      onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">কার্যকাল / সময়কাল (Period)</label>
                    <input
                      type="text"
                      required
                      value={formData.period || ""}
                      onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">সংক্ষিপ্ত জীবনী / বাণী (Bio)</label>
                    <textarea
                      rows={3}
                      required
                      value={formData.bio || ""}
                      onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                </>
              )}

              {modalType === "schedule" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">সময় (Time, e.g. ০৯:০০ AM)</label>
                    <input
                      type="text"
                      required
                      value={formData.time || ""}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">ইভেন্ট শিরোনাম (Title)</label>
                    <input
                      type="text"
                      required
                      value={formData.title || ""}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">স্থান / মঞ্চ (Location)</label>
                    <input
                      type="text"
                      required
                      value={formData.location || ""}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">বিবরণ (Description)</label>
                    <textarea
                      rows={2}
                      value={formData.description || ""}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                </>
              )}

              {modalType === "gallery" && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">ক্যাটাগরি (Category)</label>
                    <select
                      value={formData.category || "HISTORICAL"}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#0c0a33] border border-white/15 text-white text-sm"
                    >
                      <option value="HISTORICAL">HISTORICAL (ঐতিহাসিক)</option>
                      <option value="CAMPUS">CAMPUS (ক্যাম্পাস)</option>
                      <option value="TEACHERS">TEACHERS (শিক্ষকবৃন্দ)</option>
                      <option value="STUDENTS">STUDENTS (শিক্ষার্থীবৃন্দ)</option>
                      <option value="CELEBRATION">CELEBRATION (উৎসব)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">শিরোনাম (Title)</label>
                    <input
                      type="text"
                      required
                      value={formData.title || ""}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-white/80 mb-1">ক্যাপশন (Caption)</label>
                    <textarea
                      rows={2}
                      value={formData.caption || ""}
                      onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white text-sm"
                    />
                  </div>
                </>
              )}

              <div className="flex justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-bold"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="btn-primary !py-2 !px-6 text-xs font-bold disabled:opacity-50"
                >
                  {saving ? "সংরক্ষণ হচ্ছে..." : "সংরক্ষণ করুন"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
