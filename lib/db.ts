import { neon } from "@neondatabase/serverless";

const DATABASE_URL = process.env.DATABASE_URL!;

export function getDb() {
  return neon(DATABASE_URL);
}

export async function initializeDatabase() {
  const sql = getDb();

  await sql`
    CREATE TABLE IF NOT EXISTS students (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      phone VARCHAR(50) NOT NULL,
      gender VARCHAR(20) NOT NULL,
      university VARCHAR(255) NOT NULL,
      department VARCHAR(255) NOT NULL,
      year_of_study VARCHAR(50) NOT NULL,
      student_id VARCHAR(100) NOT NULL,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS student_courses (
      id SERIAL PRIMARY KEY,
      student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
      course_id VARCHAR(100) NOT NULL,
      UNIQUE(student_id, course_id)
    )
  `;

  return { success: true };
}

export async function checkEmailExists(email: string): Promise<boolean> {
  const sql = getDb();
  const result = await sql`
    SELECT id FROM students WHERE email = ${email}
  `;
  return result.length > 0;
}

export async function createStudent(data: {
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  university: string;
  department: string;
  yearOfStudy: string;
  studentId: string;
  selectedCourses: string[];
}) {
  const sql = getDb();

  // Insert the student
  const studentResult = await sql`
    INSERT INTO students (full_name, email, phone, gender, university, department, year_of_study, student_id)
    VALUES (${data.fullName}, ${data.email}, ${data.phone}, ${data.gender}, ${data.university}, ${data.department}, ${data.yearOfStudy}, ${data.studentId})
    RETURNING id
  `;

  const newStudentId = studentResult[0].id;

  // Insert courses
  for (const courseId of data.selectedCourses) {
    await sql`
      INSERT INTO student_courses (student_id, course_id)
      VALUES (${newStudentId}, ${courseId})
    `;
  }

  return { id: newStudentId };
}

export async function getAllStudents(filters?: {
  name?: string;
  university?: string;
  department?: string;
}) {
  const sql = getDb();

  const nameParam = filters?.name ? `%${filters.name}%` : null;
  const universityParam = filters?.university ? `%${filters.university}%` : null;
  const departmentParam = filters?.department ? `%${filters.department}%` : null;

  const result = await sql`
    SELECT s.id, s.full_name, s.email, s.phone, s.gender, s.university, s.department, s.year_of_study, s.student_id, s.created_at,
           COALESCE(
             json_agg(sc.course_id) FILTER (WHERE sc.course_id IS NOT NULL), 
             '[]'
           ) as courses
    FROM students s
    LEFT JOIN student_courses sc ON s.id = sc.student_id
    WHERE (${nameParam}::text IS NULL OR s.full_name ILIKE ${nameParam})
      AND (${universityParam}::text IS NULL OR s.university ILIKE ${universityParam})
      AND (${departmentParam}::text IS NULL OR s.department ILIKE ${departmentParam})
    GROUP BY s.id
    ORDER BY s.created_at DESC
  `;
  
  return result.map((row) => ({
    ...row,
    courses: typeof row.courses === "string" ? JSON.parse(row.courses) : row.courses,
  }));
}

export async function getStudentStats() {
  const sql = getDb();
  
  const totalResult = await sql`SELECT COUNT(*) as count FROM students`;
  const todayResult = await sql`
    SELECT COUNT(*) as count FROM students 
    WHERE created_at::date = CURRENT_DATE
  `;

  return {
    total: Number(totalResult[0].count),
    today: Number(todayResult[0].count),
  };
}

export async function getStudentById(id: string | number) {
  const sql = getDb();

  const result = await sql`
    SELECT s.id, s.full_name, s.email, s.phone, s.gender, s.university, s.department, s.year_of_study, s.student_id, s.created_at,
           COALESCE(
             json_agg(sc.course_id) FILTER (WHERE sc.course_id IS NOT NULL), 
             '[]'
           ) as courses
    FROM students s
    LEFT JOIN student_courses sc ON s.id = sc.student_id
    WHERE s.id = ${Number(id)}
    GROUP BY s.id
  `;
  
  if (result.length === 0) return null;

  return {
    ...result[0],
    courses: typeof result[0].courses === "string" ? JSON.parse(result[0].courses) : result[0].courses,
  };
}
