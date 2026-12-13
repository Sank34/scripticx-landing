import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import StudioAlbum from "@/components/marketing/StudioAlbum";
import { BracketWaveField } from "@/components/events/BracketWaveField";
import { ConstellationField } from "@/components/marketing/ConstellationField";
import MiniScriptDemo from "@/components/marketing/MiniScriptDemo";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import Link from "@/components/LocalizedLink";
import { developmentClientProjects } from "@/config/development-projects";
import { getSiteLocale } from "@/config/languages";
import { links } from "@/config/links";
import { teamMembers } from "@/config/team";

const home = {
  ro: {
    teaching: "Predăm informatică.",
    building: "Dezvoltăm software.",
    intro: "La ScripticX, în Brăila, dezvoltăm site-uri și aplicații pentru firme. La cursuri le arătăm elevilor cum se scrie codul din spatele lor.",
    courses: "Vezi programele",
    work: "Vezi proiectele",
    workshopCaption: "Atelier de programare, Brăila",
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
    team: "Echipa ScripticX",
    about: "Despre ScripticX",
    partners: "Partenerii noștri",
    contact: "Scrie-ne",
  },
  en: {
    teaching: "We teach coding.",
    building: "We build software.",
    intro: "At ScripticX in Brăila, Romania, we build websites and apps for businesses. In our classes, we teach students how the code behind them works.",
    courses: "Explore programs",
    work: "See our work",
    workshopCaption: "Coding workshop in Brăila",
    robotCaption: "First test on wheels",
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
    team: "The ScripticX team",
    about: "About ScripticX",
    partners: "Our partners",
    contact: "Get in touch",
  },
};

const workshopPath = "/events/workshops/programming-1-3-july-26";
const container = "mx-auto max-w-[86rem] px-5 sm:px-8";
const heading = "text-balance text-[clamp(2.2rem,4.6vw,4.4rem)] leading-[1.05] font-bold tracking-[-0.055em]";
const action = "min-h-12 rounded-xl px-5 font-semibold sm:px-7 sm:text-base";
const textLink = "inline-flex min-h-11 items-center font-medium underline decoration-current/40 underline-offset-5 hover:decoration-current";

export default async function Page() {
  const locale = getSiteLocale(await getLocale());
  const copy = home[locale];
  const team = await getTranslations("Team.roles");
  const projects = developmentClientProjects[locale];
  const frames = [
    { src: `${workshopPath}/IMG_1178.jpg`, caption: copy.workshopCaption, href: "/events" },
    ...projects.flatMap(project => project.cover ? [{
      src: project.cover,
      caption: project.name,
      href: `/development#project-${project.key}`,
    }] : []),
    { src: `${workshopPath}/IMG_1126.jpg`, caption: copy.robotCaption, href: "/education" },
  ];
  return (
    <>
      <main className="sx-brand pt-16">
        <section className="studio-intro">
          <div className="studio-wave"><BracketWaveField theme="light" animateOnce /></div>
          <div className={container + " grid items-center gap-16 py-14 sm:py-20 lg:grid-cols-[1.12fr_1fr] lg:gap-6 lg:py-24"}>
          <div className="relative z-10 text-center lg:text-left">
            <h1 className="text-[min(9vw,4.4rem)] leading-[1.06] font-extrabold tracking-[-0.05em] lg:text-[min(5vw,4.4rem)]">
              {copy.building}<br />{copy.teaching}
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
            <StudioAlbum frames={frames} romanian={locale === "ro"} />
          </div>
        </section>

        <section id="work" className="studio-work sx-brand-inverse bg-background py-16 text-foreground sm:py-24">
          <div className="studio-projects pointer-events-none absolute inset-0 overflow-hidden opacity-65">
            <ConstellationField prominent />
          </div>
          <div className={container + " relative"}>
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
            <Link className={textLink} href="/development">{copy.serviceLink}</Link>
          </div>
        </section>

        <section id="company" className={container + " scroll-mt-16 py-16 sm:py-24 lg:py-32"}>
          <div id="workshops" className="grid scroll-mt-24 items-center gap-9 md:grid-cols-2 lg:gap-24">
            <div>
              <h2 className={heading}>{copy.education}</h2>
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
            <Image src="/brand/mascota-soricel.png" width={402} height={677} alt=""
              className="absolute -bottom-[10%] -left-[5%] w-[16%] -rotate-6" />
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

        <section id="team" className={container + " border-t py-16 sm:py-24"}>
          <h2 className={heading}>{copy.team}</h2>
          <div className="my-9 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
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
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Button asChild size="lg" className={action}>
              <Link href={links.contact}>{copy.contact}</Link>
            </Button>
            <Link className={textLink} href="/about">{copy.about}</Link>
            <Link className={textLink} href="/partners">{copy.partners}</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
