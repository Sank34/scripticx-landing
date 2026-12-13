import Image from "next/image";
import { getLocale } from "next-intl/server";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { BracketWaveField } from "@/components/events/BracketWaveField";
import { createDivisionPageMetadata } from "@/components/marketing/DivisionPage";
import PlatformShowcase from "@/components/marketing/PlatformShowcase";
import { StarField } from "@/components/marketing/StarField";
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
        <section className="platform-hero sx-brand-inverse relative bg-background text-foreground">
          <StarField />
          <div className={container + " relative grid items-center gap-12 pt-14 pb-20 sm:pt-16 sm:pb-24 lg:grid-cols-[.95fr_1.05fr] lg:gap-6 lg:pt-24 lg:pb-28"}>
            <div className="text-center lg:text-left">
              <h1 className="flex items-center justify-center gap-[.13em] text-[min(9.1vw,4rem)] leading-none font-semibold tracking-[-.055em] lg:justify-start lg:text-[min(4.5vw,4rem)]">
                <Image src="/logo-text.svg" alt="ScripticX" width={203} height={41} priority className="h-[1.09em] w-auto invert" />
                <span className="text-primary">Platform</span>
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
            <div className="relative mx-auto w-full max-w-[43rem]">
              <Image src="/scripticx-mac-mockup-new.png" width={3304} height={1999}
                alt={ro ? "Panoul ScripticX cu provocarea zilei și progresul la probleme" : "ScripticX dashboard with the daily challenge and problem progress"}
                priority sizes="(min-width: 1376px) 686px, (min-width: 1024px) 51vw, (min-width: 750px) 688px, 95vw"
                className="h-auto w-full" />
              <Image src="/brand/mascota-soricel.png" width={402} height={677} alt="" sizes="(min-width: 1024px) 100px, 15vw"
                className="absolute -right-[1%] -bottom-[3%] h-auto w-[15%] -rotate-6" />
            </div>
          </div>
        </section>
        <section className="studio-intro" aria-labelledby="demo">
          <div className="studio-wave opacity-30!" aria-hidden><BracketWaveField theme="light" animateOnce /></div>
          <div className={container + " relative pt-12 pb-20 sm:pt-16 sm:pb-24"}>
            <div className="mx-auto mb-7 flex max-w-[75rem] flex-wrap items-center justify-between gap-x-8 gap-y-3">
              <h2 id="demo" tabIndex={-1} className="text-balance text-[min(9.2vw,2.25rem)] leading-tight font-bold tracking-[-.05em] sm:text-5xl">
                {ro ? "Încearcă fără cont" : "Try it without an account"}
              </h2>
              <p className="max-w-md text-pretty leading-6 text-muted-foreground">
                {ro ? "Urmărește cursorul sau apasă în editor și încearcă tu." :
                  "Follow the cursor or click in the editor to take over."}
              </p>
            </div>
            <PlatformShowcase locale={locale} />
          </div>
        </section>
        <StudioNight id="practice">
          <div className="mx-auto grid max-w-[75rem] items-start gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
            <h2 className={heading}>{ro ? "Ce exersezi azi?" : "Time to practise"}</h2>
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
        </StudioNight>
        <section className={container + " py-16 sm:py-24"}>
          <div className="mx-auto flex max-w-[75rem] items-center justify-between gap-6">
            <div>
              <h2 className={heading}>{ro ? "Predai informatică?" : "Teaching computer science?"}</h2>
              <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                {ro ? "Organizează clasa, dă teme și urmărește progresul elevilor. Într-o sesiune live puteți lucra în același fișier." :
                  "Organise your class, assign homework and track student progress. Work in the same file during a live session."}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-5">
                <Button asChild size="lg" className={action}><Link href={links.platform}>{ro ? "Intră în platformă" : "Open platform"}</Link></Button>
                <Link href={links.login} className={textLink}>{ro ? "Autentifică-te" : "Sign in"}</Link>
              </div>
            </div>
            <Image src="/brand/mascota-robotel.png" width={1355} height={1212} alt="" className="hidden w-[22%] rotate-6 sm:block" />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
