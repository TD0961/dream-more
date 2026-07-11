import { NextRequest, NextResponse } from "next/server";
import { getAllStudents, getStudentStats, initializeDatabase } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    await initializeDatabase();

    const searchParams = request.nextUrl.searchParams;
    const name = searchParams.get("name") || undefined;
    const university = searchParams.get("university") || undefined;
    const department = searchParams.get("department") || undefined;

    const [students, stats] = await Promise.all([
      getAllStudents({ name, university, department }),
      getStudentStats(),
    ]);

    return NextResponse.json({ students, stats });
  } catch (error) {
    console.error("Error fetching students:", error);
    return NextResponse.json(
      { error: "Failed to fetch students" },
      { status: 500 }
    );
  }
}
