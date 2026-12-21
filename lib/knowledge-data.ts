export type KnowledgeLocale = "en" | "ro";
export type KnowledgeSection = "Learn" | "Language" | "Teachers" | "Education" | "Clients" | "Developers" | "Trust" | "Legal";

export type KnowledgeArticleMeta = {
  slug: string;
  href: string;
  title: string;
  description: string;
  section: KnowledgeSection;
  updatedIso: string;
  updated: string;
  readingTime: string;
  headings: { id: string; title: string }[];
};

type ArticleDefinition = Omit<
  KnowledgeArticleMeta,
  "title" | "description" | "updated" | "readingTime" | "headings"
> & {
  en: Pick<
    KnowledgeArticleMeta,
    "title" | "description" | "updated" | "readingTime" | "headings"
  >;
  ro: Pick<
    KnowledgeArticleMeta,
    "title" | "description" | "updated" | "readingTime" | "headings"
  >;
};

const sectionLabels: Record<KnowledgeLocale, Record<KnowledgeSection, string>> = {
  en: {
    Learn: "ScripticX Platform",
    Language: "MiniScript+",
    Teachers: "For teachers",
    Education: "Education",
    Clients: "For clients",
    Developers: "Developers",
    Trust: "Security and privacy",
    Legal: "Legal",
  },
  ro: {
    Learn: "Platforma ScripticX",
    Language: "MiniScript+",
    Teachers: "Pentru profesori",
    Education: "Educație",
    Clients: "Pentru clienți",
    Developers: "Dezvoltatori",
    Trust: "Siguranță și confidențialitate",
    Legal: "Legal",
  },
};

const articles: ArticleDefinition[] = [
  {
    slug: "navigation",
    href: "/docs/navigation",
    section: "Learn",
    updatedIso: "2026-12-21",
    en: {
      title: "Finding your way around",
      description: "Find the editor, your next lesson and the class your teacher invited you to.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "sign-in", title: "Sign in" },
        { id: "use-the-main-menu", title: "Use the main menu" }
      ]
    },
    ro: {
      title: "Cum navighezi pe platformă",
      description: "De unde începi dacă vrei să scrii cod, să parcurgi o lecție sau să intri în clasă.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "intra-in-cont", title: "Intră în cont" },
        { id: "meniul-platformei", title: "Meniul platformei" }
      ]
    }
  },
  {
    slug: "getting-started",
    href: "/docs",
    section: "Learn",
    updatedIso: "2026-12-21",
    en: {
      title: "Your first program",
      description: "Write a few lines of MiniScript+ and see the result in your browser.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "open-the-editor", title: "Open the editor" },
        { id: "write-and-run-the-code", title: "Write and run the code" },
        { id: "make-a-change", title: "Make a change" }
      ]
    },
    ro: {
      title: "Primul tău program",
      description: "Scrie câteva linii de MiniScript+ și vezi imediat rezultatul în browser.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "deschide-editorul", title: "Deschide editorul" },
        { id: "scrie-si-ruleaza-codul", title: "Scrie și rulează codul" },
        { id: "incearca-o-schimbare", title: "Încearcă o schimbare" }
      ]
    }
  },
  {
    slug: "editor",
    href: "/docs/editor",
    section: "Learn",
    updatedIso: "2026-12-21",
    en: {
      title: "Using the code editor",
      description: "Work with files, run your code and follow variable changes one step at a time.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "files-and-output", title: "Files and output" },
        { id: "step-through-a-loop", title: "Step through a loop" }
      ]
    },
    ro: {
      title: "Editorul de cod",
      description: "Cum lucrezi cu fișiere, rulezi un program și urmărești valorile variabilelor.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "fisiere-si-rezultate", title: "Fișiere și rezultate" },
        { id: "urmareste-o-bucla-pas-cu-pas", title: "Urmărește o buclă pas cu pas" }
      ]
    }
  },
  {
    slug: "live-share",
    href: "/docs/live-share",
    section: "Learn",
    updatedIso: "2026-12-21",
    en: {
      title: "Pair programming with Live Share",
      description: "Edit the same file together from two different computers.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "invite-a-teammate", title: "Invite a teammate" },
        { id: "take-turns", title: "Take turns" }
      ]
    },
    ro: {
      title: "Cum lucrezi cu un coleg în Live Share",
      description: "Scrieți și testați cod în același fișier, fiecare de la calculatorul lui.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "invita-un-coleg", title: "Invită un coleg" },
        { id: "impartiti-munca", title: "Împărțiți munca" }
      ]
    }
  },
  {
    slug: "profile",
    href: "/docs/profile",
    section: "Learn",
    updatedIso: "2026-12-21",
    en: {
      title: "Profile and Rewards Shop",
      description: "Check your progress and equip a reward from your inventory.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "find-your-activity", title: "Find your activity" },
        { id: "using-the-rewards-shop", title: "Using the Rewards Shop" }
      ]
    },
    ro: {
      title: "Profil și Rewards Shop",
      description: "Unde îți vezi progresul și cum folosești punctele din magazin.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "gaseste-activitatea-ta", title: "Găsește activitatea ta" },
        { id: "cum-folosesti-rewards-shop", title: "Cum folosești Rewards Shop" }
      ]
    }
  },
  {
    slug: "shortcuts",
    href: "/docs/shortcuts",
    section: "Learn",
    updatedIso: "2026-12-21",
    en: {
      title: "Keyboard shortcuts",
      description: "Default keys for search, Run, Submit and navigation, plus how to change them.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "navigation", title: "Navigation" },
        { id: "run-and-submit", title: "Run and submit" },
        { id: "inside-the-search-menu", title: "Inside the search menu" },
        { id: "change-a-shortcut", title: "Change a shortcut" },
      ],
    },
    ro: {
      title: "Scurtături de tastatură",
      description: "Tastele pentru căutare, Run, Submit și navigare și cum le poți schimba.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "navigare", title: "Navigare" },
        { id: "rulare-si-trimitere", title: "Rulare și trimitere" },
        { id: "in-meniul-de-cautare", title: "În meniul de căutare" },
        { id: "cum-schimbi-o-combinatie", title: "Cum schimbi o combinație" },
      ],
    },
  },
  {
    slug: "troubleshooting",
    href: "/docs/troubleshooting",
    section: "Learn",
    updatedIso: "2026-12-21",
    en: {
      title: "Troubleshooting",
      description: "Check a failed submission, find missing work or fix an invitation error.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "wrong-answer", title: "Wrong Answer" },
        { id: "time-limit-exceeded", title: "Time Limit Exceeded" },
        { id: "missing-or-closed-assignment", title: "Missing or closed assignment" },
        { id: "invalid-invitation-code", title: "Invalid invitation code" },
        { id: "missing-project", title: "Missing project" },
      ],
    },
    ro: {
      title: "Probleme frecvente și soluții",
      description: "Cum verifici o soluție respinsă, o invitație sau o temă care lipsește.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "wrong-answer", title: "Wrong Answer" },
        { id: "time-limit-exceeded", title: "Time Limit Exceeded" },
        { id: "nu-gasesc-tema-sau-nu-o-pot-trimite", title: "Nu găsesc tema sau nu o pot trimite" },
        { id: "codul-de-invitatie-nu-functioneaza", title: "Codul de invitație nu funcționează" },
        { id: "nu-gasesc-proiectul", title: "Nu găsesc proiectul" },
      ],
    },
  },
  {
    slug: "education",
    href: "/docs/education",
    section: "Education",
    updatedIso: "2026-12-21",
    en: {
      title: "Lessons and quizzes",
      description: "Find your first MiniScript+ lesson and check your understanding with a quiz.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "choose-a-lesson", title: "Choose a lesson" },
        { id: "from-example-to-quiz", title: "From example to quiz" }
      ]
    },
    ro: {
      title: "Lecții și quizuri",
      description: "Găsește prima lecție de MiniScript+ și verifică ce ai înțeles la final.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "alege-o-lectie", title: "Alege o lecție" },
        { id: "de-la-exemplu-la-quiz", title: "De la exemplu la quiz" }
      ]
    }
  },
  {
    slug: "problems",
    href: "/docs/problems",
    section: "Education",
    updatedIso: "2026-12-21",
    en: {
      title: "Submitting a solution",
      description: "Find a problem, test your code and inspect a previous submission.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "find-a-problem", title: "Find a problem" },
        { id: "write-and-test-your-solution", title: "Write and test your solution" },
        { id: "check-your-submission", title: "Check your submission" }
      ]
    },
    ro: {
      title: "Cum trimiți o soluție",
      description: "Alege o problemă, testează codul și verifică în istoric ce ai trimis.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "gaseste-o-problema", title: "Găsește o problemă" },
        { id: "scrie-si-testeaza-solutia", title: "Scrie și testează soluția" },
        { id: "verifica-ce-ai-trimis", title: "Verifică ce ai trimis" }
      ]
    }
  },
  {
    slug: "homework",
    href: "/docs/homework",
    section: "Education",
    updatedIso: "2026-12-21",
    en: {
      title: "Joining a class and turning in homework",
      description: "Use your teacher’s invitation code and check each submission before the deadline.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "join-with-a-code", title: "Join with a code" },
        { id: "solve-each-problem", title: "Solve each problem" },
        { id: "revise-a-solution", title: "Revise a solution" }
      ]
    },
    ro: {
      title: "Cum intri în clasă și predai tema",
      description: "Folosește codul primit de la profesor și verifică fiecare problemă înainte de termen.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "intra-cu-un-cod", title: "Intră cu un cod" },
        { id: "rezolva-fiecare-problema", title: "Rezolvă fiecare problemă" },
        { id: "corecteaza-o-solutie", title: "Corectează o soluție" }
      ]
    }
  },
  {
    slug: "competitions",
    href: "/docs/competitions",
    section: "Education",
    updatedIso: "2026-12-21",
    en: {
      title: "Entering competitions",
      description: "Check the registration deadline, join a contest and submit from the arena.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "check-registration", title: "Check registration" },
        { id: "use-an-invitation", title: "Use an invitation" },
        { id: "work-in-the-arena", title: "Work in the arena" }
      ]
    },
    ro: {
      title: "Înscrierea la competiții",
      description: "Verifică termenul, înscrie-te și trimite soluțiile din arena concursului.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "verifica-inscrierile", title: "Verifică înscrierile" },
        { id: "daca-ai-o-invitatie", title: "Dacă ai o invitație" },
        { id: "lucreaza-in-concurs", title: "Lucrează în concurs" }
      ]
    }
  },
  {
    slug: "teachers",
    href: "/docs/teachers",
    section: "Teachers",
    updatedIso: "2026-12-21",
    en: {
      title: "Creating a class",
      description: "Set up your class, invite students and find their assignments and resources.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "create-the-class", title: "Create the class" },
        { id: "invite-students", title: "Invite students" }
      ]
    },
    ro: {
      title: "Cum creezi o clasă",
      description: "Creează clasa, invită elevii și găsește materialele și temele grupei.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "creeaza-clasa", title: "Creează clasa" },
        { id: "invita-elevii", title: "Invită elevii" }
      ]
    }
  },
  {
    slug: "assignments",
    href: "/docs/assignments",
    section: "Teachers",
    updatedIso: "2026-12-21",
    en: {
      title: "Assignments and grading",
      description: "Choose problems, set deadlines and give students feedback on their code.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "prepare-the-assignment", title: "Prepare the assignment" },
        { id: "set-submission-rules", title: "Set submission rules" },
        { id: "review-solutions", title: "Review solutions" }
      ]
    },
    ro: {
      title: "Teme și evaluare",
      description: "Alege exercițiile, stabilește termenul și lasă feedback pentru fiecare elev.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "pregateste-tema", title: "Pregătește tema" },
        { id: "stabileste-cand-se-poate-lucra", title: "Stabilește când se poate lucra" },
        { id: "evalueaza-solutiile", title: "Evaluează soluțiile" }
      ]
    }
  },
  {
    slug: "miniscript",
    href: "/docs/miniscript",
    section: "Language",
    updatedIso: "2026-12-21",
    en: {
      title: "MiniScript+ Language Reference",
      description: "Syntax, operators, control flow and examples you can run in the editor.",
      updated: "December 21, 2026",
      readingTime: "13 min read",
      headings: [
        { id: "how-a-program-runs", title: "How a program runs" },
        { id: "syntax-rules", title: "Syntax rules" },
        { id: "values-and-variables", title: "Values and variables" },
        { id: "expressions-and-operators", title: "Expressions and operators" },
        { id: "built-in-functions", title: "Built-in functions" },
        { id: "output-and-input", title: "Output and input" },
        { id: "conditions", title: "Conditions" },
        { id: "loops", title: "Loops" },
        { id: "errors-and-limits", title: "Errors and limits" },
        { id: "quick-reference", title: "Quick reference" },
      ],
    },
    ro: {
      title: "MiniScript+ · Referința limbajului",
      description: "Sintaxă, operatori, condiții și bucle, cu exemple pe care le poți rula în editor.",
      updated: "21 decembrie 2026",
      readingTime: "13 min de citit",
      headings: [
        { id: "cum-ruleaza-un-program", title: "Cum rulează un program" },
        { id: "reguli-de-sintaxa", title: "Reguli de sintaxă" },
        { id: "valori-si-variabile", title: "Valori și variabile" },
        { id: "expresii-si-operatori", title: "Expresii și operatori" },
        { id: "functii-predefinite", title: "Funcții predefinite" },
        { id: "input-si-output", title: "Input și output" },
        { id: "conditii", title: "Condiții" },
        { id: "bucle", title: "Bucle" },
        { id: "erori-si-limite", title: "Erori și limite" },
        { id: "referinta-rapida", title: "Referință rapidă" },
      ],
    },
  },
  {
    slug: "miniscript-functions",
    href: "/docs/miniscript-functions",
    section: "Language",
    updatedIso: "2026-12-21",
    en: {
      title: "Functions and return values",
      description: "Define functions, use local variables and round numbers.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "function-and-return", title: "FUNCTION and RETURN" },
        { id: "returning-early", title: "Returning early" },
        { id: "local-variables", title: "Local variables" },
        { id: "numeric-functions", title: "Numeric functions" },
      ],
    },
    ro: {
      title: "Funcții și valori returnate",
      description: "Cum definești o funcție, folosești variabile locale și rotunjești numere.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "function-si-return", title: "FUNCTION și RETURN" },
        { id: "iesirea-dintr-o-functie", title: "Ieșirea dintr-o funcție" },
        { id: "variabile-locale", title: "Variabile locale" },
        { id: "functii-numerice", title: "Funcții numerice" },
      ],
    },
  },
  {
    slug: "miniscript-strings",
    href: "/docs/miniscript-strings",
    section: "Language",
    updatedIso: "2026-12-21",
    en: {
      title: "Working with strings",
      description: "Find, extract and convert characters in MiniScript+.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "len-char-and-substr", title: "LEN, CHAR and SUBSTR" },
        { id: "find", title: "FIND" },
        { id: "lower-upper-and-str", title: "LOWER, UPPER and STR" },
        { id: "ord-and-chr", title: "ORD and CHR" },
      ],
    },
    ro: {
      title: "Șiruri de caractere",
      description: "Cum cauți, extragi și transformi caractere în MiniScript+.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "len-char-si-substr", title: "LEN, CHAR și SUBSTR" },
        { id: "find", title: "FIND" },
        { id: "lower-upper-si-str", title: "LOWER, UPPER și STR" },
        { id: "ord-si-chr", title: "ORD și CHR" },
      ],
    },
  },
  {
    slug: "certificates",
    href: "/docs/certificates",
    section: "Education",
    updatedIso: "2026-12-21",
    en: {
      title: "Verify a certificate",
      description: "All you need is the code on the certificate. No account required.",
      updated: "December 21, 2026",
      readingTime: "1 min read",
      headings: [
        { id: "check-the-code", title: "Check the code" },
        { id: "if-theres-no-match", title: "If there’s no match" }
      ]
    },
    ro: {
      title: "Cum verifici un certificat",
      description: "Ai nevoie doar de codul de pe certificat. Poți face verificarea fără cont.",
      updated: "21 decembrie 2026",
      readingTime: "1 min de citit",
      headings: [
        { id: "verifica-numarul", title: "Verifică numărul" },
        { id: "daca-nu-gasesti-certificatul", title: "Dacă nu găsești certificatul" }
      ]
    }
  },
  {
    slug: "clients",
    href: "/docs/clients",
    section: "Clients",
    updatedIso: "2026-12-21",
    en: {
      title: "From quote to handover",
      description: "What to include in a quote request and where to find files in the client portal.",
      updated: "December 21, 2026",
      readingTime: "2 min read",
      headings: [
        { id: "request-a-quote", title: "Request a quote" },
        { id: "follow-your-project-in-the-portal", title: "Follow your project in the portal" },
        { id: "handover-and-maintenance", title: "Handover and maintenance" }
      ]
    },
    ro: {
      title: "De la ofertă la predarea proiectului",
      description: "Ce să incluzi în cererea de ofertă și unde găsești fișierele în portalul de client.",
      updated: "21 decembrie 2026",
      readingTime: "2 min de citit",
      headings: [
        { id: "cere-o-oferta", title: "Cere o ofertă" },
        { id: "urmareste-proiectul-in-portal", title: "Urmărește proiectul în portal" },
        { id: "predare-si-mentenanta", title: "Predare și mentenanță" }
      ]
    }
  },
  {
    slug: "api",
    href: "/docs/api",
    section: "Developers",
    updatedIso: "2026-12-21",
    en: {
      title: "Can I use the ScripticX API?",
      description: "What to do if you want to connect an app to ScripticX.",
      updated: "December 21, 2026",
      readingTime: "1 min read",
      headings: [
        { id: "availability", title: "Availability" },
        { id: "suggest-an-integration", title: "Suggest an integration" }
      ]
    },
    ro: {
      title: "Pot folosi API-ul ScripticX?",
      description: "Ce poți face acum dacă vrei să conectezi o aplicație la ScripticX.",
      updated: "21 decembrie 2026",
      readingTime: "1 min de citit",
      headings: [
        { id: "disponibilitate", title: "Disponibilitate" },
        { id: "propune-o-integrare", title: "Propune o integrare" }
      ]
    }
  },
  {
    slug: "security",
    href: "/trust",
    section: "Trust",
    updatedIso: "2026-12-21",
    en: {
      title: "Security at ScripticX",
      description: "How we approach platform safety and vulnerability reports.",
      updated: "December 21, 2026",
      readingTime: "4 min read",
      headings: [
        { id: "our-approach", title: "Our approach" },
        { id: "responsible-disclosure", title: "Responsible disclosure" },
        { id: "what-to-report", title: "What to report" },
        { id: "what-to-expect", title: "What to expect" },
      ],
    },
    ro: {
      title: "Securitatea la ScripticX",
      description: "Cum abordăm siguranța platformei și raportarea vulnerabilităților.",
      updated: "21 decembrie 2026",
      readingTime: "4 min de citit",
      headings: [
        { id: "abordarea-noastra", title: "Abordarea noastră" },
        { id: "raportare-responsabila", title: "Raportare responsabilă" },
        { id: "ce-sa-raportezi", title: "Ce să raportezi" },
        { id: "la-ce-sa-te-astepti", title: "La ce să te aștepți" },
      ],
    },
  },
  {
    slug: "privacy-principles",
    href: "/trust/privacy",
    section: "Trust",
    updatedIso: "2026-12-21",
    en: {
      title: "Privacy principles",
      description: "The principles guiding how ScripticX treats personal data.",
      updated: "December 21, 2026",
      readingTime: "4 min read",
      headings: [
        { id: "data-minimization", title: "Data minimization" },
        { id: "purpose-and-control", title: "Purpose and control" },
        { id: "retention", title: "Retention" },
        { id: "gdpr-rights", title: "GDPR rights" },
      ],
    },
    ro: {
      title: "Principii de confidențialitate",
      description: "Principiile după care ScripticX tratează datele personale.",
      updated: "21 decembrie 2026",
      readingTime: "4 min de citit",
      headings: [
        { id: "minimizarea-datelor", title: "Minimizarea datelor" },
        { id: "scop-si-control", title: "Scop și control" },
        { id: "pastrare", title: "Păstrare" },
        { id: "drepturi-gdpr", title: "Drepturi GDPR" },
      ],
    },
  },
  {
    slug: "privacy",
    href: "/legal/privacy",
    section: "Legal",
    updatedIso: "2026-06-14",
    en: {
      title: "Privacy Policy",
      description: "How ScripticX collects, uses, and protects personal data.",
      updated: "June 14, 2026",
      readingTime: "9 min read",
      headings: [
        { id: "information-we-collect", title: "Information we collect" },
        { id: "google-sign-in", title: "Google Sign-In" },
        { id: "how-we-use-information", title: "How we use information" },
        { id: "sharing-and-processors", title: "Sharing and processors" },
        { id: "data-retention-and-deletion", title: "Data retention and deletion" },
        { id: "your-rights", title: "Your rights" },
        { id: "contact", title: "Contact" },
      ],
    },
    ro: {
      title: "Politica de confidențialitate",
      description: "Cum colectează, folosește și protejează ScripticX datele personale.",
      updated: "14 iunie 2026",
      readingTime: "9 min de citit",
      headings: [
        { id: "informatii-colectate", title: "Informații colectate" },
        { id: "autentificare-google", title: "Autentificare Google" },
        { id: "cum-folosim-informatiile", title: "Cum folosim informațiile" },
        { id: "partajare-si-furnizori", title: "Partajare și furnizori" },
        {
          id: "pastrarea-si-stergerea-datelor",
          title: "Păstrarea și ștergerea datelor",
        },
        { id: "drepturile-tale", title: "Drepturile tale" },
        { id: "contact", title: "Contact" },
      ],
    },
  },
  {
    slug: "terms",
    href: "/legal/terms",
    section: "Legal",
    updatedIso: "2026-12-21",
    en: {
      title: "Terms of Service",
      description: "The terms that apply when using ScripticX.",
      updated: "December 21, 2026",
      readingTime: "8 min read",
      headings: [
        { id: "using-scripticx", title: "Using ScripticX" },
        { id: "accounts", title: "Accounts" },
        { id: "your-content", title: "Your content" },
        { id: "acceptable-use", title: "Acceptable use" },
        { id: "service-availability", title: "Service availability" },
      ],
    },
    ro: {
      title: "Termeni și condiții",
      description: "Termenii aplicabili atunci când folosești ScripticX.",
      updated: "21 decembrie 2026",
      readingTime: "8 min de citit",
      headings: [
        { id: "utilizarea-scripticx", title: "Utilizarea ScripticX" },
        { id: "conturi", title: "Conturi" },
        { id: "continutul-tau", title: "Conținutul tău" },
        { id: "utilizare-acceptabila", title: "Utilizare acceptabilă" },
        { id: "disponibilitatea-serviciului", title: "Disponibilitatea serviciului" },
      ],
    },
  },
  {
    slug: "cookies",
    href: "/legal/cookies",
    section: "Legal",
    updatedIso: "2026-12-21",
    en: {
      title: "Cookie Policy",
      description: "What cookies ScripticX uses and why.",
      updated: "December 21, 2026",
      readingTime: "4 min read",
      headings: [
        { id: "what-are-cookies", title: "What are cookies?" },
        { id: "cookies-we-use", title: "Cookies we use" },
        { id: "managing-cookies", title: "Managing cookies" },
        { id: "changes", title: "Changes" },
      ],
    },
    ro: {
      title: "Politica privind cookie-urile",
      description: "Ce cookie-uri folosește ScripticX și de ce.",
      updated: "21 decembrie 2026",
      readingTime: "4 min de citit",
      headings: [
        { id: "ce-sunt-cookie-urile", title: "Ce sunt cookie-urile?" },
        { id: "cookie-uri-folosite", title: "Cookie-uri folosite" },
        { id: "gestionarea-cookie-urilor", title: "Gestionarea cookie-urilor" },
        { id: "modificari", title: "Modificări" },
      ],
    },
  },
  {
    slug: "acceptable-use",
    href: "/legal/acceptable-use",
    section: "Legal",
    updatedIso: "2026-12-21",
    en: {
      title: "Acceptable Use Policy",
      description: "Rules that keep ScripticX safe and useful for everyone.",
      updated: "December 21, 2026",
      readingTime: "5 min read",
      headings: [
        { id: "be-respectful", title: "Be respectful" },
        { id: "keep-the-platform-safe", title: "Keep the platform safe" },
        { id: "use-resources-fairly", title: "Use resources fairly" },
        { id: "enforcement", title: "Enforcement" },
      ],
    },
    ro: {
      title: "Politica de utilizare acceptabilă",
      description: "Reguli care păstrează ScripticX sigur și util pentru toți.",
      updated: "21 decembrie 2026",
      readingTime: "5 min de citit",
      headings: [
        { id: "respecta-i-pe-ceilalti", title: "Respectă-i pe ceilalți" },
        { id: "pastreaza-platforma-sigura", title: "Păstrează platforma sigură" },
        { id: "foloseste-resursele-corect", title: "Folosește resursele corect" },
        { id: "aplicarea-regulilor", title: "Aplicarea regulilor" },
      ],
    },
  },
];

export function normalizeKnowledgeLocale(locale: string): KnowledgeLocale {
  return locale === "ro" ? "ro" : "en";
}

export function getKnowledgeArticles(locale: string): KnowledgeArticleMeta[] {
  const normalized = normalizeKnowledgeLocale(locale);
  return articles.map(({ en, ro, ...article }) => ({
    ...article,
    ...(normalized === "ro" ? ro : en),
  }));
}

export function getKnowledgeSections(locale: string) {
  const normalized = normalizeKnowledgeLocale(locale);
  return (["Learn", "Education", "Teachers", "Language", "Clients", "Developers", "Trust", "Legal"] as const).map((section) => ({
    id: section,
    title: sectionLabels[normalized][section],
  }));
}

export function getArticleMeta(href: string, locale: string) {
  return getKnowledgeArticles(locale).find((article) => article.href === href);
}
