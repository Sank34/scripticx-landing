export const siteConfig = {
  name: "ScripticX",
  url: "https://www.scripticx.org",
  logo: "/icons/notification-icon-512.png",
  /** Short meta descriptions (search snippets, social cards). */
  descriptions: {
    ro: "ScripticX din Brăila: pregătire la informatică și machine learning, workshop-uri gratuite, dezvoltare web pentru clienți și platforma de învățare ScripticX.",
    en: "ScripticX from Brăila, Romania: informatics and machine learning education, free workshops, web development for clients and the ScripticX learning platform.",
  },
  /**
   * The one-sentence definition of ScripticX. Used verbatim on the About page
   * and in the Organization structured data so every source says the same thing.
   */
  definitions: {
    ro: "Suntem o echipă din Brăila. Construim site-uri și aplicații pentru firme și îi învățăm pe copii să programeze.",
    en: "We’re a team from Brăila, Romania. We build websites and apps for businesses and teach kids to code.",
  },
  organization: {
    foundingDate: "2026-02",
    founderSlug: "sanke",
    locality: "Brăila",
    countryCode: "RO",
    countryName: { en: "Romania", ro: "România" },
  },
  keywords: [
    "ScripticX",
    "ScripticX Development",
    "ScripticX Brăila",
    "pregătire la informatică",
    "pregătire informatică",
    "probleme de informatică",
    "probleme de programare",
    "învățare programare",
    "dezvoltare web",
    "MiniScript+",
    "coding platform",
    "coding problems",
    "programming practice",
    "learn programming",
    "interactive coding",
    "education",
    "web development",
    "software development",
  ],
} as const;
