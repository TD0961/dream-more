export type Locale = "en" | "am";

export const translations = {
  en: {
    // Navigation
    nav: {
      home: "Home",
      register: "Register",
      students: "Students",
      language: "አማርኛ",
    },

    // Landing Page
    landing: {
      badge: "🎓 Student Registration Open",
      title: "Unlock Your",
      titleHighlight: "Learning Potential",
      subtitle:
        "Register today and gain access to world-class courses designed to boost your skills, career, and future. Join thousands of students already transforming their education.",
      registerBtn: "Register Now",
      viewStudentsBtn: "View Students",
      benefitsTitle: "Why Register?",
      benefitsSubtitle:
        "Discover the advantages of joining our student registration program",
      benefit1Title: "Expert-Led Courses",
      benefit1Desc:
        "Learn from industry professionals with hands-on, practical courses designed for real-world applications.",
      benefit2Title: "Flexible Learning",
      benefit2Desc:
        "Study at your own pace with courses that fit your university schedule and learning style.",
      benefit3Title: "Career Boost",
      benefit3Desc:
        "Gain certifications and skills that employers value, giving you a competitive edge in the job market.",
      benefit4Title: "Student Discounts",
      benefit4Desc:
        "Registered students get exclusive access to today's special discounts and premium learning resources.",
      coursesTitle: "Available Courses",
      coursesSubtitle:
        "Explore our diverse range of courses across technology, creativity, and professional development",
      ctaTitle: "Ready to Start Your Journey?",
      ctaSubtitle:
        "Join our community of learners and take the first step towards a brighter future. Registration takes less than 2 minutes.",
      ctaBtn: "Start Registration",
      footerText: "Student Registration Portal",
      footerRights: "All rights reserved.",
    },

    // Registration Page
    register: {
      title: "Student Registration",
      subtitle: "Complete the form below to register for courses",
      slogan: "Right work at right time",
      step1: "Personal Info",
      step2: "Academic Info",
      step3: "Select Courses",
      step4: "Review",
      // Step 1 Fields
      firstName: "First Name",
      firstNamePlaceholder: "Enter your first name",
      lastName: "Last Name",
      lastNamePlaceholder: "Enter your last name",
      fullName: "Full Name",
      fullNamePlaceholder: "Enter your full name",
      email: "Email Address",
      emailPlaceholder: "Enter your email",
      phone: "Phone Number",
      phonePlaceholder: "Enter your phone number",
      gender: "Gender",
      genderPlaceholder: "Select gender",
      male: "Male",
      female: "Female",
      // Step 2 Fields
      university: "University",
      universityPlaceholder: "Enter your university name",
      department: "Department",
      departmentPlaceholder: "Enter your department",
      yearOfStudy: "Year of Study",
      yearPlaceholder: "Select year",
      year1: "1st Year",
      year2: "2nd Year",
      year3: "3rd Year",
      year4: "4th Year",
      year5: "5th Year",
      year6: "6th Year+",
      studentId: "Student ID",
      studentIdPlaceholder: "Enter your student ID",
      // Step 3
      courseSelectionTitle: "Choose Your Courses",
      courseSelectionSubtitle: "Select up to 3 courses that interest you",
      coursesSelected: "Selected",
      maxCourses: "Maximum 3 courses reached",
      // Navigation
      next: "Next",
      previous: "Previous",
      submit: "Submit Registration",
      submitting: "Submitting...",
      // Validation
      required: "This field is required",
      invalidEmail: "Please enter a valid email",
      invalidPhone: "Please enter a valid phone number",
      // Review
      reviewTitle: "Review Your Information",
      reviewSubtitle: "Please review your details before submitting",
      personalInfo: "Personal Information",
      academicInfo: "Academic Information",
      selectedCourses: "Selected Courses",
      edit: "Edit",
      // Error
      duplicateEmail: "This email is already registered",
      registrationError: "Registration failed. Please try again.",
      poweredBy: "Powered by DreamMore",
    },

    // Success Page
    success: {
      title: "Registration Successful!",
      subtitle:
        "Congratulations! You have been successfully registered for your selected courses.",
      message: "Your registration has been completed. You can now view all registered students.",
      viewStudents: "View Registered Students",
      registerAnother: "Register Another Student",
    },

    // Students Page
    students: {
      title: "Registered Students",
      subtitle: "View all students registered in the program",
      searchName: "Search by name...",
      searchUniversity: "Search by university...",
      searchDepartment: "Search by department...",
      noStudents: "No students found",
      noStudentsDesc: "No students match your search criteria",
      courses: "Courses",
      registered: "Registered",
      discountBadge: "🎓 Eligible for Today's Student Discount",
      totalStudents: "Total Students",
      todayRegistrations: "Today's Registrations",
    },
  },

  am: {
    // Navigation
    nav: {
      home: "ዋና ገጽ",
      register: "ይመዝገቡ",
      students: "ተማሪዎች",
      language: "English",
    },

    // Landing Page
    landing: {
      badge: "🎓 የተማሪ ምዝገባ ተከፍቷል",
      title: "የእርስዎን",
      titleHighlight: "የመማር አቅም ይክፈቱ",
      subtitle:
        "ዛሬ ይመዝገቡ እና ክህሎቶትን፣ ሙያዎን እና የወደፊት ህይወትዎን ለማሳደግ የተነደፉ ዓለም ደረጃ ያላቸው ኮርሶችን ያግኙ። ቀድሞ ትምህርታቸውን እየቀየሩ ካሉ በሺዎች ከሚቆጠሩ ተማሪዎች ጋር ይቀላቀሉ።",
      registerBtn: "አሁን ይመዝገቡ",
      viewStudentsBtn: "ተማሪዎችን ይመልከቱ",
      benefitsTitle: "ለምን ይመዝገቡ?",
      benefitsSubtitle: "የተማሪ ምዝገባ ፕሮግራማችንን የመቀላቀል ጥቅሞችን ያግኙ",
      benefit1Title: "በባለሙያ የሚመሩ ኮርሶች",
      benefit1Desc:
        "ለተግባራዊ አጠቃቀም ከተነደፉ ተግባራዊ ኮርሶች ጋር ከኢንዱስትሪ ባለሙያዎች ይማሩ።",
      benefit2Title: "ተለዋዋጭ ትምህርት",
      benefit2Desc:
        "ከዩኒቨርስቲ መርሃ ግብርዎ እና ከመማር ዘይቤዎ ጋር የሚስማሙ ኮርሶችን በራስዎ ፍጥነት ይማሩ።",
      benefit3Title: "የስራ ማስተዋወቅ",
      benefit3Desc:
        "ቀጣሪዎች ዋጋ የሚሰጧቸው የምስክር ወረቀቶችን እና ክህሎቶችን ያግኙ፣ ይህም በስራ ገበያ ውስጥ ተወዳዳሪ ጠቀሜታ ይሰጥዎታል።",
      benefit4Title: "የተማሪ ቅናሾች",
      benefit4Desc:
        "የተመዘገቡ ተማሪዎች የዛሬውን ልዩ ቅናሾች እና ፕሪሚየም የመማር ሀብቶች ያገኛሉ።",
      coursesTitle: "ያሉ ኮርሶች",
      coursesSubtitle:
        "በቴክኖሎጂ፣ በፈጠራ እና በሙያ ልማት ውስጥ ያሉ የተለያዩ ኮርሶቻችንን ይመልከቱ",
      ctaTitle: "ጉዞዎን ለመጀመር ዝግጁ ነዎት?",
      ctaSubtitle:
        "ከተማሪዎች ማህበረሰባችን ጋር ይቀላቀሉ እና ወደ ብሩህ የወደፊት ህይወት የመጀመሪያውን እርምጃ ይውሰዱ። ምዝገባ ከ2 ደቂቃ ያነሰ ይወስዳል።",
      ctaBtn: "ምዝገባ ይጀምሩ",
      footerText: "የተማሪ ምዝገባ ፖርታል",
      footerRights: "ሁሉም መብቶች የተጠበቁ ናቸው።",
    },

    // Registration Page
    register: {
      title: "የተማሪ ምዝገባ",
      subtitle: "ለኮርሶች ለመመዝገብ ከዚህ በታች ያለውን ቅጽ ይሙሉ",
      slogan: "ትክክለኛ ሥራ በትክክለኛው ጊዜ",
      step1: "የግል መረጃ",
      step2: "የትምህርት መረጃ",
      step3: "ኮርሶች ይምረጡ",
      step4: "ይገምግሙ",
      // Step 1 Fields
      firstName: "ስም",
      firstNamePlaceholder: "ስምዎን ያስገቡ",
      lastName: "የአባት ስም",
      lastNamePlaceholder: "የአባት ስምዎን ያስገቡ",
      fullName: "ሙሉ ስም",
      fullNamePlaceholder: "ሙሉ ስምዎን ያስገቡ",
      email: "ኢሜይል አድራሻ",
      emailPlaceholder: "ኢሜይልዎን ያስገቡ",
      phone: "ስልክ ቁጥር",
      phonePlaceholder: "ስልክ ቁጥርዎን ያስገቡ",
      gender: "ጾታ",
      genderPlaceholder: "ጾታ ይምረጡ",
      male: "ወንድ",
      female: "ሴት",
      // Step 2 Fields
      university: "ዩኒቨርሲቲ",
      universityPlaceholder: "የዩኒቨርሲቲዎን ስም ያስገቡ",
      department: "ክፍል",
      departmentPlaceholder: "ክፍልዎን ያስገቡ",
      yearOfStudy: "የትምህርት ዓመት",
      yearPlaceholder: "ዓመት ይምረጡ",
      year1: "1ኛ ዓመት",
      year2: "2ኛ ዓመት",
      year3: "3ኛ ዓመት",
      year4: "4ኛ ዓመት",
      year5: "5ኛ ዓመት",
      year6: "6ኛ ዓመት+",
      studentId: "የተማሪ መታወቂያ",
      studentIdPlaceholder: "የተማሪ መታወቂያዎን ያስገቡ",
      // Step 3
      courseSelectionTitle: "ኮርሶችዎን ይምረጡ",
      courseSelectionSubtitle: "እስከ 3 ኮርሶች ይምረጡ",
      coursesSelected: "ተመርጠዋል",
      maxCourses: "ከፍተኛ 3 ኮርሶች ተደርሰዋል",
      // Navigation
      next: "ቀጣይ",
      previous: "ቀዳሚ",
      submit: "ምዝገባ ያስገቡ",
      submitting: "በማስገባት ላይ...",
      // Validation
      required: "ይህ መስክ ያስፈልጋል",
      invalidEmail: "እባክዎ ትክክለኛ ኢሜይል ያስገቡ",
      invalidPhone: "እባክዎ ትክክለኛ ስልክ ቁጥር ያስገቡ",
      // Review
      reviewTitle: "መረጃዎን ይገምግሙ",
      reviewSubtitle: "ከማስገባትዎ በፊት ዝርዝርዎን ያረጋግጡ",
      personalInfo: "የግል መረጃ",
      academicInfo: "የትምህርት መረጃ",
      selectedCourses: "የተመረጡ ኮርሶች",
      edit: "ያርትዑ",
      // Error
      duplicateEmail: "ይህ ኢሜይል ቀድሞ ተመዝግቧል",
      registrationError: "ምዝገባ አልተሳካም። እባክዎ እንደገና ይሞክሩ።",
      poweredBy: "በ DreamMore የተዘጋጀ",
    },

    // Success Page
    success: {
      title: "ምዝገባ ተሳክቷል!",
      subtitle: "እንኳን ደስ ያለዎት! ለመረጧቸው ኮርሶች በተሳካ ሁኔታ ተመዝግበዋል።",
      message: "ምዝገባዎ ተጠናቋል። አሁን ሁሉንም የተመዘገቡ ተማሪዎችን ማየት ይችላሉ።",
      viewStudents: "የተመዘገቡ ተማሪዎችን ይመልከቱ",
      registerAnother: "ሌላ ተማሪ ይመዝግቡ",
    },

    // Students Page
    students: {
      title: "የተመዘገቡ ተማሪዎች",
      subtitle: "በፕሮግራሙ ውስጥ የተመዘገቡ ሁሉንም ተማሪዎች ይመልከቱ",
      searchName: "በስም ይፈልጉ...",
      searchUniversity: "በዩኒቨርሲቲ ይፈልጉ...",
      searchDepartment: "በክፍል ይፈልጉ...",
      noStudents: "ተማሪዎች አልተገኙም",
      noStudentsDesc: "ከፍለጋ መስፈርትዎ ጋር የሚዛመዱ ተማሪዎች የሉም",
      courses: "ኮርሶች",
      registered: "የተመዘገበ",
      discountBadge: "🎓 ለዛሬ የተማሪ ቅናሽ ብቁ",
      totalStudents: "ጠቅላላ ተማሪዎች",
      todayRegistrations: "የዛሬ ምዝገባዎች",
    },
  },
};

type DeepString<T> = {
  [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};

export type TranslationKeys = DeepString<typeof translations.en>;

export function getTranslations(locale: Locale): TranslationKeys {
  return translations[locale];
}
