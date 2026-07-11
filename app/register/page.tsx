"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Check, Loader2, Edit2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { courses } from "@/lib/courses";
import { StudentFormData, ValidationErrors, initialFormData } from "@/lib/types";
import { validateStep1, validateStep2, validateStep3 } from "@/lib/validation";

export default function RegisterPage() {
  const { t, locale } = useLanguage();
  const router = useRouter();
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<StudentFormData>(initialFormData);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const maxCourses = 3;

  const updateField = (field: keyof StudentFormData, value: string | string[]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const n = { ...prev };
        delete n[field];
        return n;
      });
    }
  };

  const handleNext = () => {
    let currentErrors: ValidationErrors = {};
    if (step === 1) currentErrors = validateStep1(formData, t.register);
    if (step === 2) currentErrors = validateStep2(formData, t.register);
    if (step === 3) currentErrors = validateStep3(formData, t.register);

    if (Object.keys(currentErrors).length > 0) {
      setErrors(currentErrors);
      return;
    }
    setStep((s) => s + 1);
  };

  const handlePrev = () => setStep((s) => s - 1);

  const toggleCourse = (id: string) => {
    const selected = formData.selectedCourses;
    let newSelection: string[];
    if (selected.includes(id)) {
      newSelection = selected.filter((c) => c !== id);
    } else if (selected.length < maxCourses) {
      newSelection = [...selected, id];
    } else {
      return;
    }
    updateField("selectedCourses", newSelection);
  };

  const handleSubmit = async () => {
    setSubmitError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(
          data.error === "DUPLICATE_EMAIL"
            ? t.register.duplicateEmail
            : t.register.registrationError
        );
        setSubmitting(false);
        return;
      }
      router.push("/success");
    } catch {
      setSubmitError(t.register.registrationError);
      setSubmitting(false);
    }
  };

  // UI Helpers
  const steps = [
    { id: 1, title: t.register.step1 },
    { id: 2, title: t.register.step2 },
    { id: 3, title: t.register.step3 },
    { id: 4, title: t.register.step4 },
  ];

  return (
    <div className="flex flex-col min-h-full flex-grow bg-[#fafafa] py-12 px-4 sm:px-6">
      <div className="w-full max-w-2xl mx-auto">
        
        {/* Progress Indicator */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-2">
            {steps.map((s) => (
              <div key={s.id} className="flex flex-col items-center relative z-10">
                <div 
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-colors duration-300 ${
                    step === s.id 
                      ? "bg-primary text-primary-foreground shadow-sm" 
                      : step > s.id 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-white border border-border text-muted-foreground"
                  }`}
                >
                  {step > s.id ? <Check className="w-4 h-4" /> : s.id}
                </div>
              </div>
            ))}
            {/* Progress Bar Background */}
            <div className="absolute left-0 top-4 -translate-y-1/2 w-full h-[2px] bg-border -z-0 hidden sm:block px-4" style={{ clipPath: "inset(0 1rem 0 1rem)" }}>
               <div 
                 className="h-full bg-primary transition-all duration-500 ease-in-out" 
                 style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
               />
            </div>
          </div>
          <div className="flex justify-between mt-3 hidden sm:flex">
             {steps.map(s => (
               <span key={s.id} className={`text-xs font-medium ${step >= s.id ? 'text-primary' : 'text-muted-foreground'}`}>
                 {s.title}
               </span>
             ))}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-[1.5rem] shadow-soft border border-border/50 overflow-hidden relative min-h-[400px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="p-8 sm:p-12"
            >
              
              {/* --- STEP 1: Personal Info --- */}
              {step === 1 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-foreground">{t.register.step1}</h2>
                    <p className="text-muted-foreground text-sm mt-1">Please provide your personal details.</p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <label className="block text-[13px] font-semibold text-foreground mb-2">{t.register.fullName}</label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => updateField("fullName", e.target.value)}
                        placeholder={t.register.fullNamePlaceholder}
                        className={`input-field ${errors.fullName ? "error" : ""}`}
                      />
                      {errors.fullName && <p className="text-destructive text-xs mt-1.5 font-medium">{errors.fullName}</p>}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[13px] font-semibold text-foreground mb-2">{t.register.email}</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          placeholder={t.register.emailPlaceholder}
                          className={`input-field ${errors.email ? "error" : ""}`}
                        />
                        {errors.email && <p className="text-destructive text-xs mt-1.5 font-medium">{errors.email}</p>}
                      </div>
                      <div>
                        <label className="block text-[13px] font-semibold text-foreground mb-2">{t.register.phone}</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => updateField("phone", e.target.value)}
                          placeholder={t.register.phonePlaceholder}
                          className={`input-field ${errors.phone ? "error" : ""}`}
                        />
                        {errors.phone && <p className="text-destructive text-xs mt-1.5 font-medium">{errors.phone}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold text-foreground mb-2">{t.register.gender}</label>
                      <div className="grid grid-cols-2 gap-4">
                        {['male', 'female'].map(g => (
                          <div 
                            key={g}
                            onClick={() => updateField("gender", g)}
                            className={`border rounded-xl p-4 cursor-pointer transition-all ${
                              formData.gender === g 
                                ? "border-primary bg-primary/5 shadow-sm" 
                                : "border-border hover:border-gray-300"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${formData.gender === g ? "border-primary" : "border-gray-300"}`}>
                                {formData.gender === g && <div className="w-2 h-2 bg-primary rounded-full" />}
                              </div>
                              <span className="text-sm font-medium capitalize">{g === 'male' ? t.register.male : t.register.female}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                      {errors.gender && <p className="text-destructive text-xs mt-1.5 font-medium">{errors.gender}</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* --- STEP 2: Academic Info --- */}
              {step === 2 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-foreground">{t.register.step2}</h2>
                    <p className="text-muted-foreground text-sm mt-1">Tell us about your academic background.</p>
                  </div>

                  <div className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[13px] font-semibold text-foreground mb-2">{t.register.university}</label>
                        <input
                          type="text"
                          value={formData.university}
                          onChange={(e) => updateField("university", e.target.value)}
                          placeholder={t.register.universityPlaceholder}
                          className={`input-field ${errors.university ? "error" : ""}`}
                        />
                        {errors.university && <p className="text-destructive text-xs mt-1.5 font-medium">{errors.university}</p>}
                      </div>
                      <div>
                        <label className="block text-[13px] font-semibold text-foreground mb-2">{t.register.department}</label>
                        <input
                          type="text"
                          value={formData.department}
                          onChange={(e) => updateField("department", e.target.value)}
                          placeholder={t.register.departmentPlaceholder}
                          className={`input-field ${errors.department ? "error" : ""}`}
                        />
                        {errors.department && <p className="text-destructive text-xs mt-1.5 font-medium">{errors.department}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-[13px] font-semibold text-foreground mb-2">{t.register.yearOfStudy}</label>
                        <select
                          value={formData.yearOfStudy}
                          onChange={(e) => updateField("yearOfStudy", e.target.value)}
                          className={`input-field appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%24%2024%22%20fill%3D%22none%22%20stroke%3D%22%23737373%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-[length:1.25rem_1.25rem] bg-[position:right_1rem_center] bg-no-repeat pr-10 ${errors.yearOfStudy ? "error" : ""}`}
                        >
                          <option value="">{t.register.yearPlaceholder}</option>
                          <option value="1">{t.register.year1}</option>
                          <option value="2">{t.register.year2}</option>
                          <option value="3">{t.register.year3}</option>
                          <option value="4">{t.register.year4}</option>
                          <option value="5">{t.register.year5}</option>
                          <option value="6">{t.register.year6}</option>
                        </select>
                        {errors.yearOfStudy && <p className="text-destructive text-xs mt-1.5 font-medium">{errors.yearOfStudy}</p>}
                      </div>
                      <div>
                        <label className="block text-[13px] font-semibold text-foreground mb-2">{t.register.studentId}</label>
                        <input
                          type="text"
                          value={formData.studentId}
                          onChange={(e) => updateField("studentId", e.target.value)}
                          placeholder={t.register.studentIdPlaceholder}
                          className={`input-field ${errors.studentId ? "error" : ""}`}
                        />
                        {errors.studentId && <p className="text-destructive text-xs mt-1.5 font-medium">{errors.studentId}</p>}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* --- STEP 3: Courses --- */}
              {step === 3 && (
                <div className="space-y-8">
                  <div>
                    <div className="flex items-end justify-between">
                      <div>
                        <h2 className="text-2xl font-bold tracking-tight text-foreground">{t.register.step3}</h2>
                        <p className="text-muted-foreground text-sm mt-1">{t.register.courseSelectionSubtitle}</p>
                      </div>
                      <div className="text-xs font-semibold bg-secondary px-3 py-1.5 rounded-full">
                        {formData.selectedCourses.length} / {maxCourses} Selected
                      </div>
                    </div>
                  </div>

                  {errors.courses && (
                    <div className="bg-destructive/10 text-destructive text-sm px-4 py-3 rounded-lg border border-destructive/20 font-medium">
                      {errors.courses}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2 no-scrollbar">
                    {courses.map((course) => {
                      const isSelected = formData.selectedCourses.includes(course.id);
                      const isDisabled = !isSelected && formData.selectedCourses.length >= maxCourses;

                      return (
                        <motion.button
                          key={course.id}
                          type="button"
                          onClick={() => toggleCourse(course.id)}
                          disabled={isDisabled}
                          whileHover={!isDisabled ? { scale: 1.02 } : {}}
                          whileTap={!isDisabled ? { scale: 0.98 } : {}}
                          className={`relative text-left p-4 rounded-2xl border transition-all duration-200 flex flex-col gap-3 ${
                            isSelected
                              ? "border-primary bg-primary/5 shadow-sm ring-1 ring-primary"
                              : isDisabled
                              ? "border-border bg-secondary/50 opacity-50 cursor-not-allowed"
                              : "border-border bg-white hover:border-gray-300 hover:shadow-soft"
                          }`}
                        >
                          <div className="flex justify-between items-start w-full">
                            <span className="text-2xl block bg-white rounded-lg p-2 shadow-sm border border-border/50">{course.icon}</span>
                            {isSelected && (
                              <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                                <Check className="w-3 h-3" strokeWidth={3} />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-[14px] leading-tight text-foreground mb-1">
                              {locale === "am" ? course.nameAm : course.name}
                            </p>
                            <p className="text-[12px] text-muted-foreground">
                              {locale === "am" ? course.categoryAm : course.category}
                            </p>
                          </div>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* --- STEP 4: Review --- */}
              {step === 4 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-foreground">{t.register.reviewTitle}</h2>
                    <p className="text-muted-foreground text-sm mt-1">{t.register.reviewSubtitle}</p>
                  </div>

                  {submitError && (
                    <div className="bg-destructive/10 text-destructive text-sm px-4 py-3 rounded-lg border border-destructive/20 font-medium">
                      {submitError}
                    </div>
                  )}

                  <div className="space-y-6">
                    {/* Summary Card 1 */}
                    <div className="rounded-2xl border border-border bg-secondary/30 overflow-hidden">
                      <div className="px-5 py-4 border-b border-border flex items-center justify-between bg-white">
                        <h3 className="font-semibold text-sm">{t.register.personalInfo}</h3>
                        <button onClick={() => setStep(1)} className="text-muted-foreground hover:text-primary transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="p-5 grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                        <div>
                          <p className="text-muted-foreground text-[12px] mb-1">{t.register.fullName}</p>
                          <p className="font-medium">{formData.fullName}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-[12px] mb-1">{t.register.email}</p>
                          <p className="font-medium truncate">{formData.email}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-[12px] mb-1">{t.register.phone}</p>
                          <p className="font-medium">{formData.phone}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-[12px] mb-1">{t.register.gender}</p>
                          <p className="font-medium capitalize">{formData.gender}</p>
                        </div>
                      </div>
                    </div>

                    {/* Summary Card 2 */}
                    <div className="rounded-2xl border border-border bg-secondary/30 overflow-hidden">
                      <div className="px-5 py-4 border-b border-border flex items-center justify-between bg-white">
                        <h3 className="font-semibold text-sm">{t.register.academicInfo}</h3>
                        <button onClick={() => setStep(2)} className="text-muted-foreground hover:text-primary transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="p-5 grid grid-cols-2 gap-y-4 gap-x-6 text-sm">
                        <div>
                          <p className="text-muted-foreground text-[12px] mb-1">{t.register.university}</p>
                          <p className="font-medium">{formData.university}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-[12px] mb-1">{t.register.department}</p>
                          <p className="font-medium">{formData.department}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-[12px] mb-1">{t.register.yearOfStudy}</p>
                          <p className="font-medium">Year {formData.yearOfStudy}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-[12px] mb-1">{t.register.studentId}</p>
                          <p className="font-medium">{formData.studentId}</p>
                        </div>
                      </div>
                    </div>

                    {/* Summary Card 3 */}
                    <div className="rounded-2xl border border-border bg-secondary/30 overflow-hidden">
                      <div className="px-5 py-4 border-b border-border flex items-center justify-between bg-white">
                        <h3 className="font-semibold text-sm">{t.register.selectedCourses}</h3>
                        <button onClick={() => setStep(3)} className="text-muted-foreground hover:text-primary transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="p-5 flex flex-wrap gap-2">
                        {formData.selectedCourses.map(id => {
                          const course = courses.find(c => c.id === id);
                          return (
                            <div key={id} className="bg-white border border-border px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-2 shadow-sm">
                              <span>{course?.icon}</span>
                              <span>{locale === 'am' ? course?.nameAm : course?.name}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>

          {/* Navigation Bar */}
          <div className="px-8 py-6 bg-secondary/30 border-t border-border flex items-center justify-between">
            {step > 1 ? (
              <button
                onClick={handlePrev}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-black/5 transition-colors"
              >
                {t.register.previous}
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                onClick={handleNext}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity"
              >
                {t.register.next}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-2.5 rounded-xl text-sm font-semibold shadow-sm hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                {t.register.submit}
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
