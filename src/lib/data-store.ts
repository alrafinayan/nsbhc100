import { prisma } from "./db";
import { generateRegistrationId } from "./utils";

// Types
export interface RegistrationItem {
  id: string;
  registrationId: string;
  fullName: string;
  mobileNumber: string;
  email?: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  currentAddress: string;
  passingYear?: number;
  profession?: string;
  tshirtSize?: string;
  status: "CONFIRMED" | "CANCELLED" | "PENDING";
  isCheckedIn: boolean;
  checkedInAt?: string;
  createdAt: string;
  qrData: string;
}

export interface VolunteerItem {
  id: string;
  volunteerId: string;
  fullName: string;
  mobileNumber: string;
  email?: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  currentAddress: string;
  department: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  dutyTime?: string;
  dutyLocation?: string;
  instructions?: string;
  appliedAt: string;
}

export interface AlumniItem {
  id: string;
  fullName: string;
  mobileNumber: string;
  email?: string;
  gender: "MALE" | "FEMALE" | "OTHER";
  currentAddress: string;
  passingYear: number;
  profession?: string;
  organization?: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  createdAt: string;
}

export interface TeacherItem {
  id: string;
  fullName: string;
  designation: string;
  yearsOfService?: string;
  biography?: string;
  tribute?: string;
  photoUrl?: string;
  displayOrder: number;
  category?: "HEADMASTER" | "FORMER" | "CURRENT";
}

export interface ScheduleItem {
  id: string;
  title: string;
  titleEn?: string;
  description?: string;
  startTime: string;
  endTime?: string;
  category?: string;
  location?: string;
  displayOrder: number;
}

export interface TimelineItem {
  id: string;
  decade: string;
  year: number;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  mediaUrl?: string;
  displayOrder: number;
}

export interface MemoryItem {
  id: string;
  fullName: string;
  passingYear?: string;
  title: string;
  description: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  isFeatured: boolean;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  photoUrl: string;
  description?: string;
  year?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  category: string;
  videoUrl: string;
  thumbnailUrl?: string;
  description?: string;
}

export interface SponsorItem {
  id: string;
  name: string;
  category: "PLATINUM" | "GOLD" | "SILVER" | "SUPPORTER";
  website?: string;
  logoUrl?: string;
  contribution?: string;
}

export interface EventSettingsData {
  schoolName: string;
  eventName: string;
  eventDate: string;
  eventEndDate: string;
  venue: string;
  venueAddress: string;
  registrationDeadline: string;
  contactPhone: string;
  contactEmail: string;
  tagline: string;
  aboutText: string;
}

// Initial In-Memory Seed Data
const initialEventSettings: EventSettingsData = {
  schoolName: "নামোশংকরবাটি উচ্চ বিদ্যালয়",
  eventName: "১০০ বছর পূর্তি উৎসব (১৯২৭ – ২০২৭)",
  eventDate: "2027-12-31T09:00:00.000Z",
  eventEndDate: "2027-12-31T21:00:00.000Z",
  venue: "নামোশংকরবাটি উচ্চ বিদ্যালয় প্রাঙ্গণ",
  venueAddress: "নামোশংকরবাটি, চাঁপাইনবাবগঞ্জ, রাজশাহী বিভাগ, বাংলাদেশ",
  registrationDeadline: "2027-12-15T23:59:59.000Z",
  contactPhone: "+880 1410-435420",
  contactEmail: "nsh100celebration@gmail.com",
  tagline: "এক শতাব্দীর গৌরব, ঐতিহ্য ও ভালোবাসার মিলনমেলা (১৯২৭-২০২৭)",
  aboutText: "১৯২৭ সালে প্রতিষ্ঠিত নামোশংকরবাটি উচ্চ বিদ্যালয় চাঁপাইনবাবগঞ্জের এক ঐতিহ্যবাহী ঐতিহাসিক শিক্ষা প্রতিষ্ঠান। দীর্ঘ এক শতাব্দী ধরে এই প্রতিষ্ঠান জ্ঞানের আলো ছড়িয়ে প্রজন্মের পর প্রজন্ম দেশপ্রেমিক, সুনাগরিক ও আলোকিত মানুষ গড়ে তুলেছে। আমরা উদযাপন করছি আমাদের শতবর্ষের গৌরবময় পদযাত্রা।",
};

const initialTimeline: TimelineItem[] = [
  {
    id: "tl-1",
    decade: "1920s",
    year: 1927,
    title: "বিদ্যালয়ের শুভ প্রতিষ্ঠা",
    titleEn: "Establishment of the School (1927)",
    description: "১৯২৭ সালে স্থানীয় শিক্ষানুরাগী ও সমাজসেবকদের অক্লান্ত প্রচেষ্টায় নামোশংকরবাটি উচ্চ বিদ্যালয়ের ভিত্তিপ্রস্তর স্থাপিত হয়। শিক্ষার এক নতুন সূর্যোদয় ঘটে।",
    displayOrder: 1,
    mediaUrl: "/images/campus.jpg",
  },
  {
    id: "tl-2",
    decade: "1930s",
    year: 1935,
    title: "প্রথম পাকা ভবন ও স্বীকৃতি",
    titleEn: "First Permanent Building & Recognition",
    description: "তৎকালীন শিক্ষা বোর্ড কর্তৃক প্রাতিষ্ঠানিক স্বীকৃতি লাভ এবং বিদ্যালয়ের প্রথম ঐতিহাসিক পাকা ভবন নির্মিত হয়।",
    displayOrder: 2,
    mediaUrl: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "tl-3",
    decade: "1950s",
    year: 1952,
    title: "ভাষা আন্দোলন ও সাংস্কৃতিক জাগরণ",
    titleEn: "Language Movement & Cultural Awakening",
    description: "১৯৫২ সালের মহান ভাষা আন্দোলনে বিদ্যালয়ের ছাত্র-শিক্ষকদের সক্রিয় ভূমিকা এবং আঞ্চলিক পর্যায়ে বিজ্ঞান ও বিতর্ক চর্চার সূচনা।",
    displayOrder: 3,
    mediaUrl: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "tl-4",
    decade: "1970s",
    year: 1971,
    title: "মহান মুক্তিযুদ্ধে অবদান",
    titleEn: "Glorious Role in the 1971 Liberation War",
    description: "১৯৭১ সালের মুক্তিযুদ্ধে বিদ্যালয়ের অসংখ্য শিক্ষার্থী ও শিক্ষক বীরদর্পে যুদ্ধে অংশ নেন। বিদ্যালয় প্রাঙ্গণ ছিল মুক্তিপাগল তরুণদের প্রেরণার কেন্দ্রবিন্দু।",
    displayOrder: 4,
    mediaUrl: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "tl-5",
    decade: "1980s",
    year: 1986,
    title: "সুবর্ণ জয়ন্তী ৫০ বছর উদযাপন",
    titleEn: "50th Anniversary Golden Jubilee",
    description: "বিদ্যালয়ের ৫০ বছর পূর্তিতে জমকালো সুবর্ণ জয়ন্তী ও প্রথম ঐতিহাসিক শতবর্ষ স্মারক সংকলন প্রকাশিত হয়।",
    displayOrder: 5,
    mediaUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "tl-6",
    decade: "2000s",
    year: 2005,
    title: "বিজ্ঞান ও প্রযুক্তির নবদিগন্ত",
    titleEn: "Era of Science & Modernization",
    description: "আধুনিক কম্পিউটার ল্যাব, সমৃদ্ধ পাঠাগার এবং সহশিক্ষা কার্যক্রমে জেলা ও বিভাগীয় পর্যায়ে শ্রেষ্ঠত্বের স্বাক্ষর।",
    displayOrder: 6,
    mediaUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
  },
  {
    id: "tl-7",
    decade: "2020s",
    year: 2026,
    title: "১০০ বছর পূর্তি — এক শতাব্দীর মহামিলন",
    titleEn: "Centenary Grand Celebration",
    description: "এক শতাব্দীর গৌরবময় ইতিহাসকে স্মরণ করে দেশ-বিদেশের হাজারো প্রাক্তন শিক্ষার্থীর মহামিলনমেলা ও শতবর্ষের মহোৎসব।",
    displayOrder: 7,
    mediaUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80",
  },
];

const initialTeachers: TeacherItem[] = [
  {
    id: "tch-1",
    fullName: "মরহুম মৌলভী আব্দুল কাদের",
    designation: "প্রতিষ্ঠাতা প্রধান শিক্ষক (১৯২৬-১৯৪১)",
    yearsOfService: "১৫ বছর",
    biography: "বিদ্যালয়ের স্বপ্নদ্রষ্টা ও প্রথম প্রধান শিক্ষক। তাঁর দূরদর্শী নেতৃত্বে কঠিন সময়েও বিদ্যালয় জ্ঞানের এক অনন্য পাদপীঠ হয়ে ওঠে।",
    tribute: "তাঁর সততা ও শিক্ষার প্রতি অনুরাগ আমাদের চিরন্তন পাথেয়।",
    category: "HEADMASTER",
    displayOrder: 1,
    photoUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "tch-2",
    fullName: "মরহুম রফিকুল ইসলাম বিএসসি",
    designation: "প্রাক্তন প্রধান শিক্ষক (১৯৬২-১৯৮৫)",
    yearsOfService: "২৩ বছর",
    biography: "একজন কিংবদন্তি গণিতবিদ ও আদর্শ শিক্ষক। তিনি শিক্ষার্থীদের মধ্যে শৃঙ্খলার ও নীতিশিক্ষার উজ্জ্বল দৃষ্টান্ত স্থাপন করেন।",
    tribute: "তাঁর ছাত্ররা আজ দেশে-বিদেশে শীর্ষ পদে অধিষ্ঠিত।",
    category: "HEADMASTER",
    displayOrder: 2,
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "tch-3",
    fullName: "জনাব মো: গোলাম মোস্তফা",
    designation: "প্রাক্তন সিনিয়র শিক্ষক (ইংরেজি)",
    yearsOfService: "৩২ বছর",
    biography: "ইংরেজি ভাষার পাঠদানে তাঁর ছন্দময় উপস্থাপনা ছিল শিক্ষার্থীদের কাছে অত্যন্ত প্রিয়।",
    tribute: "ভাষার গভীরতা ও ভালোবাসার এক অবিস্মরণীয় পথপ্রদর্শক।",
    category: "FORMER",
    displayOrder: 3,
    photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "tch-4",
    fullName: "বেগম শামসুন্নাহার",
    designation: "প্রাক্তন সিনিয়র শিক্ষিকা (বিজ্ঞান)",
    yearsOfService: "২৮ বছর",
    biography: "বিজ্ঞানমনস্ক জাতি গঠনে তাঁর অবদান অনস্বীকার্য। বহু ছাত্রী তাঁর অনুপ্রেরণায় বিজ্ঞান বিভাগে উচ্চশিক্ষা গ্রহণ করেছে।",
    tribute: "স্নেহময়ী মা ও আদর্শ শিক্ষাগুরু।",
    category: "FORMER",
    displayOrder: 4,
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
  },
  {
    id: "tch-5",
    fullName: "জনাব আনোয়ারুল হক",
    designation: "বর্তমান প্রধান শিক্ষক",
    yearsOfService: "১৮ বছর",
    biography: "আধুনিক ডিজিটাল শিক্ষা ব্যবস্থার রূপকার এবং শতবর্ষ উদযাপন কমিটির অন্যতম প্রধান সমন্বয়ক।",
    tribute: "শতবর্ষের এই মহালগ্নে বিদ্যালয়কে এগিয়ে নেওয়ার কান্ডারী।",
    category: "CURRENT",
    displayOrder: 5,
    photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80",
  },
];

const initialSchedule: ScheduleItem[] = [
  {
    id: "sch-1",
    title: "শুভ সূচনা ও আনন্দ শোভাযাত্রা (Rally)",
    startTime: "সকাল ০৮:৩০",
    endTime: "সকাল ০৯:৪৫",
    description: "বিদ্যালয় প্রাঙ্গণ থেকে শুরু হয়ে শহরের প্রধান প্রধান সড়ক প্রদক্ষিণ করে বর্ণাঢ্য শতবর্ষ র‍্যালি ও আনন্দ শোভাযাত্রা।",
    location: "বিদ্যালয় মূল গেট",
    category: "উদ্বোধন",
    displayOrder: 1,
  },
  {
    id: "sch-2",
    title: "জাতীয় পতাকা উত্তোলন ও উদ্বোধন",
    startTime: "সকাল ১০:০০",
    endTime: "সকাল ১০:৩০",
    description: "জাতীয় সঙ্গীত পরিবেশন, শতবর্ষের শান্তির প্রতীক পায়রা ও বেলুন উড্ডয়ন এবং উদ্বোধনী ভাষণ।",
    location: "কেন্দ্রীয় মঞ্চ",
    category: "আনুষ্ঠানিক",
    displayOrder: 2,
  },
  {
    id: "sch-3",
    title: "শতবর্ষ স্মারক গ্রন্থ 'শতাব্দী' উন্মোচন",
    startTime: "সকাল ১০:৪৫",
    endTime: "সকাল ১১:৩০",
    description: "১০০ বছরের ইতিহাস, স্মৃতি ও শ্রদ্ধার্ঘ্য সংবলিত বিশেষ শতবর্ষ স্মারক গ্রন্থের মোড়ক উন্মোচন।",
    location: "কেন্দ্রীয় মঞ্চ",
    category: "প্রকাশনা",
    displayOrder: 3,
  },
  {
    id: "sch-4",
    title: "প্রবীণ ও কৃতি শিক্ষকদের সম্মাননা প্রদান",
    startTime: "সকাল ১১:৪৫",
    endTime: "দুপুর ০১:০০",
    description: "বিদ্যালয়ের প্রাক্তন ও বর্তমান প্রিয় শিক্ষাগুরুদের বিশেষ উত্তরীয় ও শতবর্ষ সম্মাননা স্মারক প্রদান।",
    location: "কেন্দ্রীয় মঞ্চ",
    category: "শ্রদ্ধাঞ্জলি",
    displayOrder: 4,
  },
  {
    id: "sch-5",
    title: "প্রীতিভোজ ও ব্যাচভিত্তিক পুনর্মিলনী",
    startTime: "দুপুর ০১:১৫",
    endTime: "বিকাল ০৩:০০",
    description: "ঐতিহ্যবাহী মধ্যাহ্নভোজ, স্মৃতিচারণ ও বিভিন্ন ব্যাচের বন্ধুদের সাথে খোশগল্প ও ফটোসেশন।",
    location: "বিদ্যালয় খেলার মাঠ ও প্যান্ডেল",
    category: "পুনর্মিলন",
    displayOrder: 5,
  },
  {
    id: "sch-6",
    title: "স্মৃতিচারণ সভা: 'ফিরে দেখা সোনালী দিন'",
    startTime: "বিকাল ০৩:১৫",
    endTime: "বিকাল ০৫:০০",
    description: "বিভিন্ন দশকের প্রাক্তন শিক্ষার্থীদের স্মৃতিচারণ, স্কুলের ফেলে আসা দিনগুলোর আবেগঘন রোমন্থন।",
    location: "কেন্দ্রীয় মঞ্চ",
    category: "স্মৃতিচারণ",
    displayOrder: 6,
  },
  {
    id: "sch-7",
    title: "মহতী সাংস্কৃতিক সন্ধ্যা ও কনসার্ট",
    startTime: "সন্ধ্যা ০৫:৩০",
    endTime: "রাত ০৯:০০",
    description: "বিদ্যালয়ের কৃতী শিক্ষার্থী ও দেশবরেণ্য বিশিষ্ট শিল্পীদের পরিবেশনায় মনোজ্ঞ সাংস্কৃতিক অনুষ্ঠান।",
    location: "কেন্দ্রীয় মঞ্চ",
    category: "সাংস্কৃতিক",
    displayOrder: 7,
  },
  {
    id: "sch-8",
    title: "গ্র্যান্ড আতশবাজি ও সমাপনী",
    startTime: "রাত ০৯:০০",
    endTime: "রাত ০৯:৩০",
    description: "আকাশ মাতানো জমকালো শতবর্ষ আতশবাজি ও শতবর্ষ পূর্তি উৎসবের সমাপ্তি ঘোষণা।",
    location: "মূল মাঠ",
    category: "সমাপনী",
    displayOrder: 8,
  },
];

const initialMemories: MemoryItem[] = [
  {
    id: "mem-1",
    fullName: "ডা: মো: শফিউল আলম",
    passingYear: "1982",
    title: "বিদ্যালয়ের বিশাল বটগাছ আর টিফিনের ঘন্টি",
    description: "আমাদের স্কুলের সেই বটগাছের ছায়ায় বসে বন্ধুদের সাথে আড্ডা আর টিফিনের ঘণ্টার শব্দ আজও কানে বাজে। স্যারদের স্নেহ-শাসনই আজ আমাকে এই অবস্থানে পৌঁছে দিয়েছে। শতবর্ষে সকল গুরুজন ও বন্ধুদের জানাই লাল গোলাপ শুভেচ্ছা!",
    status: "APPROVED",
    isFeatured: true,
    createdAt: "2026-01-15T10:00:00Z",
  },
  {
    id: "mem-2",
    fullName: "প্রকৌশলী ফারহানা আক্তার",
    passingYear: "2004",
    title: "বিজ্ঞান মেলা আর শিক্ষকদের অনুপ্রেরণা",
    description: "২০০৩ সালের জেলা বিজ্ঞান মেলায় আমাদের স্কুলের প্রজেক্ট ১ম স্থান অর্জন করেছিল। মোস্তফা স্যার রাত জেগে আমাদের সাহায্য করেছিলেন। সেই ভালোবাসা আজও চোখে জল আনে। শুভ শতবর্ষ আমার প্রিয় স্কুল!",
    status: "APPROVED",
    isFeatured: true,
    createdAt: "2026-02-02T14:30:00Z",
  },
  {
    id: "mem-3",
    fullName: "ব্যারিস্টার তারেক জামান",
    passingYear: "1995",
    title: "বিতর্ক ক্লাব ও রবিবারের অ্যাসেম্বলি",
    description: "প্রতি রবিবারের পিটি ও জাতীয় সঙ্গীত গাওয়ার সেই দিনগুলো জীবনের শ্রেষ্ঠ অধ্যায়। নামোশংকরবাটি উচ্চ বিদ্যালয় আমাকে অন্যায়ের বিরুদ্ধে কথা বলতে শিখিয়েছে। শতবর্ষের এই মিলনমেলায় দেখা হবে সবার সাথে।",
    status: "APPROVED",
    isFeatured: true,
    createdAt: "2026-02-18T16:20:00Z",
  },
  {
    id: "mem-4",
    fullName: "মো: আশরাফুল ইসলাম",
    passingYear: "2016",
    title: "স্কুলের ফুটবল মাঠ আর বৃষ্টির দিনের ফুটবল ম্যাচ",
    description: "বর্ষাকালে স্কুলের কাদামাখা মাঠে ফুটবল খেলার যে আনন্দ ছিল, পৃথিবীর কোন সুখেই তার তুলনা নেই। আমাদের শিক্ষকবৃন্দ ছিলেন আমাদের সবচেয়ে বড় বন্ধু। সবাইকে শতবর্ষের শুভেচ্ছা।",
    status: "APPROVED",
    isFeatured: true,
    createdAt: "2026-03-01T09:15:00Z",
  },
];

const initialGallery: GalleryItem[] = [
  {
    id: "gal-1",
    title: "১৯৪০ সালের ঐতিহাসিক বিদ্যালয় ভবন",
    category: "HISTORICAL_PHOTOS",
    photoUrl: "https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=800&auto=format&fit=crop&q=80",
    description: "বিদ্যালয়ের প্রথম পাকা ভবনের দুষ্প্রাপ্য ঐতিহাসিক আলোকচিত্র।",
    year: "1940",
  },
  {
    id: "gal-2",
    title: "১৯৮৬ সালের সুবর্ণ জয়ন্তী শোভাযাত্রা",
    category: "CELEBRATION",
    photoUrl: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80",
    description: "৫০ বছর পূর্তির আনন্দ শোভাযাত্রা ও প্রাক্তন ছাত্রদের মিলনমেলা।",
    year: "1986",
  },
  {
    id: "gal-3",
    title: "বর্তমান বিদ্যালয় প্রাঙ্গণ ও মনোরম ক্যাম্পাস",
    category: "SCHOOL_CAMPUS",
    photoUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop&q=80",
    description: "সবুজ ঘেরা মনোরম প্রাকৃতিক পরিবেশে আমাদের প্রিয় বিদ্যাপীঠ।",
    year: "2026",
  },
  {
    id: "gal-4",
    title: "সম্মানিত শিক্ষকমণ্ডলী ও প্রাক্তন ছাত্রবৃন্দ",
    category: "TEACHERS",
    photoUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&auto=format&fit=crop&q=80",
    description: "বিদ্যালয়ের প্রাক্তন ও বর্তমান আদর্শ শিক্ষকবৃন্দের মিলন মুহূর্ত।",
    year: "2024",
  },
  {
    id: "gal-5",
    title: "বার্ষিক ক্রীড়া প্রতিযোগিতা ও পুরষ্কার বিতরণী",
    category: "CULTURAL_PROGRAM",
    photoUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&auto=format&fit=crop&q=80",
    description: "বিদ্যালয়ের বার্ষিক ক্রীড়া উৎসবে ছাত্র-ছাত্রীদের বর্ণাঢ্য মার্চপাস্ট।",
    year: "2025",
  },
  {
    id: "gal-6",
    title: "বিজ্ঞান মেলা ও উদ্ভাবনী প্রদর্শনী",
    category: "STUDENTS",
    photoUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
    description: "তরুণ বিজ্ঞানীদের রোবটিক্স ও পরিবেশ বান্ধব উদ্ভাবন প্রদর্শনী।",
    year: "2025",
  },
];

const initialSponsors: SponsorItem[] = [
  {
    id: "sp-1",
    name: "গ্রুপ অব কোম্পানিজ (প্রাক্তন ছাত্র অনুদান)",
    category: "PLATINUM",
    contribution: "প্রধান পৃষ্ঠপোষক — ১০০ বছর পূর্তি উৎসব",
  },
  {
    id: "sp-2",
    name: "চাঁপাইনবাবগঞ্জ জেলা সমিতি",
    category: "PLATINUM",
    contribution: "গোল্ডেন প্লাটিনাম স্পন্সর",
  },
  {
    id: "sp-3",
    name: "ব্যাচ ১৯৯২ প্রাক্তন শিক্ষার্থী ফোরাম",
    category: "GOLD",
    contribution: "স্মারক গ্রন্থ ও স্টেজ স্পন্সর",
  },
  {
    id: "sp-4",
    name: "ব্যাচ ২০০০ স্মৃতি সংসদ",
    category: "GOLD",
    contribution: "সাংস্কৃতিক সন্ধ্যা স্পন্সর",
  },
  {
    id: "sp-5",
    name: "ব্যাচ ২০০৮ এলামনাই অ্যাসোসিয়েশন",
    category: "SILVER",
    contribution: "স্বেচ্ছাসেবক ও আপ্যায়ন স্পন্সর",
  },
];

const initialRegistrations: RegistrationItem[] = [
  {
    id: "reg-1",
    registrationId: "NSH-100-00001",
    fullName: "তানভীর হাসান রাফি",
    mobileNumber: "01711122233",
    email: "tanvir.rafi@gmail.com",
    gender: "MALE",
    currentAddress: "ঢাকা, বাংলাদেশ",
    passingYear: 2008,
    profession: "সফটওয়্যার ইঞ্জিনিয়ার",
    tshirtSize: "L",
    status: "CONFIRMED",
    isCheckedIn: true,
    checkedInAt: "2026-12-31T08:45:00Z",
    createdAt: "2026-01-10T12:00:00Z",
    qrData: "NSH100_00001_HASH_SECURE_982734",
  },
  {
    id: "reg-2",
    registrationId: "NSH-100-00002",
    fullName: "নুসরাত জাহান মিম",
    mobileNumber: "01812345678",
    email: "nusrat.mim@yahoo.com",
    gender: "FEMALE",
    currentAddress: "রাজশাহী",
    passingYear: 2014,
    profession: "ব্যাংক কর্মকর্তা",
    tshirtSize: "M",
    status: "CONFIRMED",
    isCheckedIn: false,
    createdAt: "2026-01-12T14:20:00Z",
    qrData: "NSH100_00002_HASH_SECURE_182746",
  },
  {
    id: "reg-3",
    registrationId: "NSH-100-00003",
    fullName: "মো: আরিফুল ইসলাম",
    mobileNumber: "01911998877",
    email: "ariful.is@gmail.com",
    gender: "MALE",
    currentAddress: "চাঁপাইনবাবগঞ্জ সদর",
    passingYear: 1996,
    profession: "ব্যবসায়ী",
    tshirtSize: "XL",
    status: "CONFIRMED",
    isCheckedIn: false,
    createdAt: "2026-01-15T09:10:00Z",
    qrData: "NSH100_00003_HASH_SECURE_592817",
  },
];

const initialVolunteers: VolunteerItem[] = [
  {
    id: "vol-1",
    volunteerId: "VOL-100-01",
    fullName: "মাহমুদুল হাসান সিয়াম",
    mobileNumber: "01722334455",
    email: "siyam.hasan@gmail.com",
    gender: "MALE",
    currentAddress: "নামোশংকরবাটি",
    department: "REGISTRATION_DESK",
    status: "APPROVED",
    dutyTime: "সকাল ০৭:৩০ - দুপুর ০১:৩০",
    dutyLocation: "গেট-১ নিবন্ধন বুথ",
    instructions: "নিবন্ধিত অতিথিদের QR কোড স্ক্যান করে ব্যাজ ও গিফট ব্যাগ বিতরণ।",
    appliedAt: "2026-01-20T10:00:00Z",
  },
  {
    id: "vol-2",
    volunteerId: "VOL-100-02",
    fullName: "সাদিয়া আফরিন রিতু",
    mobileNumber: "01833445566",
    email: "sadia.ritu@gmail.com",
    gender: "FEMALE",
    currentAddress: "চাঁপাইনবাবগঞ্জ",
    department: "GUEST_MANAGEMENT",
    status: "APPROVED",
    dutyTime: "সকাল ০৯:০০ - বিকাল ০৪:০০",
    dutyLocation: "ভিআইপি লাউঞ্জ ও কেন্দ্রীয় মঞ্চ",
    instructions: "অতিথি শিক্ষক ও বিশিষ্ট অতিথিবৃন্দকে মঞ্চে আসন গ্রহণ ও উত্তরীয় প্রদানে সহায়তা।",
    appliedAt: "2026-01-22T11:30:00Z",
  },
  {
    id: "vol-3",
    volunteerId: "VOL-100-03",
    fullName: "জাহিদ হাসান শান্ত",
    mobileNumber: "01944556677",
    gender: "MALE",
    currentAddress: "নামোশংকরবাটি",
    department: "TECHNICAL_TEAM",
    status: "PENDING",
    dutyTime: "পুরো দিন",
    dutyLocation: "কন্ট্রোল রুম ও সাউন্ড ডেস্ক",
    appliedAt: "2026-01-25T15:45:00Z",
  },
];

const initialAlumni: AlumniItem[] = [
  {
    id: "alm-1",
    fullName: "ডা: মো: শফিউল আলম",
    mobileNumber: "01711223344",
    email: "dr.shafiul@hospital.bd",
    gender: "MALE",
    currentAddress: "ঢাকা",
    passingYear: 1982,
    profession: "অধ্যাপক ও বিভাগীয় প্রধান (মেডিসিন)",
    organization: "ঢাকা মেডিকেল কলেজ হাসপাতাল",
    status: "APPROVED",
    createdAt: "2026-01-05T10:00:00Z",
  },
  {
    id: "alm-2",
    fullName: "প্রকৌশলী ফারহানা আক্তার",
    mobileNumber: "01812345678",
    email: "eng.farhana@buet.ac.bd",
    gender: "FEMALE",
    currentAddress: "ঢাকা",
    passingYear: 2004,
    profession: "প্রধান নির্বাহী প্রকৌশলী",
    organization: "পাওয়ার গ্রিড কোম্পানি",
    status: "APPROVED",
    createdAt: "2026-01-08T12:30:00Z",
  },
  {
    id: "alm-3",
    fullName: "ব্যারিস্টার তারেক জামান",
    mobileNumber: "01911998877",
    gender: "MALE",
    currentAddress: "লন্ডন / ঢাকা",
    passingYear: 1995,
    profession: "অ্যাডভোকেট, বাংলাদেশ সুপ্রিম কোর্ট",
    organization: "সুপ্রিম কোর্ট বার",
    status: "APPROVED",
    createdAt: "2026-01-10T14:15:00Z",
  },
];

export interface ActivityLogItem {
  id: string;
  type: "REGISTRATION" | "CHECKIN" | "VOLUNTEER" | "MEMORY" | "SETTING";
  title: string;
  detail: string;
  timestamp: string;
}

export interface RealtimeEvent {
  type: string;
  payload?: any;
  timestamp: string;
  stats?: {
    totalRegistrations: number;
    checkedInCount: number;
    totalVolunteers: number;
    totalAlumni: number;
    totalMemories: number;
  };
}

// Global in-memory cache to ensure state persistence across API requests in Next dev
const globalStore = globalThis as unknown as {
  __nshDataStore?: {
    settings: EventSettingsData;
    timeline: TimelineItem[];
    teachers: TeacherItem[];
    schedule: ScheduleItem[];
    memories: MemoryItem[];
    gallery: GalleryItem[];
    sponsors: SponsorItem[];
    registrations: RegistrationItem[];
    volunteers: VolunteerItem[];
    alumni: AlumniItem[];
    activityLogs: ActivityLogItem[];
    regSequence: number;
    listeners: Set<(event?: RealtimeEvent) => void>;
  };
};

if (!globalStore.__nshDataStore) {
  globalStore.__nshDataStore = {
    settings: { ...initialEventSettings },
    timeline: [...initialTimeline],
    teachers: [...initialTeachers],
    schedule: [...initialSchedule],
    memories: [...initialMemories],
    gallery: [...initialGallery],
    sponsors: [...initialSponsors],
    registrations: [...initialRegistrations],
    volunteers: [...initialVolunteers],
    alumni: [...initialAlumni],
    activityLogs: [
      {
        id: "act-1",
        type: "REGISTRATION",
        title: "নতুন নিবন্ধন সম্পন্ন",
        detail: "তানভীর হাসান রাফি (NSH-100-00001) - ২০০৮ ব্যাচ",
        timestamp: "2026-08-16T09:10:00Z",
      },
      {
        id: "act-2",
        type: "CHECKIN",
        title: "গেট-১ প্রবেশ নিশ্চিত",
        detail: "তানভীর হাসান রাফি (NSH-100-00001) চেক-ইন সম্পন্ন",
        timestamp: "2026-08-16T09:15:00Z",
      },
      {
        id: "act-3",
        type: "VOLUNTEER",
        title: "স্বেচ্ছাসেবক আবেদন",
        detail: "মাহমুদুল হাসান সিয়াম (নিবন্ধন ডেস্ক)",
        timestamp: "2026-08-16T09:20:00Z",
      },
    ],
    regSequence: 4,
    listeners: new Set(),
  };
}

const store = globalStore.__nshDataStore;

function notifyStoreChange(activity?: ActivityLogItem, customEvent?: { type: string; payload?: any }) {
  if (!store.activityLogs) store.activityLogs = [];
  if (!store.listeners) store.listeners = new Set();
  if (activity) {
    store.activityLogs.unshift(activity);
    if (store.activityLogs.length > 50) store.activityLogs.pop();
  }

  const stats = {
    totalRegistrations: (store.registrations || []).length,
    checkedInCount: (store.registrations || []).filter((r) => r.isCheckedIn).length,
    totalVolunteers: (store.volunteers || []).length,
    totalAlumni: (store.alumni || []).length,
    totalMemories: (store.memories || []).length,
  };

  const eventPayload: RealtimeEvent = {
    type: customEvent?.type || (activity ? activity.type : "DATA_UPDATED"),
    payload: customEvent?.payload || activity || null,
    timestamp: new Date().toISOString(),
    stats,
  };

  store.listeners.forEach((listener) => {
    try {
      listener(eventPayload);
    } catch {}
  });
}

// ============================================================
// DATA STORE EXPORT METHODS
// ============================================================

export const dataStore = {
  // Settings
  async getSettings(): Promise<EventSettingsData> {
    try {
      const dbSettings = await prisma.eventSettings.findFirst();
      if (dbSettings) {
        return {
          schoolName: dbSettings.schoolName,
          eventName: dbSettings.eventName,
          eventDate: dbSettings.eventDate.toISOString(),
          eventEndDate: dbSettings.eventEndDate.toISOString(),
          venue: dbSettings.venue,
          venueAddress: dbSettings.venueAddress,
          registrationDeadline: dbSettings.registrationDeadline?.toISOString() ?? store.settings.registrationDeadline,
          contactPhone: dbSettings.contactPhone ?? store.settings.contactPhone,
          contactEmail: dbSettings.contactEmail ?? store.settings.contactEmail,
          tagline: dbSettings.tagline,
          aboutText: dbSettings.aboutText ?? store.settings.aboutText,
        };
      }
    } catch {
      // fallback to in-memory store
    }
    return store.settings;
  },

  async updateSettings(data: Partial<EventSettingsData>): Promise<EventSettingsData> {
    store.settings = { ...store.settings, ...data };
    try {
      const first = await prisma.eventSettings.findFirst();
      if (first) {
        await prisma.eventSettings.update({
          where: { id: first.id },
          data: {
            schoolName: data.schoolName,
            eventName: data.eventName,
            venue: data.venue,
            venueAddress: data.venueAddress,
            tagline: data.tagline,
            contactPhone: data.contactPhone,
            contactEmail: data.contactEmail,
            aboutText: data.aboutText,
          },
        });
      }
    } catch {
      // silent fallback
    }
    return store.settings;
  },

  // Registrations
  async getRegistrations(): Promise<RegistrationItem[]> {
    try {
      const list = await prisma.registration.findMany({
        orderBy: { createdAt: "desc" },
        include: { qrCode: true },
      });
      if (list && list.length > 0) {
        return list.map((r: any) => ({
          id: r.id,
          registrationId: r.registrationId,
          fullName: r.fullName,
          mobileNumber: r.mobileNumber,
          email: r.email ?? undefined,
          gender: r.gender as "MALE" | "FEMALE" | "OTHER",
          currentAddress: r.currentAddress,
          status: r.status as "CONFIRMED" | "CANCELLED" | "PENDING",
          isCheckedIn: r.isCheckedIn,
          checkedInAt: r.checkedInAt?.toISOString(),
          createdAt: r.createdAt.toISOString(),
          qrData: r.qrCode?.qrData ?? `QR_${r.registrationId}`,
        }));
      }
    } catch {
      // fallback
    }
    return store.registrations;
  },

  async createRegistration(data: {
    fullName: string;
    mobileNumber: string;
    email?: string;
    gender: "MALE" | "FEMALE" | "OTHER";
    currentAddress: string;
    passingYear?: number;
    profession?: string;
    tshirtSize?: string;
  }): Promise<RegistrationItem> {
    const cleanMobile = data.mobileNumber.replace(/\s|-/g, "");
    // Check duplicate in memory
    const existing = store.registrations.find(
      (r) => r.mobileNumber.replace(/\s|-/g, "") === cleanMobile
    );
    if (existing) {
      return existing;
    }

    const regId = generateRegistrationId(store.regSequence++);
    const qrData = `NSH100_${regId}_${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

    const newReg: RegistrationItem = {
      id: `reg-${Date.now()}`,
      registrationId: regId,
      fullName: data.fullName,
      mobileNumber: data.mobileNumber,
      email: data.email,
      gender: data.gender,
      currentAddress: data.currentAddress,
      passingYear: data.passingYear,
      profession: data.profession,
      tshirtSize: data.tshirtSize,
      status: "CONFIRMED",
      isCheckedIn: false,
      createdAt: new Date().toISOString(),
      qrData,
    };

    store.registrations.unshift(newReg);

    notifyStoreChange(
      {
        id: `act-${Date.now()}`,
        type: "REGISTRATION",
        title: "নতুন নিবন্ধন সম্পন্ন",
        detail: `${newReg.fullName} (${newReg.registrationId})${newReg.passingYear ? ` - ${newReg.passingYear} ব্যাচ` : ""}`,
        timestamp: new Date().toISOString(),
      },
      { type: "REGISTRATION_CREATED", payload: newReg }
    );

    try {
      await prisma.registration.create({
        data: {
          registrationId: regId,
          fullName: data.fullName,
          mobileNumber: data.mobileNumber,
          email: data.email,
          gender: data.gender,
          currentAddress: data.currentAddress,
          status: "CONFIRMED",
          qrCode: {
            create: { qrData },
          },
        },
      });
    } catch {
      // in-memory handled
    }

    return newReg;
  },

  async findRegistration(query: string): Promise<RegistrationItem | null> {
    const clean = query.trim().toUpperCase();
    const cleanMobile = query.replace(/\s|-/g, "");

    const found = store.registrations.find(
      (r) =>
        r.registrationId.toUpperCase() === clean ||
        r.mobileNumber.replace(/\s|-/g, "").includes(cleanMobile) ||
        r.qrData.toUpperCase() === clean
    );

    if (found) return found;

    try {
      const dbReg = await prisma.registration.findFirst({
        where: {
          OR: [
            { registrationId: clean },
            { mobileNumber: { contains: cleanMobile } },
            { qrCode: { qrData: clean } },
          ],
        },
        include: { qrCode: true },
      });
      if (dbReg) {
        return {
          id: dbReg.id,
          registrationId: dbReg.registrationId,
          fullName: dbReg.fullName,
          mobileNumber: dbReg.mobileNumber,
          email: dbReg.email ?? undefined,
          gender: dbReg.gender as "MALE" | "FEMALE" | "OTHER",
          currentAddress: dbReg.currentAddress,
          status: dbReg.status as "CONFIRMED" | "CANCELLED" | "PENDING",
          isCheckedIn: dbReg.isCheckedIn,
          checkedInAt: dbReg.checkedInAt?.toISOString(),
          createdAt: dbReg.createdAt.toISOString(),
          qrData: dbReg.qrCode?.qrData ?? `QR_${dbReg.registrationId}`,
        };
      }
    } catch {
      // fallback
    }

    return null;
  },

  async checkInRegistration(identifier: string): Promise<{
    success: boolean;
    alreadyCheckedIn?: boolean;
    registration?: RegistrationItem;
    message: string;
  }> {
    const reg = await this.findRegistration(identifier);
    if (!reg) {
      return { success: false, message: "নিবন্ধন খুঁজে পাওয়া যায়নি। অনুগ্রহ করে সঠিক আইডি বা QR কোড ব্যবহার করুন।" };
    }

    if (reg.isCheckedIn) {
      return {
        success: false,
        alreadyCheckedIn: true,
        registration: reg,
        message: `এই পাসটি ইতোমধ্যে চেক-ইন করা হয়েছে (${new Date(reg.checkedInAt || "").toLocaleTimeString("bn-BD")})!`,
      };
    }

    reg.isCheckedIn = true;
    reg.checkedInAt = new Date().toISOString();

    notifyStoreChange({
      id: `act-${Date.now()}`,
      type: "CHECKIN",
      title: "গেট প্রবেশ নিশ্চিত (Checked-In)",
      detail: `${reg.fullName} (${reg.registrationId})`,
      timestamp: new Date().toISOString(),
    });

    try {
      await prisma.registration.update({
        where: { id: reg.id },
        data: { isCheckedIn: true, checkedInAt: new Date() },
      });
    } catch {
      // in-memory handled
    }

    return {
      success: true,
      registration: reg,
      message: `স্বাগতম ${reg.fullName}! চেক-ইন সফল হয়েছে।`,
    };
  },

  async toggleCheckIn(id: string): Promise<RegistrationItem | null> {
    const reg = store.registrations.find((r) => r.id === id || r.registrationId === id);
    if (!reg) return null;
    reg.isCheckedIn = !reg.isCheckedIn;
    reg.checkedInAt = reg.isCheckedIn ? new Date().toISOString() : undefined;

    notifyStoreChange({
      id: `act-${Date.now()}`,
      type: "CHECKIN",
      title: reg.isCheckedIn ? "চেক-ইন নিশ্চিত" : "চেক-ইন বাতিল",
      detail: `${reg.fullName} (${reg.registrationId})`,
      timestamp: new Date().toISOString(),
    });

    return reg;
  },

  async deleteRegistration(id: string): Promise<boolean> {
    const idx = store.registrations.findIndex((r) => r.id === id || r.registrationId === id);
    if (idx !== -1) {
      store.registrations.splice(idx, 1);
      notifyStoreChange();
      return true;
    }
    return false;
  },

  // Volunteers
  async getVolunteers(): Promise<VolunteerItem[]> {
    return store.volunteers;
  },

  async createVolunteer(data: Omit<VolunteerItem, "id" | "volunteerId" | "status" | "appliedAt">): Promise<VolunteerItem> {
    const volId = `VOL-100-${String(store.volunteers.length + 1).padStart(2, "0")}`;
    const newVol: VolunteerItem = {
      ...data,
      id: `vol-${Date.now()}`,
      volunteerId: volId,
      status: "PENDING",
      appliedAt: new Date().toISOString(),
    };
    store.volunteers.unshift(newVol);

    notifyStoreChange({
      id: `act-${Date.now()}`,
      type: "VOLUNTEER",
      title: "নতুন স্বেচ্ছাসেবক আবেদন",
      detail: `${newVol.fullName} - ${newVol.department}`,
      timestamp: new Date().toISOString(),
    });

    return newVol;
  },

  async updateVolunteerStatus(
    id: string,
    status: "APPROVED" | "REJECTED" | "PENDING",
    dutyTime?: string,
    dutyLocation?: string,
    instructions?: string
  ): Promise<VolunteerItem | null> {
    const vol = store.volunteers.find((v) => v.id === id || v.volunteerId === id);
    if (!vol) return null;
    vol.status = status;
    if (dutyTime) vol.dutyTime = dutyTime;
    if (dutyLocation) vol.dutyLocation = dutyLocation;
    if (instructions) vol.instructions = instructions;
    return vol;
  },

  // Alumni
  async getAlumni(): Promise<AlumniItem[]> {
    return store.alumni;
  },

  async createAlumni(data: Omit<AlumniItem, "id" | "status" | "createdAt">): Promise<AlumniItem> {
    const cleanMobile = data.mobileNumber.replace(/\s|-/g, "");
    const existing = store.alumni.find((a) => a.mobileNumber.replace(/\s|-/g, "") === cleanMobile);
    if (existing) {
      Object.assign(existing, data);
      notifyStoreChange(
        {
          id: `act-${Date.now()}`,
          type: "REGISTRATION",
          title: "প্রাক্তন শিক্ষার্থী তথ্য হালনাগাদ",
          detail: `${existing.fullName} (${existing.passingYear} ব্যাচ)`,
          timestamp: new Date().toISOString(),
        },
        { type: "ALUMNI_UPDATED", payload: existing }
      );
      return existing;
    }

    const newAlm: AlumniItem = {
      ...data,
      id: `alm-${Date.now()}`,
      status: "APPROVED",
      createdAt: new Date().toISOString(),
    };
    store.alumni.unshift(newAlm);

    notifyStoreChange(
      {
        id: `act-${Date.now()}`,
        type: "REGISTRATION",
        title: "নতুন প্রাক্তন শিক্ষার্থী যুক্ত",
        detail: `${newAlm.fullName} (${newAlm.passingYear} ব্যাচ)`,
        timestamp: new Date().toISOString(),
      },
      { type: "ALUMNI_CREATED", payload: newAlm }
    );

    return newAlm;
  },

  // Memories
  async getMemories(onlyApproved = true): Promise<MemoryItem[]> {
    if (onlyApproved) {
      return store.memories.filter((m) => m.status === "APPROVED");
    }
    return store.memories;
  },

  async createMemory(data: { fullName: string; passingYear?: string; title: string; description: string }): Promise<MemoryItem> {
    const newMem: MemoryItem = {
      ...data,
      id: `mem-${Date.now()}`,
      status: "APPROVED", // instant approval for demo responsiveness
      isFeatured: false,
      createdAt: new Date().toISOString(),
    };
    store.memories.unshift(newMem);

    notifyStoreChange(
      {
        id: `act-${Date.now()}`,
        type: "MEMORY",
        title: "নতুন স্মৃতিচারণ প্রকাশ",
        detail: `${newMem.fullName}: ${newMem.title}`,
        timestamp: new Date().toISOString(),
      },
      { type: "MEMORY_CREATED", payload: newMem }
    );

    return newMem;
  },

  async updateMemoryStatus(id: string, status: "APPROVED" | "REJECTED", isFeatured?: boolean): Promise<MemoryItem | null> {
    const mem = store.memories.find((m) => m.id === id);
    if (!mem) return null;
    mem.status = status;
    if (typeof isFeatured === "boolean") mem.isFeatured = isFeatured;
    return mem;
  },

  // Timeline CMS
  async getTimeline(): Promise<TimelineItem[]> {
    return (store.timeline || []).sort((a, b) => a.year - b.year);
  },

  async createTimelineItem(data: Omit<TimelineItem, "id">): Promise<TimelineItem> {
    const item: TimelineItem = { ...data, id: `tl-${Date.now()}` };
    store.timeline.push(item);
    notifyStoreChange({
      id: `act-${Date.now()}`,
      type: "SETTING",
      title: "টাইমলাইন আপডেট",
      detail: `নতুন মাইলফলক যুক্ত হয়েছে: ${item.year} - ${item.title}`,
      timestamp: new Date().toISOString(),
    });
    return item;
  },

  async updateTimelineItem(id: string, data: Partial<TimelineItem>): Promise<TimelineItem | null> {
    const idx = store.timeline.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    store.timeline[idx] = { ...store.timeline[idx], ...data };
    notifyStoreChange();
    return store.timeline[idx];
  },

  async deleteTimelineItem(id: string): Promise<boolean> {
    const idx = store.timeline.findIndex((t) => t.id === id);
    if (idx !== -1) {
      store.timeline.splice(idx, 1);
      notifyStoreChange();
      return true;
    }
    return false;
  },

  // Teachers CMS
  async getTeachers(): Promise<TeacherItem[]> {
    return (store.teachers || []).sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async createTeacherItem(data: Partial<TeacherItem>): Promise<TeacherItem> {
    const item: TeacherItem = {
      fullName: data.fullName || "Unknown",
      designation: data.designation || "Teacher",
      displayOrder: data.displayOrder || (store.teachers?.length || 0) + 1,
      ...data,
      id: `tch-${Date.now()}`,
    };
    store.teachers.push(item);
    notifyStoreChange({
      id: `act-${Date.now()}`,
      type: "SETTING",
      title: "শিক্ষক তথ্য যুক্ত",
      detail: `${item.fullName} (${item.designation})`,
      timestamp: new Date().toISOString(),
    });
    return item;
  },

  async updateTeacherItem(id: string, data: Partial<TeacherItem>): Promise<TeacherItem | null> {
    const idx = store.teachers.findIndex((t) => t.id === id);
    if (idx === -1) return null;
    store.teachers[idx] = { ...store.teachers[idx], ...data };
    notifyStoreChange();
    return store.teachers[idx];
  },

  async deleteTeacherItem(id: string): Promise<boolean> {
    const idx = store.teachers.findIndex((t) => t.id === id);
    if (idx !== -1) {
      store.teachers.splice(idx, 1);
      notifyStoreChange();
      return true;
    }
    return false;
  },

  // Schedule CMS
  async getSchedule(): Promise<ScheduleItem[]> {
    return (store.schedule || []).sort((a, b) => a.displayOrder - b.displayOrder);
  },

  async createScheduleItem(data: Partial<ScheduleItem>): Promise<ScheduleItem> {
    const item: ScheduleItem = {
      title: data.title || "Event",
      startTime: data.startTime || "09:00 AM",
      displayOrder: data.displayOrder || (store.schedule?.length || 0) + 1,
      ...data,
      id: `sch-${Date.now()}`,
    };
    store.schedule.push(item);
    notifyStoreChange({
      id: `act-${Date.now()}`,
      type: "SETTING",
      title: "অনুষ্ঠানসূচী আপডেট",
      detail: `${item.startTime} - ${item.title}`,
      timestamp: new Date().toISOString(),
    });
    return item;
  },

  async updateScheduleItem(id: string, data: Partial<ScheduleItem>): Promise<ScheduleItem | null> {
    const idx = store.schedule.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    store.schedule[idx] = { ...store.schedule[idx], ...data };
    notifyStoreChange();
    return store.schedule[idx];
  },

  async deleteScheduleItem(id: string): Promise<boolean> {
    const idx = store.schedule.findIndex((s) => s.id === id);
    if (idx !== -1) {
      store.schedule.splice(idx, 1);
      notifyStoreChange();
      return true;
    }
    return false;
  },

  // Gallery CMS
  async getGallery(): Promise<GalleryItem[]> {
    return store.gallery || [];
  },

  async createGalleryItem(data: Omit<GalleryItem, "id">): Promise<GalleryItem> {
    const item: GalleryItem = { ...data, id: `gal-${Date.now()}` };
    store.gallery.unshift(item);
    notifyStoreChange();
    return item;
  },

  async updateGalleryItem(id: string, data: Partial<GalleryItem>): Promise<GalleryItem | null> {
    const idx = store.gallery.findIndex((g) => g.id === id);
    if (idx === -1) return null;
    store.gallery[idx] = { ...store.gallery[idx], ...data };
    notifyStoreChange();
    return store.gallery[idx];
  },

  async deleteGalleryItem(id: string): Promise<boolean> {
    const idx = store.gallery.findIndex((g) => g.id === id);
    if (idx !== -1) {
      store.gallery.splice(idx, 1);
      notifyStoreChange();
      return true;
    }
    return false;
  },

  // Sponsors
  async getSponsors(): Promise<SponsorItem[]> {
    return store.sponsors || [];
  },

  // Stats & Real-Time Activity Logs
  async getStats() {
    const registrations = store.registrations || [];
    const volunteers = store.volunteers || [];
    const alumni = store.alumni || [];
    const memories = store.memories || [];
    const activityLogs = store.activityLogs || [];

    const totalReg = registrations.length;
    const checkedIn = registrations.filter((r) => r.isCheckedIn).length;
    const totalVol = volunteers.length;
    const approvedVol = volunteers.filter((v) => v.status === "APPROVED").length;
    const totalAlm = alumni.length;
    const totalMem = memories.length;

    // T-shirt size distribution
    const tshirtDistribution: Record<string, number> = { M: 0, L: 0, XL: 0, XXL: 0 };
    registrations.forEach((r) => {
      const size = r.tshirtSize || "L";
      tshirtDistribution[size] = (tshirtDistribution[size] || 0) + 1;
    });

    return {
      totalRegistrations: totalReg,
      checkedInCount: checkedIn,
      checkInPercentage: totalReg > 0 ? Math.round((checkedIn / totalReg) * 100) : 0,
      totalVolunteers: totalVol,
      approvedVolunteers: approvedVol,
      totalAlumni: totalAlm,
      totalMemories: totalMem,
      tshirtDistribution,
      recentRegistrations: registrations.slice(0, 8),
      recentMemories: memories.slice(0, 4),
      activityLogs: activityLogs.slice(0, 10),
      lastUpdated: new Date().toISOString(),
    };
  },

  async getActivityLogs(): Promise<ActivityLogItem[]> {
    return store.activityLogs || [];
  },

  subscribe(callback: (event?: RealtimeEvent) => void) {
    if (!store.listeners) store.listeners = new Set();
    store.listeners.add(callback);
    return () => {
      store.listeners.delete(callback);
    };
  },
};

