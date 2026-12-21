import type { SiteLocale } from "./languages.ts";

export const researchLabsName = "ScripticX Research Labs";

type Translation = Record<SiteLocale, string>;

export const researchAreas = {
  ai: { ro: "AI și Computer Vision", en: "AI & Computer Vision" },
  robotics: { ro: "Robotică", en: "Robotics" },
  cs: { ro: "Algoritmică și informatică", en: "Algorithms & computer science" },
};

export const publicationTypes = {
  paper: { ro: "Research paper", en: "Research paper" },
  preprint: { ro: "Preprint", en: "Preprint" },
  presentation: { ro: "Prezentare", en: "Presentation" },
};

export const projectStages = {
  active: { ro: "În lucru", en: "In progress" },
  prototype: { ro: "Prototip", en: "Prototype" },
  completed: { ro: "Încheiat", en: "Completed" },
};

interface ResearchItem {
  id: string;
  area: keyof typeof researchAreas;
  title: Translation | string;
  code?: string;
  url?: string;
}

export type Publication = ResearchItem & {
  type: keyof typeof publicationTypes;
  venue?: string;
  abstract?: Translation;
  pdf?: string;
  doi?: string;
} & (
  | { comingSoon: true; authors?: string[]; year?: never; pdf?: never }
  | { comingSoon?: false; authors: string[]; year: number }
);

export interface ResearchProject extends ResearchItem {
  stage: keyof typeof projectStages;
  summary: Translation;
  team?: string[];
}

export const researchProjects: readonly ResearchProject[] = [];

export const publications: readonly Publication[] = [
  {
    id: "vision-based-autonomous-mobile-robotics",
    area: "ai",
    type: "paper",
    title: "Vision-Based Autonomous Mobile Robotics System",
    authors: ["Maia Pricop", "Lascu Andrei"],
    comingSoon: true,
  },
  {
    id: "miniscript-plus-robotics",
    area: "robotics",
    type: "paper",
    title: "MiniScript+ Robotics",
    authors: ["Maia Pricop", "Lascu Andrei"],
    comingSoon: true,
  },
  {
    id: "miniscript-plus",
    area: "cs",
    type: "paper",
    title: {
      ro: "Model matematic pentru engine-ul MiniScript+",
      en: "Mathematical Model for the MiniScript+ Engine",
    },
    authors: ["Andrei Lascu"],
    year: 2026,
    pdf: "/labs/miniscript-plus-model-matematic.pdf",
    abstract: {
      ro: "Lucrarea descrie cum interpretorul MiniScript+ citește codul, construiește arborele de sintaxă și execută instrucțiunile. Analizează timpul de execuție, memoria folosită și mecanismul de oprire a buclelor infinite.",
      en: "The paper describes how the MiniScript+ interpreter reads code, builds a syntax tree and executes instructions. It examines execution time, memory use and how the interpreter stops infinite loops.",
    },
  },
];
