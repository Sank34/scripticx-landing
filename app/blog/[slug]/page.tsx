import Link from "@/components/LocalizedLink";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { BlogSidebar } from "@/components/blog/BlogSidebar";
import { BlogToc } from "@/components/blog/BlogToc";
import { blogDate, getBlogPosts } from "@/lib/blog";
import { absoluteUrl, createPageMetadata, localizedPath } from "@/lib/metadata";

type BlogPostPageProps = { params: Promise<{ slug: string }> };
export async function generateStaticParams() {
  return (await getBlogPosts("en")).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const locale = (await getLocale()) === "ro" ? "ro" : "en";
  const post = (await getBlogPosts(locale)).find((post) => post.slug === slug);
  if (!post) notFound();
  const pageMetadata = createPageMetadata({
    locale,
    path: `/blog/${post.slug}`,
    title: { en: post.title, ro: post.title },
    description: { en: post.description, ro: post.description },
  });
  return {
    ...pageMetadata,
    openGraph: {
      ...pageMetadata.openGraph,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const locale = (await getLocale()) === "ro" ? "ro" : "en";
  const isRomanianLocale = locale === "ro";
  const posts = await getBlogPosts(locale);
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) notFound();
  const post = posts[index];
  const { default: Content } =
    locale === "ro"
      ? await import(`@/content/blog/${post.slug}/ro.mdx`)
      : await import(`@/content/blog/${post.slug}/en.mdx`);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: post.author },
    url: absoluteUrl(localizedPath(`/blog/${slug}`, locale)),
    inLanguage: locale,
  };
  return (
    <>
      <BlogSidebar currentSlug={slug} posts={posts} isRomanianLocale={isRomanianLocale} />
      <div className="grid min-w-0 gap-10 px-5 pt-6 pb-16 sm:px-8 lg:pt-9 xl:grid-cols-[minmax(0,47rem)_13rem] xl:justify-between xl:px-12 2xl:gap-16">
        <article className="mx-auto w-full min-w-0 max-w-3xl">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
            }}
          />
          <Link
            href="/blog"
            className="group inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#216447] underline-offset-4 hover:underline"
          >
            <ArrowLeft
              className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:-translate-x-1"
              aria-hidden="true"
            />
            {isRomanianLocale ? "Toate articolele" : "All posts"}
          </Link>
          <h1 className="mt-4 text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.05em] text-balance [overflow-wrap:anywhere]">
            {post.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-pretty text-muted-foreground sm:text-lg sm:leading-8">
            {post.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{post.author}</span>
            <time className="inline-flex items-center gap-1.5" dateTime={post.date}>
              <CalendarDays className="size-4" aria-hidden />
              {blogDate(post.date, locale)}
            </time>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-4" aria-hidden />
              {post.minutes} min {isRomanianLocale ? "de lectură" : "read"}
            </span>
          </div>
          <div
            id="blog-content"
            className="knowledge-prose mt-8 min-w-0 border-t leading-7 [overflow-wrap:anywhere] [&_a.underline]:text-[#146344] [&_a.underline]:decoration-emerald-700/40 [&_li]:marker:text-[#237c59] [&>h2]:mt-10 [&>h2]:border-0 [&>h2]:pb-0 [&>h2]:text-[1.65rem] [&>h2]:font-bold [&>h2]:tracking-[-0.035em] [&>h2]:scroll-mt-5 [&>h3]:scroll-mt-5 [&_img]:h-auto [&_img]:max-w-full [&_pre]:max-w-full"
          >
            <Content />
          </div>
          <div className="mt-12 flex flex-wrap gap-3 border-t pt-6">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog?tag=${encodeURIComponent(tag)}`}
                className="inline-flex min-h-11 items-center rounded-lg bg-secondary px-3 text-sm font-medium text-[#216447] hover:bg-[#cdf4df]"
              >
                #{tag}
              </Link>
            ))}
          </div>
          <nav
            aria-label={isRomanianLocale ? "Alte articole" : "More posts"}
            className="mt-8 grid gap-4 sm:grid-cols-2 [&:not(:has(a))]:hidden"
          >
            {[posts[index - 1], posts[index + 1]].map((relatedPost, position) =>
              relatedPost ? (
                <Link
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  className="rounded-xl border p-5 transition-colors hover:border-[#76aa90] hover:bg-secondary"
                >
                  <span className="block text-xs text-muted-foreground">
                    {position === 0
                      ? isRomanianLocale
                        ? "Mai nou"
                        : "Newer post"
                      : isRomanianLocale
                        ? "Mai vechi"
                        : "Older post"}
                  </span>
                  <span className="mt-2 block font-medium">{relatedPost.title}</span>
                </Link>
              ) : (
                <span className="hidden sm:block" key={position} />
              )
            )}
          </nav>
        </article>
        <aside className="hidden xl:block">
          <BlogToc
            key={`${slug}-${locale}`}
            label={isRomanianLocale ? "În acest articol" : "On this page"}
          />
        </aside>
      </div>
    </>
  );
}
