import type { SiteLocale } from "./languages";

type Translation = Record<SiteLocale, string>;

export type CareerRole = {
  id: string;
  category: "job" | "volunteer";
  title: Translation;
  description: Translation;
  location?: Translation;
} & (
  | { status: "coming-soon" }
  | { status: "open"; applyUrl: string }
);

// Copiază aici un exemplu. Pentru candidaturi, setează status: "open" și adaugă applyUrl.
export const careerRoles: readonly CareerRole[] = [];

// Exemplele dispar când adaugi primul rol real sau setezi opțiunea pe false.
export const showSampleRoles = true;
const remote = { en: "Remote", ro: "La distanță" };
const braila = { en: "Brăila, Romania", ro: "Brăila, România" };

export const sampleRoles: readonly CareerRole[] = [
  {
    id: "frontend",
    category: "job",
    title: { en: "Frontend Developer", ro: "Dezvoltator frontend" },
    location: remote,
    description: {
      en: "Build the code editor and show students how their code runs, step by step.",
      ro: "Lucrezi la editorul de cod și le arăți elevilor cum rulează programele lor, pas cu pas.",
    },
    status: "coming-soon",
  },
  {
    id: "backend",
    category: "job",
    title: { en: "Backend Developer", ro: "Dezvoltator backend" },
    location: remote,
    description: {
      en: "Build the services that run submissions and check results against tests.",
      ro: "Dezvolți serviciile care rulează soluțiile elevilor și verifică rezultatele la fiecare test.",
    },
    status: "coming-soon",
  },
  {
    id: "fullstack",
    category: "job",
    title: { en: "Full Stack Developer", ro: "Dezvoltator full-stack" },
    location: remote,
    description: {
      en: "Build the progress tracker, from saving a quiz score to showing it in a student’s profile.",
      ro: "Construiești pagina de progres, de la salvarea scorului unui test până la afișarea lui în profil.",
    },
    status: "coming-soon",
  },
  {
    id: "artist-2d",
    category: "job",
    title: { en: "2D Artist", ro: "Artist 2D" },
    location: remote,
    description: {
      en: "Draw Mousey and Robotrix for lessons, comics and short animations.",
      ro: "Îi desenezi pe Mousey și Robotrix pentru lecții, benzi desenate și animații scurte.",
    },
    status: "coming-soon",
  },
  {
    id: "artist-3d",
    category: "job",
    title: { en: "3D Artist", ro: "Artist 3D" },
    location: remote,
    description: {
      en: "Model our mascots and build the sets for their animations.",
      ro: "Modelezi mascotele și creezi decorurile pentru animațiile lor.",
    },
    status: "coming-soon",
  },
  {
    id: "mentor",
    category: "job",
    title: { en: "Coding Mentor", ro: "Mentor de programare" },
    location: braila,
    description: {
      en: "Help students write their first programs at our workshops.",
      ro: "Îi ajuți pe elevi să scrie primele programe la atelierele noastre.",
    },
    status: "coming-soon",
  },
  {
    id: "marketing",
    category: "job",
    title: { en: "Marketing Manager", ro: "Manager de marketing" },
    location: remote,
    description: {
      en: "Plan campaigns for new courses and share stories from our workshops.",
      ro: "Pregătești campanii pentru cursurile noi și povestești ce se întâmplă la ateliere.",
    },
    status: "coming-soon",
  },
  {
    id: "problem-writing",
    category: "volunteer",
    title: { en: "Problem Writer", ro: "Autor de probleme" },
    location: remote,
    description: {
      en: "Write programming problems, reference solutions and test cases.",
      ro: "Scrii enunțuri, soluții și teste pentru problemele de programare.",
    },
    status: "coming-soon",
  },
  {
    id: "qa",
    category: "volunteer",
    title: { en: "Bug Hunter / QA", ro: "Bug Hunter / QA" },
    location: remote,
    description: {
      en: "Test new features and document the steps to reproduce bugs.",
      ro: "Testezi funcții noi și descrii pașii prin care putem reproduce erorile.",
    },
    status: "coming-soon",
  },
  {
    id: "graphic-artist",
    category: "volunteer",
    title: { en: "Graphic Artist", ro: "Grafician" },
    location: remote,
    description: {
      en: "Design avatars, profile frames and items for the ScripticX shop.",
      ro: "Creezi avatare, rame de profil și obiecte pentru magazinul din platformă.",
    },
    status: "coming-soon",
  },
  {
    id: "event-assistant",
    category: "volunteer",
    title: { en: "Event Assistant", ro: "Asistent la evenimente" },
    location: braila,
    description: {
      en: "Set up workshop equipment and welcome participants as they arrive.",
      ro: "Pregătești echipamentele pentru ateliere și întâmpini participanții.",
    },
    status: "coming-soon",
  },
];
