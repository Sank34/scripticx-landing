"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./BrandLoader.module.css";

// Join the two arms on their shared diagonal so the stroke never jumps.
const trail = `M173.5 20.27
  L164.1 31.62 Q162.5 33.54 160.58 31.95
  L160.29 31.71 Q158.37 30.11 159.96 28.19
  L167.06 19.62 Q168.65 17.69 166.73 16.1
  L156.21 7.39 Q154.29 5.79 155.88 3.87
  L156.33 3.33 Q157.92 1.41 159.85 3
  L174.5 15.15 Q176.43 16.74 174.83 18.67
  L172.17 21.88 Q170.57 23.8 172.5 25.4
  L187.15 37.54 Q189.08 39.14 190.67 37.21
  L191.12 36.68 Q192.71 34.75 190.79 33.16
  L180.27 24.44 Q178.35 22.85 179.94 20.93
  L187.04 12.36 Q188.63 10.43 186.71 8.84
  L186.42 8.6 Q184.5 7 182.9 8.93 Z`;

export default function BrandLoader() {
  const [phase, setPhase] = useState<"loading" | "writing" | "done">("loading");
  const trace = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (phase === "done") return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dismiss = () => setPhase("done");
    if (motion.matches || (trace.current && getComputedStyle(trace.current).visibility === "hidden")) {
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
        timer = window.setTimeout(() => setPhase("writing"), Math.max(0, 1000 - elapsed));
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
      <svg width="1em" height="1em" viewBox="153 0 41 41" fill="none" stroke="currentColor"
        strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path ref={trace} className={styles.trace} d={trail} pathLength="100" strokeDasharray="18 82" />
      </svg>
    </div>
  );
}
