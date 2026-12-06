const platformUrl = "https://platform.scripticx.org";

export const links = {
  platform: platformUrl,
  contact: `${platformUrl}/contact`,
  developmentContact: (locale: "ro" | "en") => `${platformUrl}/contact?source=development&lang=${locale}`,
  login: `${platformUrl}/login`,
  examples: `${platformUrl}/examples`,
  roadmap: `${platformUrl}/roadmap`,
  editor: `${platformUrl}/editor`,
  teacher: `${platformUrl}/teacher`,
  feedback: "https://forms.gle/T1sqKSPVyMzpYDSV9",
  github: "https://github.com/Sank34/scripticx",
  youtube: "https://www.youtube.com/@ScripticXLessons",
  organizationYoutube: "https://www.youtube.com/@scripticx",
  instagram: "https://www.instagram.com/scripticx/",
  linkedin: "https://www.linkedin.com/company/scripticx/",
  donations: "https://buymeacoffee.com/scripticx",
};
