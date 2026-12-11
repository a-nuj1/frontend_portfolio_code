export const site = {
  name: "Anuj Kumar Gupta",
  role: "Full-stack software developer",
  location: "Noida, India",
  email: "anujgupta1532003@gmail.com",
  phone: "+91 7307646484",
  whatsapp: "https://wa.me/917307646484",
  linkedin: "https://www.linkedin.com/in/anuj-kumar-gupta-631651227/",
  github: "https://github.com/a-nuj1",
  leetcode: "https://leetcode.com/u/Anuj_011/",
  /** Only used if the resume API is unreachable. The live link is stored in MongoDB (see backend /api/resume). */
  resumeFallback: "https://drive.google.com/file/d/17EEmBVvDudD5prL5pm18nxS849H2GDJ8/view?usp=drive_link",
  footer: "© 2026 Anuj Kumar Gupta. Built and shipped from Noida, India.",
} as const;

export const nav = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
] as const;

export const stats = [
  { value: "5+", label: "live business websites" },
  { value: "60%", label: "faster user journeys" },
  { value: "900+", label: "DSA problems solved" },
  { value: "100%", label: "mobile-responsive builds" },
] as const;
