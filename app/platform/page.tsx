import { PencilMark } from "@/components/marketing/PencilMark";
import Image from "next/image";
import { getLocale } from "next-intl/server";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { createDivisionPageMetadata } from "@/components/marketing/DivisionPage";
import { Countdown, DailyChallenge, LiveShare, ProfileLab } from "@/components/marketing/PlatformFeatures";
import PlatformZoom from "@/components/marketing/PlatformZoom";
import { action, container, heading, StudioNight, textLink } from "@/components/marketing/Studio";
import { Button } from "@/components/ui/button";
import { getSiteLocale } from "@/config/languages";
import { links } from "@/config/links";

export const generateMetadata = () => createDivisionPageMetadata("platform");

export default async function PlatformPage() {
  const locale = getSiteLocale(await getLocale());
  const ro = locale === "ro";
  const resources = [
    { href: links.learn, title: ro ? "Lecții și quiz-uri" : "Lessons and quizzes",
      detail: ro ? "Începe cu variabilele și verifică ce ai înțeles după fiecare lecție." : "Start with variables and check your understanding after each lesson." },
    { href: links.examples, title: ro ? "Exemple MiniScript+" : "MiniScript+ examples",
      detail: ro ? "Deschide un exemplu în editor și schimbă câteva linii. Vezi dacă ai ghicit rezultatul." : "Open an example in the editor and change a few lines. See if you guessed the result." },
    { href: links.platform + "/problems", title: ro ? "Probleme de programare" : "Programming problems",
      detail: ro ? "Alege un capitol, rezolvă o problemă și verifică soluția pe teste." : "Pick a topic, solve a problem and run your solution against the tests." },
  ];

  return (
    <>
      <main className="sx-brand overflow-x-clip pt-16">
        <PlatformZoom locale={locale}
          intro={
            <div className="text-center lg:text-left">
              <h1 className="flex items-center justify-center gap-[.13em] text-[min(9.1vw,4rem)] leading-none font-semibold tracking-[-.055em] lg:justify-start lg:text-[min(4.5vw,4rem)]">
                <Image src="/logo-text.svg" alt="ScripticX" width={203} height={41} priority className="h-[1.09em] w-auto invert" />
                <span className="text-primary"><PencilMark>Platform</PencilMark></span>
              </h1>
              <p className="mx-auto mt-6 max-w-[29rem] text-pretty leading-relaxed text-muted-foreground sm:text-lg lg:ml-0">
                {ro ? "Înveți informatică direct în browser. Deschizi o lecție, scrii cod și vezi ce face, linie cu linie." :
                  "Learn programming in your browser. Open a lesson, write some code and see what it does, line by line."}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 max-[380px]:gap-x-3 max-[380px]:text-sm lg:justify-start">
                <Button asChild size="lg" className={action + " max-[380px]:px-2.5"}>
                  <Link href={links.platform}>{ro ? "Deschide platforma" : "Open platform"}<ArrowUpRight /></Link>
                </Button>
                <a className="group inline-flex min-h-12 items-center gap-2 font-semibold hover:text-primary" href="#demo">
                  {ro ? "Vezi turul" : "Take the tour"}<ArrowDown className="size-4 motion-safe:transition-transform group-hover:translate-y-1" />
                </a>
              </div>
            </div>
          }
          caption={
            <>
              <h2 id="demo" tabIndex={-1} className="text-balance text-[min(9.2vw,2.25rem)] leading-tight font-bold tracking-[-.05em] sm:text-5xl">
                {ro ? "Încearcă fără cont" : "Try it without an account"}
              </h2>
              <p className="max-w-md text-pretty leading-6 text-muted-foreground">
                {ro ? "Urmărește cursorul sau alege un instrument și încearcă tu." :
                  "Follow the cursor or pick a tool and try it yourself."}
              </p>
            </>
          }
        />
        <Countdown ro={ro} />
        <StudioNight id="practice">
          <div className="mx-auto max-w-[75rem]">
            <h2 className={heading}>{ro ? "Ce exersezi azi?" : "Time to practise"}</h2>
            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
              <DailyChallenge ro={ro} />
              <div className="divide-y divide-white/20 border-y border-white/20">
                {resources.map(item => (
                  <Link key={item.href} href={item.href} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 py-5">
                    <span className="text-xl font-semibold tracking-tight group-hover:text-primary sm:text-2xl">{item.title}</span>
                    <span className="col-start-1 max-w-md leading-6 text-muted-foreground">{item.detail}</span>
                    <ArrowUpRight className="col-start-2 row-start-1 text-primary motion-safe:transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </StudioNight>
        <ProfileLab ro={ro} />
        <section className={container + " relative pt-24 pb-16 sm:py-28"}>
          <div className="absolute top-0 right-[6%] w-[min(68%,28rem)] -translate-y-1/2">
            <svg aria-hidden className="pointer-events-none absolute inset-0 size-full" viewBox="0 0 480 150" fill="none" strokeLinecap="round">
              <path d="M7 86C93 135 100 48 76 60S83 120 200 104M296 100C401 72 390 151 430 101Q444 85 472 87" stroke="#101716" strokeWidth="9" />
              <path d="M7 86C93 135 100 48 76 60S83 120 200 104M296 100C401 72 390 151 430 101Q444 85 472 87" stroke="var(--marker)" strokeWidth="4" />
            </svg>
            <Link href="/mascots#robotrix-repair" className="relative mx-auto block w-[32%] motion-safe:transition-transform motion-safe:hover:-rotate-6">
              <Image unoptimized src="/brand/mascots/robotrix-repair.svg" width={400} height={400} alt={ro ? "Robotrix repară cablul" : "Robotrix fixes the cable"} />
            </Link>
          </div>
          <div className="mx-auto grid max-w-[75rem] items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className={heading}>{ro ? "Scrieți cod " : "Code "}<PencilMark>{ro ? "împreună" : "together"}</PencilMark></h2>
              <p className="mt-6 max-w-md leading-7 text-muted-foreground">
                {ro ? "Cu Live Share, tu și un coleg puteți scrie în același fișier. Mousey uită un „a”, Robotrix îl pune la loc." :
                  "With Live Share, you and a friend can edit the same file. Mousey misses an “a” and Robotrix puts it back."}
              </p>
              <Button asChild size="lg" className={action + " mt-6"}><Link href={links.editor}>{ro ? "Deschide editorul" : "Open editor"}<ArrowUpRight /></Link></Button>
            </div>
            <LiveShare ro={ro} />
          </div>
          <div className="mx-auto mt-16 flex max-w-[75rem] items-center justify-between gap-6 border-t pt-12 sm:mt-24">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{ro ? "Predai informatică?" : "Teaching computer science?"}</h2>
              <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
                {ro ? "Organizează clasa, atribuie teme și urmărește progresul elevilor." :
                  "Organise your class, assign homework and track student progress."}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-5">
                <Button asChild size="lg" className={action}><Link href={links.platform}>{ro ? "Intră în platformă" : "Open platform"}</Link></Button>
                <Link href={links.login} className={textLink}>{ro ? "Autentifică-te" : "Sign in"}</Link>
              </div>
            </div>
            <Image unoptimized src="/brand/mousey-laptop.svg" width={432} height={200} alt="" className="hidden w-[34%] sm:block" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
