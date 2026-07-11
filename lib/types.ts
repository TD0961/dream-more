export interface StudentFormData {
  // Step 1: Personal Info
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  // Step 2: Academic Info
  university: string;
  department: string;
  yearOfStudy: string;
  studentId: string;
  // Step 3: Courses
  selectedCourses: string[];
}

export interface Student {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  gender: string;
  university: string;
  department: string;
  year_of_study: string;
  student_id: string;
  courses: string[];
  created_at: string;
}

export interface ValidationErrors {
  [key: string]: string;
}

export const initialFormData: StudentFormData = {
  fullName: "",
  email: "",
  phone: "",
  gender: "",
  university: "",
  department: "",
  yearOfStudy: "",
  studentId: "",
  selectedCourses: [],
};
