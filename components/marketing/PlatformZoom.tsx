"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { BracketWaveField } from "@/components/events/BracketWaveField";
import type { SiteLocale } from "@/config/languages";
import PlatformShowcase from "./PlatformShowcase";
import { StarField } from "./StarField";
import { container } from "./Studio";
import { useReducedMotion } from "./useReducedMotion";

// The display inside scripticx-mac-mockup-new.png, excluding the bezel and base.
const screen = { width: .807, height: .865, centerY: .461 };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
function ease(progress: number, start: number, end: number) {
  const t = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return t * t * (3 - 2 * t);
}

type PlatformZoomProps = {
  locale: SiteLocale;
  intro: ReactNode;
  caption: ReactNode;
};

export default function PlatformZoom({ locale, intro, caption }: PlatformZoomProps) {
  const copy = useRef<HTMLDivElement>(null);
  const source = useRef<HTMLDivElement>(null);
  const laptop = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLDivElement>(null);
  const mascot = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLDivElement>(null);
  const target = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    if (reduced) return;
    const text = copy.current!;
    const start = source.current!;
    const image = laptop.current!;
    const cover = glass.current!;
    const mouse = mascot.current!;
    const title = heading.current!;
    const end = target.current!;
    const panel = live.current!;
    let frame = 0;
    let active: boolean | undefined;
    let render: () => void;

    // Only measure the stationary slots. The two transformed children never
    // change document flow, the scroll destination or Monaco's layout width.
    function measure() {
      const from = start.getBoundingClientRect();
      const to = end.getBoundingClientRect();
      const scroll = window.scrollY;
      const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      const firstX = from.left + from.width / 2;
      const firstY = from.top + from.height * screen.centerY + scroll;
      const lastX = to.left + to.width / 2;
      const lastY = to.top + to.height / 2 + scroll;
      const begin = Math.max(0, firstY - window.innerHeight * .67);
      const finish = Math.max(begin + 1, Math.round(title.parentElement!.getBoundingClientRect().top + scroll - padding));
      const lift = Math.max(0, (firstY - begin + lastY - finish - window.innerHeight - padding) / 2);
      const width = from.width * screen.width;
      const height = from.height * screen.height;
      const zoom = Math.max(1.48, to.width * 1.08 / width);
      let previous = -1;

      render = () => {
        const distance = Math.min(finish - begin, Math.max(0, window.scrollY - begin));
        const p = distance / (finish - begin);
        if (p === previous) return;
        previous = p;

        const x = mix(firstX, lastX, ease(p, .02, .76));
        const y = firstY + distance + (lastY - finish - firstY + begin) * ease(p, 0, 1)
          - lift * Math.sin(Math.PI * p) ** 2;
        const scale = mix(1, zoom, ease(p, 0, .92));
        const reveal = ease(p, .47, .59);
        const release = ease(p, .59, .87);

        text.style.opacity = String(1 - ease(p, .01, .28));
        text.inert = p > .28;
        mouse.style.opacity = String(1 - ease(p, 0, .15));
        cover.style.opacity = String(ease(p, .42, .54));
        image.style.opacity = String(1 - ease(p, .58, .78));
        image.style.transform = p === 0 || p >= .78 ? "" :
          `translate3d(${x - firstX}px,${y - firstY}px,0) scale(${scale})`;
        title.style.opacity = String(ease(p, .93, 1));
        title.style.transform = p > .93 && p < 1 ? `translateY(${Math.max(-32, y - lastY)}px)` : "";

        // Fill the laptop glass with the real workspace, then open the crop
        // to its native aspect ratio. Text stays proportional even on phones.
        const fit = mix(Math.min(1, width * scale / to.width), 1, release);
        const h = mix(height * scale, to.height, release);
        const insetY = Math.max(0, (to.height - h / fit) / 2);
        panel.style.opacity = String(reveal);
        panel.style.transform = p === 1 || !reveal ? "" :
          `translate3d(${x - lastX}px,${y - lastY}px,0) scale(${fit})`;
        panel.style.clipPath = release === 1 || !reveal ? "" :
          `inset(${insetY}px 0 round 1rem)`;

        if (active !== (p >= .87)) {
          active = p >= .87;
          setReady(active);
        }
      };
      render();
    }

    function onScroll() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        render();
      });
    }
    measure();
    const observer = new ResizeObserver(measure);
    for (const element of [start, end, title, text]) observer.observe(element);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      text.inert = false;
      for (const element of [text, mouse, image, cover, title, panel]) element.removeAttribute("style");
    };
  }, [reduced]);

  const active = reduced || ready;
  return (
    <div className="relative isolate">
      <section className="platform-hero sx-brand-inverse relative bg-background text-foreground">
        <StarField />
        <div className={container + " relative grid content-center items-center gap-12 pt-14 pb-20 motion-safe:min-h-[min(56rem,calc(100svh-4rem))] sm:pt-16 sm:pb-24 lg:grid-cols-[.95fr_1.05fr] lg:gap-6 lg:pt-24 lg:pb-28"}>
          <div ref={copy}>{intro}</div>
          <div ref={source} className="relative mx-auto w-full max-w-[43rem]">
            <div ref={laptop} className="pointer-events-none relative z-10 origin-[50%_46.1%]">
              <Image src="/scripticx-mac-mockup-new.png" width={3304} height={1999}
                alt={locale === "ro" ? "Panoul ScripticX cu provocarea zilei și progresul la probleme" : "ScripticX dashboard with the daily challenge and problem progress"}
                priority sizes="(min-width: 1024px) min(100vw, 1500px), 100vw"
                className="h-auto w-full" />
              <div ref={glass} className="absolute inset-x-[9.5%] top-[2.8%] bottom-[10.5%] rounded-[2%] bg-[#0a0a0a] opacity-0" />
            </div>
            <div ref={mascot} className="pointer-events-none absolute -right-[1%] -bottom-[3%] z-10 w-[15%] -rotate-6">
              <Image src="/brand/mascota-soricel.png" width={402} height={677} alt="" sizes="(min-width: 1024px) 100px, 15vw" className="h-auto w-full" />
            </div>
          </div>
        </div>
      </section>
      <section className="relative bg-(--paper)" aria-labelledby="demo">
        <div className="studio-wave overflow-hidden opacity-30!" aria-hidden><BracketWaveField theme="light" animateOnce /></div>
        <div className={container + " relative pt-12 pb-20 sm:pt-16 sm:pb-24"}>
          <div className="mx-auto mb-7 max-w-[75rem]">
            <div ref={heading} className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
              {caption}
            </div>
          </div>
          <div ref={target} className="relative mx-auto max-w-[75rem]">
            <div ref={live} inert={!active} className="relative z-20">
              <PlatformShowcase locale={locale} active={active} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
