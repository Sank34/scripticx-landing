import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getLocale } from "next-intl/server";
import { StudioAccordion } from "@/components/marketing/StudioAccordion";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { DeliveryDivider } from "./DeliveryDivider";
import { SponsorshipOptions } from "@/components/marketing/SponsorshipOptions";
import { action, container, heading, StudioHero, StudioNight, workshopPath } from "@/components/marketing/Studio";
import { Button } from "@/components/ui/button";
import { getSiteLocale } from "@/config/languages";
import { links } from "@/config/links";
import { partners } from "@/config/partners";
import { partnersContent } from "@/config/partnerships";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata({
    locale: await getLocale(),
    path: "/partners",
    title: { en: partnersContent.en.metadata.title, ro: partnersContent.ro.metadata.title },
    description: { en: partnersContent.en.metadata.description, ro: partnersContent.ro.metadata.description },
  });
}

export default async function PartnersPage() {
  const locale = getSiteLocale(await getLocale());
  const ro = locale === "ro";
  const content = partnersContent[locale];
  const sections = [
    { title: ro ? "Cum poți contribui" : "How to help", items: content.collaboration.items },
    { title: content.benefits.eyebrow, items: content.benefits.items },
    { title: content.process.eyebrow, items: content.process.steps },
  ];

  return (
    <>
      <main className="sx-brand pt-16">
        <StudioHero
          mark="wave"
          title={content.metadata.title}
          intro={ro ? "O sală, câteva laptopuri sau o după-amiază cu un mentor pot face posibil un atelier gratuit în Brăila. Dacă ai o idee, ne-ar plăcea să o auzim." : "A room, a few laptops or an afternoon with a mentor can make a free workshop in Brăila possible. We’d love to hear your idea."}
          primary={{ href: links.contact, label: content.hero.primary }}
          secondary={{ href: "#sponsorship", label: ro ? "Sponsorizări" : "Sponsorship" }}
        >
          <div className="studio-album relative mx-auto mb-4 w-[86%]">
            <figure className="studio-print relative rotate-3 bg-white p-3">
              <Image src={workshopPath + "/IMG_1137.jpg"} width={1100} height={780} alt="" priority sizes="(min-width:1024px) 42vw, 90vw" className="aspect-[1.5] w-full object-cover" />
              <figcaption className="max-w-[72%] px-1 pt-3 pb-1 text-sm font-semibold sm:text-lg">{ro ? "Atelier de programare, Brăila" : "Programming workshop, Brăila"}</figcaption>
            </figure>
            <Image unoptimized src="/brand/mousey-heart.svg" width={310} height={252} alt=""
              className="pointer-events-none absolute -right-[12%] -bottom-[11%] w-[41%] rotate-6" />
          </div>
        </StudioHero>
        <StudioNight id="current-partners">
          <h2 className={heading}>{ro ? "Cine ne susține" : "Our supporters"}</h2>
          <div className="mt-10 grid grid-cols-2 gap-6 pb-10 sm:grid-cols-3 lg:grid-cols-5">
            {partners.map(partner => (
              <Link key={partner.name} href={partner.url} target="_blank" rel="noreferrer" className="group min-w-0">
                <span className="flex aspect-[1.7] items-center justify-center rounded-xl bg-white p-4 motion-safe:transition-transform motion-safe:group-hover:-rotate-3">
                  <Image src={partner.logo} alt={partner.name} width={220} height={110} className="h-full w-full object-contain" />
                </span>
                <span className="mt-4 flex items-center justify-between gap-2 font-semibold group-hover:text-primary">{partner.shortName}<ArrowUpRight aria-hidden className="size-4 shrink-0" /></span>
                <span className="mt-1 block text-sm text-muted-foreground">{content.directory.types[partner.type]}</span>
              </Link>
            ))}
          </div>
        </StudioNight>
        <div id="sponsorship" className="relative scroll-mt-16">
          <DeliveryDivider />
          <SponsorshipOptions content={content.sponsorship} />
        </div>
        <section className={container + " grid gap-10 py-16 sm:py-24 lg:grid-cols-[.8fr_1.2fr]"}>
          <div className="relative">
            <h2 className={heading}>{ro ? "Parteneriate" : "Partnerships"}</h2>
            <Button asChild size="lg" className={action + " mt-7"}><Link href={links.contact}>{content.process.action}</Link></Button>
            <Image unoptimized src="/brand/paper-flight.svg" width={440} height={171} alt=""
              className="pointer-events-none mt-7 w-[72%] max-w-xs max-lg:hidden" />
          </div>
          <StudioAccordion triggerClassName="sm:text-xl" items={sections.map(section => ({
            key: section.title,
            title: section.title,
            content: (
              <dl className="space-y-5 pb-8">
                {section.items.map(item => (
                  <div key={item.title}>
                    <dt className="font-semibold">{item.title}</dt>
                    <dd className="mt-1 leading-7 text-muted-foreground">{item.description}</dd>
                  </div>
                ))}
              </dl>
            ),
          }))} />
        </section>
      </main>
      <Footer />
    </>
  );
}
