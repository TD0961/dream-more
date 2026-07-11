import { StudentFormData, ValidationErrors } from "./types";
import { TranslationKeys } from "./i18n";

export function validateStep1(
  data: StudentFormData,
  t: TranslationKeys["register"]
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = t.required;
  }

  if (!data.email.trim()) {
    errors.email = t.required;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = t.invalidEmail;
  }

  if (!data.phone.trim()) {
    errors.phone = t.required;
  } else if (!/^[\+]?[0-9\s\-]{7,15}$/.test(data.phone.replace(/\s/g, ""))) {
    errors.phone = t.invalidPhone;
  }

  if (!data.gender) {
    errors.gender = t.required;
  }

  return errors;
}

export function validateStep2(
  data: StudentFormData,
  t: TranslationKeys["register"]
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (!data.university.trim()) {
    errors.university = t.required;
  }

  if (!data.department.trim()) {
    errors.department = t.required;
  }

  if (!data.yearOfStudy) {
    errors.yearOfStudy = t.required;
  }

  if (!data.studentId.trim()) {
    errors.studentId = t.required;
  }

  return errors;
}

export function validateStep3(
  data: StudentFormData,
  t: TranslationKeys["register"]
): ValidationErrors {
  const errors: ValidationErrors = {};

  if (data.selectedCourses.length === 0) {
    errors.courses = t.required;
  }

  return errors;
}
