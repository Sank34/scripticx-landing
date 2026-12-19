"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Download, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { heading, textLink } from "@/components/marketing/Studio";
import { mascotPath, stickers } from "@/config/mascots";
import type { SiteLocale } from "@/config/languages";

const characters = ["all", "Mousey", "Robotrix"] as const;

export function Collection({ locale }: { locale: SiteLocale }) {
  const ro = locale === "ro";
  const [filter, setFilter] = useState<typeof characters[number]>("all");
  const [selected, setSelected] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const items = stickers.filter(item => filter === "all" || item.character === filter);
  const current = items[selected ?? 0];

  function move(delta: number) {
    setSelected(index => ((index ?? 0) + delta + items.length) % items.length);
  }

  return (
    <section id="stickers" aria-labelledby="gallery-title" className="py-12 sm:py-16">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h2 className={heading} id="gallery-title">{ro ? "Stickere" : "Stickers"}</h2>
        <div role="group" aria-label={ro ? "Filtrează după mascotă" : "Filter by mascot"} className="flex gap-6">
          {characters.map(name => (
            <button type="button" key={name} aria-pressed={name === filter} onClick={() => setFilter(name)}
              className="min-h-11 cursor-pointer border-b-[3px] border-transparent font-semibold text-muted-foreground hover:text-foreground aria-pressed:border-[#15815e] aria-pressed:text-foreground">
              {name === "all" ? (ro ? "Toate" : "All") : name}
            </button>
          ))}
        </div>
      </div>
      {filter !== "all" && (
        <p className="mt-6 max-w-xl text-pretty leading-7 text-muted-foreground" aria-live="polite">
          {filter === "Mousey"
            ? (ro ? "Mousey e curios, poartă o pălărie de vrăjitor și apasă întotdeauna pe butonul pe care scrie „Nu apăsa”." : "Mousey wears a wizard hat and wants to know how everything works. Especially buttons marked “Do not press”.")
            : (ro ? "Robotrix repară tot ce găsește prin atelier. De când lucrează cu Mousey, nu prea are timp liber." : "Robotrix fixes anything he finds around the workshop. Since meeting Mousey, he’s had very little time off.")}
        </p>
      )}
      <ul className="mt-7 grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-8 lg:grid-cols-4">
        {items.map((item, index) => (
          <li key={item.id} id={item.id} className="group relative min-w-0 scroll-mt-24 target:[&_img]:rounded-xl target:[&_img]:bg-secondary">
            <button type="button" aria-haspopup="dialog" className="block w-full cursor-zoom-in text-left"
              onClick={event => { opener.current = event.currentTarget; setSelected(index); }}>
              <Image unoptimized width={400} height={400} alt="" src={mascotPath + "/" + item.id + ".svg"}
                className="mx-auto w-[94%] py-3 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-odd:hover:-rotate-3 motion-safe:group-even:hover:rotate-3 motion-safe:hover:scale-105" />
              <span className="flex min-h-14 items-center border-t pr-10 text-sm font-semibold tracking-tight sm:text-lg">{item[locale].title}</span>
            </button>
            <a href={mascotPath + "/" + item.id + ".png"} download
              aria-label={(ro ? "Descarcă " : "Download ") + item[locale].title + " (PNG)"}
              className="absolute -right-2 bottom-1.5 grid size-11 place-items-center rounded-lg hover:bg-secondary">
              <Download className="size-5" />
            </a>
          </li>
        ))}
      </ul>
      <Dialog open={selected !== null} onOpenChange={open => { if (!open) setSelected(null); }}>
        <DialogContent showCloseButton={false}
          className="sx-brand max-h-[90svh] gap-0 overflow-y-auto bg-white p-0 text-foreground sm:max-w-2xl"
          onCloseAutoFocus={event => { event.preventDefault(); opener.current?.focus({ preventScroll: true }); }}
          onKeyDown={event => {
            if (event.key === "ArrowLeft") move(-1);
            if (event.key === "ArrowRight") move(1);
          }}>
          <div className="relative flex items-center justify-between bg-secondary p-2 sm:p-5">
            <DialogClose asChild>
              <Button variant="ghost" size="icon" className="absolute top-2 right-2 size-11 cursor-pointer hover:bg-white"
                aria-label={ro ? "Închide" : "Close"}><X /></Button>
            </DialogClose>
            <Button variant="ghost" size="icon" className="size-11 cursor-pointer hover:bg-white"
              aria-label={ro ? "Stickerul anterior" : "Previous sticker"} onClick={() => move(-1)}><ArrowLeft /></Button>
            <Image unoptimized width={1200} height={1200} src={mascotPath + "/" + current.id + ".png"} alt={current.character}
              className="my-7 w-[min(60%,40svh)]" />
            <Button variant="ghost" size="icon" className="size-11 cursor-pointer hover:bg-white"
              aria-label={ro ? "Stickerul următor" : "Next sticker"} onClick={() => move(1)}><ArrowRight /></Button>
          </div>
          <div className="p-5 sm:p-8">
            <div aria-live="polite" aria-atomic="true">
              <DialogTitle className="text-2xl font-bold tracking-tight sm:text-3xl">{current[locale].title}</DialogTitle>
              <DialogDescription className="mt-2 min-h-12 text-base leading-6">{current[locale].story}</DialogDescription>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-5">
              <Button asChild className="min-h-11"><a download href={mascotPath + "/" + current.id + ".png"}><Download />PNG · 1200 px</a></Button>
              <a download className={textLink + " gap-2"} href={mascotPath + "/" + current.id + ".svg"}><Download className="size-4" />SVG</a>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
