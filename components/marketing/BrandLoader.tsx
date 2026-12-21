"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./BrandLoader.module.css";

// Keep the native BrandMark coordinates: its dash offsets are in SVG units.
const firstPath =
  "M78.6992 69.3846L46.3945 42.6167L70.6969 13.2874L77.923 19.275L59.9603 40.9531L85.039 61.7334L78.6992 69.3846Z";
const secondPath =
  "M24.3027 3.52023L56.6074 30.2881L32.305 59.6173L25.079 53.6298L43.0416 31.9516L17.963 11.1713L24.3027 3.52023Z";

export default function BrandLoader() {
  const [phase, setPhase] = useState<"loading" | "writing" | "done">("loading");
  const trace = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (phase === "done") {
      document.documentElement.dataset.skipIntro = "true";
      return;
    }

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dismiss = () => setPhase("done");
    if (document.documentElement.dataset.skipIntro || motion.matches ||
        (trace.current && getComputedStyle(trace.current).visibility === "hidden")) {
      dismiss();
      return;
    }

    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    motion.addEventListener("change", dismiss, options);
    window.addEventListener("keydown", dismiss, options);
    window.addEventListener("wheel", dismiss, options);
    window.addEventListener("pointerdown", dismiss, options);

    let timer: number | undefined;
    if (phase === "loading") {
      const finish = () => {
        window.clearTimeout(timer);
        // Count time already spent tracing before hydration, including cached loads.
        const elapsed = Number(trace.current?.getAnimations()[0]?.currentTime ?? 0);
        timer = window.setTimeout(() => setPhase("writing"), Math.max(0, 1500 - elapsed));
      };

      if (document.readyState === "complete") {
        finish();
      } else {
        window.addEventListener("load", finish, options);
        timer = window.setTimeout(finish, 5000);
      }
    }

    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <div
      className={styles.loader}
      data-phase={phase}
      aria-hidden="true"
      onAnimationEnd={event => {
        if (event.target === event.currentTarget) setPhase("done");
      }}
    >
      {"Scriptic".split("").map((letter, index) => (
        <span key={index} className={styles.letter} style={{ animationDelay: `${140 + index * 86}ms` }}>
          <span>{letter}</span>
        </span>
      ))}
      <span className={styles.caret} />
      <svg width="82" height="58" viewBox="0 0 103 73" fill="none" stroke="currentColor">
        <g className={styles.trace} strokeWidth="2.15" strokeDasharray="18 156"
          strokeLinecap="round" strokeLinejoin="round">
          <path ref={trace} d={firstPath} />
          <path d={secondPath} />
        </g>
        {/* Match the stroke-to-arm ratio of the X in logo-text.svg. */}
        <path className={styles.mark} d={`${firstPath} ${secondPath}`} strokeWidth="3.5" />
      </svg>
    </div>
  );
}
