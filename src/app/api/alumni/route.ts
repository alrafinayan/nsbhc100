import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";
import { validateBDMobile, normalizeMobile } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, mobileNumber, email, gender, currentAddress, passingYear, profession, organization } = body;

    if (!fullName || !mobileNumber || !gender || !currentAddress || !passingYear) {
      return NextResponse.json(
        { error: "সবগুলো আবশ্যকীয় ঘর পূরণ করুন।" },
        { status: 400 }
      );
    }

    if (!validateBDMobile(mobileNumber)) {
      return NextResponse.json(
        { error: "সঠিক বাংলাদেশী মোবাইল নম্বর দিন।" },
        { status: 400 }
      );
    }

    const alumni = await dataStore.createAlumni({
      fullName: fullName.trim(),
      mobileNumber: normalizeMobile(mobileNumber),
      email: email ? email.trim() : undefined,
      gender,
      currentAddress: currentAddress.trim(),
      passingYear: parseInt(passingYear),
      profession: profession ? profession.trim() : undefined,
      organization: organization ? organization.trim() : undefined,
    });

    return NextResponse.json(
      {
        success: true,
        message: "প্রাক্তন শিক্ষার্থী ডিরেক্টরিতে আপনার তথ্য সফলভাবে অন্তর্ভুক্ত হয়েছে।",
        alumni,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "সংরক্ষণ করতে ব্যর্থ হয়েছে।" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const year = searchParams.get("year");
    const query = searchParams.get("query");

    let list = await dataStore.getAlumni();

    if (year && year !== "ALL") {
      list = list.filter((a) => a.passingYear === parseInt(year));
    }

    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (a) =>
          a.fullName.toLowerCase().includes(q) ||
          (a.profession && a.profession.toLowerCase().includes(q)) ||
          (a.organization && a.organization.toLowerCase().includes(q)) ||
          a.currentAddress.toLowerCase().includes(q)
      );
    }

    return NextResponse.json({ success: true, count: list.length, alumni: list });
  } catch (error) {
    return NextResponse.json({ error: "তথ্য লোড করতে ব্যর্থ হয়েছে।" }, { status: 500 });
  }
}
