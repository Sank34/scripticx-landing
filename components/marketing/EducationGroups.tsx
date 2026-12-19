import { BrainCircuit, CodeXml, Sun } from "lucide-react";
import { StudioAccordion } from "./StudioAccordion";
import Link from "@/components/LocalizedLink";
import { StudioNight, heading, textLink } from "@/components/marketing/Studio";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "@/components/ui/tabs";
import { educationContent } from "@/config/education";
import type { SiteLocale } from "@/config/languages";
import { links } from "@/config/links";

const tracks = ["informatics", "machineLearning"] as const;

export function EducationGroups({ locale }: { locale: SiteLocale }) {
  const { groups, pricing } = educationContent[locale];
  const ro = locale === "ro";
  return (
    <StudioNight id="learning-roadmap">
      <p className="mb-3 flex items-center gap-2 text-base font-semibold text-primary">
        <Sun aria-hidden className="size-5" />
        {groups.comingSoon}
      </p>
      <Tabs defaultValue="informatics">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2 className={heading}>{ro ? "Grupe și tarife" : "Groups and fees"}</h2>
          <TabsList variant="segmented" aria-label={groups.switchLabel} className="bg-white/10">
            {tracks.map(track => (
              <TabsTrigger key={track} value={track}
                className="min-h-11 px-2 sm:px-5">
                {track === "informatics" ? <CodeXml aria-hidden className="max-[370px]:hidden" /> : <BrainCircuit aria-hidden className="max-[370px]:hidden" />}
                {groups.tabs[track]}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <p className="mt-4 max-w-xl leading-7 text-muted-foreground">{pricing.description}</p>
        <TabsPanels swipe>
          {tracks.map(track => (
            <TabsContent forceMount key={track} value={track} className="mt-8">
              <StudioAccordion
                className="border-white/20"
                triggerClassName="grid grid-cols-[1fr_auto] gap-x-4 gap-y-2 py-6 text-base font-normal md:grid-cols-[1fr_1.2fr_auto_auto] md:gap-8 [&>svg]:col-start-2 [&>svg]:row-start-1 md:[&>svg]:col-auto md:[&>svg]:row-auto"
                items={groups.tracks[track].map(group => ({
                  key: group.title,
                  title: (
                    <>
                      <span className="text-xl font-semibold tracking-tight group-hover:text-primary group-aria-expanded:text-primary sm:text-2xl">{group.title}</span>
                      <span className="col-start-1 text-muted-foreground md:col-auto">{group.audience} · {group.format}</span>
                      <span className="col-start-1 flex flex-wrap items-baseline gap-x-2 md:col-auto md:block md:text-right">
                        <span className="text-lg font-semibold">{group.schedule}</span> {ro ? "/ săptămână" : "/ week"}
                        {group.badge && <span className="block text-primary">{group.badge}</span>}
                      </span>
                    </>
                  ),
                  content: (
                    <div className="grid gap-6 pb-8 leading-6 text-muted-foreground md:grid-cols-2 md:gap-16">
                      <div>
                        <h4 className="mb-2 text-base font-semibold text-foreground">{group.roadmapStage.label}</h4>
                        <p>{group.roadmapStage.description}</p>
                        <Link href={links.contact} className={textLink + " text-primary"}>{groups.contact}</Link>
                      </div>
                      <ul className="list-disc space-y-1 pl-5 marker:text-primary">
                        {group.features.map(feature => <li key={feature}>{feature}</li>)}
                      </ul>
                    </div>
                  ),
                }))}
              />
            </TabsContent>
          ))}
        </TabsPanels>
      </Tabs>
    </StudioNight>
  );
}
