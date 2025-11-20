import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/db";
import Assignment from "@/models/Assignment";
import User from "@/models/User";
import { getUserFromToken } from "@/utils/auth";

// GET /api/assignment/list
export async function GET() {
  try {
    await connectToDatabase();

    const user = getUserFromToken();
    if (!user || user.role !== "professor") {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // Fetch all assignments with student name
    const assignments = await Assignment.find().lean();

    // Add student name to each assignment
    const assignmentsWithStudent = await Promise.all(
      assignments.map(async (a) => {
        const student = await User.findById(a.studentId).lean();
        return {
          _id: a._id,
          studentName: student?.name || "Unknown",
          fileName: a.fileName,
          submittedAt: a.submittedAt,
          fileUrl: a.fileUrl,
        };
      })
    );

    return NextResponse.json(assignmentsWithStudent);
  } catch (error) {
    console.error("LIST ERROR:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
