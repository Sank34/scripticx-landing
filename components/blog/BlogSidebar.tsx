import { Newspaper } from "lucide-react";
import { blogSettings } from "@/config/blog";
import Link from "@/components/LocalizedLink";
import type { BlogPost } from "@/lib/blog";
import { BlogArchive } from "./BlogArchive";

export function BlogSidebar({
  posts,
  isRomanianLocale,
  currentSlug,
}: {
  posts: BlogPost[];
  isRomanianLocale: boolean;
  currentSlug?: string;
}) {
  const label = isRomanianLocale ? "Articole recente" : "Recent posts";
  const years = Array.from(new Set(posts.map((post) => post.date.slice(0, 4))));

  return (
    <aside className="border-b bg-[var(--paper)] lg:border-r lg:border-b-0 lg:bg-background">
      <nav
        aria-label={label}
        className="grid grid-cols-[auto_1fr] items-center gap-x-2 px-4 py-1.5 sm:px-7 lg:sticky lg:top-16 lg:block lg:max-h-[calc(100svh-4rem)] lg:overflow-y-auto lg:px-5 lg:py-9"
      >
        <Link
          href="/blog"
          aria-current={currentSlug ? undefined : "page"}
          className="flex min-h-11 items-center gap-2 rounded-lg text-sm font-bold tracking-tight sm:text-base lg:px-3 lg:hover:bg-muted/60 lg:aria-[current=page]:bg-[#cdf4df] lg:aria-[current=page]:text-[#124930]"
        >
          <Newspaper className="size-5 text-[#216447]" />
          ScripticX Blog
        </Link>
        <BlogArchive label={label}>
          {years.map((year) => (
            <div key={year}>
              <p className="mb-1.5 px-3 font-mono text-xs font-medium text-muted-foreground">
                {year}
              </p>
              <ul className="ml-3 border-l pl-2">
                {posts
                  .filter((post) => post.date.startsWith(year))
                  .slice(0, blogSettings.recentPostsPerYear)
                  .map((post) => (
                    <li key={post.slug}>
                      <Link
                        href={`/blog/${post.slug}`}
                        aria-current={currentSlug === post.slug ? "page" : undefined}
                        className="flex min-h-11 items-center rounded-lg px-3 py-2 text-sm leading-5 text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground aria-[current=page]:bg-[#cdf4df] aria-[current=page]:font-semibold aria-[current=page]:text-[#124930]"
                      >
                        {post.title}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </BlogArchive>
      </nav>
    </aside>
  );
}
