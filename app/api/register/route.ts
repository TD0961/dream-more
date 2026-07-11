import { NextRequest, NextResponse } from "next/server";
import { checkEmailExists, createStudent, initializeDatabase } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    // Ensure database is initialized
    await initializeDatabase();

    const body = await request.json();

    const {
      fullName,
      email,
      phone,
      gender,
      university,
      department,
      yearOfStudy,
      studentId,
      selectedCourses,
    } = body;

    // Validate required fields
    if (
      !fullName ||
      !email ||
      !phone ||
      !gender ||
      !university ||
      !department ||
      !yearOfStudy ||
      !studentId ||
      !selectedCourses?.length
    ) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Check for duplicate email
    const emailExists = await checkEmailExists(email);
    if (emailExists) {
      return NextResponse.json(
        { error: "DUPLICATE_EMAIL" },
        { status: 409 }
      );
    }

    // Validate max courses
    if (selectedCourses.length > 3) {
      return NextResponse.json(
        { error: "Maximum 3 courses allowed" },
        { status: 400 }
      );
    }

    // Create the student
    const result = await createStudent({
      fullName,
      email,
      phone,
      gender,
      university,
      department,
      yearOfStudy,
      studentId,
      selectedCourses,
    });

    return NextResponse.json(
      { success: true, studentId: result.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
