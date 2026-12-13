import { DevelopmentCapabilities } from "@/components/marketing/DevelopmentCapabilities";
import { DevelopmentProcess } from "@/components/marketing/DevelopmentProcess";
import { container, heading } from "@/components/marketing/Studio";
import { developmentContent } from "@/config/development";
import type { SiteLocale } from "@/config/languages";

export function DevelopmentDetails({ locale }: { locale: SiteLocale }) {
  const { capabilities, portal } = developmentContent[locale];
  const ro = locale === "ro";
  return (
    <>
      <section id="capabilities" className={container + " grid gap-8 py-16 sm:py-24 lg:grid-cols-[.75fr_1.25fr] lg:gap-16"}>
        <h2 className={heading}>{ro ? "Servicii" : "Services"}</h2>
        <DevelopmentCapabilities items={capabilities.items} />
      </section>
      <DevelopmentProcess locale={locale} />
      <section className={container + " grid gap-8 py-16 sm:py-24 lg:grid-cols-[.75fr_1.25fr] lg:gap-16"}>
        <div>
          <h2 className={heading}>{portal.eyebrow}</h2>
          <p className="mt-5 max-w-sm leading-7 text-muted-foreground">
            {ro ? "Ca să nu ajungem la „final_v3_chiar_final.pdf”, ai un portal dedicat proiectului tău." : "To spare you the hunt for “final_v3_actually_final.pdf”, your project has its own portal."}
          </p>
        </div>
        <ul className="divide-y border-y">
          {portal.points.map(point => <li key={point} className="py-4 text-pretty font-medium sm:text-lg">{point}</li>)}
        </ul>
      </section>
    </>
  );
}
