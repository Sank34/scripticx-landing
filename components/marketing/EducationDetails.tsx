import Link from "@/components/LocalizedLink";
import { EducationActivities } from "@/components/marketing/EducationActivities";
import { EducationGroups } from "@/components/marketing/EducationGroups";
import { action, container, heading, textLink } from "@/components/marketing/Studio";
import { Experiments } from "./playground/Experiments";
import { Button } from "@/components/ui/button";
import type { SiteLocale } from "@/config/languages";
import { educationContent } from "@/config/education";
import { links } from "@/config/links";

export function EducationDetails({ locale }: { locale: SiteLocale }) {
  const { activities, pricing } = educationContent[locale];
  const ro = locale === "ro";

  return (
    <>
      <EducationGroups locale={locale} />
      <Experiments ro={ro} />
      <section className="bg-secondary">
        <div className={container + " py-16 sm:py-24"}>
          <div className="mb-10 flex flex-wrap items-center justify-between gap-5">
            <h2 className={heading}>{ro ? "Ateliere și concursuri" : "Workshops and contests"}</h2>
            <Link href="/events" className={textLink}>{activities.eventsLabel}</Link>
          </div>
          <EducationActivities items={activities.items} />
        </div>
      </section>
      <section className={container + " flex flex-wrap items-center justify-between gap-6 py-16 sm:py-24"}>
        <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{ro ? "Ce grupă ți se potrivește?" : "Which group fits you?"}</h2>
        <Button asChild size="lg" className={action}><Link href={links.contact}>{pricing.contact}</Link></Button>
      </section>
    </>
  );
}
