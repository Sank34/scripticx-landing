import Image from "next/image";
import Link from "@/components/LocalizedLink";
import { StudioHero } from "@/components/marketing/Studio";
import { Tabs, TabsContent, TabsList, TabsPanels, TabsTrigger } from "@/components/ui/tabs";
import { developmentClientProjects } from "@/config/development-projects";
import { developmentWebsite } from "@/config/development-website";
import type { SiteLocale } from "@/config/languages";
import { links } from "@/config/links";
import { stickerUrl } from "@/config/mascots";

export function DevelopmentHero({ locale }: { locale: SiteLocale }) {
  const content = developmentWebsite[locale];
  const projects = developmentClientProjects[locale];

  return (
    <StudioHero
      mark="circle"
      title={content.heading}
      intro={content.intro}
      primary={{ label: content.quote, href: links.developmentContact }}
      secondary={{ label: content.work, href: "#work" }}
    >
      <div className="studio-album relative mx-auto w-[96%]">
        <Tabs defaultValue={projects[0].key} className="relative -rotate-2 gap-0 rounded-xl bg-foreground p-1.5 shadow-[7px_8px_0_var(--marker)]">
          <TabsList indicatorClassName="rounded-t-md bg-white" indicatorLabelClassName="bg-white text-foreground"
            aria-label={content.work} className="h-auto! w-full gap-0 bg-transparent p-0 [--tab-idle:white]">
            {projects.map(project => (
              <TabsTrigger key={project.key} value={project.key}
                className="min-h-12 cursor-pointer rounded-b-none px-1 text-[.78rem] whitespace-normal text-white hover:text-[color:var(--marker)] data-active:bg-white data-active:text-foreground data-active:hover:text-foreground sm:text-sm">
                {project.name}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsPanels>
            {projects.map(project => (
              <TabsContent forceMount key={project.key} value={project.key} className="overflow-hidden rounded-b-lg bg-white">
                <Link href={"#project-" + project.key} className="group relative block aspect-[1.65] focus-visible:-outline-offset-4!">
                  {project.cover && <Image src={project.cover} fill loading="eager" sizes="(min-width:1024px) 45vw, 95vw" alt={project.name}
                    className="object-cover object-top motion-safe:transition-[object-position] motion-safe:duration-[1600ms] motion-safe:group-hover:object-bottom motion-safe:group-focus-visible:object-bottom" />}
                </Link>
              </TabsContent>
            ))}
          </TabsPanels>
        </Tabs>
        <Link href="/mascots#robotrix-builder" className="absolute -right-[4%] -bottom-[14%] w-[24%] rotate-6 drop-shadow-sm motion-safe:transition-transform motion-safe:hover:rotate-12">
          <Image unoptimized src={stickerUrl("robotrix-builder", "png")} width={1200} height={1200}
            alt={locale === "ro" ? "Robotrix pe șantier" : "Builder Robotrix"} />
        </Link>
      </div>
    </StudioHero>
  );
}
