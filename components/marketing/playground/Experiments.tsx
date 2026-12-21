"use client";

import { useEffect, useState } from "react";
import { Route, Shapes, ChartNoAxesColumn, Repeat2 } from "lucide-react";
import Image from "next/image";
import Link from "@/components/LocalizedLink";
import { links } from "@/config/links";
import MiniScriptDemo from "../MiniScriptDemo";
import { PencilMark } from "../PencilMark";
import { container, textLink } from "../Studio";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "@/components/ui/tabs";
import { MouseMaze } from "./MouseMaze";
import { NeighborsExperiment } from "./NeighborsExperiment";
import { SortingRace } from "./SortingRace";
import styles from "./playground.module.css";

export function Experiments({ ro }: { ro: boolean }) {
  const [active, setActive] = useState("maze");

  useEffect(() => {
    // Older links to the education demo should still open the loop.
    function openLoop() {
      if (window.location.hash === "#capabilities") setActive("loop");
    }
    openLoop();
    window.addEventListener("hashchange", openLoop);
    return () => window.removeEventListener("hashchange", openLoop);
  }, []);

  return (
    <section id="playground" aria-labelledby="playground-title" className="relative scroll-mt-9">
      <svg aria-hidden className="pointer-events-none absolute -top-px h-10 w-full sm:h-14" viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path fill="#101716" d="M0 0H1440V26Q1320 -5 1160 19T860 25T520 24T215 28T0 21Z" />
        <path fill="none" stroke="var(--marker)" strokeWidth="3" d="M0 31Q70 19 215 39T520 33T860 34T1160 30T1440 37" />
      </svg>
      <div id="capabilities" className={container + " relative scroll-mt-12 pt-20 pb-10 sm:pt-24"}>
        <Image src="/brand/robotrix-pencil.svg" unoptimized width={480} height={156} alt=""
          className="pointer-events-none absolute top-0 right-[5%] w-[min(66vw,22rem)] -translate-y-[45%] sm:right-[10%]" />
        <Tabs value={active} onValueChange={setActive} className="gap-0">
          <div className="flex flex-wrap items-center justify-between gap-7">
            <h2 id="playground-title" className="text-[min(8.7vw,3rem)] leading-[1.05] font-bold tracking-[-.055em] lg:text-[min(4.35vw,4.2rem)]">
              ScripticX <PencilMark>Playground</PencilMark>
            </h2>
            <TabsList variant="segmented" aria-label={ro ? "Experimente" : "Experiments"}
              className="max-[380px]:grid max-[380px]:grid-cols-2 [&>button]:min-h-11 [&>button]:px-2 sm:[&>button]:px-4 [&_svg]:max-sm:hidden">
              <TabsTrigger value="maze"><Route />{ro ? "Labirint" : "Maze"}</TabsTrigger>
              <TabsTrigger value="loop"><Repeat2 />WHILE</TabsTrigger>
              <TabsTrigger value="sort"><ChartNoAxesColumn />{ro ? "Sortare" : "Sorting"}</TabsTrigger>
              <TabsTrigger value="knn"><Shapes />k-NN</TabsTrigger>
            </TabsList>
          </div>
          <p className="mt-6 text-pretty leading-7 text-muted-foreground sm:text-lg">
            {ro
              ? "Aici poți încerca câteva dintre lucrurile pe care le înveți la cursurile de programare și machine learning (ML)."
              : "Try a few things you’ll learn in our coding and machine learning (ML) classes."}
          </p>
          <TabsPanels className="py-9 lg:py-14">
            <TabsContent value="maze" forceMount><MouseMaze ro={ro} /></TabsContent>
            <TabsContent value="loop" forceMount>
              <div className={styles.experiment}>
                <div>
                  <h3 className={styles.title}>{ro ? "Încearcă o buclă WHILE" : "Try a WHILE loop"}</h3>
                  <p className={styles.copy}>
                    {ro ? "Schimbă numărul de pași și apasă „Rulează”. Ai trecut de șoricel? Apasă „Pas” ca să vezi unde trebuia să te oprești." : "Change the step count and hit Run. Overshot the mouse? Use Step to see where to stop."}
                  </p>
                </div>
                <MiniScriptDemo romanian={ro} active={active === "loop"} />
              </div>
            </TabsContent>
            <TabsContent value="sort" forceMount><SortingRace active={active === "sort"} ro={ro} /></TabsContent>
            <TabsContent value="knn" forceMount><NeighborsExperiment romanian={ro} /></TabsContent>
          </TabsPanels>
        </Tabs>
        <div className="flex flex-wrap gap-x-6 border-t pt-4 max-sm:text-sm sm:[&>a:last-child]:ml-auto">
          <Link href="/platform" className={textLink}>{ro ? "Vezi platforma" : "Explore the platform"}</Link>
          <Link href={links.youtube} className={textLink}>{ro ? "Lecții pe YouTube" : "YouTube lessons"}</Link>
          <Link href="/labs" className={textLink}>ScripticX Research Labs</Link>
        </div>
      </div>
    </section>
  );
}
