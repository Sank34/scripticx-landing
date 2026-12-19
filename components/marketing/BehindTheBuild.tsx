"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Crop, Printer, RotateCcw, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { container, heading, workshopPath } from "./Studio";
import styles from "./BehindTheBuild.module.css";

const photos = [
  { id: "1126", en: "Robot on the table", ro: "Robot pe masă" },
  { id: "1178", en: "The workshop group", ro: "Grupa de la atelier" },
  { id: "1131", en: "The robot and the laptop", ro: "Robotul și laptopul" },
];
const formats = [[15, 10], [10, 10], [10, 15]];
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function BehindTheBuild({ ro }: { ro: boolean }) {
  const [photo, setPhoto] = useState(0);
  const [format, setFormat] = useState(0);
  const [zoom, setZoom] = useState(1.15);
  const [preview, setPreview] = useState(false);
  const [position, setPosition] = useState({ x: .5, y: .5 });
  const drag = useRef<{ id: number; x: number; y: number; left: number; top: number } | null>(null);
  const [width, height] = formats[format];
  // The workshop photos are all 3:2. Pan only the part that extends past the paper.
  const excessX = zoom * 1.5 * height / width - 1;
  const excessY = zoom - 1;
  const locale = ro ? "ro" : "en";
  const size = `${width} × ${height} cm`;
  function reset() {
    setPosition({ x: .5, y: .5 });
    setZoom(1.15);
    setPreview(false);
  }

  return (
    <section id="behind-the-build" className="scroll-mt-16 bg-[var(--paper)]">
      <div className={container + " grid items-center gap-8 py-14 sm:py-20 lg:grid-cols-[.9fr_1.1fr] lg:gap-16"}>
        <div>
          <h2 className={heading}>{ro ? "În culisele proiectului" : "Behind the build"}</h2>
          <p className="mt-5 max-w-lg text-base leading-7 text-pretty text-muted-foreground sm:text-lg">
            {ro ? "Pentru uprintpro.ro am construit un editor foto în browser. Înainte de comandă, vezi exact ce intră în cadru. Colegul din stânga îți va mulțumi."
              : "We built a photo editor for uprintpro.ro so customers can check the crop before ordering. Especially handy for the friend on the far left."}
          </p>
          <fieldset className="mt-7">
            <legend className="mb-2 font-semibold">{ro ? "Alege o fotografie de la atelier" : "Pick a workshop photo"}</legend>
            <div className="flex gap-3">
              {photos.map((item, index) => (
                <button key={item.id} type="button" aria-pressed={photo === index} onClick={() => { setPhoto(index); reset(); }}
                  className="relative aspect-[1.5] w-[26%] max-w-24 cursor-pointer overflow-hidden rounded-lg aria-pressed:ring-2 aria-pressed:ring-[#146548] aria-pressed:ring-offset-2">
                  <Image fill sizes="100px" alt={item[locale]} src={`${workshopPath}/IMG_${item.id}.jpg`} />
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="mt-6">
            <legend className="mb-2 font-semibold">{ro ? "Format la print" : "Print size"} <span className="sm:hidden">(cm)</span></legend>
            <div className="flex gap-2">
              {formats.map(([w, h], i) => (
                <Button key={i} variant={format === i ? "default" : "outline"} aria-pressed={format === i}
                  className="min-h-11 cursor-pointer px-2 tabular-nums sm:px-4" onClick={() => setFormat(i)}>
                  {w} × {h}<span className="hidden sm:inline"> cm</span>
                </Button>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="min-w-0">
          <div className={styles.mat} data-preview={preview}>
            <div className={styles.paper} style={{ aspectRatio: width / height, height: height === 15 ? "78%" : "68%" }}>
              <div className={styles.photo} role="group" tabIndex={preview ? -1 : 0}
                aria-label={ro ? "Trage fotografia sau folosește săgețile pentru încadrare" : "Drag the photo or use arrow keys to crop"}
                onPointerDown={event => {
                  if (preview || !event.isPrimary || event.button !== 0) return;
                  event.currentTarget.setPointerCapture(event.pointerId);
                  drag.current = { id: event.pointerId, x: event.clientX, y: event.clientY, left: position.x, top: position.y };
                }}
                onLostPointerCapture={() => { drag.current = null; }}
                onPointerMove={event => {
                  const from = drag.current;
                  if (!from || event.pointerId !== from.id) return;
                  const box = event.currentTarget.getBoundingClientRect();
                  setPosition({
                    x: excessX ? clamp(from.left - (event.clientX - from.x) / (box.width * excessX)) : from.left,
                    y: excessY ? clamp(from.top - (event.clientY - from.y) / (box.height * excessY)) : from.top,
                  });
                }}
                onKeyDown={event => {
                  if (preview) return;
                  const delta = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[event.key];
                  if (!delta) return;
                  event.preventDefault();
                  setPosition({ x: clamp(position.x - delta[0] * .05), y: clamp(position.y - delta[1] * .05) });
                }}>
                <Image draggable={false} src={`${workshopPath}/IMG_${photos[photo].id}.jpg`} width={1200} height={800}
                  sizes="(max-width: 720px) 100vw, 840px" alt={photos[photo][locale]}
                  style={{ height: zoom * 100 + "%", width: "auto", maxWidth: "none", position: "absolute",
                    left: -excessX * position.x * 100 + "%", top: -excessY * position.y * 100 + "%" }} />
              </div>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {preview ? (
              <output className="flex-1 text-sm font-medium">{size}</output>
            ) : (
              <label className="flex min-h-11 flex-1 items-center gap-2">
                <ZoomIn aria-hidden className="size-5 shrink-0" />
                <input className="h-10 w-full min-w-14 cursor-pointer accent-[#146548]" aria-label="Zoom" type="range"
                  min="1" max="2" step=".01" value={zoom} onChange={event => setZoom(Number(event.target.value))} />
              </label>
            )}
            <Button variant="ghost" size="icon" className="size-11 cursor-pointer" onClick={reset}
              aria-label={ro ? "Resetează încadrarea" : "Reset crop"}><RotateCcw /></Button>
            <Button className="min-h-11 cursor-pointer" onClick={() => setPreview(!preview)}>
              {preview ? <Crop /> : <Printer />}
              {preview ? (ro ? "Editează" : "Edit crop") : (ro ? "Vezi printul" : "Preview print")}
            </Button>
          </div>
          <div className="mt-1 grid text-sm text-muted-foreground">
            <p className={`col-start-1 row-start-1 ${preview ? "invisible" : ""}`}>
              {ro ? "Demo interactiv. Trage fotografia sau folosește săgețile pentru încadrare."
                : "Interactive demo. Drag the photo or use the arrow keys to adjust the crop."}
            </p>
            <p className={`col-start-1 row-start-1 ${preview ? "" : "invisible"}`}>
              {ro ? "Editorul păstrează proporțiile fotografiei și taie doar ce iese din cadru."
                : "The editor keeps the photo in proportion and trims only what falls outside the frame."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
