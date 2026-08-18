import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";
import { validateBDMobile, normalizeMobile } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, mobileNumber, email, gender, currentAddress, department } = body;

    if (!fullName || !mobileNumber || !gender || !currentAddress || !department) {
      return NextResponse.json(
        { error: "সবগুলো আবশ্যকীয় তথ্য প্রদান করুন।" },
        { status: 400 }
      );
    }

    if (!validateBDMobile(mobileNumber)) {
      return NextResponse.json(
        { error: "সঠিক বাংলাদেশী মোবাইল নম্বর দিন।" },
        { status: 400 }
      );
    }

    const normalizedPhone = normalizeMobile(mobileNumber);

    const volunteer = await dataStore.createVolunteer({
      fullName: fullName.trim(),
      mobileNumber: normalizedPhone,
      email: email ? email.trim() : undefined,
      gender,
      currentAddress: currentAddress.trim(),
      department,
    });

    return NextResponse.json(
      {
        success: true,
        message: "আপনার স্বেচ্ছাসেবক আবেদন সফলভাবে জমা হয়েছে! পর্যালোচনা শেষে আপনাকে অবহিত করা হবে।",
        volunteer,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "আবেদন প্রক্রিয়াকরণে সমস্যা হয়েছে।" }, { status: 500 });
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const mobile = searchParams.get("mobile");

    const volunteers = await dataStore.getVolunteers();
    if (mobile) {
      const filtered = volunteers.filter((v) => v.mobileNumber.includes(mobile.replace(/\s|-/g, "")));
      return NextResponse.json({ success: true, volunteers: filtered });
    }

    return NextResponse.json({ success: true, volunteers });
  } catch (error) {
    return NextResponse.json({ error: "তথ্য লোড করতে ব্যর্থ হয়েছে।" }, { status: 500 });
  }
}
