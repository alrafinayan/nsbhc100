import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";

export async function GET() {
  try {
    const list = await dataStore.getVolunteers();
    return NextResponse.json({ success: true, volunteers: list });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch volunteers" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, status, dutyTime, dutyLocation, instructions } = body;

    if (!id || !status) {
      return NextResponse.json({ error: "ID and status are required" }, { status: 400 });
    }

    const updated = await dataStore.updateVolunteerStatus(id, status, dutyTime, dutyLocation, instructions);
    return NextResponse.json({ success: true, volunteer: updated });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update volunteer" }, { status: 500 });
  }
}
