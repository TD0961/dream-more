"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, ArrowLeft, Mail, Phone, Calendar, Building2, User, BookOpen } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { courses } from "@/lib/courses";
import { Student } from "@/lib/types";
import Link from "next/link";

export default function StudentDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { t, locale } = useLanguage();
  
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await fetch(`/api/students/${params.id}`);
        if (!res.ok) {
          if (res.status === 404) throw new Error("Student not found");
          throw new Error("Failed to load student details");
        }
        const data = await res.json();
        setStudent(data.student);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (params.id) fetchStudent();
  }, [params.id]);

  const getCourseName = (id: string) => {
    const course = courses.find((c) => c.id === id);
    if (!course) return id;
    return locale === "am" ? course.nameAm : course.name;
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-[#fafafa]">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  if (error || !student) {
    return (
      <div className="bg-[#fafafa] min-h-full flex-grow py-12 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-destructive/10 text-destructive p-4 rounded-xl font-medium border border-destructive/20 mb-6">
            {error || "Student not found"}
          </div>
          <button 
            onClick={() => router.push("/students")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Students
          </button>
        </div>
      </div>
    );
  }

  const isToday = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  return (
    <div className="bg-[#fafafa] min-h-full flex-grow py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        {/* Navigation */}
        <button 
          onClick={() => router.push("/students")}
          className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Students
        </button>

        {/* Profile Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 border border-border shadow-soft flex flex-col md:flex-row items-center md:items-start gap-8"
        >
          <div className="w-24 h-24 bg-primary/5 rounded-full flex flex-shrink-0 items-center justify-center text-primary border border-primary/10">
            <User className="w-10 h-10" />
          </div>
          <div className="flex-grow text-center md:text-left space-y-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">{student.full_name}</h1>
              <p className="text-muted-foreground font-medium mt-1">Student ID: {student.student_id}</p>
            </div>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              {isToday(student.created_at) && (
                <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold border border-amber-200">
                  Discount Eligible (Registered Today)
                </span>
              )}
              <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">
                Active Registration
              </span>
            </div>
          </div>
        </motion.div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl p-6 border border-border shadow-soft"
          >
            <h2 className="text-lg font-bold mb-4 text-foreground flex items-center gap-2">
              <Mail className="w-5 h-5 text-muted-foreground" />
              Contact Information
            </h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-muted-foreground text-xs font-medium mb-1">Email Address</p>
                <p className="font-medium text-foreground">{student.email}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-medium mb-1">Phone Number</p>
                <p className="font-medium text-foreground">{student.phone}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-medium mb-1">Registration Date</p>
                <p className="font-medium text-foreground">
                  {new Date(student.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Academic Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-6 border border-border shadow-soft"
          >
            <h2 className="text-lg font-bold mb-4 text-foreground flex items-center gap-2">
              <Building2 className="w-5 h-5 text-muted-foreground" />
              Academic Profile
            </h2>
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-muted-foreground text-xs font-medium mb-1">University</p>
                <p className="font-medium text-foreground">{student.university}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-medium mb-1">Department</p>
                <p className="font-medium text-foreground">{student.department}</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs font-medium mb-1">Year of Study</p>
                <p className="font-medium text-foreground">Year {student.year_of_study}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Selected Courses */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 border border-border shadow-soft"
        >
          <h2 className="text-lg font-bold mb-4 text-foreground flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-muted-foreground" />
            Enrolled Courses
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {student.courses.map((courseId) => {
              const course = courses.find((c) => c.id === courseId);
              return (
                <div key={courseId} className="bg-secondary/30 rounded-xl p-4 border border-border flex items-start gap-3">
                  <div className="text-2xl bg-white rounded-lg p-2 shadow-sm border border-border/50">
                    {course?.icon || "📚"}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm leading-tight mb-1 text-foreground">
                      {getCourseName(courseId)}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {locale === "am" ? course?.categoryAm : course?.category}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

      </div>
    </div>
  );
}
