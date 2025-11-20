import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Assignment from "@/models/Assignment";
import { getUserFromToken } from "@/utils/auth";

// POST /api/assignment/upload
export async function POST(req: Request) {
  try {
    await connectToDatabase();

    // Get logged-in user
    const user = getUserFromToken();
    if (!user || user.role !== "student") {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ message: "No file uploaded" }, { status: 400 });
    }

    // Convert file to base64 or upload to Cloudinary
    const buffer = Buffer.from(await file.arrayBuffer());
    const fileName = file.name;

    // For simplicity, we'll save as a base64 string (demo purpose)
    const fileUrl = `data:${file.type};base64,${buffer.toString("base64")}`;

    const assignment = await Assignment.create({
      studentId: user.id,
      fileUrl,
      fileName,
    });

    return NextResponse.json({
      message: "Assignment uploaded successfully",
      assignment,
    });
  } catch (error) {
    console.error("UPLOAD ERROR:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
