import Image from "next/image";
import { getLocale } from "next-intl/server";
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
    building: "Construim software.",
    intro: "Suntem ScripticX, o echipă din Brăila. Îi ajutăm pe elevi să scrie primele linii de cod și dezvoltăm site-uri și aplicații pentru firme.",
    courses: "Vezi programele",
    work: "Vezi proiectele",
    photos: [
      "Elevi care programează un robot la atelierul ScripticX",
      "Un mentor lucrează cu elevii la o problemă de programare",
      "Echipa explică un exercițiu în fața grupei",
    ],
    education: "Cursuri și ateliere",
    lessons: "Începem cu ce știi deja. La cursuri lucrăm individual sau în grup, de la bazele programării până la algoritmi de concurs și machine learning.",
    workshop: "La atelierele gratuite din Brăila, uneori codul prinde roți. Dacă robotul o ia la stânga în loc de dreapta, avem de unde începe.",
    workshops: "Vezi evenimentele",
    practice: "Pentru acasă",
    platform: "Lecții și probleme pe platformă",
    video: "Lecții pe YouTube",
    projects: "Site-uri și aplicații",
    services: "Am făcut un magazin unde îți poți decupa pozele înainte de print și un site unde echipa Velocity își povestește fiecare sezon de robotică.",
    serviceLink: "Vezi serviciile de dezvoltare",
    quote: "Discută un proiect",
    team: "Echipa din Brăila",
    about: "Despre ScripticX",
    partners: "Partenerii noștri",
    contact: "Scrie-ne",
  },
  en: {
    teaching: "We teach coding.",
    building: "We build software.",
    intro: "We’re ScripticX, a team in Brăila, Romania. We teach students to code and develop websites and apps for businesses.",
    courses: "Explore programs",
    work: "See our work",
    photos: [
      "Students programming a robot at a ScripticX workshop",
      "A mentor working through a programming problem with students",
      "The team explaining an exercise to the group",
    ],
    education: "Courses and workshops",
    lessons: "We start with what you already know. Learn one-on-one or in a group, from programming basics to competition algorithms and machine learning.",
    workshop: "At our free workshops in Brăila, code sometimes grows wheels. If the robot turns left instead of right, we’ve got our first bug to fix.",
    workshops: "Browse events",
    practice: "Practice at home",
    platform: "Lessons and problems on our platform",
    video: "Lessons on YouTube",
    projects: "Websites and apps",
    services: "We’ve built a store where you can crop photos before ordering prints and a home for a robotics team’s competition archive. Take a look around.",
    serviceLink: "Explore development services",
    quote: "Discuss a project",
    team: "Our team in Brăila",
    about: "About ScripticX",
    partners: "Our partners",
    contact: "Get in touch",
  },
};

const workshopPath = "/events/workshops/programming-1-3-july-26";
const container = "mx-auto max-w-[86rem] px-5 sm:px-8";
const heading = "text-balance text-[clamp(2rem,4vw,3.8rem)] leading-[1.05] font-semibold tracking-[-0.055em]";
const action = "min-h-12 rounded-full px-5 font-semibold sm:px-7 sm:text-base";
const textLink = "inline-flex min-h-11 items-center font-medium underline decoration-current/40 underline-offset-5 hover:decoration-current";

export default async function Page() {
  const locale = getSiteLocale(await getLocale());
  const copy = home[locale];
  return (
    <>
      <main className="sx-brand pt-16">
        <section className="bg-secondary pt-14 sm:pt-20 lg:pt-24">
          <div className="relative mx-auto max-w-[86rem] px-3 text-center">
            <h1 className="text-[9.3vw] leading-[1.04] font-semibold tracking-[-0.048em] sm:text-[min(6.7vw,6.25rem)]">
              {copy.teaching}<br />{copy.building}
            </h1>
            <p className="mx-auto mt-6 max-w-[36rem] px-3 text-balance leading-relaxed text-muted-foreground sm:w-2/3 sm:text-lg">
              {copy.intro}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" className={action}>
                <Link href="/education">{copy.courses}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className={action + " border-input bg-transparent"}>
                <Link href="#work">{copy.work}</Link>
              </Button>
            </div>
            <Image src="/brand/mascota-soricel.png" width={402} height={677} alt=""
              className="pointer-events-none absolute -bottom-[4.3rem] left-[10%] w-9 sm:top-[22%] sm:left-[6%] sm:w-[8%] sm:-rotate-12" />
            <Image src="/brand/mascota-robotel.png" width={1355} height={1212} alt=""
              className="pointer-events-none absolute -bottom-[4.3rem] right-[7%] w-16 sm:top-[20%] sm:right-[2%] sm:w-[15%] sm:rotate-9" />
          </div>
          <div className="mx-auto mt-14 grid max-w-[110rem] grid-cols-[1fr_1.6fr_1fr] items-end gap-2 overflow-hidden px-2 sm:mt-16 sm:gap-4 sm:px-5">
            {["1126", "1047", "1094"].map((id, index) => (
              <div key={id} className={index === 1
                ? "relative aspect-[.84] overflow-hidden rounded-t-2xl sm:aspect-[1.65]"
                : "relative aspect-[.63] overflow-hidden rounded-t-2xl sm:aspect-[1.15]"}>
                <Image src={`${workshopPath}/IMG_${id}.jpg`} alt={copy.photos[index]}
                  fill sizes={index === 1 ? "44vw" : "28vw"} loading="eager" className="object-cover" />
              </div>
            ))}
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
            <Image src={`${workshopPath}/IMG_1131.jpg`} width={1200} height={800}
              sizes="(min-width: 768px) 48vw, 100vw" alt={locale === "ro" ? "Robot pe roți lângă laptopul de la atelier" : "Wheeled robot beside a workshop laptop"}
              className="aspect-[3/2] w-full rounded-2xl object-cover" />
          </div>
          <div className="mt-8 flex flex-col items-start gap-x-8 rounded-2xl bg-secondary px-6 py-5 sm:flex-row sm:flex-wrap sm:items-center lg:mt-14 lg:px-9">
            <h3 className="mr-auto text-xl font-semibold tracking-tight">{copy.practice}</h3>
            <Link href="/platform" className={textLink}>{copy.platform}</Link>
            <Link href={links.youtube} className={textLink}>{copy.video}</Link>
          </div>
        </section>

        <section id="work" className="sx-brand-inverse bg-background py-16 text-foreground sm:py-24">
          <div className={container}>
            <h2 className={heading}>{copy.projects}</h2>
            <p className="mt-5 max-w-xl leading-7 text-muted-foreground sm:text-lg">{copy.services}</p>
            <div className="my-10 grid gap-8 md:grid-cols-3 md:gap-5">
              {developmentClientProjects[locale].map(project => (
                <Link key={project.key} href={`/development#project-${project.key}`} className="group">
                  <div className="relative aspect-[1.45] overflow-hidden rounded-xl">
                    <Image src={project.cover!} fill sizes="(min-width: 768px) 32vw, 100vw" alt=""
                      className="object-cover object-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                  </div>
                  <h3 className="mt-4 text-xl font-medium group-hover:underline">{project.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{project.category}</p>
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Button asChild size="lg" className={action}>
                <Link href={links.developmentContact}>{copy.quote}</Link>
              </Button>
              <Link className={textLink} href="/development">{copy.serviceLink}</Link>
            </div>
          </div>
        </section>

        <section id="team" className={container + " scroll-mt-16 py-16 sm:py-24"}>
          <h2 className={heading}>{copy.team}</h2>
          <div className="my-9 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
            {teamMembers.map(member => (
              <Link key={member.slug} href={`/members/${member.slug}`} className="font-medium hover:underline">
                <Image src={member.image} width={360} height={400} alt="" sizes="(min-width:1024px) 16vw, 45vw"
                  className="mb-3 aspect-[.9] w-full rounded-xl object-cover object-top" />
                {member.name}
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
