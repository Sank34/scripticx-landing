import type { SiteLocale } from "./languages.ts";

export const researchLabsName = "ScripticX Research Labs";

type Translation = Record<SiteLocale, string>;

export const researchAreas = {
  ai: { ro: "Inteligență artificială", en: "Artificial intelligence" },
  robotics: { ro: "Robotică", en: "Robotics" },
  cs: { ro: "Algoritmică și informatică", en: "Algorithms & computer science" },
};

export const publicationTypes = {
  paper: { ro: "Articol științific", en: "Research paper" },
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

export interface Publication extends ResearchItem {
  type: keyof typeof publicationTypes;
  authors: string[];
  year: number;
  venue?: string;
  abstract?: Translation;
  pdf?: string;
  doi?: string;
}

export interface ResearchProject extends ResearchItem {
  stage: keyof typeof projectStages;
  summary: Translation;
  team?: string[];
}

// Copiază aici câte un obiect din șabloanele de mai jos. Fiecare listă
// înlocuiește automat exemplele ei când adaugi prima intrare reală.
export const researchProjects: readonly ResearchProject[] = [];
export const publications: readonly Publication[] = [];

export const projectTemplates: readonly ResearchProject[] = [
  {
    id: "edge-vision",
    area: "ai",
    stage: "active",
    title: { ro: "Viziune pe dispozitive cu memorie limitată", en: "Computer vision on memory-constrained devices" },
    summary: {
      ro: "Cât de mic poate fi un model de detecție a obiectelor înainte să înceapă să rateze obstacole?",
      en: "How small can an object detector get before it starts missing obstacles?",
    },
    // team: ["Prenume Nume"],
    // url: "https://example.org/project",
    // code: "https://github.com/owner/repository",
  },
  {
    id: "robot-navigation",
    area: "robotics",
    stage: "prototype",
    title: { ro: "Navigație autonomă în interior", en: "Autonomous indoor navigation" },
    summary: {
      ro: "Cum poate un robot să își corecteze traseul când roțile alunecă și senzorii indică distanțe diferite?",
      en: "How can a robot correct its course when its wheels slip and its sensors disagree?",
    },
  },
  {
    id: "dynamic-graphs",
    area: "cs",
    stage: "active",
    title: { ro: "Drumuri minime în grafuri dinamice", en: "Shortest paths in dynamic graphs" },
    summary: {
      ro: "Când dispare o muchie, cât din traseu putem păstra fără să rulăm din nou întregul algoritm?",
      en: "When an edge disappears, how much of a route can we keep without rerunning the entire algorithm?",
    },
  },
];

export const publicationTemplates: readonly Publication[] = [
  {
    id: "model-quantization",
    area: "ai",
    type: "preprint",
    year: 2026,
    title: "Quantization trade-offs in small object detection models",
    authors: ["A. Popescu", "M. Ionescu"],
    abstract: {
      ro: "Un protocol pentru compararea modelelor la precizii numerice diferite. Pe același set de imagini, măsurăm memoria ocupată, timpul de inferență și proporția de obiecte detectate.",
      en: "A protocol for comparing models at different numerical precisions. Using a fixed image set, we measure memory use, inference time and the proportion of objects detected.",
    },
    // pdf: "/labs/model-quantization.pdf", // Fișierul se pune în public/labs/.
    // doi: "10.xxxx/xxxxx", // Doar identificatorul, fără https://doi.org/.
    // url: "https://arxiv.org/abs/...",
    // code: "https://github.com/owner/repository",
  },
  {
    id: "replanning",
    area: "robotics",
    type: "paper",
    year: 2026,
    title: "Local path repair for mobile robots in changing environments",
    authors: ["M. Ionescu", "A. Popescu"],
    // venue: "Numele conferinței sau al revistei",
    abstract: {
      ro: "Un experiment care compară două strategii când un obstacol blochează traseul unui robot. Măsurăm timpul până la găsirea unei rute noi și distanța suplimentară parcursă.",
      en: "An experiment comparing two strategies when an obstacle blocks a robot’s route. We measure the time to find a replacement path and the extra distance travelled.",
    },
  },
];
