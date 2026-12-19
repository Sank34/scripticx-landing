"use client";

import { useState } from "react";
import { Route, Shapes, ChartNoAxesColumn } from "lucide-react";
import { NeighborsExperiment } from "@/components/marketing/NeighborsExperiment";
import { container } from "@/components/marketing/Studio";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "@/components/ui/tabs";
import { MouseMaze } from "./MouseMaze";
import { SortingRace } from "./SortingRace";

export function Experiments({ ro }: { ro: boolean }) {
  const [active, setActive] = useState("maze");
  return (
    <Tabs value={active} onValueChange={setActive} className="gap-0">
      <header className="bg-[var(--paper)]">
        <div className={container + " flex flex-wrap items-center justify-between gap-6 py-8 lg:py-12"}>
          <h1 className="text-[min(9vw,2.4rem)] leading-[1.05] font-bold tracking-[-.055em] lg:text-[min(4.4vw,4.5rem)]">
            ScripticX <span className="relative inline-block">Playground
              <svg aria-hidden className="absolute -bottom-[.27em] left-0 w-full" viewBox="0 0 310 20" fill="none">
                <path d="M4 13Q116 -1 298 7Q188 5 140 16" stroke="var(--marker)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </h1>
          <TabsList variant="segmented" aria-label={ro ? "Experimente" : "Experiments"}>
            <TabsTrigger className="min-h-12 px-2 sm:px-5" value="maze"><Route className="hidden sm:block" />{ro ? "Labirint" : "Maze"}</TabsTrigger>
            <TabsTrigger className="min-h-12 px-2 sm:px-5" value="knn"><Shapes className="hidden sm:block" />k-NN</TabsTrigger>
            <TabsTrigger className="min-h-12 px-2 sm:px-5" value="sort"><ChartNoAxesColumn className="hidden sm:block" />{ro ? "Sortare" : "Sorting"}</TabsTrigger>
          </TabsList>
        </div>
      </header>
      <TabsPanels className={container + " w-full py-8 lg:py-16"}>
        <TabsContent value="maze" forceMount><MouseMaze ro={ro} /></TabsContent>
        <TabsContent value="knn" forceMount><NeighborsExperiment romanian={ro} /></TabsContent>
        <TabsContent value="sort" forceMount><SortingRace active={active === "sort"} ro={ro} /></TabsContent>
      </TabsPanels>
    </Tabs>
  );
}
