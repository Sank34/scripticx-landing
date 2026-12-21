import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { developmentWebsite } from "@/config/development-website";
import { createPageMetadata } from "@/lib/metadata";

const divisionMetadata = {
  education: {
    title: { en: "Informatics education", ro: "Pregătire la informatică" },
    description: {
      en: "Informatics education, coding practice and practical workshops for children and teenagers.",
      ro: "Pregătire la informatică, probleme de programare și ateliere practice pentru copii și adolescenți.",
    },
  },
  development: {
    title: { en: developmentWebsite.en.title, ro: developmentWebsite.ro.title },
    description: { en: developmentWebsite.en.description, ro: developmentWebsite.ro.description },
  },
  platform: {
    title: { en: "Programming learning platform", ro: "Platformă pentru învățarea programării" },
    description: {
      en: "Coding problems, programming courses, projects, classes and live collaboration in your browser.",
      ro: "Probleme de programare, cursuri, proiecte, clase și colaborare în timp real, direct în browser.",
    },
  },
};

export async function createDivisionPageMetadata(division: keyof typeof divisionMetadata): Promise<Metadata> {
  return createPageMetadata({
    locale: await getLocale(),
    path: "/" + division,
    ...divisionMetadata[division],
  });
}
