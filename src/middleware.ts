import { NextResponse, type NextRequest } from "next/server";
import { COOKIE_NAME } from "@/lib/auth-session";

// In-memory rate limiter for login attempts
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isAdminRoute = pathname.startsWith("/admin");
  const isLoginPage = pathname === "/admin/login";
  const isApiAdminRoute = pathname.startsWith("/api/admin");
  const isLoginApi = pathname === "/api/admin/login";

  // Check admin session cookie
  const sessionCookie = req.cookies.get(COOKIE_NAME)?.value;
  const isLoggedIn = !!sessionCookie;

  // Rate limiting for admin login
  if (isLoginApi && req.method === "POST") {
    const ip = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? "unknown";
    const now = Date.now();
    const windowMs = parseInt(process.env.RATE_LIMIT_LOGIN_WINDOW_MS ?? "900000"); // 15 mins
    const maxAttempts = parseInt(process.env.RATE_LIMIT_LOGIN_MAX ?? "10");

    const record = loginAttempts.get(ip);
    if (record) {
      if (now < record.resetAt) {
        if (record.count >= maxAttempts) {
          return NextResponse.json(
            { error: "অনেকবার ভুল চেষ্টা করা হয়েছে। অনুগ্রহ করে ১৫ মিনিট পর পুনরায় চেষ্টা করুন।" },
            { status: 429 }
          );
        }
        record.count++;
      } else {
        loginAttempts.set(ip, { count: 1, resetAt: now + windowMs });
      }
    } else {
      loginAttempts.set(ip, { count: 1, resetAt: now + windowMs });
    }
  }

  // Protect admin page routes (redirect to login if not authenticated)
  if (isAdminRoute && !isLoginPage && !isLoggedIn) {
    const loginUrl = new URL("/admin/login", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Redirect already logged-in admin from /admin/login to /admin/dashboard
  if (isLoginPage && isLoggedIn) {
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  }

  // Protect admin API routes (exclude /api/admin/login)
  if (isApiAdminRoute && !isLoginApi && !isLoggedIn) {
    return NextResponse.json(
      { error: "অননুমোদিত প্রবেশাধিকার। অনুগ্রহ করে প্রথমে লগইন করুন।" },
      { status: 401 }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
