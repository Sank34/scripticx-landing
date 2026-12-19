import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { MarkedTitle } from "@/components/marketing/PencilMark";
import StudioDesk from "@/components/marketing/StudioDesk";
import { MouseStop, MouseTrail } from "@/components/marketing/MouseTrail";
import { MadeInBraila } from "@/components/marketing/MadeInBraila";
import { WhatsHappening } from "@/components/marketing/WhatsHappening";
import { BracketWaveField } from "@/components/events/BracketWaveField";
import { action, container, heading, StudioNight, textLink, workshopPath } from "@/components/marketing/Studio";
import MiniScriptDemo from "@/components/marketing/MiniScriptDemo";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "@/components/LocalizedLink";
import { developmentClientProjects } from "@/config/development-projects";
import { researchLabsName } from "@/config/labs";
import { getSiteLocale } from "@/config/languages";
import { links } from "@/config/links";
import { partners } from "@/config/partners";
import { teamMembers } from "@/config/team";

const supporterGroups = [
  {
    id: "sponsors",
    members: partners.filter(partner => partner.type === "sponsor"),
    href: "/partners#sponsorship",
    illustration: (
      <>
        <path d="M21 37C16 31 3 23 3 14 3 3 16 1 21 12 27 1 39 4 39 14 39 23 25 33 21 37Z" />
        <path d="M9 15q0-4 4-5" fill="none" />
      </>
    ),
  },
  {
    id: "partners",
    members: partners.filter(partner => partner.type !== "sponsor"),
    href: "/partners",
    illustration: (
      <path d="M20 3Q21 1 22 3L27 14 39 16Q41 16 39 18L30 26 32 38Q32 40 30 39L21 33 10 38Q8 39 9 36L12 25 3 16Q1 14 4 14L15 13Z" />
    ),
  },
] as const;

const home = {
  ro: {
    teaching: "Predăm informatică.",
    building: "Dezvoltăm software.",
    intro: "La ScripticX, în Brăila, dezvoltăm site-uri și aplicații pentru firme. La cursuri le arătăm elevilor cum se scrie codul din spatele lor.",
    courses: "Vezi programele",
    work: "Vezi proiectele",
    workshopCaption: "Atelier în Brăila",
    robotCaption: "Primul test pe roți",
    education: "Cursuri și ateliere",
    lessons: "Începem cu ce știi deja. La cursuri lucrăm individual sau în grup, de la bazele programării până la algoritmi de concurs și machine learning.",
    workshop: "La atelierele gratuite din Brăila, uneori codul prinde roți. Dacă robotul o ia la stânga în loc de dreapta, avem de unde începe.",
    workshops: "Vezi evenimentele",
    practice: "Câți pași până la șoricel?",
    demo: "Schimbă numărul din bucla WHILE și apasă „Rulează”. Cu „Pas” vezi ce face fiecare linie în MiniScript+, limbajul nostru de pe platforma ScripticX.",
    editor: "Deschide editorul ScripticX",
    platform: "Lecții și probleme pe platformă",
    video: "Lecții pe YouTube",
    projects: "Proiecte pentru clienți",
    serviceLink: "Vezi serviciile de dezvoltare",
    quote: "Discută un proiect",
    research: "Inteligență artificială, robotică și algoritmică.",
    researchLink: "Vezi proiectele și lucrările",
    team: "Echipa ScripticX",
    sponsors: { title: "Sponsorii noștri", action: "Devino sponsor" },
    partners: { title: "Partenerii noștri", action: "Devino partener" },
    about: "Despre ScripticX",
    contact: "Scrie-ne",
  },
  en: {
    teaching: "We teach coding.",
    building: "We build software.",
    intro: "At ScripticX in Brăila, Romania, we build websites and apps for businesses. In our classes, we teach students how the code behind them works.",
    courses: "Explore programs",
    work: "See our work",
    workshopCaption: "Coding workshop in Brăila",
    robotCaption: "First test run",
    education: "Courses and workshops",
    lessons: "We start with what you already know. Learn one-on-one or in a group, from programming basics to competition algorithms and machine learning.",
    workshop: "At our free workshops in Brăila, code sometimes grows wheels. If the robot turns left instead of right, we’ve got our first bug to fix.",
    workshops: "Browse events",
    practice: "How far away is the mouse?",
    demo: "Change the number in the WHILE loop and hit Run. Use Step to follow each line of MiniScript+, the language we built for the ScripticX platform.",
    editor: "Open the ScripticX editor",
    platform: "Lessons and problems on our platform",
    video: "Lessons on YouTube",
    projects: "Client projects",
    serviceLink: "Explore development services",
    quote: "Discuss a project",
    research: "Artificial intelligence, robotics and computer science.",
    researchLink: "Explore projects and papers",
    team: "The ScripticX team",
    sponsors: { title: "Our sponsors", action: "Become a sponsor" },
    partners: { title: "Our partners", action: "Become a partner" },
    about: "About ScripticX",
    contact: "Get in touch",
  },
};

export default async function Page() {
  const locale = getSiteLocale(await getLocale());
  const copy = home[locale];
  const team = await getTranslations("Team.roles");
  const projects = developmentClientProjects[locale];
  const photos = [
    { src: `${workshopPath}/IMG_1178.jpg`, caption: copy.workshopCaption },
    { src: `${workshopPath}/IMG_1126.jpg`, caption: copy.robotCaption },
    { src: `${workshopPath}/IMG_1094.jpg`, caption: locale === "ro" ? "La tablă" : "At the whiteboard" },
  ];
  return (
    <>
      <MouseTrail>
        <section className="studio-intro">
          <div className="studio-wave"><BracketWaveField theme="light" /></div>
          <div className={container + " grid items-center gap-16 py-14 sm:py-20 lg:grid-cols-[1.12fr_1fr] lg:gap-6 lg:py-24"}>
          <div className="relative z-10 text-center lg:text-left">
            <h1 className="text-[min(8.7vw,4.4rem)] leading-[1.06] font-extrabold tracking-[-0.05em] lg:text-[min(5vw,4.4rem)]">
              {copy.building}<br /><MarkedTitle text={copy.teaching} />
            </h1>
            <p className="mx-auto mt-6 max-w-[33rem] text-pretty leading-relaxed text-muted-foreground sm:text-lg lg:ml-0">
              {copy.intro}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button asChild size="lg" className={action}>
                <Link href="#work">{copy.work}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className={action + " border-input bg-transparent"}>
                <Link href="/education">{copy.courses}</Link>
              </Button>
            </div>
          </div>
            <StudioDesk photos={photos} romanian={locale === "ro"} />
          </div>
        </section>

        <StudioNight id="work">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <h2 className={heading}>{copy.projects}</h2>
              <Button asChild size="lg" className={action}>
                <Link href={links.developmentContact}>{copy.quote}</Link>
              </Button>
            </div>
            <div className="mt-12 mb-6 grid gap-10 md:grid-cols-3 md:gap-6">
              {projects.map(project => (
                <Link key={project.key} href={`/development#project-${project.key}`} className="group">
                  <div className="relative aspect-[1.45] overflow-hidden rounded-xl border-4 border-white">
                    {project.cover && <Image src={project.cover} fill sizes="(min-width: 768px) 32vw, 100vw" alt=""
                      className="object-cover object-top motion-safe:transition-[object-position] motion-safe:duration-[1800ms] motion-safe:group-hover:object-bottom motion-safe:group-focus-visible:object-bottom" />}
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold tracking-tight group-hover:underline">{project.name}</h3>
                  <p className="mt-2 max-w-md leading-6 text-muted-foreground">{project.description}</p>
                </Link>
              ))}
            </div>
            <div className="relative flex min-h-24 items-center pr-28">
              <Link className={textLink} href="/development">{copy.serviceLink}</Link>
              <MouseStop className="right-[3%] bottom-0 w-12 text-emerald-200! sm:right-[13%] sm:w-16" romanian={locale === "ro"} />
            </div>
        </StudioNight>

        <section id="company" className={container + " relative scroll-mt-16 pt-16 pb-10 sm:pt-24 sm:pb-14 lg:pt-32"}>
          <Image unoptimized src="/brand/workshop-rover.svg" width={510} height={180} alt=""
            className="pointer-events-none absolute top-0 left-[6%] w-[min(60vw,18rem)] sm:w-[21rem] -translate-y-[56%]" />
          <div id="workshops" className="grid scroll-mt-24 items-center gap-9 md:grid-cols-2 lg:gap-24">
            <div>
              <h2 className={heading}><MarkedTitle text={copy.education} stroke="wave" /></h2>
              <p className="mt-6 max-w-xl leading-7 text-muted-foreground sm:text-lg">{copy.lessons}</p>
              <p className="mt-4 max-w-xl leading-7 text-muted-foreground sm:text-lg">{copy.workshop}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2">
                <Button asChild size="lg" className={action}>
                  <Link href="/education">{copy.courses}</Link>
                </Button>
                <Link className={textLink} href="/events">{copy.workshops}</Link>
              </div>
            </div>
            <div className="relative mx-3 mb-5 rotate-[-2deg]">
            <Image src={`${workshopPath}/IMG_1131.jpg`} width={1200} height={800}
              sizes="(min-width: 768px) 48vw, 100vw" alt={locale === "ro" ? "Robot pe roți lângă laptopul de la atelier" : "Wheeled robot beside a workshop laptop"}
              className="aspect-[3/2] w-full rounded-xl object-cover shadow-[8px_8px_0_var(--marker)]" />
            <MouseStop className="-bottom-[10%] left-[24%] w-[16%]" romanian={locale === "ro"} />
            </div>
          </div>
          <div id="demo" className="relative mt-14 grid items-center gap-8 overflow-hidden rounded-3xl bg-secondary p-4 sm:p-9 lg:mt-24 lg:grid-cols-[.8fr_1.2fr] lg:gap-14 lg:p-14">
            <div className="sx-dot-grid pointer-events-none absolute inset-0 opacity-10" aria-hidden="true" />
            <div className="relative">
              <h3 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{copy.practice}</h3>
              <p className="mt-4 max-w-md leading-7 text-muted-foreground">{copy.demo}</p>
              <Button asChild size="lg" className="mt-6 min-h-12 max-w-full rounded-xl px-4 font-semibold whitespace-normal">
                <Link href={links.editor}>{copy.editor}</Link>
              </Button>
              <div className="mt-3 flex flex-wrap gap-x-5 text-sm">
                <Link href="/platform" className={textLink}>{copy.platform}</Link>
                <Link href={links.youtube} className={textLink}>{copy.video}</Link>
              </div>
            </div>
            <MiniScriptDemo romanian={locale === "ro"} />
          </div>
        </section>

        <section id="labs" aria-labelledby="labs-title" className={container}>
          <div className="grid grid-cols-[1fr_30%] items-center gap-x-3 gap-y-3 border-t py-8 sm:grid-cols-[9rem_1fr] sm:gap-x-6 sm:gap-y-1 lg:grid-cols-[12rem_1fr_auto] lg:gap-x-9">
            <Image unoptimized src="/brand/labs.svg" width={540} height={330} alt=""
              className="col-start-2 row-start-1 w-full sm:col-start-1 sm:row-span-3 lg:row-span-2" />
            <h2 id="labs-title" className="col-start-1 row-start-1 text-[clamp(1.6rem,6.6vw,2.5rem)] leading-[1.08] font-bold tracking-[-0.045em] text-balance sm:col-start-2 sm:self-end sm:text-3xl lg:text-4xl xl:text-[2.75rem]">
              {researchLabsName}
            </h2>
            <p className="col-span-2 leading-6 text-pretty text-muted-foreground sm:col-span-1 sm:col-start-2 lg:self-start xl:text-lg">
              {copy.research}
            </p>
            <div className="col-span-2 flex flex-wrap items-center gap-x-6 sm:col-span-1 sm:col-start-2 lg:col-start-3 lg:row-span-2 lg:row-start-1">
              <Link href="/labs" className={textLink}>{copy.researchLink}</Link>
              <Button asChild size="lg" className="group min-h-11 rounded-xl">
                <Link href="/education#playground">ScripticX Playground
                  <ArrowRight aria-hidden className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        <WhatsHappening locale={locale} />
        <section id="team" className={container + " border-t pt-16 sm:pt-24"}>
          <h2 className={heading}>{copy.team}</h2>
          <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {teamMembers.map(member => (
              <Link key={member.slug} href={`/members/${member.slug}`} className="font-medium hover:underline">
                <Image src={member.image} width={360} height={400} alt="" sizes="(min-width:1024px) 16vw, 45vw"
                  className="mb-3 aspect-[.9] w-full rounded-xl object-cover object-top" />
                {member.name}
                <span className="mt-1 block text-sm font-normal text-muted-foreground">
                  {member.roles.map(role => team(role)).join(", ")}
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-y-1 sm:mt-2">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Button asChild size="lg" className={action}>
                <Link href={links.contact}>{copy.contact}</Link>
              </Button>
              <Link className={textLink} href="/about">{copy.about}</Link>
            </div>
            <Link href="/mascots" className="group relative w-full mix-blend-multiply sm:-mt-[2%] sm:w-[49%] lg:w-[53%]">
              <Image unoptimized src="/brand/mousey-robotrix.jpg" width={1280} height={550} alt=""
                className="pointer-events-none w-full translate-y-[18%] motion-safe:transition-transform motion-safe:group-hover:translate-y-[15%]" />
              <span className="absolute top-[6%] right-[4%] inline-flex -rotate-3 items-center gap-1 text-sm font-semibold group-hover:underline group-focus-visible:underline sm:top-[12%] lg:text-base">
                {locale === "ro" ? "Mousey și Robotrix" : "Mousey & Robotrix"} <ArrowRight className="size-4" />
              </span>
            </Link>
          </div>
        </section>
        {supporterGroups.map(({ id, members, href, illustration }) => members.length > 0 && (
          <section key={id} id={id} aria-labelledby={id + "-title"} className={container}>
            <div className="grid items-center justify-items-center gap-5 border-t py-10 lg:grid-cols-[20rem_1fr_13rem] lg:py-12">
              <h2 id={id + "-title"} className="flex items-center gap-3 text-3xl font-bold tracking-[-0.045em] sm:text-4xl lg:justify-self-start">
                {copy[id].title}
                <svg aria-hidden className="size-9 -rotate-12" viewBox="0 0 42 42" fill="var(--marker)" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  {illustration}
                </svg>
              </h2>
              <ul className="flex w-full min-w-0 flex-wrap items-center justify-center gap-x-[5%] gap-y-4">
                {members.map(member => (
                  <li key={member.url} className={id === "sponsors" ? "w-[45%] max-w-48" : "w-[29%] max-w-36"}>
                    <a href={member.url} target="_blank" rel="noreferrer" className="group flex h-20 items-center justify-center overflow-hidden rounded-lg sm:h-24">
                      <Image src={member.logo} alt={member.name} width={192} height={96} sizes="(max-width: 480px) 42vw, 192px"
                        className={`size-full object-contain motion-safe:transition-transform motion-safe:group-hover:-rotate-3 motion-safe:group-focus-visible:-rotate-3 ${member.logo.endsWith("logo-uprintpro.svg") ? "scale-[1.65]" : ""}`} />
                    </a>
                  </li>
                ))}
              </ul>
              <Button asChild size="lg" variant="outline" className={action + " border-input lg:w-full"}>
                <Link href={href}>{copy[id].action}</Link>
              </Button>
            </div>
          </section>
        ))}
        <MadeInBraila romanian={locale === "ro"} />
      </MouseTrail>
      <Footer />
    </>
  );
}
