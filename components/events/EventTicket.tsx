"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { EventDialog } from "./EventDialog";
import { formatEventDate } from "@/lib/event-dates";
import type { SiteLocale } from "@/config/languages";
import type { ScripticxEvent } from "@/types/events";

export function EventTicket({ event, locale, initialDateTime }: {
  event: ScripticxEvent;
  locale: SiteLocale;
  initialDateTime: string;
}) {
  const [open, setOpen] = useState(false);
  const photo = event.image ?? event.gallery?.[0];
  if (!photo) return null;
  return (
    <div className="studio-album relative mx-auto w-[94%]">
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog"
        className="group relative grid w-full rotate-3 cursor-pointer grid-cols-[1fr_auto] overflow-hidden rounded-xl border-2 border-foreground bg-white text-left shadow-[6px_7px_0_var(--foreground)] motion-safe:transition-transform motion-safe:hover:rotate-0">
        <span className="min-w-0 p-3 sm:p-5">
          <span className="relative block aspect-[1.7] overflow-hidden rounded-md">
            <Image src={photo} alt="" fill priority sizes="(min-width:1024px) 40vw, 85vw" className="object-cover" />
          </span>
          <span className="mt-4 block text-sm font-medium">{formatEventDate(event, locale)}</span>
          <span className="mt-1 block text-balance text-lg leading-tight font-bold tracking-tight group-hover:underline sm:text-2xl">{event.title}</span>
        </span>
        <span className="flex items-center justify-between gap-2 border-l-2 border-dashed border-foreground bg-(--marker) px-3 py-5 text-sm font-bold [writing-mode:vertical-rl] sm:px-5 sm:text-base">
          ScripticX <ArrowUpRight aria-hidden />
        </span>
      </button>
      <EventDialog event={open ? event : null} locale={locale} now={new Date(initialDateTime)} onOpenChange={setOpen} />
    </div>
  );
}
