"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const star = { x: 260, y: 155 };
const circles = [
  [228, 144], [202, 180], [256, 84], [88, 125], [52, 209], [116, 64],
  [89, 254], [160, 215], [174, 108], [135, 160], [216, 259], [44, 71],
];
const triangles = [
  [289, 124], [301, 190], [340, 149], [269, 241], [392, 241], [350, 60],
  [448, 172], [473, 74], [398, 110], [467, 258], [342, 217], [222, 48],
];
const samples = [
  ...circles.map(([x, y]) => ({ x, y, circle: true })),
  ...triangles.map(([x, y]) => ({ x, y, circle: false })),
].map(point => ({
  ...point,
  distance: Math.hypot(point.x - star.x, point.y - star.y),
})).sort((a, b) => a.distance - b.distance);

export function NeighborsExperiment({ romanian: ro }: { romanian: boolean }) {
  const [k, setK] = useState(3);
  const neighbors = samples.slice(0, k);
  const votes = neighbors.filter(point => point.circle).length;
  const winner = votes > k / 2
    ? (ro ? "Cerc" : "Circle")
    : (ro ? "Triunghi" : "Triangle");
  const majority = Math.max(votes, k - votes);
  const tally = k === 1
    ? (ro ? "1 vot" : "1 vote")
    : (ro ? `${majority} din ${k} voturi` : `${majority} of ${k} votes`);

  return (
    <div className="grid items-center gap-x-12 gap-y-7 lg:grid-cols-[1fr_1.15fr] xl:gap-x-24">
      <div>
        <h2 id="experiment-title" className="max-w-lg text-4xl leading-[1.08] font-bold tracking-[-0.05em] text-balance sm:text-5xl">
          {ro ? "Din ce grup face parte steaua?" : "Which group does the star belong to?"}
        </h2>
        <p className="mt-5 max-w-xl leading-7 text-muted-foreground sm:text-lg">
          {ro
            ? "În algoritmul k-NN, cei mai apropiați k vecini ai stelei votează fiecare pentru grupul său. Steaua rămâne pe loc. Ce se întâmplă dacă mai chemi doi vecini la vot?"
            : "In k-NN, each of the star’s k nearest neighbours votes for its own group. The star stays put. What happens if you invite two more neighbours to vote?"}
        </p>
        <fieldset className="mt-7">
          <legend className="mb-3 font-semibold">{ro ? "Număr de vecini (k)" : "Number of neighbours (k)"}</legend>
          <div className="flex gap-2">
            {[1, 3, 5, 7].map(value => (
              <Button key={value} type="button" aria-pressed={k === value} onClick={() => setK(value)}
                variant={k === value ? "default" : "outline"} className="size-12 cursor-pointer rounded-xl text-base">
                {value}
              </Button>
            ))}
          </div>
        </fieldset>
      </div>
      <figure className="relative w-full max-w-2xl justify-self-center">
        <svg viewBox="0 0 520 310" aria-hidden className="w-full rounded-2xl border bg-[var(--paper)]" stroke="currentColor">
          <defs>
            <pattern id="graph-paper" width="26" height="26" patternUnits="userSpaceOnUse">
              <path d="M26 0H0V26" fill="none" stroke="#c3e3d4" strokeWidth="1.5" />
            </pattern>
          </defs>
          <rect width="520" height="310" fill="url(#graph-paper)" stroke="none" />
          <circle cx={star.x} cy={star.y} r={neighbors[k - 1].distance} stroke="#27634e" strokeWidth="1.6"
            strokeDasharray="5 6" fill="#6ee7b72b" className="motion-safe:transition-[r] motion-safe:duration-300" />
          {neighbors.map(({ x, y }) => (
            <line key={x} x1={x} y1={y} x2={star.x} y2={star.y} strokeWidth="2" />
          ))}
          {samples.map(({ x, y, circle }, index) => (
            <g key={x} transform={`translate(${x} ${y})`} strokeWidth={index < k ? 3 : 2}>
              {circle
                ? <circle r="9" fill="#6ee7b7" />
                : <path d="M0-11 11 9H-11Z" fill="#ffc76c" strokeLinejoin="round" />}
            </g>
          ))}
          <path transform={`translate(${star.x} ${star.y})`} d="M0-18 6-6 19-4 9 5 12 18 0 11-12 18-9 5-19-4-6-6Z"
            fill={votes > k / 2 ? "#6ee7b7" : "#ffc76c"} strokeWidth="3" strokeLinejoin="round" />
        </svg>
        <figcaption className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm text-muted-foreground">{ro ? "Predicția modelului" : "Model prediction"}</span>
          <output className="font-semibold tabular-nums">{winner} · {tally}</output>
        </figcaption>
      </figure>
    </div>
  );
}
