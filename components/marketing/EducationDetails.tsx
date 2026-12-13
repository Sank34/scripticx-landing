import Link from "@/components/LocalizedLink";
import { EducationActivities } from "@/components/marketing/EducationActivities";
import { EducationGroups } from "@/components/marketing/EducationGroups";
import { action, container, heading, textLink } from "@/components/marketing/Studio";
import MiniScriptDemo from "@/components/marketing/MiniScriptDemo";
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
      <section id="capabilities" className={container + " grid items-center gap-8 py-16 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"}>
        <div>
          <h2 className={heading}>{ro ? "Încearcă o buclă WHILE" : "Try a WHILE loop"}</h2>
          <p className="mt-5 max-w-md leading-7 text-muted-foreground">
            {ro ? "Schimbă numărul de pași și apasă „Rulează”. Ai trecut de șoricel? Apasă „Pas” ca să vezi unde trebuia să te oprești." : "Change the step count and hit Run. Overshot the mouse? Use Step to see where to stop."}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button asChild size="lg" className={action}>
              <Link href="/platform">{ro ? "Vezi platforma" : "Explore the platform"}</Link>
            </Button>
            <Link href={links.youtube} className={textLink}>{ro ? "Lecții pe YouTube" : "YouTube lessons"}</Link>
          </div>
        </div>
        <MiniScriptDemo romanian={ro} />
      </section>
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
