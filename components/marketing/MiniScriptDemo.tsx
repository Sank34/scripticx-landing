"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Heart, Pause, Play, RotateCcw, StepForward } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const target = 5;

// Each frame records the next instruction and the value after the previous one.
function loopFrames(limit: number) {
  const frames = [{ line: 0, position: 0 }];
  for (let position = 0; position < limit; position++) {
    frames.push(
      { line: 1, position },
      { line: 2, position },
      { line: 3, position: position + 1 },
    );
  }
  frames.push(
    { line: 1, position: limit },
    { line: 4, position: limit },
    { line: 5, position: limit },
  );
  return frames;
}

export default function MiniScriptDemo({ romanian, active = true }: { romanian: boolean; active?: boolean }) {
  const [value, setValue] = useState("3");
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const reduced = useReducedMotion();
  const valid = /^[0-8]$/.test(value);
  const frames = loopFrames(valid ? Number(value) : 0);
  const { position, line } = frames[step];
  const finished = step === frames.length - 1;
  const playing = running && !finished;

  useEffect(() => {
    if (!active || !playing) return;
    const timer = window.setTimeout(() => setStep(step + 1), 230);
    return () => window.clearTimeout(timer);
  }, [active, playing, step]);

  function run() {
    if (reduced) {
      setStep(frames.length - 1);
      setRunning(false);
      return;
    }
    if (finished) setStep(0);
    setRunning(!playing);
  }

  function reset() {
    setRunning(false);
    setStep(0);
  }
  const feedback = position === target
    ? (romanian ? "Ați făcut cunoștință!" : "You found each other!")
    : position < target
      ? (romanian ? "Mai ai puțin!" : "A little further!")
      : (romanian ? "Ai trecut de el!" : "You went past!");
  const variable = romanian ? "pas" : "step";
  const limitLabel = romanian ? "Număr de pași de la 0 la 8" : "Steps from 0 to 8";
  const code = [
    <span key="init">{variable} = 0</span>,
    <span key="condition">
      <strong className="text-emerald-300">WHILE</strong> {variable} &lt;{" "}
      <Input
        aria-label={limitLabel}
        aria-invalid={!valid}
        type="text"
        inputMode="numeric"
        maxLength={1}
        value={value}
        onFocus={event => event.target.select()}
        onChange={event => {
          setValue(event.target.value);
          reset();
        }}
        className="inline-flex size-11 border-emerald-300 bg-emerald-300/10 p-0 text-center font-mono text-base font-semibold text-emerald-200"
      />
    </span>,
    <span key="move" className="pl-4">{variable} = {variable} + 1</span>,
    <strong key="end" className="text-emerald-300">END</strong>,
    <span key="print"><strong className="text-emerald-300">PRINT</strong> {variable}</span>,
  ];

  return (
    <div data-mouse-game className="sx-brand-inverse relative min-w-0 overflow-hidden rounded-2xl border-2 border-background bg-background text-foreground">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 p-2 sm:px-5 sm:py-3">
        <span className="font-mono text-sm max-[380px]:sr-only">robot.msp</span>
        <div className="flex gap-2 max-[360px]:gap-1">
          <Button className="min-h-11 cursor-pointer" disabled={!valid} onClick={run}>
            {playing ? <Pause /> : <Play />}
            {playing ? (romanian ? "Pauză" : "Pause") : (romanian ? "Rulează" : "Run")}
          </Button>
          <Button variant="ghost" className="min-h-11 cursor-pointer hover:bg-white/10" disabled={!valid || finished || playing} onClick={() => setStep(step + 1)}>
            <StepForward />{romanian ? "Pas" : "Step"}
          </Button>
          <Button variant="ghost" size="icon" className="size-11 cursor-pointer hover:bg-white/10" aria-label={romanian ? "Reia de la început" : "Restart"} onClick={reset}>
            <RotateCcw />
          </Button>
        </div>
      </div>
      <div className="py-2 sm:py-3 font-mono text-sm sm:text-base">
        {code.map((instruction, index) => (
          <div key={instruction.key} className={`flex min-h-7 sm:min-h-8 items-center gap-4 px-4 ${index === line ? "bg-emerald-300/15" : ""}`}>
            <span className="text-xs text-white/65" aria-hidden="true">{index + 1}</span>
            {instruction}
          </div>
        ))}
      </div>
      <div className="border-t border-white/15 px-4 py-3 text-sm text-emerald-200" role="status" aria-live={playing ? "off" : "polite"}>
        {!valid ? limitLabel : finished
          ? `${romanian ? "Consolă" : "Console"}: ${position} · ${feedback}`
          : `${romanian ? "Linia" : "Line"} ${line + 1} · ${variable} = ${step ? position : "?"}`}
      </div>
      <div className="studio-track relative bg-white" aria-hidden="true">
        {finished && position === target && (
          <Heart className="absolute bottom-1/2 left-[67%] size-6 fill-emerald-300 text-emerald-900 motion-safe:animate-in motion-safe:zoom-in" />
        )}
        <Image data-mouse-stop src="/brand/mascota-soricel.png" width={402} height={677} alt=""
          className="absolute bottom-2 max-h-12 w-1/9 object-contain" style={{ left: `${target * 100 / 9}%` }} />
        <Image src="/brand/mascota-robotel.png" width={1355} height={1212} alt=""
          className="absolute max-h-12 w-1/9 object-contain motion-safe:transition-[left,bottom] motion-safe:duration-300"
          style={{ left: `${position * 100 / 9}%`, bottom: position === target ? "50%" : "8%" }} />
      </div>
    </div>
  );
}
