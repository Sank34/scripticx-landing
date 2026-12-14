import { links } from "@/config/links";
import type { Metadata } from "next";
import Link from "@/components/LocalizedLink";
import { getLocale } from "next-intl/server";
import { ArrowRight, BookOpen, Code2, FileText, ShieldCheck } from "lucide-react";

import Image from "next/image";
import { StarField } from "@/components/marketing/StarField";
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
      ro: "Documentație, resurse pentru dezvoltatori, securitate și politici juridice pentru ScripticX.",
      en: "Documentation, developer resources, security guidance, and legal policies for ScripticX.",
    },
  });
}

const sectionIcons = {
  Learn: BookOpen,
  Developers: Code2,
  Trust: ShieldCheck,
  Legal: FileText,
};

const sectionNumbers = {
  Learn: "01",
  Developers: "02",
  Trust: "03",
  Legal: "04",
};

export default async function KnowledgePage() {
  const locale = await getLocale();
  const isRomanian = locale === "ro";
  const knowledgeArticles = getKnowledgeArticles(locale);
  const knowledgeSections = getKnowledgeSections(locale);
  const featuredArticles = ["/docs", "/trust", "/legal/privacy"]
    .map((href) => knowledgeArticles.find((article) => article.href === href))
    .filter((article) => article !== undefined);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ScripticX Knowledge Center",
    url: absoluteUrl(localizedPath("/knowledge", isRomanian ? "ro" : "en")),
    description: isRomanian
      ? "Documentație, securitate și politici pentru ScripticX."
      : "Documentation, security guidance, and policies for ScripticX.",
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

      <section className="overflow-hidden rounded-2xl border bg-secondary">
        <div className="relative grid items-center gap-5 p-6 sm:grid-cols-[minmax(0,1.8fr)_minmax(10rem,1fr)] sm:p-8 xl:px-11 xl:py-10">
          <div>
            <p className="text-sm font-medium text-[#246348]">ScripticX / Knowledge Center</p>
            <h1 className="mt-4 max-w-[18ch] text-[clamp(2rem,4vw,4rem)] leading-[1.04] font-bold tracking-[-0.055em] text-balance">
              {isRomanian
                ? "Răspunsuri clare pentru a merge mai departe."
                : "Clear answers for what comes next."}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-pretty text-muted-foreground xl:text-lg">
              {isRomanian
                ? "Explorează ghidurile platformei, resursele tehnice și principiile după care construim un spațiu sigur pentru învățare."
                : "Explore platform guides, technical resources, and the principles behind a safe, focused learning environment."}
            </p>
          </div>

          <Image
            unoptimized
            src="/brand/knowledge.svg"
            width={360}
            height={270}
            alt=""
            className="mx-auto w-40 sm:w-full sm:max-w-[21rem]"
          />
        </div>

        <div className="border-t bg-background px-6 py-5 sm:px-8 xl:px-11">
          <div className="mb-2 flex items-center justify-between gap-4">
            <span className="text-lg font-semibold tracking-tight">
              {isRomanian ? "Începe de aici" : "Start here"}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {String(knowledgeArticles.length).padStart(2, "0")} docs
            </span>
          </div>
          <div className="grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
            {featuredArticles.map((article, index) => (
              <Link
                key={article.href}
                href={article.href}
                className="group flex min-h-12 items-center gap-3 py-2 text-sm transition-colors hover:text-[#16704d] md:px-4 md:first:pl-0 md:last:pr-0 xl:text-base"
              >
                <span className="font-mono text-xs text-[#27654d]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-medium">{article.title}</span>
                <ArrowRight className="ml-auto size-4 shrink-0 text-[#27654d] transition-transform motion-safe:group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-12 sm:mt-16" aria-labelledby="knowledge-directory-title">
        <div className="mb-7 grid gap-3 xl:grid-cols-2 xl:items-end xl:gap-8">
          <div>
            <p className="text-sm font-medium text-[#27654d]">
              {isRomanian ? "Biblioteca ScripticX" : "ScripticX library"}
            </p>
            <h2
              id="knowledge-directory-title"
              className="mt-2 text-3xl font-bold tracking-[-0.045em] sm:text-4xl"
            >
              {isRomanian ? "Explorează după subiect" : "Explore by topic"}
            </h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-pretty text-muted-foreground">
            {isRomanian
              ? "Tot ce ai nevoie pentru a învăța platforma, a planifica integrări și a înțelege politicile ScripticX."
              : "Everything you need to learn the platform, plan integrations, and understand ScripticX policies."}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {knowledgeSections.map((section) => {
            const Icon = sectionIcons[section.id];
            const articles = knowledgeArticles.filter((article) => article.section === section.id);

            return (
              <article
                key={section.id}
                className="rounded-2xl border bg-background p-5 transition-colors focus-within:border-[#76aa90] hover:border-[#76aa90] sm:p-7"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-secondary text-[#195a40]">
                    <Icon className="size-5" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">
                    {sectionNumbers[section.id]} / {articles.length}{" "}
                    {isRomanian
                      ? articles.length === 1
                        ? "articol"
                        : "articole"
                      : articles.length === 1
                        ? "article"
                        : "articles"}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight">{section.title}</h3>
                <p className="mt-2 max-w-md text-[0.95rem] leading-6 text-pretty text-muted-foreground">
                  {section.description}
                </p>
                <div className="mt-5 divide-y border-t">
                  {articles.map((article) => (
                    <Link
                      key={article.href}
                      href={article.href}
                      className="group/link flex min-h-12 items-center justify-between gap-4 py-2.5 text-[0.95rem] font-medium hover:text-[#16704d] hover:underline hover:underline-offset-4"
                    >
                      <span>{article.title}</span>
                      <ArrowRight className="size-4 shrink-0 text-[#27654d] transition-transform motion-safe:group-hover/link:translate-x-1" />
                    </Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="sx-brand-inverse relative isolate mt-10 grid items-center gap-6 overflow-hidden rounded-2xl bg-background p-6 text-foreground sm:p-9 md:grid-cols-[1fr_auto]">
        <div className="absolute inset-0 -z-10">
          <StarField compact />
        </div>
        <div>
          <p className="text-sm font-semibold text-primary">ScripticX Support</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            {isRomanian ? "Nu ai găsit răspunsul potrivit?" : "Still looking for an answer?"}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
            {isRomanian
              ? "Trimite-ne întrebarea ta, iar echipa o va direcționa către persoana potrivită."
              : "Send us your question and our team will route it to the right person."}
          </p>
        </div>
        <Button asChild className="min-h-12 w-fit rounded-xl px-5 font-semibold">
          <a href={links.platformContact}>
            {isRomanian ? "Contactează suportul" : "Contact support"}
            <ArrowRight />
          </a>
        </Button>
      </section>
    </main>
  );
}
