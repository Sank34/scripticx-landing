"use client";

import { useRef, useState, type PointerEvent } from "react";
import { Check, PencilLine, Trash2, Undo2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Guide, type SceneProps } from "./Guide";

const pens = [
  { ink: "#84efc2", ro: "Mentă", en: "Mint" },
  { ink: "#ffcf69", ro: "Galben", en: "Yellow" },
  { ink: "#d1b3ff", ro: "Lila", en: "Lilac" },
];

type Stroke = { ink: string; points: string };

export default function WhiteboardScene({ locale, playing, manual, onEnd }: SceneProps) {
  const ro = locale === "ro";
  const [ink, setInk] = useState(pens[0].ink);
  const [lines, setLines] = useState<Stroke[]>([]);
  const board = useRef<SVGSVGElement>(null);
  const decision = useRef<HTMLDivElement>(null);
  const pointer = useRef<number | null>(null);

  // The guide and the pen draw on the same board. Keep points relative to its
  // bounds so that annotations stay on their branches across screen sizes.
  function draw(x: number, y: number, start = false) {
    const rect = board.current?.getBoundingClientRect();
    if (!rect?.width || !rect.height) return;
    const point = Math.round(x * 1000 / rect.width) + "," + Math.round(y * 1000 / rect.height);
    setLines(previous => {
      const last = previous.at(-1);
      if (start || !last) return [...previous, { ink, points: point + " " + point }];
      return [...previous.slice(0, -1), { ...last, points: last.points + " " + point }];
    });
  }

  function branchStart() {
    const rect = board.current?.getBoundingClientRect();
    const box = decision.current?.getBoundingClientRect();
    if (rect && box) return { x: box.left - rect.left - 2, y: rect.height * .47 };
  }

  function paint(event: PointerEvent<SVGSVGElement>, start: boolean) {
    if (start) {
      if (!event.isPrimary || event.button !== 0) return;
      pointer.current = event.pointerId;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    if (pointer.current !== event.pointerId) return;
    const rect = event.currentTarget.getBoundingClientRect();
    draw(event.clientX - rect.left, event.clientY - rect.top, start);
  }

  return (
    <div className="relative flex h-full flex-col overflow-hidden">
      <div className="flex items-center justify-between border-b px-1 py-2 sm:px-4">
        <div className="flex items-center" role="group" aria-label={ro ? "Culoarea creionului" : "Pen colour"}>
          <PencilLine className="mr-3 hidden size-4 sm:block" />
          {pens.map(pen => (
            <Button key={pen.ink} variant="ghost" size="icon" className="size-11 cursor-pointer"
              aria-pressed={ink === pen.ink} aria-label={pen[locale]} title={pen[locale]}
              data-aim={pen.en} onClick={() => setInk(pen.ink)}>
              <span className="grid size-6 place-items-center rounded-full text-black" style={{ backgroundColor: pen.ink }}>
                {ink === pen.ink && <Check/>}
              </span>
            </Button>
          ))}
        </div>
        <div className="flex">
          <Button size="icon" variant="ghost" className="size-11 cursor-pointer" disabled={!lines.length}
            aria-label={ro ? "Anulează ultima linie" : "Undo last stroke"} onClick={() => setLines(old => old.slice(0, -1))}><Undo2/></Button>
          <Button size="icon" variant="ghost" className="size-11 cursor-pointer" disabled={!lines.length}
            aria-label={ro ? "Șterge desenul" : "Clear drawing"} onClick={() => setLines([])}><Trash2/></Button>
        </div>
      </div>
      <p className="px-3 pt-4 text-center text-sm text-muted-foreground">
        {ro ? "Trasează drumul prin schemă pentru n = 8." : "Draw the path for n = 8."}
      </p>
      <div className="relative m-2 min-h-0 flex-1 select-none bg-[radial-gradient(#ffffff26_1px,transparent_1px)] bg-size-[20px_20px] font-mono">
        <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#85958e">
          <path vectorEffect="non-scaling-stroke" strokeWidth="2" d="M50 14V47M50 47H24V78M50 47H76V78"/>
        </svg>
        <div className="absolute top-[14%] left-1/2 -translate-1/2 -rotate-3 rounded-sm bg-[#ffdd88] px-5 py-3 text-base font-semibold text-black">n = 8</div>
        <div ref={decision} className="absolute top-[47%] left-1/2 -translate-1/2 rounded-lg border border-white/40 bg-[#222] px-2 py-3 whitespace-nowrap sm:px-6">n % 2 == 0</div>
        <span className="absolute top-[55%] left-[26%] text-[#84efc2]">{ro ? "Da" : "Yes"}</span>
        <span className="absolute top-[55%] right-[26%] text-[#ffcf69]">{ro ? "Nu" : "No"}</span>
        <div className="absolute top-[78%] left-[24%] -translate-1/2 rotate-3 rounded-sm bg-[#94f5cd] px-4 py-3 font-semibold text-black">{ro ? "Par" : "Even"}</div>
        <div className="absolute top-[78%] left-[76%] -translate-1/2 -rotate-3 rounded-sm bg-[#d1b3ff] px-4 py-3 font-semibold text-black">{ro ? "Impar" : "Odd"}</div>
        <svg ref={board} viewBox="0 0 1000 1000" preserveAspectRatio="none"
          className="absolute inset-0 size-full touch-none cursor-crosshair"
          data-aim="board" aria-label={ro ? "Tablă de desen" : "Drawing board"}
          onPointerDown={event => paint(event, true)} onPointerMove={event => paint(event, false)}
          onLostPointerCapture={() => { pointer.current = null; }}>
          {lines.map(({ ink, points }, index) => (
            <polyline key={index} points={points} fill="none" stroke={ink} strokeWidth="4"
              vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round"/>
          ))}
        </svg>
      </div>
      {!manual && <Guide playing={playing} onEnd={onEnd} duration={6600} cues={[
        { at: 800, target: "Yellow", action: () => setInk(pens[1].ink) },
        { at: 1800, target: "board", offset: [.5, .22] },
        { at: 2350, target: "board", offset: [.5, .395], move: draw },
        { at: 3050, target: "board", position: branchStart, action: () => {
          const start = branchStart();
          if (start) draw(start.x, start.y, true);
        } },
        { at: 3500, target: "board", offset: [.24, .47], move: draw },
        { at: 4150, target: "board", offset: [.24, .70], move: draw },
        { at: 4350, target: "board", offset: [.205, .65], move: draw },
        { at: 4550, target: "board", offset: [.24, .70], move: draw },
        { at: 4750, target: "board", offset: [.275, .65], move: draw },
        { at: 5600, target: "board", offset: [.4, .85] },
      ]}/>}
    </div>
  );
}
