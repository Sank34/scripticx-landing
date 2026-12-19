"use client";

import { useEffect, useState } from "react";
import { Pause, Play, Shuffle, StepForward } from "lucide-react";
import { Button } from "@/components/ui/button";
import { sortFrames } from "@/lib/playground";
import styles from "./playground.module.css";

function race(values: number[]) {
  return [
    { name: "Bubble sort", frames: sortFrames(values, "bubble") },
    { name: "Selection sort", frames: sortFrames(values, "selection") },
  ];
}

export function SortingRace({ ro, active }: { ro: boolean; active: boolean }) {
  const [tracks, setTracks] = useState(() => race([7, 3, 5, 1, 8, 2, 6, 4]));
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const end = Math.max(...tracks.map(track => track.frames.length)) - 1;
  useEffect(() => {
    if (!active || !playing) return;
    const timer = setTimeout(() => {
      setStep(step + 1);
      if (step + 1 === end) setPlaying(false);
    }, 280);
    return () => clearTimeout(timer);
  }, [active, playing, step, end]);

  function shuffle() {
    const values = [...tracks[0].frames[0].bars];
    for (let i = values.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [values[i], values[j]] = [values[j], values[i]];
    }
    setPlaying(false);
    setStep(0);
    setTracks(race(values));
  }

  return (
    <div className={styles.experiment}>
      <div>
        <h3 className={styles.title}>{ro ? "Cine mută mai puțin?" : "Who makes fewer swaps?"}</h3>
        <p className={styles.copy}>{ro
          ? "Bubble sort compară vecinii. Selection sort caută cel mai mic număr rămas și îl pune la locul lui. La fiecare pas, ambii algoritmi compară câte două numere."
          : "Bubble sort compares neighbours. Selection sort looks for the smallest remaining number and puts it in place. Each step gives both algorithms one comparison."}</p>
        <div className="flex flex-wrap gap-2 max-[359px]:[&_svg]:hidden">
          <Button className="min-h-11 cursor-pointer" onClick={() => {
            if (step === end) setStep(0);
            setPlaying(!playing);
          }}>
            {playing ? <Pause /> : <Play />}
            {playing ? (ro ? "Pauză" : "Pause") : step === end ? (ro ? "Reia" : "Replay") : "Start"}
          </Button>
          <Button className="min-h-11 cursor-pointer border-input" variant="outline" disabled={playing || step === end} onClick={() => setStep(step + 1)}>
            <StepForward />{ro ? "Pas" : "Step"}
          </Button>
          <Button className="min-h-11 cursor-pointer" variant="ghost" onClick={shuffle}>
            <Shuffle />{ro ? "Amestecă" : "Shuffle"}
          </Button>
        </div>
      </div>
      <div className="space-y-6" aria-live={playing ? "off" : "polite"}>
        {tracks.map(({ name, frames }) => {
          const index = Math.min(step, frames.length - 1);
          const { bars, swaps, pair } = frames[index];
          return (
            <figure key={name}>
              <figcaption className="mb-3 flex flex-wrap items-baseline justify-between gap-1">
                <strong className="text-lg tracking-tight">{name}</strong>
                <span className="text-muted-foreground tabular-nums">{ro ? `Comparații ${index} · Schimburi ${swaps}` : `Comparisons ${index} · Swaps ${swaps}`}</span>
              </figcaption>
              <div className="relative h-24 border-b-2 border-foreground sm:h-36">
                {bars.map((value, i) => (
                  <span key={value} className="absolute bottom-0 flex w-[11%] justify-center rounded-t-md border-2 border-b-0 border-foreground pt-1 font-mono font-semibold motion-safe:transition-[left,background-color] motion-safe:duration-200"
                    style={{ left: (i * 12.5 + .75) + "%", height: (value * 10 + 19) + "%",
                      background: index === frames.length - 1 ? "var(--marker)" : pair.includes(i) ? "#ffc76c" : "var(--secondary)" }}>{value}</span>
                ))}
              </div>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
