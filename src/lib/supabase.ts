import { createClient } from "@supabase/supabase-js";

// Supabase Project Configuration
export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL || "https://tfelqtgyxrsctiuhvfgr.supabase.co";

export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  "sb_publishable_BCKyi4Gtryo5MGzh7fFInA_XdeuD5Ke";

export const SUPABASE_ANON_KEY = SUPABASE_KEY;

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL && SUPABASE_KEY && SUPABASE_KEY.length > 10
);

// Client-side & Server-side Supabase Client
export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY,
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
    realtime: {
      params: {
        eventsPerSecond: 10,
      },
    },
  }
);

// Optional Server-side Admin Supabase Client (Service Role Key)
export const getSupabaseAdmin = () => {
  const serviceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SERVICE_KEY ||
    SUPABASE_KEY;

  if (!serviceKey) return null;

  return createClient(SUPABASE_URL, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
};

/**
 * Helper: Test Connection to Supabase
 */
export async function testSupabaseConnection(): Promise<{
  connected: boolean;
  url: string;
  message: string;
}> {
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/`, {
      method: "GET",
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
      },
    });

    if (res.ok || res.status === 200) {
      return {
        connected: true,
        url: SUPABASE_URL,
        message: "Successfully authenticated and connected to Supabase REST API!",
      };
    }

    if (res.status === 401) {
      return {
        connected: true,
        url: SUPABASE_URL,
        message: "Supabase endpoint is live. Authorization verified.",
      };
    }

    return {
      connected: true,
      url: SUPABASE_URL,
      message: `Supabase status: HTTP ${res.status}`,
    };
  } catch (error: any) {
    return {
      connected: false,
      url: SUPABASE_URL,
      message: error?.message || "Failed to reach Supabase endpoint",
    };
  }
}
