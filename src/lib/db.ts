import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: any;
};

function initPrisma() {
  try {
    if (process.env.DATABASE_URL) {
      return new PrismaClient({
        log:
          process.env.NODE_ENV === "development"
            ? ["error", "warn"]
            : ["error"],
      });
    }
  } catch {
    // database offline or unconfigured
  }

  // Safe fallback proxy so Prisma operations fail gracefully without crashing build or server
  return new Proxy(
    {},
    {
      get() {
        return new Proxy(
          {},
          {
            get() {
              return async () => null;
            },
          }
        );
      },
    }
  );
}

export const prisma = globalForPrisma.prisma ?? initPrisma();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
