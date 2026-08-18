import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";

export async function GET() {
  try {
    const list = await dataStore.getMemories(false); // get all including pending
    return NextResponse.json({ success: true, memories: list });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch memories" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, status, isFeatured } = body;

    if (!id || !status) {
      return NextResponse.json({ error: "ID and status are required" }, { status: 400 });
    }

    const updated = await dataStore.updateMemoryStatus(id, status, isFeatured);
    return NextResponse.json({ success: true, memory: updated });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update memory" }, { status: 500 });
  }
}
