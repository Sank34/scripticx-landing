export const contactDepartments = {
  general_inquiry: "sanke",
  technical_inquiry: "maia",
  communications_inquiry: "eric",
  finance_inquiry: "catalina",
} as const;

export type ContactDepartment = keyof typeof contactDepartments;

export const careersEmail = "careers@scripticx.org";

export const contactInboxes = [
  { email: "contact@scripticx.org", ro: "Întrebări generale", en: "General enquiries" },
  { email: careersEmail, ro: "Cariere", en: "Careers" },
] as const;

export const contactContent = {
  ro: {
    title: "Contact",
    description: "Scrie echipei ScripticX sau contactează direct persoana responsabilă pentru subiectul tău.",
    team: "Contacte directe",
    departments: {
      general_inquiry: "General",
      technical_inquiry: "Tehnic",
      communications_inquiry: "PR și comunicare",
      finance_inquiry: "Financiar",
    },
    form: "Trimite-ne un mesaj",
    quoteForm: "Cere o ofertă pentru un site web",
    quoteIntro: "Spune-ne ce face firma ta, ce vrei să includă site-ul și când ai vrea să îl lansezi.",
    name: "Nume",
    email: "Email",
    topic: "Departament",
    message: "Mesaj",
    submit: "Trimite mesajul",
    submitQuote: "Trimite cererea de ofertă",
    sending: "Se trimite…",
    sent: "Am primit mesajul tău. Îți răspundem pe email.",
    quoteSent: "Am primit cererea de ofertă. Îți răspundem pe email.",
    reference: "Număr de referință",
    failed: "Nu am putut confirma trimiterea. Poți contacta echipa și prin email.",
    rateLimited: "Ai trimis mai multe mesaje într-un timp scurt. Încearcă mai târziu sau scrie-ne pe email.",
    privacy: "Politica de confidențialitate",
    platformSupport: "Suport pentru cont și platformă",
  },
  en: {
    title: "Contact",
    description: "Send a message to ScripticX or email the person who handles your enquiry.",
    team: "Contact the team directly",
    departments: {
      general_inquiry: "General",
      technical_inquiry: "Technical enquiries",
      communications_inquiry: "PR and communications",
      finance_inquiry: "Finance",
    },
    form: "Send us a message",
    quoteForm: "Request a website quote",
    quoteIntro: "Tell us what your business does, what the website needs to include and when you’d like to launch it.",
    name: "Name",
    email: "Email",
    topic: "Department",
    message: "Message",
    submit: "Send message",
    submitQuote: "Send quote request",
    sending: "Sending…",
    sent: "We received your message. We’ll reply by email.",
    quoteSent: "We received your quote request. We’ll reply by email.",
    reference: "Reference number",
    failed: "We couldn’t confirm delivery. You can also reach the team by email.",
    rateLimited: "You’ve sent several messages in a short time. Try again later or email us.",
    privacy: "Privacy policy",
    platformSupport: "Account and platform support",
  },
} as const;
