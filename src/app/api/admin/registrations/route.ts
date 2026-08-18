import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.toLowerCase();
    const status = searchParams.get("status");
    const checkin = searchParams.get("checkin");

    let list = await dataStore.getRegistrations();

    if (search) {
      list = list.filter(
        (r) =>
          r.fullName.toLowerCase().includes(search) ||
          r.registrationId.toLowerCase().includes(search) ||
          r.mobileNumber.includes(search) ||
          (r.currentAddress && r.currentAddress.toLowerCase().includes(search))
      );
    }

    if (status && status !== "ALL") {
      list = list.filter((r) => r.status === status);
    }

    if (checkin === "checked") {
      list = list.filter((r) => r.isCheckedIn);
    } else if (checkin === "unchecked") {
      list = list.filter((r) => !r.isCheckedIn);
    }

    return NextResponse.json({ success: true, count: list.length, registrations: list });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch registrations" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { id, action } = body;

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    if (action === "toggle_checkin") {
      const updated = await dataStore.toggleCheckIn(id);
      return NextResponse.json({ success: true, registration: updated });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Operation failed" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    const success = await dataStore.deleteRegistration(id);
    return NextResponse.json({ success });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
