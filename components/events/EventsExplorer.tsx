"use client";

import { useEffect, useState } from "react";
import Link from "@/components/LocalizedLink";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "@/components/ui/tabs";
import { EventCard } from "./EventCard";
import { EventDialog } from "./EventDialog";
import { links } from "@/config/links";
import { eventSettings } from "@/config/events";
import { eventsContent } from "@/config/events-content";
import type { SiteLocale } from "@/config/languages";
import type { ScripticxEvent } from "@/types/events";
import { formatEventMonth, formatEventYear, getEventMonthKey } from "@/lib/event-dates";
import { groupEventsByMonth, hasConfirmedDate, isUpcomingEvent, sortEvents } from "@/lib/events-data";

export function EventsExplorer({ events, locale, initialDateTime, initialEventId }: {
  initialEventId?: string;
  events: ScripticxEvent[];
  locale: SiteLocale;
  initialDateTime: string;
}) {
  const content = eventsContent[locale];
  const [now, setNow] = useState(() => new Date(initialDateTime));
  const [selected, setSelected] = useState<ScripticxEvent | null>(() =>
    events.find(event => event.id === initialEventId && hasConfirmedDate(event)) ?? null);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), eventSettings.refreshIntervalMilliseconds);
    return () => window.clearInterval(timer);
  }, []);

  const calendar = {
    upcoming: sortEvents(events.filter(event => isUpcomingEvent(event, now)), "ascending"),
    past: sortEvents(events.filter(event => hasConfirmedDate(event) && !isUpcomingEvent(event, now)), "descending"),
  };
  const tabs = ["upcoming", "past"] as const;
  return (
    <>
      <Tabs defaultValue={selected ? (isUpcomingEvent(selected, now) ? "upcoming" : "past")
        : calendar.upcoming.length || !calendar.past.length ? "upcoming" : "past"}>
        <TabsList variant="segmented" aria-label="Calendar">
          {tabs.map(tab => (
            <TabsTrigger key={tab} value={tab}
              className="min-h-11 px-2 sm:px-4">
              {content[tab]} <span className="font-mono text-xs tabular-nums">{calendar[tab].length}</span>
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsPanels swipe>
          {tabs.map(tab => (
            <TabsContent forceMount value={tab} key={tab} className="mt-8 space-y-10">
              {groupEventsByMonth(calendar[tab]).map(group => (
                <section key={getEventMonthKey(group[0].startAt)} className="grid gap-3 lg:grid-cols-[14rem_1fr] lg:gap-8">
                  <h3 className="text-xl font-bold tracking-tight lg:pt-6">
                    {formatEventMonth(group[0].startAt, locale)} {formatEventYear(group[0].startAt)}
                  </h3>
                  <div className="border-b">
                    {group.map(event => (
                      <EventCard key={event.id} event={event} locale={locale} now={now} onSelect={setSelected} />
                    ))}
                  </div>
                </section>
              ))}
              {!calendar[tab].length && (tab === "upcoming" ? (
                <div className="grid h-full content-center justify-items-start rounded-2xl bg-secondary p-6 sm:p-10">
                  <h3 className="text-balance text-3xl font-bold tracking-tight">{content.emptyTitle}</h3>
                  <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">{content.emptyDescription}</p>
                  <Button asChild size="lg" className="mt-6 min-h-12 rounded-xl"><Link href={links.contact}>{content.emptyAction}</Link></Button>
                </div>
              ) : <p>{locale === "ro" ? "Arhiva e goală." : "No past events yet."}</p>)}
            </TabsContent>
          ))}
        </TabsPanels>
      </Tabs>
      <EventDialog event={selected} locale={locale} now={now} onOpenChange={open => !open && setSelected(null)} />
    </>
  );
}
