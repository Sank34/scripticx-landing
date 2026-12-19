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
        <TabsList indicatorClassName="rounded-lg bg-primary" aria-label={process.eyebrow} className="grid h-auto! w-full grid-cols-2 gap-1 rounded-xl bg-white/10 p-1 lg:grid-cols-4">
          {process.items.map(step => (
            <TabsTrigger key={step.number} value={step.number}
              className="h-full min-h-16 cursor-pointer justify-start gap-2 rounded-lg px-2 py-2 text-left whitespace-normal text-white transition-none data-active:bg-primary data-active:text-primary-foreground sm:px-5 sm:text-base">
              <span className="font-mono text-xs">{step.number}</span>{step.title}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsPanels>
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
