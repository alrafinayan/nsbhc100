import { NextResponse } from "next/server";
import { dataStore } from "@/lib/data-store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { fullName, passingYear, title, description } = body;

    if (!fullName || !title || !description) {
      return NextResponse.json(
        { error: "অনুগ্রহ করে আপনার নাম, শিরোনাম ও স্মৃতিচারণের বিবরণ লিখুন।" },
        { status: 400 }
      );
    }

    const memory = await dataStore.createMemory({
      fullName: fullName.trim(),
      passingYear: passingYear ? passingYear.trim() : undefined,
      title: title.trim(),
      description: description.trim(),
    });

    return NextResponse.json(
      {
        success: true,
        message: "আপনার স্মৃতিচারণ সফলভাবে প্রকাশিত হয়েছে! ধন্যবাদ প্রিয় প্রাক্তন বন্ধু।",
        memory,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: "স্মৃতি জমা দিতে ব্যর্থ হয়েছে।" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const memories = await dataStore.getMemories(true);
    return NextResponse.json({ success: true, count: memories.length, memories });
  } catch (error) {
    return NextResponse.json({ error: "স্মৃতি লোড করতে ব্যর্থ হয়েছে।" }, { status: 500 });
  }
}
