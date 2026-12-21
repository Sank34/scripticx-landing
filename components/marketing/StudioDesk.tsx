"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Link from "@/components/LocalizedLink";
import { MouseStop } from "./MouseTrail";
import styles from "./StudioDesk.module.css";

type Photo = { src: string; caption: string };

export default function StudioDesk({ photos, romanian }: {
  photos: Photo[];
  romanian: boolean;
}) {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const variable = romanian ? "pas" : "step";
  const hint = romanian ? "Trage poza sau apasă pentru următoarea" : "Drag the photo or tap for the next one";

  function move(x: number, y: number) {
    // Limit movement in photo-relative units so the print stays within reach after resizing.
    setOffset({ x: Math.max(-9, Math.min(37, x)), y: Math.max(-44, Math.min(12, y)) });
  }

  return (
    <div className={styles.desk}>
      <svg className={styles.marks} viewBox="0 0 600 460" fill="none" stroke="#146a51" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M37 99l-22 -8m31 -9L32 62m31 11-2 -23M519 18l4 15 15 4-15 4-4 16-4-16-15-4 15-4zM553 19h14m-7-7v14"/>
        <path d="M365 433c-27 21-62 18-88 1m5 17-8-19 21-4"/>
      </svg>
      <Link href="/development#project-velocityrobotics" className={styles.laptop} aria-label="Velocity Robotics">
        <span className={styles.screen}>
          <Image src="/projects/velocityrobotics-showcase.webp" alt="" fill sizes="(max-width: 640px) 68vw, 440px" priority draggable={false} />
        </span>
      </Link>
      <a href="#demo" className={styles.note} aria-label={romanian ? "Încearcă jocul MiniScript+" : "Try the MiniScript+ game"}>
        <span>{variable} = 0</span>
        <span><b>WHILE</b> {variable} &lt; <strong>?</strong></span>
        <span>&nbsp; {variable} = {variable} + 1</span>
        <span><b>END</b></span>
      </a>
      <a className={styles.robot} href="#workshops" aria-label={romanian ? "Cursuri și ateliere" : "Classes and workshops"}>
        <Image src="/brand/mascota-robotel.png" alt="" width={1355} height={1212} sizes="160px" draggable={false} />
      </a>
      <button
        type="button"
        title={hint}
        aria-label={photo.caption + ". " + hint}
        className={styles.print}
        style={{ translate: `${offset.x}% ${offset.y}%` }}
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
        onKeyDown={event => {
          const { x, y } = offset;
          switch (event.key) {
            case "ArrowLeft": move(x - 5, y); break;
            case "ArrowRight": move(x + 5, y); break;
            case "ArrowUp": move(x, y - 5); break;
            case "ArrowDown": move(x, y + 5); break;
            default: return;
          }
          event.preventDefault();
        }}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          const el = event.currentTarget;
          el.setPointerCapture(event.pointerId);
          drag.current = {
            x: event.clientX - offset.x * el.offsetWidth / 100,
            y: event.clientY - offset.y * el.offsetHeight / 100,
            moved: false,
          };
        }}
        onPointerMove={event => {
          const start = drag.current;
          const el = event.currentTarget;
          if (!start || !el.hasPointerCapture(event.pointerId)) return;
          const x = (event.clientX - start.x) * 100 / el.offsetWidth;
          const y = (event.clientY - start.y) * 100 / el.offsetHeight;
          if (!start.moved && Math.hypot(x - offset.x, y - offset.y) < 3) return;
          start.moved = true;
          move(x, y);
        }}
        onPointerCancel={() => { drag.current = null; }}
        onClick={event => {
          if (event.detail === 0 || !drag.current?.moved) {
            setIndex(i => (i + 1) % photos.length);
            setOffset({ x: 0, y: 0 });
          }
          drag.current = null;
        }}
      >
        <span className={styles.snapshot}>
          <span className={styles.picture}>
            <Image key={photo.src} src={photo.src} alt="" fill sizes="(max-width: 640px) 52vw, 340px" loading="eager" draggable={false} />
          </span>
          <span aria-live="polite">{photo.caption}</span>
          <svg width="26" height="20" viewBox="0 0 26 20" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" aria-hidden>
            <path d="M2 11Q12 8 23 10M15 2L24 10L16 18" />
          </svg>
        </span>
      </button>
      <MouseStop className={styles.mouse} romanian={romanian} />
    </div>
  );
}
