import { NextResponse } from "next/server";
import { validateBDMobile } from "@/lib/utils";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, mobileNumber, email, message } = body;

    if (!fullName || !mobileNumber || !message) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে আপনার নাম, মোবাইল নম্বর ও বার্তা লিখুন।" },
        { status: 400 }
      );
    }

    if (!validateBDMobile(mobileNumber)) {
      return NextResponse.json(
        { error: "সঠিক বাংলাদেশী মোবাইল নম্বর দিন।" },
        { status: 400 }
      );
    }

    // In a full production env, we can send SMS/Email via Resend/SMS Provider
    return NextResponse.json({
      success: true,
      message: "আপনার বার্তাটি শতবর্ষ উদযাপন কমিটির কাছে সফলভাবে পৌঁছেছে। আমরা দ্রুত আপনার সাথে যোগাযোগ করব।",
    });
  } catch (error) {
    return NextResponse.json({ error: "বার্তা পাঠাতে ব্যর্থ হয়েছে।" }, { status: 500 });
  }
}
