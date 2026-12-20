"use client";

import dynamic from "next/dynamic";
import { useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "framer-motion";
import { ArrowUpRight, Code2, Network, Presentation, BookOpenCheck, Pause, Play, RotateCcw, PanelLeft, Route, ListChecks, BookOpen } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "@/components/ui/tabs";
import { useReducedMotion } from "./useReducedMotion";
import type { SiteLocale } from "@/config/languages";
import { links } from "@/config/links";
import EditorScene from "@/components/platform/EditorScene";
import WhiteboardScene from "@/components/platform/WhiteboardScene";
import QuizScene from "@/components/platform/QuizScene";

const GraphScene = dynamic(() => import("@/components/platform/GraphScene"), {
  ssr: false,
  loading: () => <div className="h-full bg-[#0a0a0a]" />,
});
const scenes = [
  { id: "editor", icon: Code2, component: EditorScene, href: links.editor, ro: "Editor", en: "Editor" },
  { id: "quiz", icon: BookOpenCheck, component: QuizScene, href: links.learn, ro: "Quiz", en: "Quiz" },
  { id: "graphs", icon: Network, component: GraphScene, href: links.graphs, ro: "Grafuri", en: "Graphs" },
  { id: "whiteboard", icon: Presentation, component: WhiteboardScene, href: links.platform, ro: "Whiteboard", en: "Whiteboard" },
];

const sidebarLayout = () => window.matchMedia("(min-width: 48rem)");
function watchLayout(notify: () => void) {
  const media = sidebarLayout();
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
}

export default function PlatformShowcase({ locale, active }: { locale: SiteLocale; active: boolean }) {
  const ro = locale === "ro";
  const stage = useRef<HTMLDivElement>(null);
  const visible = useInView(stage, { amount: .25, margin: "-64px 0px 0px 0px" });
  const reduced = useReducedMotion();
  const vertical = useSyncExternalStore(watchLayout, () => sidebarLayout().matches, () => false);
  const [collapsed, setCollapsed] = useState(false);
  const [index, setIndex] = useState(0);
  const [playback, setPlayback] = useState<"auto" | "play" | "pause" | "done">("auto");
  const [manual, setManual] = useState<string[]>([]);
  const [versions, setVersions] = useState<Record<string, number>>({});
  const current = scenes[index];
  const handsOn = manual.includes(current.id);
  const playing = !handsOn && (playback === "play" || (playback === "auto" && !reduced));
  const finished = playback === "done";
  const replay = finished && manual.length === 0;
  const next = scenes[index + 1];
  const nextTarget = next && !manual.includes(next.id) ? next.id : undefined;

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
    if (!nextTarget) {
      setPlayback("done");
      return;
    }
    setIndex(index + 1);
  }

  const reset = replay ? (ro ? "Reia turul" : "Replay tour") : (ro ? "Resetează exemplul" : "Reset example");
  const toggle = playing ? (ro ? "Pauză" : "Pause") : (ro ? "Pornește turul" : "Play tour");

  const resources = [
    { href: links.learn, icon: Route, label: ro ? "Lecții" : "Lessons" },
    { href: links.examples, icon: BookOpen, label: ro ? "Exemple" : "Examples" },
    { href: links.platform + "/problems", icon: ListChecks, label: ro ? "Probleme" : "Problems" },
  ];

  return (
    <div ref={stage} className="dark relative mx-auto max-w-[75rem] overflow-hidden rounded-2xl border border-black bg-sidebar text-foreground shadow-[0_16px_40px_-20px_#0e302760]">
      <Tabs id="platform-showcase" value={current.id} data-tour="" orientation={vertical ? "vertical" : "horizontal"}
        onValueChange={value => {
          setIndex(scenes.findIndex(scene => scene.id === value));
          if (finished) setPlayback("auto");
        }}
        className="gap-0 md:data-horizontal:flex-row">
        <aside className={collapsed ? "md:w-16" : "md:w-[12rem] lg:w-[13.5rem]"}>
          <div className="hidden h-16 items-center gap-3 px-4 md:flex">
            <Image src="/logoSCX.svg" width={32} height={32} alt="ScripticX" className="size-8 rounded-lg border border-black/15 bg-white p-1 invert" />
            {!collapsed && <div className="text-sm font-semibold">ScripticX
              <div className="text-xs font-normal text-muted-foreground">{ro ? "Spațiu de lucru" : "Student workspace"}</div>
            </div>}
          </div>
          <div className="px-2 py-2 md:py-4">
            {!collapsed && <div className="mb-2 hidden px-3 text-xs text-muted-foreground md:block">{ro ? "Tur interactiv" : "Interactive tour"}</div>}
            <TabsList indicatorClassName="rounded-lg bg-white/10" aria-label={ro ? "Demonstrații ScripticX" : "ScripticX demos"}
              className="h-auto! w-full gap-1 rounded-none bg-transparent p-0 md:flex-col">
              {scenes.map(({ id, icon: Icon, ...scene }) => (
                <TabsTrigger key={id} value={id} data-aim={id} title={scene[locale]} aria-label={scene[locale]}
                  className="min-h-11 w-full cursor-pointer gap-2 rounded-lg px-1 text-[13px] max-[370px]:text-xs max-[370px]:px-1 max-[480px]:w-auto max-[480px]:flex-auto text-foreground! hover:bg-white/5 data-active:bg-white/10 md:justify-start md:px-3 md:text-sm">
                  <Icon className="max-[480px]:hidden" /><span className={collapsed ? "md:hidden" : ""}>{scene[locale]}</span>
                </TabsTrigger>
              ))}
            </TabsList>
            {!collapsed && <div className="mt-7 hidden md:block">
              <div className="mb-2 px-3 text-xs text-muted-foreground">{ro ? "Pe platformă" : "On the platform"}</div>
              {resources.map(({ label, href, icon: Icon }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                  className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm hover:bg-white/5">
                  <Icon className="size-4" />{label}<ArrowUpRight className="ml-auto size-3.5 text-muted-foreground" />
                </a>
              ))}
            </div>}
          </div>
        </aside>
        <div className="min-w-0 flex-1 bg-background md:my-2 md:mr-2 md:rounded-xl">
          <div className="flex items-center justify-between gap-1 border-b px-2 text-sm sm:pr-4">
            <div className="flex min-w-0 items-center gap-2 text-xs sm:text-sm">
              <Button size="icon" variant="ghost" aria-label={ro ? "Meniu lateral" : "Sidebar"} aria-expanded={!collapsed}
                className="hidden size-11 cursor-pointer md:inline-flex" onClick={() => setCollapsed(!collapsed)}><PanelLeft /></Button>
              <span className="hidden text-muted-foreground md:inline">ScripticX /</span>
              <a className="flex min-h-11 items-center gap-1 px-1 hover:underline" href={current.href} target="_blank" rel="noopener noreferrer">
                <span className="max-md:sr-only">{current[locale]}</span>
                <span className="md:sr-only">{ro ? "În aplicație" : "Open in app"}</span><ArrowUpRight className="size-3.5" />
              </a>
            </div>
            <div className="flex shrink-0 items-center">
              {!handsOn && !finished && (
                <Button variant="ghost" aria-label={toggle} title={toggle} onClick={() => setPlayback(playing ? "pause" : "play")}
                  className="h-11 cursor-pointer text-xs max-sm:w-11">{playing ? <Pause /> : <Play />}
                  <span className="max-sm:hidden">{toggle}</span>
                </Button>
              )}
              <Button variant="ghost" aria-label={reset} title={reset} onClick={restart}
                className="h-11 cursor-pointer text-xs max-sm:w-11">
                <RotateCcw />{(replay || handsOn) && <span className="max-sm:hidden">{reset}</span>}
              </Button>
            </div>
          </div>
          <TabsPanels className="h-[37rem] md:h-[32rem]">
            {scenes.map(({ id, component: Scene }) => (
              <TabsContent key={id} value={id} forceMount tabIndex={-1}
                onPointerDownCapture={event => {
                  if (event.pointerType !== "touch" || (event.target as Element).closest("[data-aim=preview], [data-aim=board]")) interact();
                }}
                onClickCapture={interact} onKeyDownCapture={interact} onFocusCapture={interact}
                className="relative min-w-0">
                {(id === current.id || manual.includes(id)) && (
                  <Scene key={versions[id] ?? 0} locale={locale} playing={active && playing && visible && id === current.id}
                    manual={manual.includes(id) || finished} nextTarget={nextTarget} onEnd={advance} />
                )}
              </TabsContent>
            ))}
          </TabsPanels>
        </div>
        <div key={current.id + (versions[current.id] ?? 0)} data-progress className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-(--marker)" style={{ transform: "scaleX(0)" }} hidden={handsOn || finished} />
      </Tabs>
    </div>
  );
}
