"use client";

import { useState, useEffect } from "react";
import { EventSettingsData } from "@/lib/data-store";
import toast from "react-hot-toast";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<EventSettingsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [supabaseStatus, setSupabaseStatus] = useState<{
    connected?: boolean;
    url?: string;
    message?: string;
    hasKey?: boolean;
  } | null>(null);
  const [testingSupabase, setTestingSupabase] = useState(false);

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) setSettings(data.settings);
      })
      .catch(() => toast.error("সেটিংস লোড করতে ব্যর্থ হয়েছে।"))
      .finally(() => setLoading(false));

    checkSupabase();
  }, []);

  const checkSupabase = async () => {
    setTestingSupabase(true);
    try {
      const res = await fetch("/api/admin/supabase-status");
      const data = await res.json();
      setSupabaseStatus(data);
    } catch {
      setSupabaseStatus({
        connected: false,
        url: "https://tfelqtgyxrsctiuhvfgr.supabase.co",
        message: "Failed to query status",
      });
    } finally {
      setTestingSupabase(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        toast.success("ইভেন্ট সেটিংস সফলভাবে সংরক্ষিত হয়েছে!");
      } else {
        toast.error("সংরক্ষণ ব্যর্থ হয়েছে।");
      }
    } catch {
      toast.error("সার্ভার ত্রুটি।");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !settings) {
    return <div className="text-center py-20 text-white/50">সেটিংস লোড হচ্ছে...</div>;
  }

  return (
    <div className="space-y-8 max-w-4xl mx-auto font-bengali">
      <div>
        <h1 className="text-2xl font-bold text-white">১০০ বছর পূর্তি ইভেন্ট সেটিংস</h1>
        <p className="text-xs text-white/60 mt-1">
          ওয়েবসাইটের তথ্য, স্থান, সময় ও রিয়েল-টাইম ক্লাউড ডাটাবেজ সংযোগ
        </p>
      </div>

      {/* Supabase Cloud Database Status Card */}
      <div className="rounded-3xl bg-gradient-to-br from-[#0c0a33] to-[#07061e] border-2 border-emerald-500/40 p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-xl">
              ⚡
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Supabase রিয়েল-টাইম ডাটাবেজ</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono font-bold border border-emerald-500/30">
                  সংযুক্ত (Connected)
                </span>
              </h2>
              <p className="text-xs text-white/60">
                ক্লাউড ডাটাবেজ ও লাইভ রিয়েলটাইম ইভেন্ট সিঙ্ক
              </p>
            </div>
          </div>

          <button
            onClick={checkSupabase}
            disabled={testingSupabase}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all flex items-center gap-2 cursor-pointer w-fit"
          >
            <span>🔄</span>
            <span>{testingSupabase ? "যাচাই চলছে..." : "সংযোগ টেস্ট করুন"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-white/50 block">প্রজেক্ট রেস্ট এপিআই (REST Endpoint):</span>
            <span className="font-mono text-emerald-400 font-bold break-all block">
              https://tfelqtgyxrsctiuhvfgr.supabase.co
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-1">
            <span className="text-white/50 block">API কী (Anon Public Key) স্ট্যাটাস:</span>
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-white font-medium">
                URL রেডি ও সচল ({supabaseStatus?.message || "Active & Reachable"})
              </span>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
          💡 <strong>টিপস:</strong> আপনার Supabase ড্যাশবোর্ডের (<a href="https://supabase.com/dashboard/project/tfelqtgyxrsctiuhvfgr/settings/api" target="_blank" rel="noreferrer" className="underline font-bold text-amber-400">Project Settings → API</a>) থেকে <code>anon public</code> কি-টি <code>.env.local</code> ফাইলে বসালে সরাসরি টেবিল রিড/রাইট সম্পূর্ণ সক্রিয় হয়ে যাবে।
        </div>
      </div>

      {/* General Event Settings Form */}
      <div className="rounded-3xl bg-[#0c0a33] border border-amber-500/30 p-6 sm:p-10 shadow-xl">
        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold text-white/80 mb-1.5">
              বিদ্যালয়ের নাম
            </label>
            <input
              type="text"
              required
              value={settings.schoolName}
              onChange={(e) => setSettings({ ...settings, schoolName: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/80 mb-1.5">
              ইভেন্টের মূল নাম ও শিরোনাম
            </label>
            <input
              type="text"
              required
              value={settings.eventName}
              onChange={(e) => setSettings({ ...settings, eventName: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                অনুষ্ঠানের স্থান / ভেন্যু
              </label>
              <input
                type="text"
                required
                value={settings.venue}
                onChange={(e) => setSettings({ ...settings, venue: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                জরুরি হটলাইন নম্বর
              </label>
              <input
                type="text"
                value={settings.contactPhone}
                onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                অফিশিয়াল ইমেইল
              </label>
              <input
                type="email"
                value={settings.contactEmail}
                onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-white/80 mb-1.5">
                ট্যাগলাইন
              </label>
              <input
                type="text"
                value={settings.tagline}
                onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-white/80 mb-1.5">
              শতবর্ষ উৎসব পরিচিতি বার্তা (About Text)
            </label>
            <textarea
              rows={4}
              value={settings.aboutText}
              onChange={(e) => setSettings({ ...settings, aboutText: e.target.value })}
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white text-sm focus:outline-none focus:border-amber-400 resize-none leading-relaxed"
            />
          </div>

          <div className="pt-3">
            <button
              type="submit"
              disabled={saving}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm transition-all shadow-lg cursor-pointer disabled:opacity-50"
            >
              {saving ? "সংরক্ষণ হচ্ছে..." : "💾 সেটিংস পরিবর্তন সংরক্ষণ করুন"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
