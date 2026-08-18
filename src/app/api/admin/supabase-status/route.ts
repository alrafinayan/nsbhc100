import { NextResponse } from "next/server";
import { testSupabaseConnection, SUPABASE_URL, SUPABASE_ANON_KEY } from "@/lib/supabase";

export async function GET() {
  const result = await testSupabaseConnection();
  return NextResponse.json({
    supabaseUrl: SUPABASE_URL,
    hasKey: Boolean(SUPABASE_ANON_KEY && SUPABASE_ANON_KEY.length > 20),
    ...result,
  });
}
