import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: {
    default: "নামোশংকরবাটি উচ্চ বিদ্যালয় — ১০০ বছর পূর্তি উৎসব",
    template: "%s | নামোশংকরবাটি উচ্চ বিদ্যালয়",
  },
  description:
    "নামোশংকরবাটি উচ্চ বিদ্যালয়ের ১০০ বছর পূর্তি উৎসব — এক শতাব্দীর গৌরব, ঐতিহ্য ও ভালোবাসার মিলনমেলা। Official event website and mobile app for the 100th anniversary celebration.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "NSH 100",
  },
  keywords: [
    "নামোশংকরবাটি উচ্চ বিদ্যালয়",
    "১০০ বছর পূর্তি",
    "Namoshankarbati High School",
    "100 years celebration",
    "শতবর্ষ উৎসব",
    "NSH 100 App",
  ],
  openGraph: {
    title: "নামোশংকরবাটি উচ্চ বিদ্যালয় — ১০০ বছর পূর্তি উৎসব",
    description: "এক শতাব্দীর গৌরব, ঐতিহ্য ও ভালোবাসার মিলনমেলা",
    type: "website",
    locale: "bn_BD",
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { LanguageProvider } from "@/context/LanguageContext";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import AppInstallPrompt from "@/components/AppInstallPrompt";
import MobileAppBottomNav from "@/components/MobileAppBottomNav";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#07061e" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-navy-950 text-white font-bengali antialiased">
        <LanguageProvider>
          <ServiceWorkerRegistration />
          {children}
          <AppInstallPrompt />
          <MobileAppBottomNav />
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "#0f0d3b",
                color: "#fff",
                border: "1px solid rgba(245,158,11,0.3)",
                fontFamily: "'Hind Siliguri', sans-serif",
              },
              success: {
                iconTheme: { primary: "#f59e0b", secondary: "#0f0d3b" },
              },
            }}
          />
        </LanguageProvider>
      </body>
    </html>
  );
}
