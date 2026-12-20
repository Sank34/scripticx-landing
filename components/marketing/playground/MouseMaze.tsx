"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Eraser, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { columns, rows, start, goal, shortestPath } from "@/lib/playground";
import styles from "./playground.module.css";

const blocks = [14, 25, 36, 47, 49, 50, 51, 52, 40, 29, 18, 60, 16, 23, 62];
const cells = Array.from({ length: rows * columns }, (_, cell) => cell);

export function MouseMaze({ ro }: { ro: boolean }) {
  const [walls, setWalls] = useState(() => new Set(blocks));
  const [focus, setFocus] = useState(start + 1);
  const [arrived, setArrived] = useState(false);
  const robot = useRef<HTMLDivElement>(null);
  const path = shortestPath(walls);

  function resetRobot() {
    robot.current?.getAnimations().forEach(animation => animation.cancel());
    setArrived(false);
  }

  function run() {
    resetRobot();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setArrived(true);
      return;
    }
    const journey = robot.current?.animate(path.map(cell => ({
      transform: `translate(${(cell % columns - start % columns) * 100}%,${(Math.floor(cell / columns) - Math.floor(start / columns)) * 100}%)`,
    })), { duration: (path.length - 1) * 150, fill: "forwards" });
    if (journey) journey.onfinish = () => setArrived(true);
  }

  function toggle(cell: number) {
    resetRobot();
    const next = new Set(walls);
    if (next.has(cell)) next.delete(cell);
    else next.add(cell);
    setWalls(next);
  }

  return (
    <div className={styles.experiment}>
      <div>
        <h3 className={styles.title}>{ro ? "Pe unde o luăm?" : "Which way to the mouse?"}</h3>
        <p className={styles.copy}>{ro
          ? "Apasă pe pătrățele ca să pui sau să scoți ziduri. Roboțelul caută cel mai scurt drum prin parcurgere în lățime (BFS). Pe diagonală ar fi prea simplu :P"
          : "Tap a square to add or remove a wall. The robot uses breadth-first search (BFS) to find the shortest path. Going diagonally would be too easy :P"}</p>
        <div className="flex flex-wrap gap-2">
          <Button className="min-h-11 cursor-pointer" disabled={!path.length} onClick={run}>
            <Play className="max-[359px]:hidden" />{ro ? "Pornește" : "Run"}
          </Button>
          <Button className="min-h-11 cursor-pointer border-input" variant="outline" onClick={() => { resetRobot(); setWalls(new Set()); }}>
            <Eraser className="max-[359px]:hidden" />{ro ? "Șterge zidurile" : "Clear walls"}
          </Button>
          <Button className="size-11 cursor-pointer" variant="ghost" size="icon"
            aria-label={ro ? "Resetează labirintul" : "Reset maze"} onClick={() => { resetRobot(); setWalls(new Set(blocks)); }}>
            <RotateCcw />
          </Button>
        </div>
      </div>
      <div>
        <div className={styles.maze} style={{ gridTemplateColumns: `repeat(${columns},1fr)` }}
          role="group" aria-label={ro ? "Labirint. Folosește săgețile și spațiu." : "Maze. Use arrow keys and space."}>
          {cells.map(cell => {
            const x = cell % columns, y = Math.floor(cell / columns);
            if (cell === start || cell === goal) return (
              <div key={cell} className="relative bg-[var(--paper)]">
                <div ref={cell === start ? robot : null} className={`pointer-events-none absolute inset-0 z-10 rounded-full bg-[var(--paper)] ${cell === start && arrived ? "invisible" : ""}`}>
                  {cell === goal && arrived && (
                    <Image fill sizes="64px" className="-translate-x-1/4 scale-[.68] object-contain" src="/brand/mascota-robotel.png" alt="Robot" />
                  )}
                  <Image fill sizes="64px" className={`object-contain ${cell === goal && arrived ? "translate-x-1/4 scale-[.68]" : ""}`}
                    alt={cell === start ? "Robot" : ro ? "Șoricel" : "Mouse"}
                    src={cell === start ? "/brand/mascota-robotel.png" : "/brand/mascota-soricel.png"} />
                </div>
              </div>
            );
            return (
              <button key={cell} type="button" className={styles.tile} tabIndex={cell === focus ? 0 : -1}
                aria-label={ro ? `Rând ${y + 1}, coloană ${x + 1}` : `Row ${y + 1}, column ${x + 1}`}
                aria-pressed={walls.has(cell)} onClick={() => toggle(cell)} onFocus={() => setFocus(cell)}
                onKeyDown={event => {
                  const delta = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns }[event.key];
                  if (!delta) return;
                  event.preventDefault();
                  let next = cell + delta;
                  if (next === start || next === goal) next += delta;
                  if (Math.abs(delta) === 1 && Math.floor(next / columns) !== y) return;
                  const target = event.currentTarget.parentElement?.children[next];
                  if (target instanceof HTMLButtonElement) target.focus();
                }} />
            );
          })}
          <svg aria-hidden className="pointer-events-none absolute inset-0 size-full" viewBox={`0 0 ${columns} ${rows}`}>
            <polyline key={path.join()} points={path.map(i => `${i % columns + .5},${Math.floor(i / columns) + .5}`).join(" ")}
              fill="none" stroke="#06805e" strokeWidth=".11" strokeLinecap="round" strokeLinejoin="round" strokeDasharray=".17 .23" />
          </svg>
        </div>
        <output className="mt-4 block text-right text-base font-semibold tabular-nums">
          {arrived && (ro ? "Am ajuns! " : "Found you! ")}
          {path.length ? (ro ? `Drum minim · ${path.length - 1} pași` : `Shortest path · ${path.length - 1} steps`)
            : ro ? "Drum blocat. Scoate un zid." : "Path blocked. Remove a wall."}
        </output>
      </div>
    </div>
  );
}
