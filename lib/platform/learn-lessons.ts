export type LessonLocale = "en" | "ro";

export type LocalizedText = {
  en: string;
  ro: string;
};

export type LessonQuizQuestion = {
  question: LocalizedText;
  options: LocalizedText[];
  answerIndex: number;
  explanation?: LocalizedText;
};
