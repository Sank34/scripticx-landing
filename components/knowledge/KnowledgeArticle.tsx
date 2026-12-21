import type { ReactNode } from "react";
import Link from "@/components/LocalizedLink";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { ArticleOutline } from "./ArticleOutline";
import { Separator } from "@/components/ui/separator";
import { getKnowledgeArticles, getKnowledgeSections, type KnowledgeArticleMeta } from "@/lib/knowledge-data";
import { absoluteUrl, localizedPath, siteConfig } from "@/lib/metadata";

export function KnowledgeArticle({
  article,
  children,
  locale,
}: {
  article: KnowledgeArticleMeta;
  children: ReactNode;
  locale: string;
}) {
  const knowledgeArticles = getKnowledgeArticles(locale);
  const isRomanian = locale === "ro";
  const sectionName = getKnowledgeSections(locale).find(s => s.id === article.section)?.title;
  const index = knowledgeArticles.findIndex((candidate) => candidate.href === article.href);
  const previous = index > 0 ? knowledgeArticles[index - 1] : undefined;
  const next = index < knowledgeArticles.length - 1 ? knowledgeArticles[index + 1] : undefined;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: absoluteUrl(localizedPath(article.href, isRomanian ? "ro" : "en")),
    datePublished: article.updatedIso,
    dateModified: article.updatedIso,
    inLanguage: isRomanian ? "ro" : "en",
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl(siteConfig.logo),
      },
    },
    isPartOf: {
      "@type": "WebSite",
      name: "ScripticX Knowledge Center",
      url: absoluteUrl(localizedPath("/knowledge", isRomanian ? "ro" : "en")),
    },
  };

  return (
    <main className="min-w-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <Breadcrumb className="mb-7">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/knowledge">Knowledge Center</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{sectionName}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid min-w-0 gap-10 xl:grid-cols-[minmax(0,47rem)_13rem] 2xl:gap-16 xl:justify-between">
        <article className="min-w-0 max-w-3xl">
          <header>
            {!article.href.startsWith("/docs") && (
              <div className="mb-4 text-sm font-semibold text-[#216447]">
                ScripticX / {sectionName}
              </div>
            )}
            <h1 className="text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.05em] text-balance [overflow-wrap:anywhere]">
              {article.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8 text-muted-foreground">
              {article.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="size-4" />
                {isRomanian ? "Actualizat pe" : "Updated"} {article.updated}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock3 className="size-4" />
                {article.readingTime}
              </span>
            </div>
          </header>

          <Separator className="mt-8" />

          <div className="knowledge-prose leading-7 [overflow-wrap:anywhere] [&_a.underline]:text-[#146344] [&_a.underline]:decoration-emerald-700/40 [&_li]:marker:text-[#237c59] [&>h2]:mt-10 [&>h2]:border-0 [&>h2]:pb-0 [&>h2]:text-[1.65rem] [&>h2]:font-bold [&>h2]:tracking-[-0.035em]">
            {children}
          </div>

          {article.href.startsWith("/docs") && (
            <p className="mt-10 border-t pt-6 text-sm text-muted-foreground">
              {isRomanian ? "Ce am putea explica mai bine? " : "What could we explain better? "}
              <Link className="font-medium text-[#146344] underline underline-offset-4" href="/contact">
                {isRomanian ? "Scrie-ne" : "Let us know"}
              </Link>
            </p>
          )}
          <Separator className="my-12" />

          <nav aria-label={isRomanian ? "Navigare între articole" : "Article pagination"} className="grid gap-4 sm:grid-cols-2">
            {previous ? (
              <Link
                href={previous.href}
                className="group rounded-xl border p-5 transition-colors hover:border-[#76aa90] hover:bg-secondary"
              >
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowLeft className="size-3.5 transition group-hover:-translate-x-0.5" />
                  {isRomanian ? "Înapoi" : "Previous"}
                </div>
                <div className="mt-2 font-medium">{previous.title}</div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}
            {next && (
              <Link
                href={next.href}
                className="group rounded-xl border p-5 text-right transition-colors hover:border-[#76aa90] hover:bg-secondary"
              >
                <div className="flex items-center justify-end gap-1 text-xs text-muted-foreground">
                  {isRomanian ? "Înainte" : "Next"}
                  <ArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
                </div>
                <div className="mt-2 font-medium">{next.title}</div>
              </Link>
            )}
          </nav>
        </article>

        <ArticleOutline headings={article.headings} />
      </div>
    </main>
  );
}
