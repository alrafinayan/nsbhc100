import { cookies } from "next/headers";
import { prisma } from "./db";
import bcrypt from "bcryptjs";

export const ADMIN_PHONE = process.env.ADMIN_INITIAL_USERNAME || "01410435420";
export const ADMIN_PASS = process.env.ADMIN_INITIAL_PASSWORD || "1891981Ayan";
export const COOKIE_NAME = "nsh_admin_session";

export interface AdminSession {
  id: string;
  username: string;
  name: string;
  role: string;
  loginTime: string;
}

export async function verifyAdminCredentials(username: string, password: string): Promise<AdminSession | null> {
  const cleanUser = username.trim();
  const cleanPass = password.trim();

  // 1. Direct fallback check for master admin phone & password
  if (cleanUser === ADMIN_PHONE && cleanPass === ADMIN_PASS) {
    return {
      id: "admin-master-001",
      username: ADMIN_PHONE,
      name: "প্রধান সমন্বয়ক (Super Admin)",
      role: "SUPER_ADMIN",
      loginTime: new Date().toISOString(),
    };
  }

  // 2. Check Database for Admin User
  try {
    const admin = await prisma.adminUser.findUnique({
      where: { username: cleanUser },
    });

    if (admin && admin.isActive) {
      const isValid = await bcrypt.compare(cleanPass, admin.passwordHash);
      if (isValid) {
        return {
          id: admin.id,
          username: admin.username,
          name: admin.displayName,
          role: admin.role,
          loginTime: new Date().toISOString(),
        };
      }
    }
  } catch (error) {
    // database fallback
  }

  return null;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!token) return null;

    // Decode simple session token
    const decoded = JSON.parse(Buffer.from(token, "base64").toString("utf-8"));
    if (decoded && decoded.username === ADMIN_PHONE) {
      return decoded as AdminSession;
    }
    return decoded as AdminSession;
  } catch {
    return null;
  }
}
