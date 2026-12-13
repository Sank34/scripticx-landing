import Image from "next/image";
import { getLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { BracketWaveField } from "@/components/events/BracketWaveField";
import { createDivisionPageMetadata } from "@/components/marketing/DivisionPage";
import PlatformShowcase from "@/components/marketing/PlatformShowcase";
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
      <main className="sx-brand pt-16">
        <section className="studio-intro">
          <div className="studio-wave max-lg:opacity-40!" aria-hidden><BracketWaveField theme="light" animateOnce /></div>
          <div className={container + " relative pt-8 pb-20 sm:pt-12 sm:pb-24"}>
            <div className="mx-auto mb-6 flex max-w-[70rem] flex-wrap items-center justify-between gap-5">
              <div>
                <h1 className="text-[min(9.2vw,4.6rem)] leading-[1.05] font-extrabold tracking-[-0.055em] lg:text-[min(5.3vw,4.6rem)]">
                  {ro ? "Platforma ScripticX" : "ScripticX Platform"}
                </h1>
                <p className="mt-3 max-w-xl text-pretty leading-6 text-muted-foreground sm:text-lg">
                  {ro ? "Încearcă editorul, mută nodurile unui graf sau rezolvă un quiz. Nu ai nevoie de cont pentru tur." :
                    "Try the editor, move nodes in a graph or take a quiz. You don’t need an account for the tour."}
                </p>
              </div>
              <Button asChild size="lg" className={action + " hidden sm:inline-flex"}>
                <Link href={links.platform}>{ro ? "Deschide platforma" : "Open platform"}<ArrowUpRight /></Link>
              </Button>
            </div>
            <PlatformShowcase locale={locale} />
          </div>
        </section>
        <StudioNight>
          <div className="mx-auto max-w-[70rem]">
            <h2 className={heading}>{ro ? "Ce vrei să exersezi?" : "What do you want to practise?"}</h2>
            <div className="mt-10 divide-y divide-white/20 border-y border-white/20">
              {resources.map(item => (
                <Link key={item.href} href={item.href} className="group grid grid-cols-[1fr_auto] items-center gap-3 py-7 md:grid-cols-[.8fr_1fr_auto] md:gap-10">
                  <span className="text-xl font-semibold tracking-tight group-hover:text-primary sm:text-2xl">{item.title}</span>
                  <span className="col-start-1 leading-6 text-muted-foreground md:col-auto">{item.detail}</span>
                  <ArrowUpRight className="col-start-2 row-start-1 text-primary md:col-auto md:row-auto" />
                </Link>
              ))}
            </div>
          </div>
        </StudioNight>
        <section className={container + " py-16 sm:py-24"}>
          <div className="mx-auto flex max-w-[70rem] items-center justify-between gap-6">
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
