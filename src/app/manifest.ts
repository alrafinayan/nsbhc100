import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "নামোশংকরবাটি উচ্চ বিদ্যালয় — ১০০ বছর পূর্তি",
    short_name: "NSH 100",
    description:
      "নামোশংকরবাটি উচ্চ বিদ্যালয় ১০০ বছর পূর্তি উৎসবের অফিসিয়াল মোবাইল অ্যাপ। রেজিস্ট্রেশন, ই-পাস, লাইভ গেট স্ক্যান ও স্মৃতিচারণ।",
    start_url: "/app",
    display: "standalone",
    background_color: "#07061e",
    theme_color: "#07061e",
    orientation: "portrait-primary",
    icons: [
      {
        src: "/images/logo.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/images/logo.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
