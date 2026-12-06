import { links } from "@/config/links";
import { getLocale } from "next-intl/server";
import Link from "@/components/LocalizedLink";
import { createDivisionPageMetadata } from "@/components/marketing/DivisionPage";
import { DevelopmentHero } from "@/components/marketing/DevelopmentHero";
import { DevelopmentWork } from "@/components/marketing/DevelopmentWork";
import { DevelopmentDetails } from "@/components/marketing/DevelopmentDetails";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";
import { getSiteLocale } from "@/config/languages";
import { developmentWebsite } from "@/config/development-website";
import { JsonLd, webDesignStructuredData } from "@/lib/structured-data";

export const generateMetadata = () => createDivisionPageMetadata("development");

export default async function DevelopmentPage() {
  const locale = getSiteLocale(await getLocale());
  const content = developmentWebsite[locale];
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="pt-16">
        <JsonLd data={webDesignStructuredData(locale)} />
        <DevelopmentHero locale={locale} />
        <DevelopmentWork locale={locale} />
        <section className="border-b">
          <div className="mx-auto grid max-w-[80rem] gap-8 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-16 lg:px-10">
            <h2 className="max-w-md text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
              {content.questionsHeading}
            </h2>
            <dl className="divide-y border-y">
              {content.questions.map(({ question, answer }) => (
                <div key={question} className="py-5">
                  <dt className="font-semibold">{question}</dt>
                  <dd className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
                    {answer}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
        <DevelopmentDetails locale={locale} />
        <section className="mx-auto max-w-[80rem] px-5 py-16 sm:px-8 sm:py-24 lg:px-10">
          <h2 className="max-w-xl text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
            {content.contactHeading}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">
            {content.contactDescription}
          </p>
          <Button asChild className="mt-7 min-h-11 px-5">
            <Link href={links.developmentContact(locale)}>{content.quote}</Link>
          </Button>
        </section>
      </main>
      <Footer />
    </div>
  );
}
