import type { SiteLocale } from "./languages";

type Translation = Record<SiteLocale, string>;
type Points = Record<SiteLocale, string[]>;

export type CareerRole = {
  id: string;
  title: string | Translation;
  description: Translation;
  niceToHave: Points;
  workMode: "Remote" | "Hybrid" | "On-site";
  location?: string;
} & (
  | { category: "job"; requirements: Points }
  | { category: "volunteer"; learning: Points }
) & (
  | { status: "coming-soon" }
  | { status: "open"; applyUrl: string }
);

// Copiază aici un exemplu. Pentru candidaturi, setează status: "open" și adaugă applyUrl.
export const careerRoles: readonly CareerRole[] = [];

// Exemplele dispar când adaugi primul rol real sau setezi opțiunea pe false.
export const showSampleRoles = true;

export const sampleRoles: readonly CareerRole[] = [
  {
    id: "frontend",
    requirements: {
      ro: ["Poți construi interfețe în React și TypeScript.", "Știi să adaptezi o pagină pentru mobil și să o faci accesibilă din tastatură."],
      en: ["You can build interfaces in React and TypeScript.", "You know how to make a page work on mobile and with a keyboard."],
    },
    niceToHave: {
      ro: ["Ai lucrat cu Next.js sau cu un editor de cod precum Monaco."],
      en: ["Experience with Next.js or a code editor like Monaco."],
    },
    category: "job",
    title: "Frontend Developer",
    workMode: "Remote",
    description: {
      en: "Build the code editor and show students how their code runs, step by step.",
      ro: "Lucrezi la editorul de cod și le arăți elevilor cum rulează programele lor, pas cu pas.",
    },
    status: "coming-soon",
  },
  {
    id: "backend",
    requirements: {
      ro: ["Știi să construiești un API și să lucrezi cu baze de date SQL.", "Poți scrie teste automate și identifica sursa unei erori în loguri."],
      en: ["You can build an API and work with SQL databases.", "You can write automated tests and trace errors in logs."],
    },
    niceToHave: {
      ro: ["Ai folosit Docker sau ai configurat joburi asincrone."],
      en: ["Experience with Docker or background jobs."],
    },
    category: "job",
    title: "Backend Developer",
    workMode: "Remote",
    description: {
      en: "Build the services that run submissions and check results against tests.",
      ro: "Dezvolți serviciile care rulează soluțiile elevilor și verifică rezultatele la fiecare test.",
    },
    status: "coming-soon",
  },
  {
    id: "fullstack",
    requirements: {
      ro: ["Poți conecta o interfață React la un API.", "Știi să modelezi datele în SQL și să testezi întregul flux al unei funcționalități."],
      en: ["You can connect a React interface to an API.", "You can model data in SQL and test a feature end to end."],
    },
    niceToHave: {
      ro: ["Ai construit grafice interactive sau pagini cu statistici."],
      en: ["Experience building interactive charts or dashboards."],
    },
    category: "job",
    title: "Full Stack Developer",
    workMode: "Remote",
    description: {
      en: "Build the progress tracker, from saving a quiz score to showing it in a student’s profile.",
      ro: "Construiești pagina de progres, de la salvarea scorului unui test până la afișarea lui în profil.",
    },
    status: "coming-soon",
  },
  {
    id: "artist-2d",
    requirements: {
      ro: ["Ai un portofoliu cu personaje desenate de tine.", "Poți păstra proporțiile și stilul unui personaj în expresii și poziții diferite."],
      en: ["You have a portfolio of original character art.", "You can keep a character’s proportions and style consistent across poses and expressions."],
    },
    niceToHave: {
      ro: ["Ai pregătit ilustrații pe straturi pentru animație."],
      en: ["Experience preparing layered artwork for animation."],
    },
    category: "job",
    title: "2D Artist",
    workMode: "Remote",
    description: {
      en: "Draw Mousey and Robotrix for lessons, comics and short animations.",
      ro: "Îi desenezi pe Mousey și Robotrix pentru lecții, benzi desenate și animații scurte.",
    },
    status: "coming-soon",
  },
  {
    id: "artist-3d",
    requirements: {
      ro: ["Ai un portofoliu cu modele 3D realizate de tine.", "Știi să modelezi personaje, să aplici texturi și să luminezi o scenă."],
      en: ["You have a portfolio of your own 3D models.", "You can model characters, apply textures and light a scene."],
    },
    niceToHave: {
      ro: ["Ai făcut rigging pentru personaje în Blender."],
      en: ["Experience rigging characters in Blender."],
    },
    category: "job",
    title: "3D Artist",
    workMode: "Remote",
    description: {
      en: "Model our mascots and build the sets for their animations.",
      ro: "Modelezi mascotele și creezi decorurile pentru animațiile lor.",
    },
    status: "coming-soon",
  },
  {
    id: "mentor",
    requirements: {
      ro: ["Stăpânești bazele programării și poți explica un algoritm prin exemple simple.", "Poți lucra cu grupe de elevi la atelierele din Brăila."],
      en: ["You know programming fundamentals and can explain an algorithm with simple examples.", "You can teach groups of students in person in Brăila."],
    },
    niceToHave: {
      ro: ["Ai mai predat sau ai coordonat activități de robotică pentru copii."],
      en: ["Experience teaching or running robotics activities for children."],
    },
    category: "job",
    title: "Coding Mentor",
    workMode: "On-site",
    location: "Brăila",
    description: {
      en: "Help students write their first programs at our workshops.",
      ro: "Îi ajuți pe elevi să scrie primele programe la atelierele noastre.",
    },
    status: "coming-soon",
  },
  {
    id: "marketing",
    requirements: {
      ro: ["Poți planifica o campanie și urmări rezultatele ei.", "Știi să scrii pentru publicuri diferite, de la elevi la părinți și parteneri."],
      en: ["You can plan a campaign and measure its results.", "You can adapt your writing for students, parents and partners."],
    },
    niceToHave: {
      ro: ["Ai promovat proiecte educaționale sau evenimente locale."],
      en: ["Experience promoting educational projects or local events."],
    },
    category: "job",
    title: "Marketing Manager",
    workMode: "Remote",
    description: {
      en: "Plan campaigns for new courses and share stories from our workshops.",
      ro: "Pregătești campanii pentru cursurile noi și povestești ce se întâmplă la ateliere.",
    },
    status: "coming-soon",
  },
  {
    id: "problem-writing",
    niceToHave: {
      ro: ["Îți plac problemele de algoritmică și îți place să explici cum le-ai rezolvat."],
      en: ["An interest in algorithms and explaining how you solved a problem."],
    },
    learning: {
      ro: ["Cum să scrii un enunț clar și să alegi exemple potrivite.", "Cum să creezi teste care surprind cazurile limită."],
      en: ["How to write a clear problem statement and choose examples.", "How to design tests that catch edge cases."],
    },
    category: "volunteer",
    title: "Problem Writer",
    workMode: "Remote",
    description: {
      en: "Write programming problems, reference solutions and test cases.",
      ro: "Scrii enunțuri, soluții și teste pentru problemele de programare.",
    },
    status: "coming-soon",
  },
  {
    id: "qa",
    niceToHave: {
      ro: ["Îți place să încerci o funcție în mai multe feluri și observi detaliile."],
      en: ["An eye for detail and curiosity about different ways to use a feature."],
    },
    learning: {
      ro: ["Cum să reproduci un bug și să scrii un raport clar pentru echipă.", "Cum să verifici că o modificare rezolvă problema fără să afecteze alte funcții."],
      en: ["How to reproduce a bug and report it to developers.", "How to check that a fix works without breaking other features."],
    },
    category: "volunteer",
    title: "Bug Hunter / QA",
    workMode: "Remote",
    description: {
      en: "Test new features and document the steps to reproduce bugs.",
      ro: "Testezi funcții noi și descrii pașii prin care putem reproduce erorile.",
    },
    status: "coming-soon",
  },
  {
    id: "graphic-artist",
    niceToHave: {
      ro: ["Îți place să desenezi sau ai experimentat cu Figma, Illustrator ori Procreate."],
      en: ["An interest in drawing or trying tools like Figma, Illustrator or Procreate."],
    },
    learning: {
      ro: ["Cum să creezi o colecție de obiecte în stilul vizual ScripticX.", "Cum să pregătești fișiere SVG și PNG care arată bine și la dimensiuni mici."],
      en: ["How to design a collection of items in the ScripticX style.", "How to prepare SVG and PNG assets that stay clear at small sizes."],
    },
    category: "volunteer",
    title: "Graphic Artist",
    workMode: "Remote",
    description: {
      en: "Design avatars, profile frames and items for the ScripticX shop.",
      ro: "Creezi avatare, rame de profil și obiecte pentru magazinul din platformă.",
    },
    status: "coming-soon",
  },
  {
    id: "event-assistant",
    niceToHave: {
      ro: ["Îți place să organizezi activități și să cunoști oameni noi."],
      en: ["An interest in organising activities and meeting new people."],
    },
    learning: {
      ro: ["Cum să pregătești sala și să verifici echipamentele înainte de atelier.", "Cum să coordonezi primirea participanților împreună cu mentorii."],
      en: ["How to set up a room and check equipment before a workshop.", "How to coordinate check-in with the mentors."],
    },
    category: "volunteer",
    title: "Event Assistant",
    workMode: "On-site",
    location: "Brăila",
    description: {
      en: "Set up workshop equipment and welcome participants as they arrive.",
      ro: "Pregătești echipamentele pentru ateliere și întâmpini participanții.",
    },
    status: "coming-soon",
  },
];
