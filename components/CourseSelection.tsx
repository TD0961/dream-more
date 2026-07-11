"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { courses } from "@/lib/courses";

interface CourseSelectionProps {
  selected: string[];
  onChange: (courses: string[]) => void;
  error?: string;
}

export default function CourseSelection({ selected, onChange, error }: CourseSelectionProps) {
  const { t, locale } = useLanguage();
  const maxCourses = 3;

  const toggle = (id: string) => {
    if (selected.includes(id)) {
      onChange(selected.filter((c) => c !== id));
    } else if (selected.length < maxCourses) {
      onChange([...selected, id]);
    }
  };

  return (
    <div>
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold mb-1">{t.register.courseSelectionTitle}</h3>
        <p className="text-gray-500 text-sm">{t.register.courseSelectionSubtitle}</p>
      </div>

      {/* Counter */}
      <div className="flex justify-center mb-6">
        <motion.div
          layout
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold ${
            selected.length === maxCourses
              ? "bg-amber-50 text-amber-700 border border-amber-200"
              : "bg-indigo-50 text-indigo-700 border border-indigo-200"
          }`}
        >
          <span className="text-lg">{selected.length}</span>
          <span>/</span>
          <span>{maxCourses}</span>
          <span>{t.register.coursesSelected}</span>
        </motion.div>
      </div>

      {selected.length === maxCourses && (
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-amber-600 text-sm mb-4 font-medium"
        >
          {t.register.maxCourses}
        </motion.p>
      )}

      {/* Course Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {courses.map((course) => {
          const isSelected = selected.includes(course.id);
          const isDisabled = !isSelected && selected.length >= maxCourses;

          return (
            <motion.button
              key={course.id}
              type="button"
              onClick={() => toggle(course.id)}
              disabled={isDisabled}
              whileHover={!isDisabled ? { scale: 1.02 } : {}}
              whileTap={!isDisabled ? { scale: 0.98 } : {}}
              className={`relative p-4 rounded-xl text-left transition-all duration-200 border-2 ${
                isSelected
                  ? "border-indigo-500 bg-indigo-50 shadow-md shadow-indigo-100"
                  : isDisabled
                  ? "border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed"
                  : "border-gray-100 bg-white hover:border-indigo-200 hover:shadow-sm cursor-pointer"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">{course.icon}</span>
                <div className="min-w-0">
                  <p className="font-medium text-sm leading-snug">
                    {locale === "am" ? course.nameAm : course.name}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {locale === "am" ? course.categoryAm : course.category}
                  </p>
                </div>
              </div>
              <AnimatePresence>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute top-2 right-2 w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center"
                  >
                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>

      {error && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-red-500 text-sm mt-4 text-center"
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
