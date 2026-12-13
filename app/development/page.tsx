import { getLocale } from "next-intl/server";
import { Plus } from "lucide-react";
import Link from "@/components/LocalizedLink";
import { createDivisionPageMetadata } from "@/components/marketing/DivisionPage";
import { DevelopmentHero } from "@/components/marketing/DevelopmentHero";
import { DevelopmentWork } from "@/components/marketing/DevelopmentWork";
import { DevelopmentDetails } from "@/components/marketing/DevelopmentDetails";
import { action, container, heading, StudioNight } from "@/components/marketing/Studio";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { getSiteLocale } from "@/config/languages";
import { links } from "@/config/links";
import { developmentWebsite } from "@/config/development-website";
import { JsonLd, webDesignStructuredData } from "@/lib/structured-data";

export const generateMetadata = () => createDivisionPageMetadata("development");

export default async function DevelopmentPage() {
  const locale = getSiteLocale(await getLocale());
  const content = developmentWebsite[locale];
  return (
    <>
      <main className="sx-brand pt-16">
        <JsonLd data={webDesignStructuredData(locale)} />
        <DevelopmentHero locale={locale} />
        <StudioNight id="work">
          <h2 className={heading}>{locale === "ro" ? "Proiectele noastre" : "Our work"}</h2>
          <DevelopmentWork locale={locale} />
        </StudioNight>
        <DevelopmentDetails locale={locale} />
        <section className="bg-secondary">
          <div className={container + " flex flex-wrap items-center justify-between gap-6 py-16 sm:py-24"}>
            <div>
              <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{content.contactHeading}</h2>
              <p className="mt-4 max-w-xl leading-7 text-muted-foreground">{content.contactDescription}</p>
            </div>
            <Button asChild size="lg" className={action}>
              <Link href={links.developmentContact}>{content.quote}</Link>
            </Button>
          </div>
        </section>
        <section id="development-pricing" className={container + " grid gap-8 py-16 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-16"}>
          <h2 className={heading}>{content.questionsHeading}</h2>
          <div className="divide-y border-y">
            {content.questions.map(({ question, answer }) => (
              <details key={question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {question}<Plus aria-hidden className="size-5 shrink-0 group-open:rotate-45 motion-safe:transition-transform" />
                </summary>
                <p className="pb-6 leading-7 text-muted-foreground">{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
