import Image from "next/image";
import { getLocale } from "next-intl/server";
import Link from "@/components/LocalizedLink";
import { createDivisionPageMetadata } from "@/components/marketing/DivisionPage";
import { DevelopmentHero } from "@/components/marketing/DevelopmentHero";
import { DevelopmentWork } from "@/components/marketing/DevelopmentWork";
import { BehindTheBuild } from "@/components/marketing/BehindTheBuild";
import { DevelopmentDetails } from "@/components/marketing/DevelopmentDetails";
import { action, container, heading, StudioNight } from "@/components/marketing/Studio";
import { Button } from "@/components/ui/button";
import { StudioAccordion } from "@/components/marketing/StudioAccordion";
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
        <BehindTheBuild ro={locale === "ro"} />
        <DevelopmentDetails locale={locale} />
        <section className="bg-secondary">
          <div className={container + " flex flex-wrap items-center justify-between gap-6 pt-16 pb-20 sm:pt-24 sm:pb-28 lg:pb-32"}>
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
          <div className="relative">
            <Image unoptimized src="/brand/mousey-laptop.svg" width={432} height={200} alt=""
              className="pointer-events-none absolute -top-16 right-0 w-40 -translate-y-[62%] sm:-top-24 sm:w-56 lg:inset-x-0 lg:w-72" />
            <h2 className={heading}>{content.questionsHeading}</h2>
          </div>
          <StudioAccordion items={content.questions.map(({ question, answer }) => ({
            key: question,
            title: question,
            content: <p className="pb-6 leading-7 text-muted-foreground">{answer}</p>,
          }))} />
        </section>
      </main>
      <Footer />
    </>
  );
}
