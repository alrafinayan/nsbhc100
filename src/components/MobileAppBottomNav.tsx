"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Ticket, UserPlus, QrCode, MessageSquareHeart } from "lucide-react";

export default function MobileAppBottomNav() {
  const pathname = usePathname();

  // Hide on admin routes
  if (pathname.startsWith("/admin")) return null;

  const navItems = [
    { name: "হোম", href: "/", icon: Home },
    { name: "নিবন্ধন", href: "/register", icon: UserPlus },
    { name: "অ্যাপ হাব", href: "/app", icon: QrCode, isSpecial: true },
    { name: "ই-পাস", href: "/verify", icon: Ticket },
    { name: "স্মৃতি দেওয়াল", href: "/memories", icon: MessageSquareHeart },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#07061ef0] backdrop-blur-xl border-t border-amber-500/20 px-2 py-1.5 shadow-[0_-10px_30px_rgba(0,0,0,0.7)]">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          if (item.isSpecial) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative -top-3 flex flex-col items-center group"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-indigo-600 p-[2px] shadow-[0_0_25px_rgba(245,158,11,0.6)] flex items-center justify-center transform group-hover:scale-110 active:scale-95 transition-all">
                  <div className="w-full h-full rounded-full bg-navy-950 flex items-center justify-center text-amber-300">
                    <Icon className="w-5 h-5 animate-pulse" />
                  </div>
                </div>
                <span className="text-[10px] font-black text-amber-300 tracking-tight mt-0.5">
                  {item.name}
                </span>
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
                isActive
                  ? "text-amber-400 font-bold scale-105"
                  : "text-white/60 hover:text-white"
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? "text-amber-400" : "text-white/60"}`} />
              <span className="text-[10px] mt-0.5 font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
