import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";

export async function GET() {
  try {
    const list = await dataStore.getAlumni();
    return NextResponse.json({ success: true, alumni: list });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch alumni" }, { status: 500 });
  }
}
