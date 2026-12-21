"use client";

import { useId, useState } from "react";
import { ArrowRight, Check, CheckCircle2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { LessonQuizQuestion } from "@/lib/platform/learn-lessons";
import { gradeLessonQuiz, randomizeLessonQuiz } from "@/lib/platform/lesson-quiz";
import { cn } from "@/lib/utils";
import { Guide, type SceneProps } from "./Guide";

// Two questions from ScripticX's foundation lessons, presented in a stable
// order during the tour. A retry uses the platform's usual shuffle.
const questions: LessonQuizQuestion[] = [
  {
    question: { en: "What does N % 10 return?", ro: "Ce returnează N % 10?" },
    options: [
      { en: "The first digit of N", ro: "Prima cifră a lui N" },
      { en: "The last digit of N", ro: "Ultima cifră a lui N" },
      { en: "The number without the last digit", ro: "Numărul fără ultima cifră" },
    ],
    answerIndex: 1,
  },
  {
    question: { en: "What is an accumulator?", ro: "Ce este un acumulator?" },
    options: [
      { en: "A variable that gathers a result step by step", ro: "O variabilă care strânge rezultatul pas cu pas" },
      { en: "A condition that stops the loop", ro: "O condiție care oprește bucla" },
      { en: "A printed string", ro: "Un text afișat" },
    ],
    answerIndex: 0,
  },
];

export default function QuizScene({ locale, playing, manual, onEnd, nextTarget }: SceneProps) {
  const name = useId();
  const ro = locale === "ro";
  const [items, setItems] = useState(questions);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const result = gradeLessonQuiz(items, answers);
  const question = items[index];
  const select = (choice: number) => setAnswers(prev => ({ ...prev, [index]: choice }));
  const correct = question && answers[index] === question.answerIndex;
  const title = ro ? "Quiz-ul lecției" : "Lesson quiz";

  function proceed() {
    if (!question) {
      setItems(randomizeLessonQuiz(questions));
      setAnswers({});
      setIndex(0);
    } else if (checked) {
      setIndex(index + 1);
      setChecked(false);
    } else setChecked(true);
  }

  return (
    <div className="dark flex h-full flex-col overflow-y-auto px-4 py-4 text-foreground sm:px-8">
      <div className="flex items-center gap-3">
        <CheckCircle2 className="size-6" />
        <div>
          <h2 className="text-sm font-semibold">{title}</h2>
          <p className="text-xs text-muted-foreground">{ro ? "Cifrele unui număr" : "Digits of a number"}</p>
        </div>
      </div>
      <div className="mx-auto mt-4 flex w-full max-w-2xl flex-1 flex-col">
        <div className="flex gap-2">{items.map((item, i) => (
          <span key={item.question.en} className={cn("h-1.5 flex-1 rounded-full", i < index + Number(checked) ? "bg-primary" : "bg-muted")} />
        ))}</div>
        {question ? (
          <fieldset className="my-auto min-w-0 py-4" disabled={checked}>
            <legend className="sr-only">{title}</legend>
            <p className="text-center text-xs text-muted-foreground">{ro ? "Întrebarea" : "Question"} {index + 1} / {items.length}</p>
            <h3 className="my-4 text-center text-2xl leading-snug font-semibold sm:text-3xl">{question.question[locale]}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {question.options.map((option, i) => (
                <label key={option.en} data-aim={"choice" + i}
                  className={cn("flex min-h-14 cursor-pointer items-start gap-3 rounded-xl border bg-card p-4 text-sm font-medium hover:border-primary/50 focus-within:ring-2 focus-within:ring-ring sm:min-h-20",
                    answers[index] === i && "border-primary bg-primary/5 ring-1 ring-primary/15", checked && "cursor-default")}>
                  <input type="radio" name={name} checked={answers[index] === i} onChange={() => select(i)} className="mt-0.5 size-4 shrink-0 accent-primary" />
                  {option[locale]}
                </label>
              ))}
            </div>
          </fieldset>
        ) : (
          <div className="my-auto py-8 text-center" role="status">
            <h3 className="text-balance text-3xl font-semibold tracking-tight">
              {result.passed ? (ro ? "Ai răspuns corect la toate întrebările!" : "You answered every question correctly!") :
                (ro ? "Încă puțină practică" : "A little more practice")}
            </h3>
            <p className="mt-4 text-3xl">{result.score}/{items.length}</p>
          </div>
        )}
        <div className="border-t pt-3">
          {checked && question && (
            <p role="status" className="mb-3 flex items-center gap-2 rounded-xl bg-muted/60 p-3 font-semibold">
              {correct ? <><Check className="size-4" />{ro ? "Corect!" : "Correct!"}</> :
                (ro ? "Răspunsul corect este " : "The correct answer is ") + question.options[question.answerIndex][locale]}
            </p>
          )}
          <Button data-aim="check" size="lg" className="h-12 w-full cursor-pointer"
            disabled={!!question && answers[index] === undefined} onClick={proceed}>
            {!question ? <><RotateCcw />{ro ? "Încearcă din nou" : "Try again"}</> :
              !checked ? (ro ? "Verifică răspunsul" : "Check answer") :
                index === items.length - 1 ? (ro ? "Vezi rezultatul" : "See results") : (ro ? "Continuă" : "Continue")}
            {question && <ArrowRight />}
          </Button>
        </div>
      </div>
      {!manual && <Guide playing={playing} nextTarget={nextTarget} onEnd={onEnd} duration={13700} cues={[
        { at: 2400, target: "choice1", action: () => select(1) },
        { at: 3850, target: "check", action: proceed },
        { at: 5460, target: "check", action: proceed },
        { at: 7850, target: "choice0", action: () => select(0) },
        { at: 9250, target: "check", action: proceed },
        { at: 10900, target: "check", action: proceed },
      ]} />}
    </div>
  );
}
