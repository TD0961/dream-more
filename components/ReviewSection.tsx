"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageProvider";
import { StudentFormData } from "@/lib/types";
import { courses } from "@/lib/courses";
import { Edit3 } from "lucide-react";

interface ReviewSectionProps {
  data: StudentFormData;
  onEdit: (step: number) => void;
}

export default function ReviewSection({ data, onEdit }: ReviewSectionProps) {
  const { t, locale } = useLanguage();

  const selectedCourseNames = data.selectedCourses.map((id) => {
    const course = courses.find((c) => c.id === id);
    return course ? (locale === "am" ? course.nameAm : course.name) : id;
  });

  const genderLabel = data.gender === "male" ? t.register.male : t.register.female;
  const yearLabels: Record<string, string> = {
    "1": t.register.year1, "2": t.register.year2, "3": t.register.year3,
    "4": t.register.year4, "5": t.register.year5, "6": t.register.year6,
  };

  const sections = [
    {
      title: t.register.personalInfo,
      step: 1,
      fields: [
        { label: t.register.fullName, value: data.fullName },
        { label: t.register.email, value: data.email },
        { label: t.register.phone, value: data.phone },
        { label: t.register.gender, value: genderLabel },
      ],
    },
    {
      title: t.register.academicInfo,
      step: 2,
      fields: [
        { label: t.register.university, value: data.university },
        { label: t.register.department, value: data.department },
        { label: t.register.yearOfStudy, value: yearLabels[data.yearOfStudy] || data.yearOfStudy },
        { label: t.register.studentId, value: data.studentId },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold mb-1">{t.register.reviewTitle}</h3>
        <p className="text-gray-500 text-sm">{t.register.reviewSubtitle}</p>
      </div>

      {sections.map((section, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-gray-800">{section.title}</h4>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onEdit(section.step)}
              className="flex items-center gap-1.5 text-sm text-indigo-600 hover:text-indigo-700 font-medium"
            >
              <Edit3 className="w-3.5 h-3.5" />
              {t.register.edit}
            </motion.button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {section.fields.map((field, j) => (
              <div key={j} className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-0.5">{field.label}</p>
                <p className="font-medium text-sm text-gray-800">{field.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      ))}

      {/* Courses Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm"
      >
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-gray-800">{t.register.selectedCourses}</h4>
          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onEdit(3)}
            className="flex items-center gap-1.5 text-sm text-indigo-600 hover:text-indigo-700 font-medium"
          >
            <Edit3 className="w-3.5 h-3.5" />
            {t.register.edit}
          </motion.button>
        </div>
        <div className="space-y-2">
          {selectedCourseNames.map((name, i) => {
            const course = courses.find((c) => c.id === data.selectedCourses[i]);
            return (
              <div key={i} className="flex items-center gap-3 bg-indigo-50 rounded-xl p-3">
                <span className="text-xl">{course?.icon}</span>
                <span className="font-medium text-sm text-gray-800">{name}</span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
