"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const photos = [
    {
      id: "1",
      title: "১৯৪০ সালের ঐতিহাসিক লাল ইটের মূল ভবন",
      category: "HISTORICAL_PHOTOS",
      image: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=800&auto=format&fit=crop&q=80",
      year: "১৯৪০",
    },
    {
      id: "2",
      title: "বিদ্যালয়ের সুবর্ণ জয়ন্তী (৫০ বছর) বর্ণাঢ্য আনন্দ শোভাযাত্রা",
      category: "CELEBRATION",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80",
      year: "১৯৮৬",
    },
    {
      id: "3",
      title: "বর্তমান বিদ্যালয় প্রাঙ্গণ ও দৃষ্টিনন্দন সুদৃশ্য ক্যাম্পাস",
      category: "SCHOOL_CAMPUS",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop&q=80",
      year: "২০২৬",
    },
    {
      id: "4",
      title: "সম্মানিত শিক্ষকমণ্ডলী ও প্রাক্তন ছাত্রদের প্রীতি সম্মিলন",
      category: "TEACHERS",
      image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format&fit=crop&q=80",
      year: "২০২৪",
    },
    {
      id: "5",
      title: "বার্ষিক ক্রীড়া উৎসব ও বর্ণাঢ্য কুচকাওয়াজ",
      category: "CULTURAL_PROGRAM",
      image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&auto=format&fit=crop&q=80",
      year: "২০২৫",
    },
    {
      id: "6",
      title: "বিজ্ঞান মেলা ও শিক্ষার্থীদের প্রযুক্তি উদ্ভাবনী প্রদর্শনী",
      category: "STUDENTS",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
      year: "২০২৫",
    },
    {
      id: "7",
      title: "১৯৭৫ সালের একাদশ শ্রেণির বিজ্ঞান বিভাগের ছাত্রবৃন্দ",
      category: "HISTORICAL_PHOTOS",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80",
      year: "১৯৭৫",
    },
    {
      id: "8",
      title: "বিদ্যালয়ের সুপরিসর আধুনিক পাঠাগার ও রিডিং রুম",
      category: "SCHOOL_CAMPUS",
      image: "https://images.unsplash.com/photo-1507842229450-76b185368a5c?w=800&auto=format&fit=crop&q=80",
      year: "২০২৬",
    },
    {
      id: "9",
      title: "বসন্তবরণ ও বার্ষিক সাংস্কৃতিক সন্ধ্যা",
      category: "CULTURAL_PROGRAM",
      image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80",
      year: "২০২৪",
    },
  ];

  const categories = [
    { id: "ALL", label: "সব ছবি (All Photos)" },
    { id: "HISTORICAL_PHOTOS", label: "ঐতিহাসিক দুষ্প্রাপ্য ছবি" },
    { id: "SCHOOL_CAMPUS", label: "বিদ্যালয় প্রাঙ্গণ" },
    { id: "TEACHERS", label: "শিক্ষকমণ্ডলী" },
    { id: "STUDENTS", label: "শিক্ষার্থী ও বিজ্ঞান মেলা" },
    { id: "CELEBRATION", label: "জয়ন্তী ও শতবর্ষ" },
    { id: "CULTURAL_PROGRAM", label: "সাংস্কৃতিক ও ক্রীড়া" },
  ];

  const filteredPhotos =
    selectedCategory === "ALL"
      ? photos
      : photos.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#07061e] text-white selection:bg-amber-500/30 selection:text-white font-bengali">
      <Navbar />

      <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase mb-3">
            <span>📸</span>
            <span>স্মৃতির অ্যালবাম ও শতবর্ষ আলোকচিত্র</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            ১০০ বছরের ফটো ও ভিডিও গ্যালারি
          </h1>
          <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto">
            ১৯২৬ থেকে ২০২৬ — এক শতাব্দীর দুষ্প্রাপ্য স্মৃতিচিহ্ন ও উৎসবের রঙিন মুহূর্তসমূহ
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-amber-500 text-slate-950 font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)]"
                  : "bg-white/5 hover:bg-white/10 text-white/80 border border-white/10"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              onClick={() => setSelectedImage(photo.image)}
              className="group relative rounded-3xl overflow-hidden bg-[#0c0a33] border border-white/10 hover:border-amber-500/50 cursor-pointer transition-all duration-300 shadow-xl hover:-translate-y-1.5"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold font-mono">
                    {photo.year}
                  </span>
                  <span className="text-xs text-white/40">🔍 বড় করে দেখুন</span>
                </div>
                <h3 className="text-sm font-bold text-white leading-snug group-hover:text-amber-400 transition-colors">
                  {photo.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Video Gallery Section */}
        <div className="mt-20 pt-12 border-t border-white/10">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              ভিডিও স্মৃতি ও উৎসবের দৃশ্য
            </h2>
            <p className="text-white/60 text-xs sm:text-sm">
              শতবর্ষের শুভেচ্ছা বার্তা ও উৎসবের প্রামাণ্যচিত্র
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="rounded-3xl overflow-hidden border border-amber-500/30 bg-[#0c0a33] p-4 shadow-xl">
              <div className="aspect-video rounded-2xl overflow-hidden bg-black/60 flex items-center justify-center relative group">
                <img
                  src="https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80"
                  alt="Video Thumbnail"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
                <div className="absolute w-14 h-14 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <h4 className="text-sm font-bold text-white mt-3">
                ১০০ বছর পূর্তি স্মারক তথ্যচিত্র — 'এক শতাব্দীর পদচিহ্ন'
              </h4>
            </div>

            <div className="rounded-3xl overflow-hidden border border-amber-500/30 bg-[#0c0a33] p-4 shadow-xl">
              <div className="aspect-video rounded-2xl overflow-hidden bg-black/60 flex items-center justify-center relative group">
                <img
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format&fit=crop&q=80"
                  alt="Video Thumbnail"
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
                <div className="absolute w-14 h-14 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <h4 className="text-sm font-bold text-white mt-3">
                প্রাক্তন প্রধান শিক্ষকদের স্মৃতিচারণ ও শতবর্ষের শুভেচ্ছা বার্তা
              </h4>
            </div>
          </div>
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md cursor-pointer"
          >
            <div className="relative max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden border border-white/20">
              <img
                src={selectedImage}
                alt="Enlarged view"
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-black flex items-center justify-center text-lg"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
