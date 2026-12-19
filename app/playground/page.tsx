import { getLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { container, textLink } from "@/components/marketing/Studio";
import { createPageMetadata } from "@/lib/metadata";
import { Experiments } from "./Experiments";

export async function generateMetadata() {
  return createPageMetadata({
    locale: await getLocale(), path: "/playground",
    title: { en: "ScripticX Playground", ro: "ScripticX Playground" },
    description: {
      ro: "Experimente interactive cu labirinturi, algoritmi de sortare și clasificare k-NN.",
      en: "Try interactive experiments in pathfinding, sorting and k-NN classification.",
    },
  });
}

export default async function Playground() {
  const ro = (await getLocale()) === "ro";
  return (
    <>
      <main className="sx-brand pt-16">
        <Experiments ro={ro} />
        <div className={container}>
          <div className="flex flex-wrap items-center justify-between gap-x-6 border-t py-6">
            <Link href="/education#capabilities" className={textLink + " gap-2"}>{ro ? "Încearcă o buclă WHILE" : "Try a WHILE loop"}<ArrowUpRight /></Link>
            <Link href="/labs" className={textLink + " gap-2"}>ScripticX Research Labs<ArrowUpRight /></Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
