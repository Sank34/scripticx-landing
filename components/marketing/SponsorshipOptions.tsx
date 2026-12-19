import Link from "@/components/LocalizedLink";
import { container, heading, textLink } from "@/components/marketing/Studio";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "@/components/ui/tabs";
import { links } from "@/config/links";
import type { SponsorshipContent } from "@/types/partners";

export function SponsorshipOptions({ content }: { content: SponsorshipContent }) {
  const modes = ["financial", "inKind"] as const;
  const options = {
    financial: content.tiers,
    inKind: content.inKind.items.map(item => ({ ...item, amount: null, cadence: null })),
  };
  return (
    <section className="bg-secondary">
      <div className={container + " py-16 sm:py-24"}>
        <h2 className={heading}>{content.eyebrow}</h2>
        <Tabs defaultValue="financial" className="mt-8">
          <TabsList indicatorClassName="rounded-lg bg-foreground" aria-label={content.switchLabel} className="h-auto! max-w-full rounded-xl bg-background p-1">
            {modes.map(mode => (
              <TabsTrigger key={mode} value={mode} className="min-h-12 cursor-pointer rounded-lg px-3 text-foreground whitespace-normal data-active:bg-foreground data-active:text-background! sm:px-5">
                {content.tabs[mode]}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsPanels>
            {modes.map(mode => (
              <TabsContent forceMount key={mode} value={mode} className="mt-6 flex flex-col">
                <div className="flex flex-1 flex-col divide-y border-y">
                  {options[mode].map(item => (
                    <article key={item.title} className="grid grow content-center gap-5 py-7 text-base md:grid-cols-[1fr_1.25fr_1fr] md:gap-10">
                      <div>
                        <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{item.title}</h3>
                        {item.amount && (
                          <p className="mt-2 text-muted-foreground">
                            <strong className="mr-2 inline-block bg-(--leaf) px-1 text-foreground">{item.amount}</strong>
                            {item.cadence}
                          </p>
                        )}
                      </div>
                      <ul className="list-disc space-y-1 pl-5 text-muted-foreground marker:text-foreground">
                        {item.features.map(feature => <li key={feature}>{feature}</li>)}
                      </ul>
                      <Link href={links.contact} className={textLink + " self-start md:justify-self-end"}>{content.action}</Link>
                    </article>
                  ))}
                </div>
                {mode === "financial" && <p className="mt-6 max-w-2xl leading-6 text-muted-foreground">{content.note}</p>}
              </TabsContent>
            ))}
          </TabsPanels>
        </Tabs>
      </div>
    </section>
  );
}
