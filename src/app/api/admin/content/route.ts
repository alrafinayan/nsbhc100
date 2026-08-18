import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") || "all";

    if (type === "timeline") {
      const timeline = await dataStore.getTimeline();
      return NextResponse.json({ success: true, timeline });
    }
    if (type === "teachers") {
      const teachers = await dataStore.getTeachers();
      return NextResponse.json({ success: true, teachers });
    }
    if (type === "schedule") {
      const schedule = await dataStore.getSchedule();
      return NextResponse.json({ success: true, schedule });
    }
    if (type === "gallery") {
      const gallery = await dataStore.getGallery();
      return NextResponse.json({ success: true, gallery });
    }

    const [settings, timeline, teachers, schedule, gallery] = await Promise.all([
      dataStore.getSettings(),
      dataStore.getTimeline(),
      dataStore.getTeachers(),
      dataStore.getSchedule(),
      dataStore.getGallery(),
    ]);

    return NextResponse.json({
      success: true,
      settings,
      timeline,
      teachers,
      schedule,
      gallery,
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch content data" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { type, data } = body;

    if (type === "timeline") {
      const created = await dataStore.createTimelineItem(data);
      return NextResponse.json({ success: true, item: created });
    }
    if (type === "teachers") {
      const created = await dataStore.createTeacherItem(data);
      return NextResponse.json({ success: true, item: created });
    }
    if (type === "schedule") {
      const created = await dataStore.createScheduleItem(data);
      return NextResponse.json({ success: true, item: created });
    }
    if (type === "gallery") {
      const created = await dataStore.createGalleryItem(data);
      return NextResponse.json({ success: true, item: created });
    }

    return NextResponse.json({ error: "Invalid content type" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create content item" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { type, id, data } = body;

    if (!id || !type) {
      return NextResponse.json({ error: "ID and type are required" }, { status: 400 });
    }

    if (type === "timeline") {
      const updated = await dataStore.updateTimelineItem(id, data);
      return NextResponse.json({ success: true, item: updated });
    }
    if (type === "teachers") {
      const updated = await dataStore.updateTeacherItem(id, data);
      return NextResponse.json({ success: true, item: updated });
    }
    if (type === "schedule") {
      const updated = await dataStore.updateScheduleItem(id, data);
      return NextResponse.json({ success: true, item: updated });
    }
    if (type === "gallery") {
      const updated = await dataStore.updateGalleryItem(id, data);
      return NextResponse.json({ success: true, item: updated });
    }

    return NextResponse.json({ error: "Invalid content type" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update content item" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type");
    const id = searchParams.get("id");

    if (!id || !type) {
      return NextResponse.json({ error: "ID and type are required" }, { status: 400 });
    }

    let deleted = false;
    if (type === "timeline") deleted = await dataStore.deleteTimelineItem(id);
    else if (type === "teachers") deleted = await dataStore.deleteTeacherItem(id);
    else if (type === "schedule") deleted = await dataStore.deleteScheduleItem(id);
    else if (type === "gallery") deleted = await dataStore.deleteGalleryItem(id);

    return NextResponse.json({ success: deleted });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete content item" }, { status: 500 });
  }
}
