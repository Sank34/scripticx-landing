"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "@/components/LocalizedLink";

type Frame = {
  src: string;
  caption: string;
  href: string;
};

export default function StudioAlbum({ frames, romanian }: { frames: Frame[]; romanian: boolean }) {
  const [index, setIndex] = useState(0);
  const current = frames[index];
  const reduced = useReducedMotion();

  function turn(step: number) {
    setIndex(value => (value + step + frames.length) % frames.length);
  }

  return (
    <div className="studio-album relative mx-auto w-[86%] max-w-[34rem]">
      <motion.div
        className="studio-print relative rotate-3 bg-white p-[2.4%] text-foreground"
        whileHover={reduced ? undefined : { rotate: -2, y: -5 }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
      >
        <Link href={current.href} className="group block">
          <div className="relative aspect-[1.4] overflow-hidden bg-muted">
            {frames.map((frame, position) => (
              <Image key={frame.src} src={frame.src} alt="" fill
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 540px, 85vw"
                loading={position === 0 ? "eager" : "lazy"}
                className={`object-cover object-top motion-safe:transition-opacity motion-safe:duration-300 ${position === index ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <span aria-live="polite" className="flex min-h-12 items-center pl-2 pr-[21%] text-sm font-semibold tracking-tight group-hover:underline sm:text-lg">
            {current.caption}
          </span>
        </Link>
        <Image src="/brand/mascota-robotel.png" width={1355} height={1212} alt=""
          className="pointer-events-none absolute -right-[10%] -bottom-[11%] w-[33%] -rotate-12 drop-shadow-sm" />
      </motion.div>
      <div className="mt-8 flex items-center justify-center gap-4">
        <Button size="icon" variant="outline" aria-label={romanian ? "Imaginea anterioară" : "Previous image"}
          className="size-11 cursor-pointer rounded-full border-input bg-transparent" onClick={() => turn(-1)}>
          <ArrowLeft />
        </Button>
        <span aria-hidden="true" className="text-sm font-semibold tabular-nums">{index + 1} / {frames.length}</span>
        <Button size="icon" variant="outline" aria-label={romanian ? "Imaginea următoare" : "Next image"}
          className="size-11 cursor-pointer rounded-full border-input bg-transparent" onClick={() => turn(1)}>
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
