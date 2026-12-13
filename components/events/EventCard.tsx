"use client";

import { ArrowUpRight } from "lucide-react";
import { eventsContent } from "@/config/events-content";
import type { SiteLocale } from "@/config/languages";
import { formatEventDate } from "@/lib/event-dates";
import { isOngoingEvent } from "@/lib/events-data";
import type { ScripticxEvent } from "@/types/events";

export function EventCard({ event, locale, now, onSelect }: {
  event: ScripticxEvent;
  locale: SiteLocale;
  now: Date;
  onSelect: (event: ScripticxEvent) => void;
}) {
  const content = eventsContent[locale];
  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      aria-haspopup="dialog"
      aria-label={content.details + ": " + event.title + ", " + formatEventDate(event, locale)}
      className="group grid w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-3 border-t py-6 text-left hover:bg-secondary focus-visible:bg-secondary sm:px-4 md:grid-cols-[1fr_13rem_auto] md:gap-6"
    >
      <span>
        <span className="text-sm font-medium text-muted-foreground">
          {formatEventDate(event, locale)} · {content.category[event.category]}
          {isOngoingEvent(event, now) && " · " + content.ongoing}
        </span>
        <span className="mt-1 block text-balance text-xl font-semibold tracking-tight sm:text-2xl">{event.title}</span>
      </span>
      <span className="col-start-1 text-sm text-muted-foreground md:col-auto">{event.location === "BJPIBR" ? content.library : event.location}</span>
      <ArrowUpRight aria-hidden className="col-start-2 row-start-1 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1 md:col-auto md:row-auto" />
    </button>
  );
}
