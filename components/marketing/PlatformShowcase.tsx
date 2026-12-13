"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight, Code2, Network, BookOpenCheck, Pause, Play, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useReducedMotion } from "./useReducedMotion";
import type { SiteLocale } from "@/config/languages";
import { links } from "@/config/links";
import EditorScene from "@/components/platform/EditorScene";
import QuizScene from "@/components/platform/QuizScene";

const GraphScene = dynamic(() => import("@/components/platform/GraphScene"), {
  ssr: false,
  loading: () => <div className="h-[37rem] bg-[#0a0a0a] md:h-[29rem]" />,
});
const scenes = [
  { id: "editor", icon: Code2, component: EditorScene, href: links.editor, ro: "Editor", en: "Editor" },
  { id: "graphs", icon: Network, component: GraphScene, href: links.graphs, ro: "Grafuri", en: "Graphs" },
  { id: "quiz", icon: BookOpenCheck, component: QuizScene, href: links.learn, ro: "Quiz", en: "Quiz" },
];

export default function PlatformShowcase({ locale }: { locale: SiteLocale }) {
  const ro = locale === "ro";
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { amount: .45 });
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [playback, setPlayback] = useState<"auto" | "play" | "pause" | "done">("auto");
  const [manual, setManual] = useState<string[]>([]);
  const [versions, setVersions] = useState<Record<string, number>>({});
  const current = scenes[index];
  const handsOn = manual.includes(current.id);
  const playing = !handsOn && (playback === "play" || (playback === "auto" && !reduced));
  const finished = playback === "done";
  const replay = finished && manual.length === 0;

  function interact() {
    setManual(previous => previous.includes(current.id) ? previous : [...previous, current.id]);
  }

  function restart() {
    if (replay) setIndex(0);
    setVersions(previous => ({ ...previous, [current.id]: (previous[current.id] ?? 0) + 1 }));
    setManual(previous => previous.filter(key => key !== current.id));
    setPlayback(reduced ? "pause" : "play");
  }

  function advance() {
    if (index + 1 === scenes.length || manual.includes(scenes[index + 1].id)) {
      setPlayback("done");
      return;
    }
    setIndex(index + 1);
  }

  const reset = replay ? (ro ? "Reia turul" : "Replay tour") : (ro ? "Resetează exemplul" : "Reset example");
  const toggle = playing ? (ro ? "Pauză" : "Pause") : (ro ? "Pornește turul" : "Play tour");

  return (
    <Tabs id="platform-showcase" value={current.id} data-tour=""
      onValueChange={value => {
        setIndex(scenes.findIndex(scene => scene.id === value));
        if (finished) setPlayback("auto");
      }}
      className="relative mx-auto max-w-[70rem] gap-0">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
        <TabsList aria-label={ro ? "Demonstrații ScripticX" : "ScripticX demos"}
          className="h-auto! max-w-full gap-1 rounded-xl border bg-white p-1">
          {scenes.map(({ id, icon: Icon, ...scene }) => (
            <TabsTrigger key={id} value={id}
              className="min-h-11 cursor-pointer gap-2 rounded-lg px-2 text-foreground data-active:bg-foreground data-active:text-white! max-[355px]:px-1 sm:px-6 sm:text-base">
              <Icon className="hidden sm:block" />{scene[locale]}
            </TabsTrigger>
          ))}
        </TabsList>
        <div className="flex items-center gap-1">
          <Button size={replay ? "default" : "icon"} variant="outline" aria-label={reset} title={reset} onClick={restart}
            className={replay ? "h-11 cursor-pointer rounded-full bg-white max-sm:w-11" : "size-11 cursor-pointer rounded-full bg-white"}>
            <RotateCcw />{replay && <span className="hidden sm:inline">{reset}</span>}
          </Button>
          {!handsOn && !finished && (
            <Button size="icon" aria-label={toggle} title={toggle} onClick={() => setPlayback(playing ? "pause" : "play")}
              className="size-11 cursor-pointer rounded-full">{playing ? <Pause /> : <Play />}</Button>
          )}
        </div>
      </div>
      <div ref={stage} className="relative min-w-0 overflow-hidden rounded-2xl border-4 border-foreground bg-[#111] shadow-[6px_7px_0_var(--marker)]">
        {scenes.map(({ id, component: Scene }) => (
          <TabsContent key={id} value={id} forceMount tabIndex={-1}
            onPointerDownCapture={event => { if (event.pointerType !== "touch") interact(); }}
            onClickCapture={interact} onKeyDownCapture={interact} onFocusCapture={interact}
            className="relative min-w-0 overflow-hidden bg-white text-foreground data-[state=inactive]:hidden">
            {(id === current.id || manual.includes(id)) && (
              <Scene key={versions[id] ?? 0} locale={locale} playing={playing && visible && id === current.id}
                manual={manual.includes(id) || finished} onEnd={advance} />
            )}
          </TabsContent>
        ))}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 bg-[#111f1c] px-4 py-2 text-sm text-white sm:px-6">
          <span className="inline-flex items-center gap-2 text-emerald-100 max-sm:text-xs">
            <span className="size-2 rounded-full bg-(--marker)" />
            {handsOn || finished ? (ro ? "Tu ai controlul" : "You’re in control") :
              playing ? (ro ? "Apasă în demo ca să preiei controlul" : "Click inside to take over") :
              (ro ? "Tur în pauză" : "Tour paused")}
          </span>
          <a className="inline-flex min-h-11 items-center gap-1 font-semibold hover:underline" href={current.href}>
            {ro ? "Deschide în aplicație" : "Open in app"}<ArrowUpRight className="size-4" />
          </a>
        </div>
        <div key={current.id + (versions[current.id] ?? 0)} data-progress className="h-1 origin-left bg-(--marker)" style={{ transform: "scaleX(0)" }} hidden={handsOn || finished} />
      </div>
    </Tabs>
  );
}
