"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/components/marketing/useReducedMotion";

const wave = "M0 27Q39 -6 190 23Q341 52 476 26Q611 0 788 23Q965 46 1130 27Q1295 8 1440 20";
const trackGap = 8;

export function DeliveryDivider() {
  const track = useRef<SVGPathElement>(null);
  const cart = useRef<HTMLImageElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const path = track.current;
    const image = cart.current;
    const svg = path?.ownerSVGElement;
    if (!path || !image || !svg) return;

    const length = path.getTotalLength();
    let animation: Animation | undefined;

    const positionCart = () => {
      const { width, height } = svg.getBoundingClientRect();
      const scale = image.offsetWidth / 480;
      if (!width || !scale) return;

      // Wheel centres in the original drawing are (170,174) and (347,172).
      const halfAxle = 88.5 * scale;
      const inset = 180 * scale + width * 0.045;
      const roadY = (x: number) => {
        // Distance along a curve isn't proportional to its horizontal position.
        const target = x * 1440 / width;
        let low = 0, high = length;
        for (let i = 0; i < 14; i++) {
          const mid = (low + high) / 2;
          if (path.getPointAtLength(mid).x < target) low = mid;
          else high = mid;
        }
        return (path.getPointAtLength((low + high) / 2).y + trackGap) * height / 60;
      };
      const pose = (progress: number) => {
        const x = width - inset - progress * (width - 2 * inset);
        const left = roadY(x - halfAxle);
        const right = roadY(x + halfAxle);
        const angle = Math.atan2(right - left, 2 * halfAxle) + Math.atan2(2, 177);
        return `translate(${x}px, ${(left + right) / 2}px) rotate(${angle}rad) translate(${-258.5 * scale}px, ${-189 * scale}px)`;
      };

      const timing = animation?.effect?.getComputedTiming();
      const elapsed = Number(animation?.currentTime ?? 0);
      const phase = timing ? (elapsed / Number(timing.duration)) % 2 : 0;
      animation?.cancel();
      if (reducedMotion) {
        image.style.transform = pose(0);
        return;
      }

      // Sample only on resize. The browser interpolates the transforms between frames.
      const duration = Math.max(4600, (width - 2 * inset) * 10);
      animation = image.animate(
        Array.from({ length: 161 }, (_, i) => ({ transform: pose(i / 160) })),
        { duration, easing: "ease-in-out", direction: "alternate", iterations: Infinity },
      );
      animation.currentTime = phase * duration;
    };

    const observer = new ResizeObserver(positionCart);
    observer.observe(svg);
    observer.observe(image);
    return () => {
      observer.disconnect();
      animation?.cancel();
      image.style.removeProperty("transform");
    };
  }, [reducedMotion]);

  return (
    <div aria-hidden className="pointer-events-none absolute -top-px h-10 w-full overflow-x-clip sm:h-14">
      <svg className="size-full" viewBox="0 0 1440 60" preserveAspectRatio="none">
        <path fill="#101716" d={`${wave}V0H0Z`} />
        <path ref={track} fill="none" stroke="var(--marker)" strokeWidth="3" d={wave} transform={`translate(0 ${trackGap})`} />
      </svg>
      <Image ref={cart} unoptimized src="/brand/robotrix-delivery.svg" width={480} height={206} alt=""
        className="absolute top-0 left-0 w-[min(64vw,22rem)] origin-top-left"
        style={{ transform: "translate(calc(95vw - 92%), calc(1.25rem - 90%))" }} />
    </div>
  );
}
