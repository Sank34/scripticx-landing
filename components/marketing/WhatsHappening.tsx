import { ArrowUpRight, CalendarDays, Crop, NotebookPen } from "lucide-react";
import Link from "@/components/LocalizedLink";
import type { SiteLocale } from "@/config/languages";
import { getBlogPosts } from "@/lib/blog";
import { getEvents, hasConfirmedDate, isUpcomingEvent, sortEvents } from "@/lib/events-data";
import { container } from "./Studio";

export async function WhatsHappening({ locale }: { locale: SiteLocale }) {
  const ro = locale === "ro";
  const now = new Date();
  const events = sortEvents(getEvents(locale).filter(hasConfirmedDate), "ascending");
  const event = events.find(item => isUpcomingEvent(item, now)) ?? events.at(-1);
  const post = (await getBlogPosts(locale))[0];
  const format = new Intl.DateTimeFormat(ro ? "ro-RO" : "en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Bucharest",
  });
  const updates = [
    {
      date: "2026-12-19", icon: Crop, href: "/development#behind-the-build",
      title: ro ? "Cum am construit editorul foto pentru uprintpro.ro" : "Behind the build of uprintpro.ro’s photo editor",
    },
    ...(event ? [{
      date: event.startAt, icon: CalendarDays, href: `/events?event=${encodeURIComponent(event.id)}#calendar`, title: event.title,
    }] : []),
    ...(post ? [{
      date: post.date, icon: NotebookPen, href: `/blog/${post.slug}`, title: post.title,
    }] : []),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));

  return (
    <section id="updates" className={container + " scroll-mt-16"}>
      <div className="grid items-start gap-6 border-t py-12 md:grid-cols-[.8fr_1.2fr] md:gap-12 lg:py-16">
        <h2 className="max-w-[13ch] text-4xl leading-[1.05] font-bold tracking-[-.05em] lg:text-5xl">
          {ro ? "Ce mai facem la ScripticX" : "What’s happening at ScripticX"}
        </h2>
        <ul className="divide-y">
          {updates.map(({ date, icon: Icon, href, title }) => (
            <li key={href}>
              <Link href={href} className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 py-4 sm:grid-cols-[auto_7rem_1fr_auto]">
                <Icon aria-hidden className="row-span-2 size-5 text-[#246348] sm:row-span-1" />
                <time dateTime={date} className="text-sm text-muted-foreground tabular-nums">{format.format(new Date(date))}</time>
                <span className="col-start-2 text-base leading-snug font-semibold tracking-tight group-hover:underline sm:col-start-3 lg:text-lg">{title}</span>
                <ArrowUpRight aria-hidden className="col-start-3 row-span-2 row-start-1 size-5 motion-safe:transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:col-start-4 sm:row-span-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
