const globalForPrisma = globalThis as unknown as {
  prisma: any;
};

function createFallbackProxy(): any {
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

function initPrisma() {
  try {
    if (process.env.DATABASE_URL) {
      // Dynamic import to avoid Turbopack failing if prisma generate was skipped
      const { PrismaClient } = require("@prisma/client");
      if (PrismaClient) {
        return new PrismaClient({
          log:
            process.env.NODE_ENV === "development"
              ? ["error", "warn"]
              : ["error"],
        });
      }
    }
  } catch {
    // database offline or unconfigured
  }

  // Safe fallback proxy so Prisma operations fail gracefully without crashing build or server
  return createFallbackProxy();
}

export const prisma = globalForPrisma.prisma ?? initPrisma();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
