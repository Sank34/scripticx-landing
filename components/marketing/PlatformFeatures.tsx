"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Check, Flame, MousePointer2, Pause, Play, RotateCcw, Shuffle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "@/components/ui/tabs";
import { links } from "@/config/links";
import { heading, textLink } from "./Studio";
import { PencilMark } from "./PencilMark";
import { useReducedMotion } from "./useReducedMotion";
import styles from "./PlatformFeatures.module.css";

const examples = {
  "MiniScript+": "n = 3\nWHILE n > 0\n  PRINT n\n  n = n - 1\nEND",
  Python: "n = 3\nwhile n > 0:\n    print(n)\n    n -= 1",
  "C++": '#include <iostream>\nint main() {\n  for(int n=3;n>0;--n)\n    std::cout<<n<<" ";\n}',
};

function Rocket({ launched }: { launched: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 170 210" className="w-full" fill="none" stroke="#12201e" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
      <path d="M12 169q44-6 146 0m-123 9h43m-22 8h68" stroke="#80b7a2" strokeWidth="2"/>
      <path d="M21 61q8-1 9-11 0 10 9 11-8 0-9 10-1-9-9-10Zm102-33q10-2 12-15 1 13 12 15-11 2-12 15-2-13-12-15Z" fill="#ffda70" strokeWidth="2"/>
      <path d="M138 70h12m-6-6v12M13 109h9m-4-5v10" stroke="#179f79"/>
      <g className={launched ? styles.launch : undefined}>
        <path d="M68 131q-5 17 18 31 18-21 13-31" fill="#ffcc5e"/>
        <path d="M57 92q-29 17-22 68l32-32m46-36q28 17 21 68l-32-32" fill="#65e5b3"/>
        <path d="m64 124-3 13h48l-4-13" fill="#55867b"/>
        <path d="M55 124Q43 49 85 12q40 37 29 112Z" fill="#fffdf3"/>
        <path d="M61 46q7-19 24-34 16 15 24 34-25 7-48 0Z" fill="#76edbe"/>
        <path d="M105 54q8 20 2 62" stroke="#c3dcd2" strokeWidth="6"/>
        <circle cx="84" cy="82" r="22" fill="#182826"/>
        <path d="m71 85 6-7 5 7m5 0 5-7 6 7" stroke="#8ff6cc" strokeWidth="4"/>
        <path d="m78 110 11 10m1-10-11 10" stroke="#14a87d"/>
      </g>
    </svg>
  );
}

export function Countdown({ ro }: { ro: boolean }) {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  const running = step > 0 && step < 5;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep(step + 1), step === 4 ? 1250 : 650);
    return () => clearTimeout(timer);
  }, [running, step]);

  return (
    <section className={styles.row}>
      <div>
        <h2 className={heading}>{ro ? "Începe cu " : "Start with "}<PencilMark>MiniScript+</PencilMark></h2>
        <p className={styles.copy}>{ro
          ? "Am creat MiniScript+ ca să poți scrie cod încă de la prima lecție. Vezi cum arată aceeași numărătoare inversă în trei limbaje."
          : "We built MiniScript+ so you can write code from your very first lesson. Compare the same countdown in three languages."}</p>
        <a href={links.examples} className={textLink + " mt-3"}>{ro ? "Mai multe exemple MiniScript+" : "More MiniScript+ examples"}</a>
      </div>
      <Tabs defaultValue="MiniScript+" className={styles.notebook}>
        <TabsList variant="segmented" className="w-full! bg-white" aria-label={ro ? "Limbaj" : "Language"}>
          {Object.keys(examples).map(lang => <TabsTrigger key={lang} value={lang} className="min-h-11 px-1">{lang}</TabsTrigger>)}
        </TabsList>
        <div className="relative my-5">
          <TabsPanels swipe>
            {Object.entries(examples).map(([lang, code]) => (
              <TabsContent forceMount key={lang} value={lang}>
                <pre className={styles.code}>{code.split(/(WHILE|PRINT|END|while|print|int|for|#include)/g).map((token, i) =>
                  i % 2 ? <b key={i} className="text-[#07644e]">{token}</b> : token)}</pre>
              </TabsContent>
            ))}
          </TabsPanels>
          <div className={styles.rocket}><Rocket launched={step === 4}/></div>
        </div>
        <div className="flex items-center justify-between gap-2">
          <Button className="h-11 min-w-24" disabled={running} onClick={() => setStep(reduced ? 5 : 1)}>
            {step === 5 ? <RotateCcw/> : <Play/>}{step === 5 ? (ro ? "Reia" : "Replay") : (ro ? "Rulează" : "Run")}
          </Button>
          <output className="font-mono text-lg font-bold">{step ? [3, 2, 1].slice(0, step).join("  ") : "…"} {step >= 4 && "🚀"}</output>
        </div>
      </Tabs>
    </section>
  );
}

const avatars = [
  ["mousey-astronaut", "Mousey", "Astronaut"],
  ["robotrix-skate", "Robotrix", "Skater"],
  ["mousey-sleep", "Mousey", "Sleepy"],
  ["robotrix-builder", "Robotrix", "Builder"],
];
const frames = [
  ["#88ebc5", "Mentă", "Mint"],
  ["#ffda78", "Galben", "Yellow"],
  ["#c9b8ff", "Lila", "Lilac"],
  ["#ffb9ac", "Coral", "Coral"],
];

export function ProfileLab({ ro }: { ro: boolean }) {
  const [avatar, setAvatar] = useState(0);
  const [frame, setFrame] = useState(0);
  const [file, name, edition] = avatars[avatar];
  return (
    <section className="overflow-hidden bg-[#e6f7ef]">
      <div className={styles.row}>
        <div className="contents lg:block lg:order-last">
          <div>
            <h2 className={heading}>{ro ? "Alege-ți" : "Pick your"}<br/><PencilMark stroke="wave">{ro ? "avatarul" : "avatar"}</PencilMark></h2>
            <p className={styles.copy}>{ro ? "Pe platformă câștigi puncte din probleme și daily challenges. Le poți folosi în shop pentru avatare și rame. Ce combinație ai alege?" : "Earn points from problems and daily challenges on the platform. Spend them on avatars and frames in the shop. Which pair would you pick?"}</p>
          </div>
          <div className="order-last lg:order-none">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-6">
              <div className="flex gap-2" role="group" aria-label="Avatar">
                {avatars.map(([id, mascot, style], i) => (
                  <button key={id} className={styles.choice} aria-label={mascot + " · " + style} aria-pressed={i === avatar} onClick={() => setAvatar(i)}>
                    <Image unoptimized src={'/brand/mascots/'+id+'.svg'} width={48} height={48} alt=""/>
                  </button>
                ))}
              </div>
              <div className="flex gap-1" role="group" aria-label={ro ? "Ramă" : "Frame"}>
                {frames.map(([color, label, english], i) => (
                  <button key={color} className={styles.swatch} aria-label={ro ? label : english} aria-pressed={frame === i} onClick={() => setFrame(i)}>
                    <span style={{ backgroundColor: color }}/>
                  </button>
                ))}
              </div>
            </div>
            <Button variant="ghost" className="mt-3 -ml-3 h-11" onClick={() => {
              setAvatar((avatar + 1 + Math.floor(Math.random() * (avatars.length - 1))) % avatars.length);
              setFrame((frame + 1 + Math.floor(Math.random() * (frames.length - 1))) % frames.length);
            }}><Shuffle/>{ro ? "Surprinde-mă" : "Surprise me"}</Button>
          </div>
        </div>
        <div className={styles.badgeScene}>
          <svg aria-hidden viewBox="0 0 500 360" fill="none" stroke="#14644e" strokeWidth="3" strokeLinecap="round" className="absolute inset-0 size-full">
            <path d="M100 245C-32 303 5 220 107 164M385 93C536 56 494 147 396 191" strokeDasharray="6 8"/>
            <path d="M34 134q19-3 21-26 3 22 21 26-19 5-21 26-3-21-21-26Zm390 108q14-3 16-21 3 18 16 21-13 3-16 21-2-18-16-21Z" fill="#ffdb74"/>
            <path d="m420 57 16-20m-8 33 32-6M80 274l-13 18m23-12-2 22"/>
          </svg>
          <div className={styles.badge} style={{ backgroundColor: frames[frame][0] }}>
            <div className="flex items-center justify-between border-b-2 border-current pb-3">
              <Image unoptimized src="/logo-text.svg" width={104} height={21} className="max-w-[52%]" alt="ScripticX"/>
              <span className="font-mono text-sm">ID / 0{avatar+1}</span>
            </div>
            <div className={styles.portrait}>
              <Image key={file} unoptimized src={'/brand/mascots/'+file+'.svg'} width={180} height={180} alt=""/>
            </div>
            <div className="flex items-center justify-between gap-2">
              <strong className="text-xl tracking-tight sm:text-2xl" aria-live="polite">{name}</strong>
              <span className="font-mono text-sm">{edition}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LiveShare({ ro }: { ro: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const visible = useInView(box, { amount: .25 });
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const toggle = paused ? (ro ? "Continuă" : "Resume") : (ro ? "Pauză" : "Pause");
  return (
    <div ref={box} className={"sx-brand-inverse " + styles.share} data-playing={visible && !paused && !reduced}>
      <div className="flex items-center justify-between border-b border-white/20 px-5 py-4 text-sm">
        <span className="font-mono">team.msp</span>
        <span className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#94f5cd]"/>Live Share</span>
      </div>
      <p className="sr-only">{ro ? "Mousey scrie PRINT tem. Robotrix corectează numele variabilei în team. Programul afișează Mousey & Robotrix." : "Mousey types PRINT tem. Robotrix corrects the variable name to team. The program prints Mousey & Robotrix."}</p>
      <div aria-hidden className={styles.pair}>
        <code>
          <span className={styles.codeLine}>
            <span>team = <span className="text-[#ffdf97]">&quot;Mousey&quot;</span></span>
            <i className={styles.beam}/>
          </span>
          <span className={styles.codeLine}>
            <span>team = team + <span className="text-[#ffdf97]">&quot; &amp; Robotrix&quot;</span></span>
            <i className={styles.beam}/>
          </span>
          <span className={styles.codeLine}>
            <span><b>PRINT</b> te<mark className={styles.insert}>a</mark><span className={styles.shift}>m</span></span>
            <i className={styles.typo}/>
            <i className={styles.beam}/>
          </span>
        </code>
        <div className={styles.mouse}><MousePointer2/><span>Mousey</span></div>
        <div className={styles.bot}><MousePointer2/><span>Robotrix</span></div>
      </div>
      <div className={styles.result}>
        <div aria-hidden className="grid font-mono text-sm">
          <span className={styles.prompt}>› _</span>
          <span className={styles.error}>{ro ? "Unde e „a”?" : "Missing an ‘a’?"}</span>
          <span className={styles.output}>Mousey &amp; Robotrix</span>
        </div>
        {!reduced && <Button variant="ghost" size="icon" className="size-11 hover:bg-white/10 hover:text-white" aria-label={toggle} title={toggle} onClick={() => setPaused(!paused)}>
          {paused ? <Play/> : <Pause/>}
        </Button>}
      </div>
    </div>
  );
}

const comparisons = [
  { sign: ">", test: (n: number) => n > 10 },
  { sign: ">=", test: (n: number) => n >= 10 },
  { sign: "==", test: (n: number) => n === 10 },
];
const inputs = [9, 10, 11];

export function DailyChallenge({ ro }: { ro: boolean }) {
  const [answer, setAnswer] = useState<number>();
  const comparison = answer === undefined ? null : comparisons[answer];
  const failed = inputs.find(n => comparison && comparison.test(n) !== (n >= 10));
  const solved = !!comparison && failed === undefined;
  const hint = !comparison ? (ro ? "Alege operatorul potrivit." : "Pick the right operator.")
    : solved ? (ro ? "3/3 teste trecute. +10 puncte!" : "3/3 tests passed. +10 points!")
    : ro ? "Încearcă din nou cu n = " + failed + "." : "Try again with n = " + failed + ".";

  return (
    <div className="max-w-md">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-2xl font-semibold tracking-tight">Daily challenge</h3>
        <span className="text-sm text-muted-foreground">Demo</span>
      </div>
      <p className="mt-3 leading-6 text-muted-foreground">{ro ? "Robotrix are nevoie de cel puțin 10 puncte ca să treacă de nivel." : "Robotrix needs at least 10 points to level up."}</p>
      <div className="my-4 flex flex-wrap items-center gap-2 font-mono" role="group" aria-label={ro ? "Alege operatorul" : "Pick an operator"}>
        <span>n</span>
        {comparisons.map(({ sign }, i) => (
          <Button key={sign} aria-pressed={i === answer}
            className="h-11 min-w-12 bg-white/10 text-base text-white hover:bg-white/20 aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:hover:bg-primary"
            onClick={() => setAnswer(i)}>{sign}</Button>
        ))}
        <span>10</span>
      </div>
      <div className="flex items-center gap-3 border-y border-white/20 py-2 text-sm sm:gap-5">
        {inputs.map(n => (
          <span key={n} className="inline-flex items-center gap-1">
            {!comparison ? <span className="size-4 rounded-full border border-white/40"/> :
              failed === n ? <X className="size-4 text-[#ff988b]"/> : <Check className="size-4 text-primary"/>}
            {n}
          </span>
        ))}
        <span className="ml-auto flex items-center gap-1 font-medium">
          <Flame key={String(solved)} className={solved ? "size-5 fill-amber-400 text-amber-400 motion-safe:animate-in motion-safe:zoom-in" : "size-5 text-amber-300"}/>
          {solved ? 7 : 6} {ro ? "zile" : "days"}
        </span>
      </div>
      <div className="flex items-center justify-between gap-1">
        <span role="status" className="text-sm text-primary">{hint}</span>
        <Button size="icon" variant="ghost" className="size-11 hover:bg-white/10 hover:text-white" aria-label={ro ? "Reia provocarea" : "Retry challenge"} onClick={() => setAnswer(undefined)}><RotateCcw/></Button>
      </div>
    </div>
  );
}
