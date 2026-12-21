import Image from "next/image";
import { useId } from "react";

// Coordinates are CSS pixels in the source screenshot, measured from its top left.
type Region = [label: string, x: number, y: number, width: number, height: number, via?: "left" | "right"];
type Screen = { width: number; height: number; above: Region[]; below: Region[] };

const screens: Record<string, Screen> = {
  nav: { width: 245, height: 154,
    above: [["Code editor", 4, 8, 118, 34], ["Learning path", 5, 50, 124, 32, "right"]],
    below: [["Problems", 5, 90, 94, 31, "left"], ["My classes", 4, 130, 110, 23]] },
  login: { width: 545, height: 640,
    above: [["Login", 72, 179, 199, 34, "left"], ["Register", 271, 179, 200, 34]],
    below: [["Google / GitHub", 70, 518, 404, 36], ["Forgot password", 323, 299, 151, 24, "right"]] },
  basics: { width: 495, height: 364,
    above: [["hello.msp", 50, 149, 98, 25, "left"]], below: [["Expected result", 24, 317, 271, 32], ["Open in editor", 359, 260, 111, 34]] },
  editor: { width: 988, height: 637,
    above: [["Explorer", 59, 49, 184, 71], ["Run / Save", 818, 6, 100, 34]],
    below: [["Output", 249, 456, 68, 34], ["main.msp", 315, 87, 305, 121]] },
  debug: { width: 655, height: 275,
    above: [["Run and debug", 3, 89, 39, 42], ["main.msp", 251, 2, 108, 36]],
    below: [["Step through", 57, 185, 180, 32, "left"], ["Analyze complexity", 57, 225, 180, 33]] },
  live: { width: 243, height: 127,
    above: [["Start Live Share", 53, 49, 174, 33]], below: [] },
  lesson: { width: 951, height: 340,
    above: [["Module 1", 19, 15, 409, 66], ["Roadmap contents", 655, 12, 295, 53]],
    below: [["What is an algorithm?", 115, 182, 170, 61]] },
  progress: { width: 942, height: 344,
    above: [["Lesson contents", 682, 26, 201, 40]], below: [["Lesson quiz", 683, 268, 134, 43]] },
  problems: { width: 978, height: 620,
    above: [["By chapter", 10, 241, 98, 41, "left"], ["All problems", 114, 241, 106, 41]],
    below: [["Conditional statements", 506, 502, 181, 41, "left"], ["Loops", 505, 550, 76, 43]] },
  library: { width: 978, height: 555,
    above: [["Search problems", 20, 200, 289, 49], ["All progress", 650, 252, 152, 40]],
    below: [["Easy", 86, 252, 68, 43, "left"], ["Absolute Value", 80, 441, 149, 38]] },
  submit: { width: 996, height: 170,
    above: [["MiniScript+", 543, 50, 107, 34], ["Submit", 893, 6, 95, 37]],
    below: [["absolute-value.msp", 5, 51, 152, 34], ["Problem", 661, 51, 157, 36]] },
  test: { width: 344, height: 131,
    above: [["My solution", 12, 43, 42, 42]], below: [["Submissions", 12, 88, 42, 40]] },
  mobile: { width: 390, height: 820,
    above: [["Solved", 106, 226, 85, 67, "left"], ["In progress", 195, 226, 85, 67]],
    below: [["Chapter 2", 28, 594, 332, 105, "right"]] },
  classes: { width: 928, height: 99,
    above: [["Join class", 691, 11, 99, 40], ["Create class", 790, 11, 133, 40]], below: [] },
  create: { width: 380, height: 201,
    above: [["Class name", 15, 91, 350, 37, "left"]], below: [["Create class", 257, 154, 111, 39]] },
  join: { width: 380, height: 180,
    above: [["Invitation code", 14, 68, 351, 38, "left"]], below: [["Join class", 274, 133, 95, 39]] },
  classroom: { width: 610, height: 61,
    above: [["Assignments", 97, 17, 100, 34], ["Analytics", 426, 17, 76, 34]],
    below: [["Resources", 199, 17, 81, 34], ["Settings", 504, 17, 71, 34]] },
  assignment: { width: 664, height: 640,
    above: [["Title", 12, 91, 632, 43], ["Instructions", 13, 167, 628, 76, "right"]],
    below: [["Search problems", 14, 477, 630, 42], ["Availability", 337, 274, 105, 45, "right"]] },
  competition: { width: 488, height: 350,
    above: [["Joined", 325, 29, 61, 26], ["Finished", 390, 29, 69, 26]],
    below: [["Registration deadline", 28, 168, 430, 61, "left"], ["Open", 27, 283, 434, 40]] },
  contest: { width: 994, height: 107,
    above: [["Arena", 83, 71, 84, 34], ["Time remaining", 665, 7, 311, 54]],
    below: [["Leaderboard", 549, 72, 138, 32], ["Submissions", 804, 72, 149, 32]] },
  shop: { width: 616, height: 310,
    above: [["Inventory", 34, 171, 151, 36, "left"]], below: [["Avatar frames", 70, 262, 140, 37], ["Titles", 527, 262, 85, 37]] },
  inventory: { width: 237, height: 272,
    above: [["Unequip", 148, 88, 74, 34]], below: [["Equip", 157, 231, 66, 34]] },
  loops: { width: 495, height: 421,
    above: [["WHILE", 77, 194, 146, 28, "left"]], below: [["Expected result", 23, 366, 254, 32], ["Open in editor", 356, 309, 116, 35]] },
};

function Labels({ regions }: { regions: Region[] }) {
  if (!regions.length) return null;
  return (
    <div aria-hidden className="grid auto-cols-fr grid-flow-col items-center gap-1 py-2 text-center text-xs font-bold text-[#075f48] sm:text-sm">
      {regions.map(([label]) => <span key={label}>{label}</span>)}
    </div>
  );
}

export function GuideFigure({ screen, alt }: { screen: string; alt: string }) {
  const marker = useId();
  const { width, height, above, below } = screens[screen];
  const margin = Math.max(26, width * .07);
  return (
    <figure className="mx-auto my-6 px-3" style={{ maxWidth: Math.max(330, width) }}>
      <Labels regions={above} />
      <div className="relative" style={{ paddingBlock: 100 * margin / width + "%" }}>
        <Image src={`/guides/${screen}.png`} width={width} height={height} alt={alt} unoptimized
          className="block h-auto w-full rounded-md ring-1 ring-black/10" />
        <svg aria-hidden className="pointer-events-none absolute inset-0 size-full overflow-visible"
          viewBox={`0 ${-margin} ${width} ${height + 2 * margin}`} fill="none" preserveAspectRatio="none">
          <defs>
            <marker id={marker} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M1 1L6 3.5 1 6" stroke="#047454" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>
          {[above, below].map((row, side) => row.map(([label, x, y, w, h, via], i) => {
            const start = width * (i + .5) / row.length;
            const end = Math.max(x + 8, Math.min(start, x + w - 8));
            const edge = side ? y + h : y;
            const origin = side ? height + margin : -margin;
            const bend = side ? height + margin * .6 : -margin * .6;
            // Route around stacked controls so the arrow never hides the field above.
            const rail = via === "left" ? -width * .023 : width * 1.023;
            const target = via === "left" ? x - 3 : x + w + 3;
            const mid = y + h / 2;
            const d = via
              ? `M${start} ${origin} Q${rail} ${origin} ${rail} ${bend} V${mid + (side ? 10 : -10)} Q${rail} ${mid} ${rail + (via === "left" ? 5 : -5)} ${mid} H${target}`
              : `M${start} ${origin} Q${end} ${bend} ${end} ${edge + (side ? 4 : -4)}`;
            return (
              <g key={label}>
                <rect x={x} y={y} width={w} height={h} rx="6" stroke="#04966b" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                <path d={d} stroke="white" strokeWidth="4" vectorEffect="non-scaling-stroke" />
                <path d={d} stroke="#047454" strokeWidth="1.8" vectorEffect="non-scaling-stroke" markerEnd={`url(#${marker})`} />
              </g>
            );
          }))}
        </svg>
      </div>
      <Labels regions={below} />
    </figure>
  );
}
