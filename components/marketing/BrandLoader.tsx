"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./BrandLoader.module.css";

// Start both outlines from /logo-text.svg on their shared diagonal.
const contours = [
  "M173.5 20.272L162.505 33.5414L158.366 30.1116L168.655 17.6941L154.29 5.79088L157.921 1.40823L176.426 16.7412Z",
  "M173.5 20.272L170.574 23.8032L189.079 39.1362L192.71 34.7536L178.345 22.8503L188.634 10.4328L184.495 7.00304Z",
];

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
      <div className={styles.word}>
        <Image src="/logo-text.svg" alt="" width={203} height={41} unoptimized priority
          onError={() => setPhase("done")} />
      </div>
      <svg width="41" height="41" viewBox="153 0 41 41" fill="none" stroke="black" strokeWidth="2">
        <path className={styles.track} d={contours.join(" ")} />
        <g className={styles.trace} strokeLinecap="round" strokeDasharray="32 168">
          <path ref={trace} d={contours[0]} pathLength="100" />
          <path d={contours[1]} pathLength="100" />
        </g>
      </svg>
    </div>
  );
}
