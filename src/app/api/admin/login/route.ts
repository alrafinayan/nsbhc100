import { NextResponse } from "next/server";
import { verifyAdminCredentials, COOKIE_NAME } from "@/lib/auth-session";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { error: "অ্যাডমিন ফোন/ইউজারনেম এবং পাসওয়ার্ড প্রদান করুন।" },
        { status: 400 }
      );
    }

    const session = await verifyAdminCredentials(username, password);

    if (!session) {
      return NextResponse.json(
        { error: "ভুল ইউজারনেম বা পাসওয়ার্ড! সঠিক তথ্য দিয়ে চেষ্টা করুন।" },
        { status: 401 }
      );
    }

    // Create session token
    const token = Buffer.from(JSON.stringify(session)).toString("base64");

    const response = NextResponse.json({
      success: true,
      message: "অ্যাডমিন লগইন সফল হয়েছে!",
      admin: session,
    });

    // Set cookie on response
    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      path: "/",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
      secure: process.env.NODE_ENV === "production",
    });

    return response;
  } catch (error) {
    console.error("Admin Login Error:", error);
    return NextResponse.json(
      { error: "লগইন প্রক্রিয়াকরণে সমস্যা হয়েছে।" },
      { status: 500 }
    );
  }
}
