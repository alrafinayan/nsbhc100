import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { identifier } = body;

    if (!identifier || identifier.trim().length === 0) {
      return NextResponse.json(
        { error: "QR কোড ডাটা বা রেজিস্ট্রেশন আইডি আবশ্যক।" },
        { status: 400 }
      );
    }

    const result = await dataStore.checkInRegistration(identifier.trim());

    if (!result.success) {
      return NextResponse.json(
        {
          error: result.message,
          alreadyCheckedIn: result.alreadyCheckedIn,
          registration: result.registration,
        },
        { status: result.alreadyCheckedIn ? 409 : 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: result.message,
      registration: result.registration,
    });
  } catch (error) {
    return NextResponse.json({ error: "চেক-ইন প্রক্রিয়াকরণে ত্রুটি হয়েছে।" }, { status: 500 });
  }
}
