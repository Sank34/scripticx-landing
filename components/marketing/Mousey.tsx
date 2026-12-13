"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import type { Rive } from "@rive-app/canvas-single";
import Link from "@/components/LocalizedLink";

export default function Mousey({ romanian }: { romanian: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const reducedMotion = useReducedMotion();
  const nearby = useInView(canvasRef, { once: true, margin: "400px" });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion || !nearby) return;

    let player: Rive | undefined;
    let disposed = false;
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) player?.startRendering();
      else player?.stopRendering();
    });

    const load = async () => {
      try {
        const { Rive } = await import("@rive-app/canvas-single");
        if (disposed) return;
        player = new Rive({
          canvas,
          src: "/brand/mousey.riv",
          stateMachine: "State Machine 1",
          autoplay: true,
          onLoad() {
            if (disposed) return;
            visibility.observe(canvas);
            setReady(true);
          },
          onLoadError() {
            if (!disposed) setReady(false);
          },
        });
      } catch {
        // The PNG keeps the demo link usable if the runtime cannot load.
        if (!disposed) setReady(false);
      }
    };

    void load();
    return () => {
      disposed = true;
      visibility.disconnect();
      player?.cleanup();
    };
  }, [nearby, reducedMotion]);

  return (
    <Link
      href="#demo"
      aria-label={romanian ? "Mă prinzi? Încearcă jocul MiniScript+" : "Catch me? Try the MiniScript+ game"}
      className="group absolute -bottom-[9%] -left-[4%] flex items-end rounded-xl"
    >
      <span className="relative block aspect-[500/720] w-[clamp(4.5rem,11vw,9.5rem)] -rotate-6 overflow-hidden rounded-xl border-4 border-white bg-white shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:rotate-3 motion-safe:group-focus-visible:rotate-3 motion-safe:group-active:scale-95">
        {(!ready || reducedMotion) && (
          <Image src="/brand/mascota-soricel.png" alt="" fill sizes="152px" className="object-contain p-1" />
        )}
        <canvas ref={canvasRef} width={500} height={720} aria-hidden="true" className="block size-full" />
      </span>
      <span className="relative mb-3 -ml-2 rounded-xl rounded-bl-none bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground shadow-sm group-hover:underline">
        {romanian ? "Mă prinzi?" : "Catch me?"}
      </span>
    </Link>
  );
}
