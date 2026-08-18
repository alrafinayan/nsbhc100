"use client";

import { useState, useEffect } from "react";
import { toBengaliNumerals } from "@/lib/utils";
import { useLanguage } from "@/context/LanguageContext";
import Card3DTilt from "@/components/3d/Card3DTilt";

interface CountdownProps {
  targetDate?: string;
}

export default function Countdown({ targetDate = "2027-12-31T09:00:00" }: CountdownProps) {
  const { t, isEnglish } = useLanguage();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const target = new Date(targetDate).getTime();

    const calculate = () => {
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculate();
    const timer = setInterval(calculate, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  if (!isMounted) return null;

  const units = [
    { label: t.countdown.days, value: timeLeft.days },
    { label: t.countdown.hours, value: timeLeft.hours },
    { label: t.countdown.minutes, value: timeLeft.minutes },
    { label: t.countdown.seconds, value: timeLeft.seconds },
  ];

  return (
    <div className="w-full max-w-5xl mx-auto py-8">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
          <span>⏳</span>
          <span>{t.countdown.subtitle}</span>
        </div>
        <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          {t.countdown.title}
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 px-4">
        {units.map((unit, index) => (
          <Card3DTilt key={index} maxTilt={14} glare={true}>
            <div className="relative group glass-card-gold rounded-3xl p-6 sm:p-8 text-center backdrop-blur-2xl transition-all duration-300">
              {/* Top gold accent line */}
              <div className="absolute top-0 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent group-hover:left-4 group-hover:right-4 transition-all duration-500" />

              {/* Number */}
              <div className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-b from-white via-amber-200 to-amber-400 mb-2 tracking-tight">
                {isEnglish
                  ? String(unit.value).padStart(2, "0")
                  : toBengaliNumerals(unit.value)}
              </div>

              {/* Label */}
              <div className="border-t border-white/10 pt-3 flex flex-col items-center">
                <span className="text-xs sm:text-sm font-extrabold text-amber-300/90 uppercase tracking-[0.15em] font-outfit">
                  {unit.label}
                </span>
              </div>
            </div>
          </Card3DTilt>
        ))}
      </div>
    </div>
  );
}
