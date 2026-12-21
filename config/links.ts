const platformUrl = "https://platform.scripticx.org";
const contact = "/contact";

export const links = {
  platform: platformUrl,
  status: "https://status.scripticx.org",
  contact,
  developmentContact: `${contact}?source=development`,
  platformContact: `${platformUrl}/contact`,
  contactApi: process.env.NEXT_PUBLIC_CONTACT_API_URL || `${platformUrl}/api/contact`,
  login: `${platformUrl}/login`,
  examples: `${platformUrl}/examples`,
  roadmap: `${platformUrl}/roadmap`,
  editor: `${platformUrl}/editor`,
  graphs: `${platformUrl}/workspace/student/graph`,
  learn: `${platformUrl}/learn`,
  teacher: `${platformUrl}/teacher`,
  feedback: "https://forms.gle/T1sqKSPVyMzpYDSV9",
  github: "https://github.com/Sank34/scripticx",
  youtube: "https://www.youtube.com/@ScripticXLessons",
  organizationYoutube: "https://www.youtube.com/@scripticx",
  instagram: "https://www.instagram.com/scripticx/",
  linkedin: "https://www.linkedin.com/company/scripticx/",
  donations: "https://buymeacoffee.com/scripticx",
};
