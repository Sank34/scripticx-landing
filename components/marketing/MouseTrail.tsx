"use client";

import Image from "next/image";
import { useEffect, useRef, type ReactNode } from "react";
import styles from "./MouseTrail.module.css";

// Keep the mouse in just one hiding place, even on a tall screen.
export function MouseTrail({ children }: { children: ReactNode }) {
  const trail = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = trail.current;
    if (!root) return;
    const stops = Array.from(root.querySelectorAll<HTMLElement>("[data-mouse-stop]"));
    let centers: number[] = [];
    let active = -1;
    function update() {
      // Match the 5rem scroll padding used for anchors below the navbar.
      const center = window.scrollY + (window.innerHeight + 80) / 2;
      const closest = centers.reduce((best, y, i) =>
        Math.abs(y - center) < Math.abs(centers[best] - center) ? i : best, 0);
      if (active === closest) return;
      active = closest;
      stops.forEach((stop, i) => { stop.inert = i !== active; });
    }
    function measure() {
      centers = stops.map(stop => {
        const rect = (stop.closest("[data-mouse-game]") ?? stop).getBoundingClientRect();
        return window.scrollY + rect.top + rect.height / 2;
      });
      update();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    measure();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return <main ref={trail} data-mouse-trail className={`sx-brand pt-16 ${styles.trail}`}>{children}</main>;
}

export function MouseStop({ className, romanian }: { className: string; romanian: boolean }) {
  const label = romanian ? "Urmărește șoricelul" : "Follow the mouse";
  return (
    <button
      type="button"
      data-mouse-stop
      aria-label={label}
      className={styles.stop + " " + className}
      onClick={event => {
        const root = event.currentTarget.closest("[data-mouse-trail]");
        if (!root) return;
        const stops = Array.from(root.querySelectorAll<HTMLElement>("[data-mouse-stop]"));
        const next = stops[stops.indexOf(event.currentTarget) + 1];
        if (!next) return;
        const game = next.closest<HTMLElement>("[data-mouse-game]");
        (game ?? next).scrollIntoView({ block: "center" });
        if (event.detail === 0) {
          next.inert = false;
          (game?.querySelector("input") ?? next).focus({ preventScroll: true });
        }
      }}
    >
      <span className={styles.whisper} aria-hidden>{romanian ? "Psst. Pe aici!" : "Psst. This way!"}</span>
      <svg viewBox="0 0 96 48" aria-hidden className={styles.paws} fill="currentColor">
        {[0, 1, 2, 3].map(i => (
          <g key={i} style={{ animationDelay: `${i * 85 + 120}ms` }} transform={`translate(${10 + i * 22} ${i % 2 ? 31 : 14}) rotate(${i % 2 ? -14 : 15})`}>
            <ellipse rx="5" ry="6" /><circle cx="5" cy="-7" r="2" /><circle cx="9" r="2.5"/><circle cx="5" cy="7" r="2"/>
          </g>
        ))}
      </svg>
      <Image src="/brand/mascota-soricel.png" width={402} height={677} alt="" draggable={false} sizes="84px" />
    </button>
  );
}
