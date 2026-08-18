import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";

export async function GET() {
  try {
    const stats = await dataStore.getStats();
    return NextResponse.json({ success: true, stats });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch admin stats" }, { status: 500 });
  }
}
