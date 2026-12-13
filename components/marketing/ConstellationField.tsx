export function ConstellationField({ compact = false }: { compact?: boolean }) {
  return (
    <div aria-hidden className="sx-northern-sky pointer-events-none absolute inset-0"
      style={{ opacity: compact ? .32 : .55 }} />
  );
}

// The chart extends beyond its central 500 × 500 region so the stars can
// fade behind the surrounding section without changing their aspect ratio.
export function Orion() {
  return (
    <div aria-hidden className="sx-orion pointer-events-none relative mx-auto aspect-square w-full max-w-[32rem]">
      <span className="absolute top-[38%] right-[65%] -translate-y-1/2">Betelgeuse</span>
      <span className="absolute top-[87.2%] left-[50%] -translate-y-1/2">Rigel</span>
      <span className="absolute top-[72%] left-[62%] font-mono text-xs tracking-[.25em] text-emerald-100">ORION</span>
    </div>
  );
}
