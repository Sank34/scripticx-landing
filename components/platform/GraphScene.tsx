"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Maximize2, RefreshCw, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { parseGraphInput } from "@/lib/platform/graph-parser";
import { createGraph } from "./graph";
import { Guide, type SceneProps } from "./Guide";

const edges = "0 2\n0 4\n0 5\n1 4\n1 5\n2 3\n2 4\n4 5";

function fitGraph(instance: ReturnType<typeof createGraph>) {
  instance.fit(undefined, instance.width() < 480 ? 16 : 38);
}

export default function GraphScene({ locale, playing, manual, onEnd, nextTarget }: SceneProps) {
  const ro = locale === "ro";
  const [directed, setDirected] = useState(false);
  const [source, setSource] = useState(edges);
  const [count, setCount] = useState("6");
  const [layout, setLayout] = useState(0);
  const host = useRef<HTMLDivElement>(null);
  const graph = useRef<ReturnType<typeof createGraph> | null>(null);
  const parsed = useMemo(() => parseGraphInput({
    directed, edgeList: source, nodeCount: Number(count), indexMode: "zero",
  }), [directed, source, count]);

  useEffect(() => {
    const element = host.current;
    if (!element || !parsed.isValid || Number(count) > 40) return;
    const instance = createGraph(element, parsed, true);
    graph.current = instance;
    const observer = new ResizeObserver(() => {
      if (!element.clientWidth) return;
      instance.resize();
      fitGraph(instance);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      graph.current = null;
      instance.destroy();
    };
  }, [parsed, count, layout]);

  const invalid = !parsed.isValid || Number(count) > 40;
  const rerun = () => setLayout(value => value + 1);
  const fit = () => { if (graph.current) fitGraph(graph.current); };

  return (
    <div className="dark grid h-full min-w-0 text-foreground md:grid-cols-[minmax(15rem,32%)_1fr]">
      <section className="min-w-0 border-b md:border-r md:border-b-0">
        <h2 className="flex items-center gap-2 border-b px-4 py-4 text-base font-medium">
          <Workflow className="size-4" />{ro ? "Datele grafului" : "Graph data"}
        </h2>
        <div className="grid grid-cols-2 gap-3 p-4 md:grid-cols-1">
          <label className="flex cursor-pointer items-center justify-between gap-1 text-xs font-medium">
            <span>{ro ? "Tipul grafului" : "Graph type"}
              <span className="mt-1 block text-muted-foreground">{directed ? (ro ? "Orientat" : "Directed") : (ro ? "Neorientat" : "Undirected")}</span>
            </span>
            <Switch checked={directed} data-aim="switch" onCheckedChange={setDirected} />
          </label>
          <label className="grid gap-1.5 text-xs font-medium">
            {ro ? "Număr de noduri" : "Node count"}
            <Input type="number" min={1} max={40} className="h-11" value={count} onChange={event => setCount(event.target.value)} />
          </label>
          <label className="col-span-full grid gap-1.5 text-xs font-medium">
            {ro ? "Lista de muchii" : "Edge list"}
            <Textarea value={source} data-aim="edges" className="h-[6.25rem] resize-none font-mono leading-5 md:h-[12.75rem]" maxLength={1024}
              onChange={event => setSource(event.target.value)} />
          </label>
        </div>
      </section>
      <section className="flex min-h-0 min-w-0 flex-col">
        <div className="flex items-center justify-between gap-2 border-b px-4 py-2">
          <h2 className="text-sm font-medium sm:text-base">{ro ? "Previzualizare interactivă" : "Interactive preview"}</h2>
          <div className="flex">
            <Button data-aim="layout" variant="ghost" className="size-11 cursor-pointer" disabled={invalid} onClick={rerun}
              aria-label={ro ? "Recalculează pozițiile" : "Re-run layout"}><RefreshCw /></Button>
            <Button variant="ghost" className="size-11 cursor-pointer" disabled={invalid} onClick={fit}
              aria-label={ro ? "Încadrează graful" : "Fit graph"}><Maximize2 /></Button>
          </div>
        </div>
        <div className="relative min-h-60 flex-1 overflow-hidden bg-muted/20">
          <div ref={host} data-aim="preview" className="absolute inset-0 size-full" role="img"
            aria-label={ro ? "Graf cu " + parsed.nodes.length + " noduri și " + parsed.edges.length + " muchii" :
              "Graph with " + parsed.nodes.length + " nodes and " + parsed.edges.length + " edges"} />
          {invalid && <p role="status" className="absolute inset-0 grid place-content-center p-8 text-center">
            {ro ? "Alege între 1 și 40 de noduri și scrie câte o muchie pe linie, de exemplu 0 1." :
              "Choose 1 to 40 nodes and enter one edge per line, for example 0 1."}
          </p>}
        </div>
      </section>
      {!manual && <Guide nextTarget={nextTarget} playing={playing} onEnd={onEnd} duration={10700} cues={[
        { at: 1800, target: "switch", action: () => setDirected(true) },
        { at: 3400, target: "preview",
          position: () => graph.current?.nodes().first().renderedPosition(),
          action: () => graph.current?.nodes().first().select() },
        { at: 4350, target: "preview", offset: [.78, .44],
          move: (x, y) => graph.current?.nodes().first().renderedPosition({ x, y }),
          action: () => graph.current?.nodes().first().unselect() },
        { at: 6050, target: "edges", offset: [.17, .12], action: () => setSource("1 3\n" + edges) },
        { at: 7900, target: "layout", action: rerun },
        { at: 9050, target: "preview", offset: [.74, .6] },
      ]} />}
    </div>
  );
}
