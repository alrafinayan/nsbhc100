import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("query") || searchParams.get("id") || searchParams.get("mobile");

    if (!query || query.trim().length === 0) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে নিবন্ধন আইডি অথবা মোবাইল নম্বর প্রদান করুন।" },
        { status: 400 }
      );
    }

    const reg = await dataStore.findRegistration(query.trim());

    if (!reg) {
      return NextResponse.json(
        { error: "কোন নিবন্ধন খুঁজে পাওয়া যায়নি। অনুগ্রহ করে সঠিক আইডি বা মোবাইল নম্বর দিয়ে পুনরায় চেষ্টা করুন।" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      registration: reg,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "যাচাইকরণে ত্রুটি হয়েছে।" },
      { status: 500 }
    );
  }
}
