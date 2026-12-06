import Image from "next/image";
import { ArrowDown } from "lucide-react";

import Link from "@/components/LocalizedLink";
import { Button } from "@/components/ui/button";
import { developmentClientProjects } from "@/config/development-projects";
import { developmentWebsite } from "@/config/development-website";
import type { SiteLocale } from "@/config/languages";
import { links } from "@/config/links";

export function DevelopmentHero({ locale }: { locale: SiteLocale }) {
  const content = developmentWebsite[locale];
  const projects = developmentClientProjects[locale].slice(0, 2);

  return (
    <section className="border-b">
      <div className="mx-auto grid max-w-[100rem] items-center gap-9 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[.9fr_1.1fr] lg:gap-12 lg:px-12 lg:py-20">
        <div>
          <h1 className="max-w-[17ch] text-balance text-[clamp(2.25rem,4.4vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.05em]">
            {content.heading}
          </h1>
          <p className="mt-5 max-w-lg text-pretty leading-7 text-muted-foreground sm:text-lg">
            {content.intro}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button asChild className="min-h-11 px-5">
              <Link href={links.developmentContact(locale)}>{content.quote}</Link>
            </Button>
            <Button asChild variant="outline" className="min-h-11 px-5">
              <Link href="#work">
                {content.work}
                <ArrowDown aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:gap-5">
          {projects.map((project) => (
            <li key={project.key} className="min-w-0">
              <Link
                href={`#project-${project.key}`}
                className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border bg-muted">
                  {project.cover && (
                    <Image
                      src={project.cover}
                      alt=""
                      fill
                      loading="eager"
                      sizes="(max-width: 1023px) 50vw, 26vw"
                      className="object-cover object-left-top transition-transform duration-300 group-hover:scale-[1.025] motion-reduce:transition-none"
                    />
                  )}
                </div>
                <span className="mt-3 flex items-center justify-between gap-2 text-sm font-medium sm:text-base">
                  <span>{project.name}</span>
                  <ArrowDown className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
