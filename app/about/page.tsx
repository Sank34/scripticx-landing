import type { Metadata } from "next";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { MarkedTitle } from "@/components/marketing/PencilMark";
import { action, container, heading, StudioHero, StudioNight, textLink, workshopPath } from "@/components/marketing/Studio";
import { Button } from "@/components/ui/button";
import { aboutContent } from "@/config/about";
import { getSiteLocale } from "@/config/languages";
import { links } from "@/config/links";
import { teamMembers } from "@/config/team";
import { absoluteUrl, createPageMetadata, localizedPath, siteConfig } from "@/lib/metadata";
import { JsonLd, organizationId, websiteId } from "@/lib/structured-data";
import { getTeamMember } from "@/lib/team-data";

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata({
    locale: await getLocale(),
    path: "/about",
    title: { en: aboutContent.en.metadata.title, ro: aboutContent.ro.metadata.title },
    description: { en: aboutContent.en.metadata.description, ro: aboutContent.ro.metadata.description },
  });
}

export default async function AboutPage() {
  const locale = getSiteLocale(await getLocale());
  const ro = locale === "ro";
  const content = aboutContent[locale];
  const roles = await getTranslations("Team.roles");
  const founder = getTeamMember(siteConfig.organization.founderSlug)!;
  const pageUrl = absoluteUrl(localizedPath("/about", locale));

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "AboutPage",
        "@id": pageUrl,
        url: pageUrl,
        name: content.metadata.title,
        description: content.metadata.description,
        inLanguage: locale,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": organizationId },
      }} />
      <main className="sx-brand pt-16">
        <StudioHero
          title={content.title}
          intro={siteConfig.definitions[locale]}
          primary={{ href: links.contact, label: ro ? "Scrie-ne" : "Get in touch" }}
          secondary={{ href: "/partners", label: content.partners.all }}
        >
          <ul id="team" aria-label={content.team.title} className="mx-auto grid w-[96%] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
            {teamMembers.map(member => (
              <li key={member.slug} className="relative odd:-rotate-3 even:rotate-2 hover:z-10 focus-within:z-10">
                <Link href={"/members/" + member.slug} className="group studio-print block bg-white p-2 pb-3 text-center motion-safe:transition-transform motion-safe:hover:-translate-y-2 motion-safe:focus-visible:-translate-y-2">
                  <Image src={member.image} width={330} height={330} alt="" sizes="(min-width:1024px) 15vw, 40vw" className="aspect-square w-full object-cover object-top" />
                  <span className="mt-2 block text-sm font-semibold group-hover:underline sm:text-base">{member.name}</span>
                  <span className="block text-xs leading-5 text-muted-foreground">{roles(member.roles[0])}</span>
                </Link>
              </li>
            ))}
          </ul>
        </StudioHero>
        <StudioNight id="story">
          <div className="grid gap-9 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
            <h2 className={heading}>
              <MarkedTitle text={content.story.title} />
            </h2>
            <div className="max-w-2xl space-y-5 text-pretty leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {content.story.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
          <dl className="mt-12 grid gap-8 border-t border-white/20 pt-10 sm:grid-cols-3 lg:mt-16">
            <div>
              <dt className="text-primary">{content.facts.founded}</dt>
              <dd className="mt-2 text-2xl font-bold tracking-tight lg:text-4xl">{content.facts.foundedValue}</dd>
            </div>
            <div>
              <dt className="text-primary">{content.facts.founder}</dt>
              <dd className="mt-2 text-2xl tracking-tight lg:text-4xl">
                <Link href={"/members/" + founder.slug} className={textLink + " font-bold!"}>{founder.name}</Link>
              </dd>
            </div>
            <div>
              <dt className="text-primary">{content.facts.location}</dt>
              <dd className="mt-2 text-2xl font-bold tracking-tight lg:text-4xl">{content.facts.locationValue}</dd>
            </div>
          </dl>
        </StudioNight>
        <section className={container + " grid items-center gap-12 py-16 sm:py-24 md:grid-cols-2 lg:gap-24"}>
          <div className="mx-3 -rotate-2">
            <Image src={workshopPath + "/IMG_1178.jpg"} width={1200} height={800} alt={ro ? "Atelier de programare în Brăila" : "Coding workshop in Brăila"} sizes="(min-width:768px) 45vw, 90vw" className="aspect-[3/2] w-full rounded-xl object-cover shadow-[8px_8px_0_var(--marker)]" />
          </div>
          <div>
            <h2 className={heading}>{ro ? "Unde ne găsești" : "Where to find us"}</h2>
            <p className="mt-6 max-w-lg leading-7 text-muted-foreground">{content.events.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Button asChild size="lg" className={action}><Link href="/events">{content.events.all}</Link></Button>
              <Link href={links.youtube} className={textLink}>{content.free.youtube}</Link>
            </div>
          </div>
        </section>
        <nav className={container + " flex flex-wrap gap-x-8 gap-y-2 border-t py-10"}>
          {content.parts.items.map(part => <Link key={part.key} href={part.href} className={textLink}>{part.link}</Link>)}
        </nav>
      </main>
      <Footer />
    </>
  );
}
