import Image from "next/image";
import { getLocale } from "next-intl/server";
import { ArrowUpRight, FileText } from "lucide-react";
import { StudioAccordion } from "@/components/marketing/StudioAccordion";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { container, heading, StudioHero, StudioNight, textLink } from "@/components/marketing/Studio";
import { getSiteLocale } from "@/config/languages";
import {
  projectStages, projectTemplates, publicationTemplates, publicationTypes,
  publications, researchAreas, researchLabsName, researchProjects, type Publication, type ResearchProject,
} from "@/config/labs";
import { createPageMetadata } from "@/lib/metadata";

const description = {
  ro: "Proiecte și lucrări de cercetare în inteligență artificială, robotică și algoritmică.",
  en: "Research projects and papers in artificial intelligence, robotics and computer science.",
};

export async function generateMetadata() {
  return createPageMetadata({
    locale: await getLocale(),
    path: "/labs",
    title: { ro: "Research Labs", en: "Research Labs" },
    description,
  });
}

function Resources({ item, ro }: { item: Publication | ResearchProject; ro: boolean }) {
  const paper = "authors" in item;
  const resources = [
    { label: "PDF", href: paper && item.pdf },
    { label: "DOI", href: paper && item.doi && `https://doi.org/${item.doi}` },
    { label: paper ? (ro ? "Lucrare" : "Paper") : (ro ? "Proiect" : "Project"), href: item.url },
    { label: ro ? "Cod sursă" : "Code", href: item.code },
  ];
  if (!resources.some(link => link.href)) return null;
  return (
    <div className="flex flex-wrap gap-x-6 text-sm">
      {resources.map(({ label, href }) => href && (
        <Link key={label} href={href} className={textLink + " gap-1"} target="_blank" rel="noreferrer">
          {label}
          {label === "PDF" ? <FileText aria-hidden className="size-4" /> : <ArrowUpRight aria-hidden className="size-4" />}
        </Link>
      ))}
    </div>
  );
}

export default async function LabsPage() {
  const locale = getSiteLocale(await getLocale());
  const ro = locale === "ro";
  const projects = researchProjects.length ? researchProjects : projectTemplates;
  const papers = publications.length ? publications : publicationTemplates;
  const projectsTitle = ro ? "Proiecte de cercetare" : "Research projects";
  const papersTitle = ro ? "Lucrări științifice" : "Research papers";

  return (
    <>
      <main className="sx-brand pt-16">
        <StudioHero
          mark="line"
          title={researchLabsName}
          intro={description[locale]}
          primary={{ href: "#projects", label: ro ? "Proiecte" : "Projects" }}
          secondary={{ href: "#publications", label: ro ? "Lucrări" : "Papers" }}
        >
          <Image unoptimized priority src="/brand/labs.svg" width={540} height={330} alt="" className="mx-auto w-full max-w-[32rem]" />
        </StudioHero>

        <section id="projects" aria-labelledby="projects-title" className={container + " py-14 sm:py-20 lg:py-24"}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="projects-title" className={heading}>{projectsTitle}</h2>
            <Link href="/education#playground" className={textLink + " gap-2"}>
              {ro ? "Încearcă experimentele din Playground" : "Try the Playground experiments"}
              <ArrowUpRight aria-hidden className="size-5" />
            </Link>
          </div>
          {!researchProjects.length && (
            <p className="mt-4 text-muted-foreground">{ro ? "Exemple de proiecte și stadii de lucru." : "Sample projects and stages of development."}</p>
          )}
          <ul data-nosnippet={!researchProjects.length || undefined} className="mt-9 divide-y border-y">
            {projects.map(project => (
              <li key={project.id} id={project.id} className="grid items-start gap-x-8 gap-y-3 py-7 lg:grid-cols-[1fr_2fr_auto] lg:py-9">
                <div className="flex items-center gap-3 text-sm font-medium text-[#246348] sm:text-base">
                  <Image unoptimized src={`/brand/labs-${project.area}.svg`} alt="" width={64} height={52} className="w-12 sm:w-16" />
                  {researchAreas[project.area][locale]}
                </div>
                <div className="min-w-0">
                  <h3 className="text-2xl font-semibold tracking-[-0.035em] text-balance sm:text-3xl">
                    {typeof project.title === "string" ? project.title : project.title[locale]}
                  </h3>
                  <p className="mt-2 max-w-2xl leading-7 text-pretty text-muted-foreground">{project.summary[locale]}</p>
                  {project.team?.length ? <p className="mt-3 text-sm font-medium">{project.team.join(", ")}</p> : null}
                  <Resources item={project} ro={ro} />
                </div>
                <span className="flex items-center gap-2 text-sm font-medium lg:mt-2 lg:min-w-28">
                  <span aria-hidden className={`size-2.5 rounded-full border border-current ${project.stage === "active" ? "bg-[var(--marker)]" : project.stage === "prototype" ? "bg-[#ffc76c]" : "bg-muted"}`} />
                  {projectStages[project.stage][locale]}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <StudioNight id="publications">
          <Link href="/mascots#mousey-astronaut" className="group absolute -top-16 right-[5%] w-[min(57vw,15rem)] -translate-y-[55%] sm:-top-24 sm:w-[19rem]">
            <Image unoptimized src="/brand/labs-orbit.svg" width={460} height={180} alt="" className="ml-auto w-[74%]" />
            <Image unoptimized src="/brand/mascots/mousey-astronaut.svg" width={400} height={400} alt={ro ? "Mousey astronaut" : "Astronaut Mousey"}
              className="absolute -top-[14%] left-0 w-[42%] -rotate-12 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:-translate-y-2 motion-safe:group-hover:rotate-0" />
          </Link>
          <h2 className={heading}>{papersTitle}</h2>
          {!publications.length && (
            <p className="mt-4 text-muted-foreground">{ro ? "Exemple cu titluri și autori fictivi." : "Samples with fictional titles and authors."}</p>
          )}
          <div data-nosnippet={!publications.length || undefined} className="mt-9">
            <StudioAccordion
              className="border-white/25"
              triggerClassName="w-fit min-h-11 gap-2 pt-0 pb-4 text-sm font-medium text-primary hover:underline sm:ml-[calc(25%+1.5rem)] [&>svg]:size-4"
              items={[...papers].sort((a, b) => b.year - a.year).map(paper => {
                const title = typeof paper.title === "string" ? paper.title : paper.title[locale];
                return {
                  key: paper.id,
                  anchor: paper.id,
                  intro: (
                    <div className={`grid items-start gap-x-8 gap-y-3 pt-7 sm:grid-cols-[1fr_3fr] sm:pt-9 ${paper.abstract ? "pb-2" : "pb-7"}`}>
                      <div className="flex items-center gap-3 text-primary sm:block">
                        <span className="text-xl font-semibold tabular-nums">{paper.year}</span>
                        <p className="text-sm sm:mt-1">{publicationTypes[paper.type][locale]}</p>
                      </div>
                      <div className="min-w-0">
                        <h3 className="max-w-3xl text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{title}</h3>
                        <p className="mt-3 leading-6 text-muted-foreground">{paper.authors.join(", ")}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{[paper.venue, researchAreas[paper.area][locale]].filter(Boolean).join(" · ")}</p>
                        <div className="text-primary"><Resources item={paper} ro={ro} /></div>
                      </div>
                    </div>
                  ),
                  title: <>{ro ? "Rezumat" : "Abstract"}<span className="sr-only"> {title}</span></>,
                  content: paper.abstract && (
                    <p className="max-w-2xl pb-8 leading-7 text-muted-foreground sm:ml-[calc(25%+1.5rem)]">{paper.abstract[locale]}</p>
                  ),
                };
              })}
            />
          </div>
        </StudioNight>
      </main>
      <Footer />
    </>
  );
}
