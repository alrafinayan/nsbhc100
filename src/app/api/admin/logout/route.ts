import { NextResponse } from "next/server";
import { COOKIE_NAME } from "@/lib/auth-session";

export async function POST() {
  const response = NextResponse.json({
    success: true,
    message: "লগআউট সম্পন্ন হয়েছে।",
  });

  response.cookies.delete(COOKIE_NAME);
  return response;
}
