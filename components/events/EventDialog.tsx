"use client";

import type { SiteLocale } from "@/config/languages";
import type { ScripticxEvent } from "@/types/events";
import { eventSettings } from "@/config/events";
import { eventsContent } from "@/config/events-content";
import { formatEventDate } from "@/lib/event-dates";
import Image from "next/image";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  UsersRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { isOngoingEvent, isUpcomingEvent } from "@/lib/events-data";

export function EventDialog({
  event,
  locale,
  now,
  onOpenChange,
}: {
  event: ScripticxEvent | null;
  locale: SiteLocale;
  now: Date;
  onOpenChange: (open: boolean) => void;
}) {
  const content = eventsContent[locale];
  const [gallerySelection, setGallerySelection] = useState<{
    eventId: string;
    index: number;
  } | null>(null);

  if (!event) return null;

  const upcoming = isUpcomingEvent(event, now);
  const ongoing = isOngoingEvent(event, now);
  const galleryImages = event.gallery?.length
    ? Array.from(
        new Set(
          [event.image, ...event.gallery].filter(
            (image): image is string => Boolean(image),
          ),
        ),
      )
    : [event.modalImage ?? event.image ?? eventSettings.defaultImage];
  const galleryIndex = gallerySelection?.eventId === event.id ? gallerySelection.index : 0;
  const showGallery = !upcoming && galleryImages.length > 1;
  const activeImage = galleryImages[galleryIndex] ?? galleryImages[0];
  const updateGalleryIndex = (update: (current: number) => number) => {
    setGallerySelection({ eventId: event.id, index: update(galleryIndex) });
  };

  return (
    <Dialog open={Boolean(event)} onOpenChange={onOpenChange}>
      <DialogContent
        className="sx-brand max-h-[calc(100svh-1rem)] w-[min(calc(100vw-1.5rem),920px)] gap-0 overflow-y-auto rounded-[18px] p-0 sm:max-h-[min(92svh,900px)] sm:max-w-none"
      >
        <div>
          <div className={showGallery ? "relative aspect-[1.4] max-h-[50svh] overflow-hidden bg-foreground sm:aspect-video" : "relative h-40 overflow-hidden bg-muted sm:h-56"}>
            <Image
              src={activeImage}
              alt=""
              fill
              sizes="920px"
              className={showGallery ? "object-contain" : "object-cover"}
              priority
            />
            <div className="absolute bottom-4 left-5 hidden items-center gap-2 sm:left-7 sm:flex">
              <p className="rounded-md bg-foreground px-3 py-2 text-sm font-medium text-white">
                {content.category[event.category]}
              </p>
              {ongoing ? (
                <p className="rounded-full bg-white px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-black">
                  {content.ongoing}
                </p>
              ) : null}
            </div>
            {showGallery ? (
              <div className="absolute right-4 bottom-3 flex items-center gap-2 sm:right-7">
                <Button
                  type="button"
                  size="icon"
                  variant="secondary"
                  className="size-11 cursor-pointer rounded-full"
                  aria-label={`${content.galleryPrevious} (${galleryIndex + 1}/${galleryImages.length})`}
                  onClick={() =>
                    updateGalleryIndex(
                      (current) => (current - 1 + galleryImages.length) % galleryImages.length,
                    )
                  }
                >
                  <ArrowLeft />
                </Button>
                <span aria-live="polite" className="rounded-md bg-foreground px-2.5 py-1.5 text-sm text-white tabular-nums">
                  {galleryIndex + 1}/{galleryImages.length}
                </span>
                <Button
                  type="button"
                  size="icon"
                  variant="secondary"
                  className="size-11 cursor-pointer rounded-full"
                  aria-label={`${content.galleryNext} (${galleryIndex + 1}/${galleryImages.length})`}
                  onClick={() =>
                    updateGalleryIndex((current) => (current + 1) % galleryImages.length)
                  }
                >
                  <ArrowRight />
                </Button>
              </div>
            ) : null}
          </div>
          <div className="p-5 sm:px-7 sm:py-6">
            <DialogHeader className="text-left">
              <DialogTitle className="text-balance text-2xl font-semibold leading-tight tracking-[-0.04em] sm:text-3xl">
                {event.title}
              </DialogTitle>
              <DialogDescription className="max-w-3xl text-sm leading-6 sm:text-base">
                {event.description}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-5 grid gap-3 border-y py-4 sm:grid-cols-3">
              {[
                {
                  icon: CalendarDays,
                  label: content.date,
                  value: formatEventDate(event, locale),
                },
                {
                  icon: MapPin,
                  label: content.location,
                  value: event.location === "BJPIBR" ? content.library : event.location,
                },
                {
                  icon: UsersRound,
                  label: content.audience,
                  value: event.audience,
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="grid gap-1 text-sm">
                    <p className="flex items-center gap-2 font-semibold"><Icon aria-hidden className="size-4" />{item.label}</p>
                    <p className="text-muted-foreground">{item.value}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-3 hidden sm:block sm:mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.13em] text-muted-foreground">
                {upcoming ? content.upcomingHighlights : content.highlights}
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
                {event.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-5"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border border-emerald-600/30 text-emerald-600">
                      <Check className="size-3" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            {upcoming ? (
              event.link.trim() ? (
                <Button size="lg" className="mt-3 min-h-11 w-full sm:mt-5" asChild>
                  <a href={event.link} target="_blank" rel="noreferrer">
                    {content.signup}
                    <ArrowRight />
                  </a>
                </Button>
              ) : (
                <Button size="lg" className="mt-3 min-h-11 w-full sm:mt-5" disabled>
                  <Clock3 />
                  {content.signupSoon}
                </Button>
              )
            ) : (
              <div className="mt-3 flex items-center gap-2 rounded-[12px] border bg-muted/30 px-4 py-2.5 text-xs text-muted-foreground sm:mt-5 sm:py-3 sm:text-sm">
                <Clock3 className="size-4" />
                {content.eventEnded}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
