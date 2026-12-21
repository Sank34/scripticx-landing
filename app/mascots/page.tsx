import Image from "next/image";
import { getLocale } from "next-intl/server";
import { Download, Monitor, Smartphone } from "lucide-react";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { StarField } from "@/components/marketing/StarField";
import { PencilMark } from "@/components/marketing/PencilMark";
import { action, container, heading, textLink } from "@/components/marketing/Studio";
import { Button } from "@/components/ui/button";
import { getSiteLocale } from "@/config/languages";
import { mascotPath, stickerPack } from "@/config/mascots";
import { createPageMetadata } from "@/lib/metadata";
import desktop from "@/public/brand/mascots/orbit-desktop.png";
import phone from "@/public/brand/mascots/orbit-phone.png";
import { Collection } from "./Collection";

export async function generateMetadata() {
  return createPageMetadata({
    locale: await getLocale(), path: "/mascots",
    title: { ro: "Mousey și Robotrix", en: "Mousey & Robotrix" },
    description: {
      ro: "Cunoaște mascotele ScripticX și descarcă stickere și imagini de fundal pentru telefon și desktop.",
      en: "Meet the ScripticX mascots and download stickers and wallpapers for your phone and desktop.",
    },
  });
}

export default async function Mascots() {
  const locale = getSiteLocale(await getLocale());
  const ro = locale === "ro";
  return (
    <>
      <main className="sx-brand pt-16">
        <section className="sx-brand-inverse relative isolate overflow-hidden bg-background text-foreground">
          <StarField />
          <div className={container + " relative grid items-center gap-6 pt-12 pb-9 sm:py-16 lg:grid-cols-[.87fr_1.13fr] lg:py-20"}>
            <div className="text-center lg:text-left">
              <h1 className="text-[clamp(3.2rem,7.3vw,6.6rem)] leading-[.99] font-extrabold tracking-[-.065em]">
                Mousey &amp; <br className="hidden lg:block" /><PencilMark>Robotrix</PencilMark>
              </h1>
              <p className="mx-auto mt-8 max-w-md text-pretty leading-7 text-muted-foreground sm:text-lg lg:ml-0">
                {ro ? "Poate i-ai întâlnit deja pe site. Mousey și Robotrix sunt mascotele ScripticX, iar aici îi găsești în stickere și imagini de fundal pentru telefon și laptop."
                  : "You might have spotted them around the site. Mousey and Robotrix are the ScripticX mascots. Here you’ll find stickers and wallpapers featuring them both."}
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:justify-start">
                <Button asChild size="lg" className={action}>
                  <a download href={stickerPack}><Download />{ro ? "Toate stickerele" : "Get all stickers"} (.zip)</a>
                </Button>
                <a href="#wallpapers" className={textLink}>{ro ? "Fundaluri" : "Wallpapers"}</a>
              </div>
            </div>
            <Image unoptimized priority src={mascotPath + "/spacewalk.svg"} width={800} height={465}
              alt={ro ? "Mousey în costum de astronaut și Robotrix cu un cablu rupt, pe orbită." : "Mousey in a spacesuit and Robotrix fixing a cable in orbit."}
              className="mx-auto w-full max-w-[32rem] lg:max-w-none" />
          </div>
        </section>
        <div className={container}>
          <Collection locale={locale} />
          <section id="wallpapers" className="grid items-center gap-9 border-t py-14 sm:py-20 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <h2 className={heading}>{ro ? "Fundaluri" : "Wallpapers"}</h2>
              <div className="my-6 flex max-w-sm flex-col divide-y">
                <a download href={mascotPath + "/orbit-desktop.png"} className="flex min-h-14 items-center gap-3 font-semibold hover:underline">
                  <Monitor className="size-5" />Desktop <span className="text-sm font-normal text-muted-foreground">3840 × 2160</span><Download className="ml-auto size-4" />
                </a>
                <a download href={mascotPath + "/orbit-phone.png"} className="flex min-h-14 items-center gap-3 font-semibold hover:underline">
                  <Smartphone className="size-5" />{ro ? "Telefon" : "Phone"} <span className="text-sm font-normal text-muted-foreground">1440 × 3120</span><Download className="ml-auto size-4" />
                </a>
              </div>
              <Link href="/brand-kit" className={textLink}>ScripticX Brand Kit</Link>
            </div>
            <div aria-hidden className="relative pr-[12%] pb-[4%]">
              <Image src={desktop} alt="" sizes="(max-width:1024px) 86vw, 600px" className="w-full rounded-xl" />
              <Image src={phone} alt="" sizes="(max-width:1024px) 25vw, 180px"
                className="absolute right-0 bottom-0 w-1/4 rotate-3 rounded-[14%/7%] border-4 border-white shadow-lg" />
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
