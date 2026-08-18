import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";
import { validateBDMobile, normalizeMobile } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, mobileNumber, email, gender, currentAddress, passingYear, profession, tshirtSize } = body;

    if (!fullName || !mobileNumber || !gender || !currentAddress) {
      return NextResponse.json(
        { error: "সবগুলো আবশ্যকীয় তথ্য প্রদান করুন।" },
        { status: 400 }
      );
    }

    if (!validateBDMobile(mobileNumber)) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে সঠিক ১১ ডিজিটের বাংলাদেশী মোবাইল নম্বর দিন (যেমন: 017XXXXXXXX)।" },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizeMobile(mobileNumber);

    // Check if already registered with this mobile
    const existing = await dataStore.findRegistration(normalizedPhone);
    if (existing) {
      return NextResponse.json(
        {
          error: `এই মোবাইল নম্বর দিয়ে ইতোমধ্যেই নিবন্ধন করা হয়েছে! আপনার নিবন্ধন আইডি: ${existing.registrationId}`,
          registration: existing,
        },
        { status: 409 }
      );
    }

    const newRegistration = await dataStore.createRegistration({
      fullName: fullName.trim(),
      mobileNumber: normalizedPhone,
      email: email ? email.trim() : undefined,
      gender,
      currentAddress: currentAddress.trim(),
      passingYear: passingYear ? parseInt(passingYear) : undefined,
      profession: profession ? profession.trim() : undefined,
      tshirtSize: tshirtSize || "L",
    });

    return NextResponse.json(
      {
        success: true,
        message: "অভিনন্দন! আপনার শতবর্ষ নিবন্ধন সফলভাবে সম্পন্ন হয়েছে।",
        registration: newRegistration,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "নিবন্ধন প্রক্রিয়াকরণে ত্রুটি হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const registrations = await dataStore.getRegistrations();
    return NextResponse.json({ success: true, count: registrations.length, registrations });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch registrations" }, { status: 500 });
  }
}
