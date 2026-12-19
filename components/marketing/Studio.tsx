import type { ReactNode } from "react";
import Link from "@/components/LocalizedLink";
import { BracketWaveField } from "@/components/events/BracketWaveField";
import { StarField } from "@/components/marketing/StarField";
import { Button } from "@/components/ui/button";
import { MarkedTitle, type PencilStroke } from "./PencilMark";

export const container = "mx-auto max-w-[86rem] px-5 sm:px-8";
export const heading = "text-balance text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.05] font-bold tracking-[-0.055em]";
export const action = "min-h-12 rounded-xl px-5 font-semibold sm:px-7 sm:text-base";
export const textLink = "inline-flex min-h-11 items-center font-medium underline decoration-current/40 underline-offset-5 hover:decoration-current";
export const workshopPath = "/events/workshops/programming-1-3-july-26";

type Action = { label: string; href: string };

function renderHeroLink({ href, label }: Action) {
  return href.startsWith("#")
    ? <a href={href}>{label}</a>
    : <Link href={href}>{label}</Link>;
}

export function StudioHero({ title, mark, intro, primary, secondary, children }: {
  title: string;
  mark?: PencilStroke;
  intro: string;
  primary: Action;
  secondary?: Action;
  children: ReactNode;
}) {
  return (
    <section className="studio-intro">
      <div className="studio-wave max-lg:opacity-40!" aria-hidden="true"><BracketWaveField theme="light" /></div>
      <div className={container + " relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-2 lg:gap-10 lg:py-24"}>
        <div className="relative z-10 text-center lg:text-left">
          <h1 className="text-balance text-[clamp(2.5rem,8vw,4.5rem)] font-extrabold leading-[1.04] tracking-[-0.055em] lg:text-[min(5.2vw,4.5rem)]">
            {mark ? <MarkedTitle text={title} stroke={mark} /> : title}
          </h1>
          <p className="mx-auto mt-6 max-w-[32rem] text-pretty leading-relaxed text-muted-foreground sm:text-lg lg:ml-0">{intro}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <Button asChild size="lg" className={action}>
              {renderHeroLink(primary)}
            </Button>
            {secondary && (
              <Button asChild size="lg" variant="outline" className={action + " border-input bg-transparent"}>
                {renderHeroLink(secondary)}
              </Button>
            )}
          </div>
        </div>
        <div className="relative mx-auto w-full min-w-0 max-w-[39rem]">{children}</div>
      </div>
    </section>
  );
}

export function StudioNight({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <section id={id} className="studio-work sx-brand-inverse bg-background py-16 text-foreground sm:py-24">
      <StarField />
      <div className={container + " relative"}>{children}</div>
    </section>
  );
}
