import { getBlogListing, getBlogPageUrl, type BlogSearchParameters } from "@/lib/blog-listing";
import Link from "@/components/LocalizedLink";
import { getLocale } from "next-intl/server";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, CalendarDays, Clock3, Search } from "lucide-react";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { getBlogPosts, blogDate } from "@/lib/blog";
import { createPageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  return createPageMetadata({
    locale: await getLocale(),
    path: "/blog",
    title: { en: "Blog", ro: "Blog" },
    description: {
      en: "Notes on programming, coding problems, learning and building with ScripticX.",
      ro: "Articole despre programare, probleme de informatică, învățare și proiectele ScripticX.",
    },
  });
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<BlogSearchParameters>;
}) {
  const locale = (await getLocale()) === "ro" ? "ro" : "en";
  const isRomanianLocale = locale === "ro";
  const parameters = await searchParams;
  const posts = await getBlogPosts(locale);
  const { searchQuery, selectedTag, tags, currentPage, totalPages, visiblePosts } = getBlogListing(
    posts,
    parameters,
    locale
  );
  const getPageUrl = (pageNumber: number) => getBlogPageUrl(pageNumber, searchQuery, selectedTag);
  return (
    <>
      <BlogSidebar posts={posts} isRomanianLocale={isRomanianLocale} />
      <div className="min-w-0 px-5 pt-7 pb-16 sm:px-8 lg:pt-10 xl:px-12">
        <div className="overflow-hidden rounded-2xl border bg-secondary">
          <header className="grid items-center gap-5 p-6 sm:grid-cols-[minmax(0,1.8fr)_minmax(10rem,1fr)] sm:p-8 xl:px-11 xl:py-9">
            <div>
              <p className="text-sm font-medium text-[#246348]">ScripticX / Blog</p>
              <h1 className="mt-4 text-[clamp(2rem,4vw,4rem)] leading-[1.04] font-bold tracking-[-0.055em] text-balance">
                {isRomanianLocale ? "Idei, explicate." : "Ideas, explained."}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-pretty text-muted-foreground xl:text-lg">
                {isRomanianLocale
                  ? "Programare, învățare și ce construim. Un loc pentru explicații, perspective și noutăți de la ScripticX."
                  : "Programming, learning and what we build. Explanations, perspectives and updates from ScripticX."}
              </p>
            </div>
            <Image
              unoptimized
              src="/brand/blog.svg"
              width={360}
              height={245}
              alt=""
              className="mx-auto w-40 sm:w-full sm:max-w-[20rem]"
            />
          </header>
          <div className="flex flex-col gap-4 border-t bg-background p-4 sm:px-8 sm:py-5 xl:flex-row xl:items-center xl:justify-between xl:gap-8 xl:px-11">
            <form action="/blog" className="flex min-w-0 flex-1 gap-2 xl:max-w-lg">
              <label htmlFor="blog-search" className="sr-only">
                {isRomanianLocale ? "Caută articole" : "Search posts"}
              </label>
              <Input
                id="blog-search"
                name="q"
                defaultValue={searchQuery}
                placeholder={isRomanianLocale ? "Caută articole…" : "Search posts…"}
                className="h-12 flex-1 rounded-xl border-[#9fb8a9] bg-[var(--paper)] px-4 md:text-base"
              />
              {selectedTag && <input type="hidden" name="tag" value={selectedTag} />}
              <Button
                type="submit"
                size="icon"
                aria-label={isRomanianLocale ? "Caută" : "Search"}
                className="size-12 cursor-pointer rounded-xl"
              >
                <Search className="size-5" />
              </Button>
            </form>
            <nav
              aria-label={isRomanianLocale ? "Filtrează după tag" : "Filter by tag"}
              className="flex flex-wrap gap-1.5 sm:gap-2"
            >
              {["", ...tags].map((value) => (
                <Link
                  key={value}
                  href={value ? `/blog?tag=${encodeURIComponent(value)}` : "/blog"}
                  aria-current={selectedTag === value ? "page" : undefined}
                  className="inline-flex min-h-11 items-center rounded-lg px-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/60 aria-[current=page]:bg-[#cdf4df] aria-[current=page]:text-[#124930] sm:px-4"
                >
                  {value || (isRomanianLocale ? "Toate" : "All posts")}
                </Link>
              ))}
            </nav>
          </div>
        </div>
        <div aria-live="polite" className="divide-y">
          {visiblePosts.map((post) => (
            <article key={post.slug} className="py-9 sm:px-3 sm:py-11 xl:px-5">
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted-foreground min-[375px]:gap-x-3 min-[375px]:text-sm">
                <time className="inline-flex items-center gap-1.5" dateTime={post.date}>
                  <CalendarDays className="size-4" aria-hidden />
                  {blogDate(post.date, locale)}
                </time>
                <span>·</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="size-4" aria-hidden />
                  {post.minutes} min {isRomanianLocale ? "de lectură" : "read"}
                </span>
              </div>
              <h2 className="mt-4 text-[clamp(1.7rem,2.7vw,2.5rem)] leading-[1.12] font-bold tracking-[-0.045em] text-balance">
                <Link
                  href={`/blog/${post.slug}`}
                  className="decoration-emerald-500 decoration-2 underline-offset-4 hover:underline"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 text-sm font-semibold text-[#216447]">{post.author}</p>
              <p className="mt-4 max-w-2xl text-base leading-7 text-pretty text-muted-foreground sm:text-lg">
                {post.description}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-x-5 gap-y-1">
                <div className="flex flex-wrap gap-3">
                  {post.tags.map((value) => (
                    <Link
                      key={value}
                      href={`/blog?tag=${encodeURIComponent(value)}`}
                      className="inline-flex min-h-11 items-center text-sm font-medium text-[#216447] underline-offset-4 hover:underline"
                    >
                      #{value}
                    </Link>
                  ))}
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group inline-flex min-h-11 items-center gap-2 text-base font-semibold underline-offset-4 hover:underline"
                >
                  {isRomanianLocale ? "Citește articolul" : "Read article"}
                  <ArrowRight className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        {!visiblePosts.length && (
          <div className="py-14 text-center">
            <h2 className="text-2xl font-semibold tracking-tight">
              {isRomanianLocale ? "Niciun articol găsit." : "No posts found."}
            </h2>
            <Link
              href="/blog"
              className="mt-3 inline-flex min-h-11 items-center font-medium text-[#216447] underline underline-offset-4"
            >
              {isRomanianLocale ? "Resetează filtrele" : "Reset filters"}
            </Link>
          </div>
        )}
        {totalPages > 1 && (
          <nav
            aria-label={isRomanianLocale ? "Paginare" : "Pagination"}
            className="mt-6 flex items-center justify-between border-t pt-5"
          >
            {currentPage > 1 ? (
              <Link
                href={getPageUrl(currentPage - 1)}
                className="rounded-lg p-3 font-medium hover:bg-secondary"
              >
                {isRomanianLocale ? "Înapoi" : "Previous"}
              </Link>
            ) : (
              <span />
            )}
            <span className="text-sm">
              {currentPage} / {totalPages}
            </span>
            {currentPage < totalPages ? (
              <Link
                href={getPageUrl(currentPage + 1)}
                className="rounded-lg p-3 font-medium hover:bg-secondary"
              >
                {isRomanianLocale ? "Înainte" : "Next"}
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
      </div>
    </>
  );
}
