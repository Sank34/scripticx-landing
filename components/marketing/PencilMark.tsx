export const pencilLine = "M4 13Q116 -1 298 7Q188 5 140 16";

export type PencilStroke = "line" | "circle" | "wave";

export function PencilMark({ children, stroke = "line" }: { children: string; stroke?: PencilStroke }) {
  return (
    <span className="relative isolate inline-block">
      {children}
      <svg aria-hidden className="pointer-events-none absolute -z-10 overflow-visible text-[var(--marker)]"
        style={stroke === "circle"
          ? { width: "113%", height: "123%", left: "-6%", top: "-9%" }
          : { width: "102%", height: ".3em", left: "-1%", bottom: "-.24em" }}
        viewBox={stroke === "circle" ? "0 0 310 116" : "0 0 310 20"}
        preserveAspectRatio="none" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {stroke === "circle" ? (
          <path d="M253 9C164 -5 0 12 4 67C8 135 315 119 306 48C302 14 219 -2 142 12" strokeWidth="5" />
        ) : stroke === "wave" ? (
          <path d="M4 13Q44 -1 72 9T143 9T214 9T306 5" strokeWidth="6" />
        ) : (
          <path d={pencilLine} strokeWidth="6" />
        )}
      </svg>
    </span>
  );
}

export function MarkedTitle({ text, stroke }: { text: string; stroke?: PencilStroke }) {
  const split = text.lastIndexOf(" ") + 1;
  return <>{text.slice(0, split)}<PencilMark stroke={stroke}>{text.slice(split)}</PencilMark></>;
}
