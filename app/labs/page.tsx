import Image from "next/image";
import { getLocale } from "next-intl/server";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { NeighborsExperiment } from "@/components/marketing/NeighborsExperiment";
import { container, heading, StudioHero, StudioNight } from "@/components/marketing/Studio";
import { links } from "@/config/links";
import { createPageMetadata } from "@/lib/metadata";

const description = {
  ro: "Laboratorul de cercetare ScripticX. Explorăm cum învață elevii să programeze și cum putem face algoritmii mai ușor de înțeles.",
  en: "ScripticX’s research lab. We explore how students learn to code and how to make algorithms easier to understand.",
};

export async function generateMetadata() {
  return createPageMetadata({
    locale: await getLocale(),
    path: "/labs",
    title: { ro: "Labs · Cercetare", en: "Labs · Research" },
    description,
  });
}

export default async function LabsPage() {
  const ro = (await getLocale()) === "ro";
  const questions = [
    {
      topic: "MiniScript+",
      question: ro
        ? "Când îți dai seama că o buclă nu se mai oprește? Când citești codul sau când îl rulezi pas cu pas?"
        : "When do you spot an infinite loop? When you read the code or when you step through it?",
      href: "/#demo",
    },
    {
      topic: ro ? "Experiența elevilor" : "Student experience",
      question: ro
        ? "Ce ar trebui să spună un mesaj de eroare ca să te ajute să repari singur codul?"
        : "What should an error message tell you so you can fix the code yourself?",
      href: "/platform",
    },
    {
      topic: ro ? "Robotică" : "Robotics",
      question: ro
        ? "Cât de bine poți prezice traseul unui robot după ce ai testat același program într-un simulator?"
        : "How well can you predict a robot’s path after testing the same program in a simulator?",
      href: "/education",
    },
  ];

  return (
    <>
      <main className="sx-brand pt-16">
        <StudioHero
          title="ScripticX Labs"
          intro={ro ? description.ro : description.en}
          primary={{ href: "#experiment", label: ro ? "Încearcă experimentul" : "Try the experiment" }}
          secondary={{ href: links.contact, label: ro ? "Propune o idee" : "Pitch an idea" }}
        >
          <Image unoptimized priority src="/brand/labs.svg" width={460} height={310} alt="" className="mx-auto w-4/5 max-w-[28rem]" />
        </StudioHero>

        <section id="experiment" aria-labelledby="experiment-title" className={container + " py-14 sm:py-20 lg:py-24"}>
          <NeighborsExperiment romanian={ro} />
        </section>

        <StudioNight>
          <h2 className={heading}>{ro ? "Întrebări de cercetare" : "Research questions"}</h2>
          <ul className="mt-10 divide-y divide-white/25 border-y border-white/25">
            {questions.map(({ topic, question, href }) => (
              <li key={href}>
                <Link href={href} className="group grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2 py-6 sm:grid-cols-[1fr_2fr_auto] sm:py-8">
                  <h3 className="text-xl font-semibold tracking-tight group-hover:text-primary sm:text-2xl">{topic}</h3>
                  <p className="col-span-2 max-w-2xl leading-7 text-muted-foreground sm:col-span-1 sm:text-lg">{question}</p>
                  <ArrowUpRight aria-hidden className="col-start-2 row-start-1 mt-1 size-5 text-primary sm:col-start-3" />
                </Link>
              </li>
            ))}
          </ul>
        </StudioNight>
      </main>
      <Footer />
    </>
  );
}
