"use client";

import { useEffect, useEffectEvent, useRef } from "react";
import { MousePointer2 } from "lucide-react";
import type { SiteLocale } from "@/config/languages";

export type SceneProps = {
  locale: SiteLocale;
  playing: boolean;
  onEnd: () => void;
  manual: boolean;
  nextTarget?: string;
};

type Cue = {
  at: number;
  target: string;
  action?: () => void;
  offset?: [number, number];
  position?: () => { x: number; y: number } | undefined;
  move?: (x: number, y: number) => void;
  silent?: boolean;
};

// Targets belong to the live controls. Their positions change with locale,
// the width of the panel and, for Monaco, the text being edited.
export function Guide({ playing, onEnd, cues, duration, ready = true, nextTarget }: {
  playing: boolean;
  nextTarget?: string;
  onEnd: () => void;
  cues: Cue[];
  duration: number;
  ready?: boolean;
}) {
  const pointer = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const next = useRef(0);
  const last = useRef<{ x: number; y: number } | null>(null);
  const draw = useEffectEvent((delta: number) => {
    const cursor = pointer.current;
    const stage = cursor?.parentElement;
    if (!cursor || !stage) return false;
    const t = elapsed.current += delta;
    const tour = stage.closest<HTMLElement>("[data-tour]");
    const cue: Cue | undefined = cues[next.current] ?? (next.current === cues.length && nextTarget
      ? { target: nextTarget, at: duration - 200 }
      : undefined);
    if (t >= duration) {
      onEnd();
      return false;
    }
    const progress = tour?.querySelector<HTMLElement>("[data-progress]");
    if (progress) progress.style.transform = "scaleX(" + t / duration + ")";
    if (!cue) return true;
    const target = tour?.querySelector<HTMLElement>('[data-aim="' + cue.target + '"]');
    if (!target) return true;
    const box = target.getBoundingClientRect();
    const bounds = stage.getBoundingClientRect();
    const [ox, oy] = cue.offset ?? [0.55, 0.6];
    const position = cue.position?.();
    const left = box.left - bounds.left;
    const top = box.top - bounds.top;
    const x = left + (position?.x ?? box.width * ox);
    const y = top + (position?.y ?? box.height * oy);
    if (!last.current) {
      const tab = tour?.querySelector('[role="tab"][aria-selected="true"]')?.getBoundingClientRect();
      last.current = tab
        ? { x: tab.left - bounds.left + tab.width * .55, y: tab.top - bounds.top + tab.height * .6 }
        : { x: bounds.width * .6, y: bounds.height * .68 };
    }
    const start = last.current;
    const travel = Math.min(780, cue.at - (cues[next.current - 1]?.at ?? 0));
    const u = Math.max(0, Math.min(1, 1 - (cue.at - t) / travel));
    const ease = u * u * (3 - 2 * u);
    const bend = cue.move ? 0 : Math.sin(Math.PI * u) * Math.min(34, Math.abs(x - start.x) / 5);
    const px = start.x + (x - start.x) * ease;
    const py = start.y + (y - start.y) * ease + bend;
    cursor.style.transform = "translate3d(" + px + "px," + py + "px,0)";
    if (u > 0) cue.move?.(px - left, py - top);
    cursor.style.opacity = "1";
    if (t >= cue.at) {
      last.current = { x, y };
      next.current++;
      if (cue.action || cue.target === nextTarget) {
        if (!cue.silent) cursor.firstElementChild?.animate([
          { transform: "scale(.45)", opacity: 1 },
          { transform: "scale(2.2)", opacity: 0 },
        ], { duration: 440 });
        cue.action?.();
      }
    }
    return true;
  });

  useEffect(() => {
    if (!playing || !ready) return;
    let previous = performance.now();
    let frame: number;
    function tick(time: number) {
      const delta = Math.min(80, Math.max(time - previous, 0));
      previous = time;
      if (draw(delta)) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, ready]);

  return (
    <div aria-hidden ref={pointer} className="pointer-events-none absolute top-0 left-0 z-30 opacity-0">
      <span className="absolute -top-3 -left-3 size-6 rounded-full border-2 border-emerald-400 bg-emerald-300/40 opacity-0" />
      <MousePointer2 className="-translate-x-[17%] -translate-y-[17%] size-8 fill-(--marker) text-[#102820] drop-shadow-[0_1px_2px_#0006] sm:size-9" strokeWidth={1.5} />
    </div>
  );
}
