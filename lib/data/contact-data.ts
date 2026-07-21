import { personalData } from "./personal-data";

export const contactData = {
  section_title: "Let's talk",
  section_sub_title: "Open to internships, part-time backend roles, and interesting freelance work. I usually reply within a day.",
  email: personalData.email,
  phoneFormatted: personalData.phoneFormatted,
  phoneE164: personalData.phoneE164,
  location: personalData.location,
  social: personalData.social,
} as const;
