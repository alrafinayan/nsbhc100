import { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { z } from "zod";

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

export const authConfig: NextAuthConfig = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/admin/login",
    error: "/admin/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as { role?: string }).role;
        token.mustChangePwd = (user as { mustChangePwd?: boolean }).mustChangePwd;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string;
        (session.user as { role?: string }).role = token.role as string;
        (session.user as { mustChangePwd?: boolean }).mustChangePwd = token.mustChangePwd as boolean;
      }
      return session;
    },
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isAdminRoute = nextUrl.pathname.startsWith("/admin");
      const isLoginPage = nextUrl.pathname === "/admin/login";

      if (isAdminRoute && !isLoginPage) {
        if (!isLoggedIn) return false; // Redirect to login
        return true;
      }
      return true;
    },
  },
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const { username, password } = parsed.data;

        try {
          let admin = null;
          try {
            admin = await prisma.adminUser.findUnique({
              where: { username },
            });
          } catch {
            // database offline/unseeded fallback
          }

          // Check fallback admin credential from env/default
          const fallbackUsername = process.env.ADMIN_INITIAL_USERNAME || "01410435420";
          const fallbackPassword = process.env.ADMIN_INITIAL_PASSWORD || "1891981Ayan";

          if (admin) {
            const isValid = await bcrypt.compare(password, admin.passwordHash);
            if (!isValid) return null;

            try {
              await prisma.adminUser.update({
                where: { id: admin.id },
                data: { lastLoginAt: new Date() },
              });
            } catch {}

            return {
              id: admin.id,
              name: admin.displayName,
              email: admin.username,
              role: admin.role,
              mustChangePwd: admin.mustChangePwd,
            };
          } else if (username === fallbackUsername && password === fallbackPassword) {
            return {
              id: "admin-master-001",
              name: "প্রধান সমন্বয়ক (Super Admin)",
              email: fallbackUsername,
              role: "SUPER_ADMIN",
              mustChangePwd: false,
            };
          }

          return null;
        } catch {
          return null;
        }
      },
    }),
  ],
};
