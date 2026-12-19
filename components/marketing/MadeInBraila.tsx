"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Moon, Pause, Play, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StarField } from "./StarField";
import styles from "./MadeInBraila.module.css";
import Image from "next/image";
import Link from "@/components/LocalizedLink";
import { container, heading, textLink, workshopPath } from "./Studio";

const clock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Europe/Bucharest", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
});

export function MadeInBraila({ romanian }: { romanian: boolean }) {
  const river = useRef<HTMLDivElement>(null);
  const visible = useInView(river);
  const [time, setTime] = useState("");
  const [override, setOverride] = useState<boolean | null>(null);
  const [paused, setPaused] = useState(false);
  const [found, setFound] = useState(false);
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, []);

  const autoNight = !!time && (time < "07:00" || time >= "19:00");
  const night = override ?? autoNight;
  const toggleLabel = night
    ? (romanian ? "Arată Brăila ziua" : "Show Brăila by day")
    : (romanian ? "Arată Brăila noaptea" : "Show Brăila at night");
  const boatLabel = paused
    ? (romanian ? "Pornește vaporașul" : "Start the ferry")
    : (romanian ? "Oprește vaporașul" : "Pause the ferry");

  return (
    <section id="braila" data-night={night} className={`${styles.scene} relative isolate overflow-hidden pt-16 sm:pt-24 ${night ? "sx-brand-inverse bg-[#102629] text-foreground" : "bg-[#e6f8ef]"}`}>
      {night && <StarField compact />}
      <div className={container + " relative grid items-center gap-12 md:grid-cols-[1fr_.85fr] lg:gap-24"}>
        <div>
          <h2 className={heading}>Made in Brăila</h2>
          <div className="mt-5 max-w-xl space-y-4 text-pretty leading-7 text-muted-foreground sm:text-lg">
            <p>
              {romanian
                ? "ScripticX a pornit de la o lucrare de atestat la informatică, într-un liceu din Brăila. Mai întâi a fost MiniScript+, un limbaj gândit să-i ajute pe copii să scrie primele linii de cod. A urmat editorul, iar în jurul lui a crescut platforma ScripticX."
                : "What started as a high school computer science project in Brăila grew into ScripticX. First came MiniScript+, a language designed to help kids write their first lines of code. Then came the editor, and the learning platform grew around it."}
            </p>
            <p>
              {romanian
                ? "Azi, echipa noastră dezvoltă platforma și pregătește lecții și probleme de programare. La atelierele gratuite din Brăila, îi ajutăm pe copii să pună un robot în mișcare cu doar câteva linii de cod."
                : "Today, our team develops the platform and writes lessons and coding challenges. At our free workshops in Brăila, we help kids get a robot moving with just a few lines of code."}
            </p>
          </div>
          <div className="mt-5 flex flex-wrap gap-x-7">
            <Link href="/partners" className={textLink}>{romanian ? "Partenerii noștri" : "Our partners"}</Link>
            <Link href="/events" className={textLink}>{romanian ? "Evenimente în Brăila" : "Events in Brăila"}</Link>
            <div className="flex items-center gap-1">
              <Button variant="ghost" title={toggleLabel} aria-label={toggleLabel}
                className="min-h-11 cursor-pointer gap-2 rounded-xl border border-current/30 hover:bg-current/10 hover:text-foreground"
                onClick={() => setOverride(night === autoNight ? !night : null)}>
                {night ? <Sun /> : <Moon />}
                <span className="font-mono tabular-nums">{time || "--:--"}</span>
              </Button>
              <Button variant="ghost" size="icon" title={boatLabel} aria-label={boatLabel}
                className="size-11 cursor-pointer hover:bg-current/10 hover:text-foreground motion-reduce:hidden"
                onClick={() => setPaused(!paused)}>
                {paused ? <Play /> : <Pause />}
              </Button>
            </div>
          </div>
        </div>
        <div className="relative mx-auto aspect-[1.92] w-[92%] max-w-lg">
          <Image src={workshopPath + "/IMG_1128.jpg"} width={720} height={480}
            alt={romanian ? "Elevi care testează robotul" : "Students testing the robot"}
            className="absolute top-0 left-0 w-[63%] -rotate-8 border-[.55rem] border-white shadow-lg" sizes="(max-width: 640px) 57vw, 340px" />
          <Image src={workshopPath + "/IMG_1180.jpg"} width={720} height={480}
            alt={romanian ? "Echipa atelierului de programare din Brăila" : "The Brăila programming workshop group"}
            className="absolute right-0 bottom-0 w-[61%] rotate-6 border-[.55rem] border-white shadow-lg" sizes="(max-width: 640px) 57vw, 340px" />
          <span aria-hidden className="absolute top-[17%] right-[14%] h-[12%] w-[22%] -rotate-6 bg-[#6ee7b7e6]" />
        </div>
      </div>
      <div ref={river} className={styles.river} data-paused={paused || !visible}>
        <Image unoptimized src="/brand/braila.svg" alt="" width={1440} height={310} className="w-full" />
        <Image unoptimized src="/brand/ferry.svg" alt="" width={156} height={116} className={styles.ferry} />
        <button type="button" className={styles.mouse} aria-pressed={found}
          aria-label={romanian ? "Șoricelul de lângă turn" : "Mouse by the tower"} onClick={() => setFound(!found)}>
          <Image src="/brand/mascota-soricel.png" width={402} height={677} sizes="70px" alt="" />
          {found && <span>{romanian ? "M-ai găsit!" : "You found me!"}</span>}
        </button>
      </div>
    </section>
  );
}
