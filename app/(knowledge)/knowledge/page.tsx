import { links } from "@/config/links";
import type { Metadata } from "next";
import Link from "@/components/LocalizedLink";
import { getLocale } from "next-intl/server";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import Image from "next/image";
import { PencilMark } from "@/components/marketing/PencilMark";
import { KnowledgeSearch } from "@/components/knowledge/KnowledgeSearch";
import { Button } from "@/components/ui/button";
import { getKnowledgeArticles, getKnowledgeSections } from "@/lib/knowledge-data";
import { absoluteUrl, createPageMetadata, localizedPath, siteConfig } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return createPageMetadata({
    locale,
    path: "/knowledge",
    title: {
      ro: "Knowledge Center",
      en: "Knowledge Center",
    },
    description: {
      ro: "Ghiduri pentru elevi, profesori, clienți și dezvoltatori.",
      en: "ScripticX guides for students, teachers, clients and developers.",
    },
  });
}

const illustrations = {
  Learn: "mousey-laptop",
  Language: "knowledge",
  Teachers: "robotrix-pencil",
  Education: "credential",
  Clients: "blog",
  Developers: "labs-cs",
  Trust: "workshop-rover",
  Legal: "paper-flight",
};

export default async function KnowledgePage() {
  const locale = await getLocale();
  const isRomanian = locale === "ro";
  const knowledgeArticles = getKnowledgeArticles(locale);
  const knowledgeSections = getKnowledgeSections(locale);
  const featuredArticles = ["/docs/navigation", "/docs/problems", "/docs/teachers"]
    .map((href) => knowledgeArticles.find((article) => article.href === href))
    .filter((article) => article !== undefined);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ScripticX Knowledge Center",
    url: absoluteUrl(localizedPath("/knowledge", isRomanian ? "ro" : "en")),
    description: isRomanian
      ? "Ghiduri pentru elevi, profesori, clienți și dezvoltatori."
      : "ScripticX guides for students, teachers, clients and developers.",
    inLanguage: isRomanian ? "ro" : "en",
    isPartOf: {
      "@type": "WebSite",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <main className="min-w-0 pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <div className="mx-auto max-w-6xl">
        <header className="relative isolate rounded-3xl bg-[#e6f8ef] px-4 py-9 text-center sm:px-8 sm:py-16">
          <Image src="/brand/mascots/mousey-school.svg" width={200} height={200} alt=""
            className="mx-auto mb-2 w-24 lg:absolute lg:bottom-4 lg:left-[3%] lg:mb-0 lg:w-[17%] lg:-rotate-6" />
          <Image src="/brand/mascots/robotrix-repair.svg" width={200} height={200} alt=""
            className="absolute right-[3%] bottom-4 hidden w-[17%] rotate-6 lg:block" />
          <h1 className="mb-9 text-[clamp(2.1rem,4.6vw,4rem)] leading-[1.06] font-bold tracking-[-0.06em] text-balance">
            {isRomanian ? "Cu ce te putem " : "What can we help "}<PencilMark>{isRomanian ? "ajuta?" : "you with?"}</PencilMark>
          </h1>
          <div className="mx-auto max-w-xl lg:w-3/5"><KnowledgeSearch hero /></div>
        </header>

        <nav aria-label={isRomanian ? "Scurtături" : "Quick links"}
          className="flex flex-col border-b py-4 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-8">
          {featuredArticles.map(article => (
            <Link key={article.href} href={article.href}
              className="flex min-h-11 items-center gap-2 text-sm font-medium text-[#185e46] hover:underline underline-offset-4">
              {article.title}<ArrowRight className="size-4 shrink-0" />
            </Link>
          ))}
        </nav>

        <h2 className="mt-12 mb-3 text-3xl font-bold tracking-tight">
          {isRomanian ? "Toate subiectele" : "Browse by topic"}
        </h2>
        <div className="grid gap-x-12 md:grid-cols-2 xl:grid-cols-3">
          {knowledgeSections.map(section => (
            <section key={section.id} className="border-b py-6">
              <div className="mb-2 flex items-center gap-3">
                <Image src={`/brand/${illustrations[section.id]}.svg`} width={76} height={64} alt=""
                  className="h-16 w-[4.75rem] shrink-0 object-contain" />
                <h3 className="text-xl leading-tight font-bold tracking-tight">{section.title}</h3>
              </div>
              {knowledgeArticles.filter(a => a.section === section.id).map(article => (
                <Link key={article.href} href={article.href}
                  className="group flex min-h-11 items-center justify-between gap-3 py-2 text-[#385448] underline-offset-4 hover:text-[#006548] hover:underline">
                  {article.title}
                  <ArrowRight className="size-4 shrink-0 motion-safe:transition-transform group-hover:translate-x-1" />
                </Link>
              ))}
            </section>
          ))}
        </div>

        <section className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#10231e] px-6 py-8 text-white sm:px-10">
          <h2 className="text-2xl font-bold tracking-tight">{isRomanian ? "Mai ai întrebări?" : "Still have questions?"}</h2>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button asChild className="min-h-11 bg-[#93efcc] text-[#10231e] hover:bg-white hover:text-[#10231e]">
              <Link href={links.contact}>{isRomanian ? "Scrie-ne" : "Contact us"}<ArrowRight /></Link>
            </Button>
            <a className="flex min-h-11 items-center gap-2 text-sm hover:underline" href={links.status}>
              {isRomanian ? "Starea serviciilor" : "Service status"}<ArrowUpRight className="size-4" />
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
