"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Loader2, Users, Calendar, Award, GraduationCap, ChevronRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { courses } from "@/lib/courses";
import { Student } from "@/lib/types";

export default function StudentsPage() {
  const { t, locale } = useLanguage();
  const router = useRouter();
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await fetch("/api/students");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setStudents(data.students);
    } catch {
      setError("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  const filteredStudents = students.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.full_name.toLowerCase().includes(q) ||
      s.university.toLowerCase().includes(q) ||
      s.department.toLowerCase().includes(q)
    );
  });

  const getCourseName = (id: string) => {
    const c = courses.find((c) => c.id === id);
    return locale === "am" ? c?.nameAm || id : c?.name || id;
  };

  const isToday = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const todayCount = students.filter(s => isToday(s.created_at)).length;

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] bg-[#fafafa]">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="bg-[#fafafa] min-h-full flex-grow py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">{t.students.title}</h1>
          <p className="text-muted-foreground mt-1">{t.students.subtitle}</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-border shadow-soft flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/5 rounded-full flex items-center justify-center text-primary">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t.students.totalStudents}</p>
              <h3 className="text-2xl font-bold text-foreground">{students.length}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-border shadow-soft flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-600">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">{t.students.todayRegistrations}</p>
              <h3 className="text-2xl font-bold text-foreground">{todayCount}</h3>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-border shadow-soft flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-600">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Unique Universities</p>
              <h3 className="text-2xl font-bold text-foreground">{new Set(students.map(s => s.university)).size}</h3>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder={t.students.searchName}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white border border-border rounded-xl py-3.5 pl-12 pr-4 text-sm focus:border-gray-400 focus:ring-1 focus:ring-gray-200 outline-none transition-all shadow-sm"
          />
        </div>

        {error ? (
          <div className="bg-destructive/10 text-destructive p-4 rounded-xl text-center text-sm font-medium border border-destructive/20">
            {error}
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-border shadow-soft">
            <Users className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-muted-foreground font-medium">{t.students.noStudents}</p>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-border shadow-soft overflow-hidden">
            {/* Desktop Table */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-secondary/50 text-muted-foreground font-medium">
                  <tr>
                    <th className="px-6 py-4 font-medium">Student</th>
                    <th className="px-6 py-4 font-medium">Academic</th>
                    <th className="px-6 py-4 font-medium">Courses</th>
                    <th className="px-6 py-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredStudents.map((s) => (
                    <motion.tr 
                      key={s.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onClick={() => router.push(`/students/${s.id}`)}
                      className="hover:bg-secondary/50 cursor-pointer transition-colors group"
                    >
                      <td className="px-6 py-4">
                        <div className="font-semibold text-foreground group-hover:text-primary transition-colors">{s.full_name}</div>
                        <div className="text-muted-foreground text-xs mt-0.5">{s.email}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-foreground">{s.university}</div>
                        <div className="text-muted-foreground text-xs mt-0.5">{s.department} • Year {s.year_of_study}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-wrap gap-1">
                          {s.courses.slice(0, 2).map((cId) => (
                            <span key={cId} className="px-2 py-1 bg-secondary text-secondary-foreground text-[10px] font-medium rounded-md border border-border/50 truncate max-w-[120px]">
                              {getCourseName(cId)}
                            </span>
                          ))}
                          {s.courses.length > 2 && (
                            <span className="px-2 py-1 bg-secondary text-muted-foreground text-[10px] font-medium rounded-md border border-border/50">
                              +{s.courses.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4 flex items-center justify-between">
                        {isToday(s.created_at) ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-semibold border border-amber-200">
                            <Award className="w-3 h-3" />
                            Discount Eligible
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200">
                            Registered
                          </span>
                        )}
                        <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden divide-y divide-border">
              {filteredStudents.map((s) => (
                <div 
                  key={s.id} 
                  onClick={() => router.push(`/students/${s.id}`)}
                  className="p-5 space-y-4 hover:bg-secondary/30 active:bg-secondary/50 cursor-pointer transition-colors"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-semibold text-foreground flex items-center gap-1">
                        {s.full_name}
                      </div>
                      <div className="text-muted-foreground text-xs mt-1">{s.email}</div>
                    </div>
                    {isToday(s.created_at) && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold border border-amber-200 uppercase tracking-wider">
                        Discount
                      </span>
                    )}
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-3 text-sm">
                    <p className="font-medium">{s.university}</p>
                    <p className="text-muted-foreground text-xs mt-0.5">{s.department}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {s.courses.map((cId) => (
                      <span key={cId} className="px-2 py-1 bg-white text-secondary-foreground text-[10px] font-medium rounded-md border border-border shadow-sm">
                        {getCourseName(cId)}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
