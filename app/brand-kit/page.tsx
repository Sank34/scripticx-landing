import Image from "next/image";
import { Download } from "lucide-react";
import { getLocale } from "next-intl/server";
import { BracketWaveField } from "@/components/events/BracketWaveField";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { PencilMark } from "@/components/marketing/PencilMark";
import { mascotPath, stickerPack, stickers } from "@/config/mascots";
import { action, container, heading, textLink } from "@/components/marketing/Studio";
import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/metadata";
import { Colors } from "./Colors";

const description = {
  ro: "Logo-uri, mascote și culori pentru următorul afiș, articol sau eveniment cu ScripticX.",
  en: "Logos, mascots and colours for your next poster, article or event featuring ScripticX.",
};

export async function generateMetadata() {
  return createPageMetadata({
    locale: await getLocale(), path: "/brand-kit",
    title: { ro: "Brand Kit", en: "Brand Kit" }, description,
  });
}

export default async function BrandKit() {
  const ro = (await getLocale()) === "ro";
  const assets = [
    { name: ro ? "Logo complet" : "Wordmark", src: "/logo-text.svg", width: 203, height: 41 },
    { name: ro ? "Simbolul X" : "X symbol", src: "/logoSCX.svg", width: 48, height: 34 },
    { name: "Robotrix", src: "/brand/mascota-robotel.png", width: 1355, height: 1212 },
    { name: "Mousey", src: "/brand/mascota-soricel.png", width: 402, height: 677 },
  ];
  return (
    <>
      <main className="sx-brand pt-16">
        <section className="studio-intro">
          <div className="studio-wave"><BracketWaveField theme="light" /></div>
          <div className={container + " relative grid items-center gap-14 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:py-24"}>
            <div className="text-center lg:text-left">
              <h1 className="text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.04] font-extrabold tracking-[-.055em] text-balance">ScripticX Brand Kit</h1>
              <p className="mx-auto mt-5 max-w-md text-pretty leading-7 text-muted-foreground sm:text-lg lg:ml-0">
                {ro ? description.ro : description.en}
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 lg:justify-start">
                <Button asChild size="lg" className={action}>
                  <a download href="/brand/scripticx-brand-kit.zip"><Download />{ro ? "Descarcă tot (.zip)" : "Download all (.zip)"}</a>
                </Button>
                <a href="#stickers" className={textLink}>{ro ? "Stickere" : "Stickers"}</a>
              </div>
            </div>
            <div aria-hidden className="relative mx-auto aspect-[1.92] w-[90%] max-w-lg">
              <div className="absolute inset-0 -rotate-6 bg-[var(--marker)] shadow-sm"/>
              <div className="absolute inset-0 flex rotate-3 flex-col justify-between bg-white p-[7%] shadow-lg">
                <Image src="/logo-text.svg" alt="" width={203} height={41} className="my-auto w-[86%]" />
                <div className="flex h-[15%]">
                  <div className="w-1/4 bg-foreground" /><div className="w-1/4 bg-[var(--marker)]" />
                  <div className="w-1/4 bg-[var(--leaf)]" /><div className="w-1/4 bg-secondary" />
                </div>
              </div>
              <span className="absolute -top-[5%] left-[38%] h-[13%] w-[25%] -rotate-6 bg-[#b0eed5d9]" />
              <span className="absolute -right-[6%] -bottom-[11%] grid aspect-square w-[25%] -rotate-12 place-items-center rounded-full border-4 border-white bg-foreground shadow-md">
                <Image src="/logoSCX.svg" alt="" width={48} height={34} className="w-[80%] invert" />
              </span>
            </div>
          </div>
        </section>

        <div className={container + " py-16 sm:py-24"}>
          <section aria-labelledby="assets">
            <h2 className={heading} id="assets">{ro ? "Logo-uri și mascote" : "Logos and mascots"}</h2>
            <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-6 lg:grid-cols-4">
              {assets.map(asset => (
                <li key={asset.src} className="min-w-0">
                  <a download href={asset.src} className="group block">
                    <div className="relative aspect-[1.25] rounded-xl border bg-[var(--paper)] group-hover:bg-secondary">
                      <Image src={asset.src} width={asset.width} height={asset.height} alt="" sizes="(max-width:1024px) 42vw, 260px"
                        className="absolute inset-[11%] size-[78%] object-contain motion-safe:transition-transform motion-safe:group-hover:-rotate-3" />
                    </div>
                    <div className="mt-2 flex min-h-11 flex-col items-start justify-between gap-1 sm:flex-row sm:items-center">
                      <span className="font-semibold group-hover:underline">{asset.name}</span>
                      <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                        {asset.src.endsWith(".svg") ? "SVG" : "PNG"} <Download className="size-4" />
                      </span>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section id="stickers" aria-labelledby="stickers-title" className="mt-14 border-t pt-12 sm:mt-20">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <h2 className={heading} id="stickers-title"><PencilMark>{ro ? "Stickere" : "Stickers"}</PencilMark></h2>
              <Button asChild size="lg" className={action}>
                <a download href={stickerPack}><Download />{ro ? "Descarcă setul" : "Download set"} (.zip)</a>
              </Button>
            </div>
            <ul className="my-7 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-8">
              {stickers.map(item => (
                <li key={item.id}>
                  <a className="group flex flex-col items-center gap-3 py-2" download href={mascotPath + "/" + item.id + ".png"}
                    aria-label={(ro ? "Descarcă " : "Download ") + item[ro ? "ro" : "en"].title + " (PNG)"}>
                    <Image unoptimized src={mascotPath + "/" + item.id + ".svg"} alt="" width={400} height={400}
                      className="w-full max-w-40 motion-safe:transition-transform motion-safe:group-hover:-rotate-6" />
                    <span className="flex items-center gap-2 text-sm font-medium group-hover:underline">PNG <Download className="size-4" /></span>
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/mascots" className={textLink}>
              {ro ? "Vezi colecția Mousey și Robotrix" : "Visit the Mousey & Robotrix gallery"}
            </Link>
          </section>

          <section aria-labelledby="colors" className="mt-14 border-t pt-12 sm:mt-20">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
              <h2 className={heading} id="colors">{ro ? "Culori" : "Colours"}</h2>
              <a download className={textLink + " gap-2"} href="/brand/colors.json">
                <Download className="size-4" />{ro ? "Descarcă paleta" : "Download palette"} (.json)
              </a>
            </div>
            <Colors romanian={ro} />
          </section>
          <section className="mt-8 grid gap-6 border-t pt-12 sm:grid-cols-2">
            <h2 className={heading}>{ro ? "Tipografie" : "Typography"}</h2>
            <div>
              <p className="text-4xl font-semibold tracking-tight">Geist Sans</p>
              <p className="my-4 font-mono text-3xl">Geist Mono</p>
              <a href="https://vercel.com/font" className={textLink}>{ro ? "Fonturile de la Vercel" : "Get the fonts from Vercel"}</a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
