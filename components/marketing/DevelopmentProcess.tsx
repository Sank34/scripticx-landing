import { StudioNight, heading } from "@/components/marketing/Studio";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "@/components/ui/tabs";
import { developmentContent } from "@/config/development";
import type { SiteLocale } from "@/config/languages";

export function DevelopmentProcess({ locale }: { locale: SiteLocale }) {
  const { process } = developmentContent[locale];
  return (
    <StudioNight id="development-process">
      <h2 className={heading}>{process.eyebrow}</h2>
      <Tabs defaultValue={process.items[0].number} className="mt-10 gap-8">
        <TabsList variant="segmented" aria-label={process.eyebrow} className="grid auto-rows-fr grid-cols-2 bg-white/10 sm:w-full lg:grid-cols-4">
          {process.items.map(step => (
            <TabsTrigger key={step.number} value={step.number}
              className="min-h-16 justify-start px-2 py-2 text-left sm:px-5 sm:text-base">
              <span className="font-mono text-xs">{step.number}</span>{step.title}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsPanels swipe>
          {process.items.map(step => (
            <TabsContent forceMount key={step.number} value={step.number} className="grid items-start gap-5 md:grid-cols-[.8fr_1.2fr] md:gap-16">
              <h3 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">{step.title}</h3>
              <div>
                <p className="max-w-xl text-pretty text-base leading-7 text-muted-foreground sm:text-lg">{step.description}</p>
                <p className="mt-5 text-base font-semibold text-primary">{step.note}</p>
              </div>
            </TabsContent>
          ))}
        </TabsPanels>
      </Tabs>
    </StudioNight>
  );
}
