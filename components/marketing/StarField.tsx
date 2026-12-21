"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";

// Percentage positions keep the brightest points near the margins on small screens.
const glints = [
  [5, 23, 12], [13, 84, 9], [24, 11, 8], [31, 72, 10], [39, 92, 14],
  [46, 34, 11], [55, 8, 9], [63, 83, 8], [75, 58, 12], [81, 15, 13],
  [89, 92, 10], [94, 37, 8], [97, 68, 13],
];

export function StarField({ compact = false }: { compact?: boolean }) {
  const field = useRef<HTMLDivElement>(null);
  const visible = useInView(field);
  return (
    <div ref={field} aria-hidden data-visible={visible}
      className="sx-stars pointer-events-none absolute inset-0 overflow-hidden"
      style={{ opacity: compact ? .48 : 1 }}>
      <div className="sx-star-depth">
        <div className="sx-star-layer sx-star-far" />
        <div className="sx-star-layer sx-star-middle" />
        <div className="sx-star-layer sx-star-near" />
      </div>
      {glints.map(([left, top, size], i) => (
        <span key={left} className="sx-glint" style={{
          left: left + "%", top: top + "%", width: size, height: size,
          animationDelay: -((i * 3.7) % 8) + "s",
          animationDuration: (7 + (i % 5)) + "s",
        }} />
      ))}
      {!compact && <span className="sx-meteor" />}
    </div>
  );
}
