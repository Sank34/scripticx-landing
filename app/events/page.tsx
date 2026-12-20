import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { connection } from "next/server";
import Footer from "@/components/Footer";
import { EventsExplorer } from "@/components/events/EventsExplorer";
import { EventTicket } from "@/components/events/EventTicket";
import { StudioHero, container, heading } from "@/components/marketing/Studio";
import { getEvents, hasConfirmedDate, sortEvents } from "@/lib/events-data";
import { getSiteLocale } from "@/config/languages";
import { links } from "@/config/links";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd, eventsStructuredData } from "@/lib/structured-data";

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata({
    locale: await getLocale(),
    path: "/events",
    title: { en: "Events & Workshops", ro: "Evenimente și ateliere" },
    description: {
      en: "Explore upcoming and past ScripticX workshops, courses and coding contests.",
      ro: "Calendarul atelierelor, cursurilor și concursurilor de programare ScripticX.",
    },
  });
}

export default async function EventsPage({ searchParams }: { searchParams: Promise<{ event?: string }> }) {
  await connection();
  const { event } = await searchParams;
  const locale = getSiteLocale(await getLocale());
  const ro = locale === "ro";
  const initialDateTime = new Date().toISOString();
  const events = getEvents(locale);
  const featured = sortEvents(events.filter(hasConfirmedDate), "descending").find(event => event.gallery?.length);

  return (
    <>
      <JsonLd data={eventsStructuredData(events, locale)} />
      <main className="sx-brand pt-16">
        <StudioHero
          mark="line"
          title={ro ? "Ateliere și concursuri" : "Workshops and contests"}
          intro={ro
            ? "Vino la un atelier gratuit de programare în Brăila sau participă la unul dintre concursurile noastre online."
            : "Join us for a free coding workshop in Brăila or take part in one of our online contests."}
          primary={{ href: "#calendar", label: ro ? "Vezi calendarul" : "View calendar" }}
          secondary={{ href: links.contact, label: ro ? "Propune un atelier" : "Suggest a workshop" }}
        >
          {featured && <EventTicket event={featured} locale={locale} initialDateTime={initialDateTime} />}
        </StudioHero>
        <section id="calendar" className={container + " py-14 sm:py-20"}>
          <h2 className={heading + " mb-7"}>Calendar</h2>
          <EventsExplorer key={event} initialEventId={event} events={events} locale={locale} initialDateTime={initialDateTime} />
        </section>
      </main>
      <Footer />
    </>
  );
}
