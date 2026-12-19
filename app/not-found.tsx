import Image from "next/image";
import { getLocale } from "next-intl/server";
import { SearchTrigger } from "@/components/CommandPalette";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { BracketWaveField } from "@/components/events/BracketWaveField";
import { action, textLink } from "@/components/marketing/Studio";
import { Button } from "@/components/ui/button";

export default async function NotFound() {
  const ro = (await getLocale()) === "ro";
  return (
    <>
      <main className="studio-intro sx-brand grid min-h-[92svh] place-items-center px-5 pt-28 pb-16 text-center">
        <div className="studio-wave opacity-30!"><BracketWaveField theme="light" /></div>
        <div className="relative w-full max-w-3xl">
          <div aria-hidden className="relative mx-auto mb-8 flex aspect-[2.9] max-w-[38rem] items-center justify-center">
            <svg viewBox="0 0 580 200" className="w-full overflow-visible" fill="currentColor">
              <defs>
                <path id="four" fillRule="evenodd" d="M56 123 126 22H175V119H198V151H175V181H136V151H56ZM97 119H136V62Z" />
                <g id="digits">
                  <use href="#four" />
                  <ellipse cx="288" cy="101" rx="54" ry="64" stroke="currentColor" fill="none" strokeWidth="38" />
                  <use href="#four" x="321" />
                </g>
              </defs>
              <use href="#digits" color="#6ee7b7" x="6" y="7" />
              <use href="#digits" />
              <path d="M501 70q36-29 54-3c22 34-51 25-16-3 15-12 30-7 36 10" stroke="#22624c" strokeWidth="3" strokeDasharray="4 8" strokeLinecap="round" fill="none"/>
              <path d="m210 16 6-14m5 21 12-10M43 69l-16-9m14 21-20 1" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
            </svg>
            <Image src="/brand/mascota-robotel.png" width={1355} height={1212} sizes="(max-width:640px) 25vw, 154px" className="absolute -bottom-[3%] left-0 w-1/4 -rotate-6" alt="" />
            <div className="absolute right-0 bottom-0 w-[12%] rotate-6">
              <Image src="/brand/mascota-soricel.png" width={402} height={677} sizes="80px" alt="" />
              <span className="absolute top-[62%] -left-[20%] -rotate-12 rounded-md border-2 bg-[#fff3a7] px-2 font-mono text-[clamp(.85rem,3vw,1.375rem)] font-bold">{"</>"}</span>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-[-.05em] text-balance sm:text-6xl">
            <span className="sr-only">404 – </span>{ro ? "Pagina a dispărut." : "This page is missing."}
          </h1>
          <p className="mx-auto mt-5 max-w-md text-pretty leading-7 text-muted-foreground sm:text-lg">
            {ro ? "Roboțelul încă o caută. Șoricelul susține că avea nevoie de câteva linii de cod." : "The robot is still looking. The mouse says he only borrowed a few lines of code."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className={action}><Link href="/">{ro ? "Înapoi acasă" : "Back home"}</Link></Button>
            <SearchTrigger>{ro ? "Caută în site" : "Search the site"}</SearchTrigger>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-x-6 text-sm">
            <Link href="/knowledge" className={textLink}>Knowledge Center</Link>
            <Link href="/verify" className={textLink}>{ro ? "Verifică un certificat" : "Verify a certificate"}</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
