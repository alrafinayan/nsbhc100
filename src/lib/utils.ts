import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Generate registration ID: NSH-100-00001
export function generateRegistrationId(sequence: number): string {
  const padded = String(sequence).padStart(5, "0");
  return `NSH-100-${padded}`;
}

// Validate Bangladeshi mobile number
export function validateBDMobile(mobile: string): boolean {
  const cleaned = mobile.replace(/\s|-/g, "");
  return /^(?:\+88)?01[3-9]\d{8}$/.test(cleaned);
}

// Normalize mobile number to 11-digit local format
export function normalizeMobile(mobile: string): string {
  const cleaned = mobile.replace(/\s|-/g, "");
  if (cleaned.startsWith("+88")) return cleaned.slice(3);
  if (cleaned.startsWith("88") && cleaned.length === 13) return cleaned.slice(2);
  return cleaned;
}

// Format date in Bengali locale
export function formatDateBengali(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Format date in English
export function formatDateEnglish(date: Date | string): string {
  const d = new Date(date);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Convert number to Bengali numerals
export function toBengaliNumerals(num: number): string {
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num)
    .split("")
    .map((d) => (d >= "0" && d <= "9" ? bengaliDigits[parseInt(d)] : d))
    .join("");
}

// Pad number and convert to Bengali
export function padBengali(num: number, pad: number = 2): string {
  return toBengaliNumerals(Number(String(num).padStart(pad, "0")));
}

// Truncate text
export function truncate(str: string, length: number): string {
  if (str.length <= length) return str;
  return str.slice(0, length) + "...";
}

// Get initials for avatar
export function getInitials(name: string): string {
  return name
    .split(" ")
    .slice(0, 2)
    .map((n) => n.charAt(0).toUpperCase())
    .join("");
}

// Gender label in Bengali
export function genderLabel(gender: string, lang: "bn" | "en" = "bn"): string {
  const labels: Record<string, Record<string, string>> = {
    MALE:   { bn: "পুরুষ",   en: "Male" },
    FEMALE: { bn: "মহিলা",   en: "Female" },
    OTHER:  { bn: "অন্যান্য", en: "Other" },
  };
  return labels[gender]?.[lang] ?? gender;
}

// Volunteer department label
export function deptLabel(dept: string, lang: "bn" | "en" = "bn"): string {
  const labels: Record<string, Record<string, string>> = {
    REGISTRATION_DESK:  { bn: "নিবন্ধন ডেস্ক",         en: "Registration Desk" },
    GUEST_MANAGEMENT:   { bn: "অতিথি ব্যবস্থাপনা",     en: "Guest Management" },
    STAGE_MANAGEMENT:   { bn: "মঞ্চ ব্যবস্থাপনা",      en: "Stage Management" },
    TECHNICAL_TEAM:     { bn: "প্রযুক্তি দল",           en: "Technical Team" },
    FOOD_MANAGEMENT:    { bn: "খাদ্য ব্যবস্থাপনা",     en: "Food Management" },
    SECURITY_ASSISTANCE:{ bn: "নিরাপত্তা সহায়তা",     en: "Security Assistance" },
    DECORATION:         { bn: "সাজসজ্জা",               en: "Decoration" },
    SOCIAL_MEDIA_TEAM:  { bn: "সোশ্যাল মিডিয়া দল",   en: "Social Media Team" },
    PHOTOGRAPHY_TEAM:   { bn: "ফটোগ্রাফি দল",          en: "Photography Team" },
    GENERAL_VOLUNTEER:  { bn: "সাধারণ স্বেচ্ছাসেবী",   en: "General Volunteer" },
  };
  return labels[dept]?.[lang] ?? dept;
}

// Status label
export function statusLabel(status: string, lang: "bn" | "en" = "bn"): string {
  const labels: Record<string, Record<string, string>> = {
    PENDING:   { bn: "অপেক্ষমান",  en: "Pending" },
    APPROVED:  { bn: "অনুমোদিত",   en: "Approved" },
    REJECTED:  { bn: "প্রত্যাখ্যাত", en: "Rejected" },
    CONFIRMED: { bn: "নিশ্চিত",    en: "Confirmed" },
  };
  return labels[status]?.[lang] ?? status;
}

// Sponsor category label
export function sponsorCategoryLabel(cat: string): string {
  const labels: Record<string, string> = {
    PLATINUM: "প্লাটিনাম",
    GOLD:     "গোল্ড",
    SILVER:   "সিলভার",
    SUPPORTER:"সহযোগী",
  };
  return labels[cat] ?? cat;
}

// Gallery category label
export function galleryCategoryLabel(cat: string): string {
  const labels: Record<string, string> = {
    HISTORICAL_PHOTOS: "ঐতিহাসিক ছবি",
    SCHOOL_CAMPUS:     "বিদ্যালয় প্রাঙ্গণ",
    TEACHERS:          "শিক্ষকবৃন্দ",
    STUDENTS:          "শিক্ষার্থী",
    ALUMNI:            "প্রাক্তন শিক্ষার্থী",
    OLD_MEMORIES:      "পুরনো স্মৃতি",
    EVENT_PREPARATION: "অনুষ্ঠানের প্রস্তুতি",
    CELEBRATION:       "শতবর্ষ উৎসব",
    CULTURAL_PROGRAM:  "সাংস্কৃতিক অনুষ্ঠান",
    GENERAL:           "সাধারণ",
  };
  return labels[cat] ?? cat;
}

// Check if device is low-performance
export function isLowPerformanceDevice(): boolean {
  if (typeof window === "undefined") return false;
  const hardwareConcurrency = navigator.hardwareConcurrency ?? 4;
  const connection = (navigator as Navigator & { connection?: { effectiveType?: string } }).connection;
  const effectiveType = connection?.effectiveType ?? "4g";
  const isSlow = effectiveType === "slow-2g" || effectiveType === "2g";
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return hardwareConcurrency < 4 || isSlow || prefersReducedMotion;
}

// YouTube embed URL
export function getYouTubeEmbedUrl(url: string): string {
  const match =
    url.match(/[?&]v=([^&]+)/) ??
    url.match(/youtu\.be\/([^?]+)/) ??
    url.match(/embed\/([^?]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
}

// Get YouTube thumbnail
export function getYouTubeThumbnail(url: string): string {
  const match =
    url.match(/[?&]v=([^&]+)/) ??
    url.match(/youtu\.be\/([^?]+)/);
  return match
    ? `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`
    : "/images/video-placeholder.jpg";
}
