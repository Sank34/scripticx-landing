"use client";

import { useLocale } from "next-intl";
import { useEffect, useState } from "react";
import type { KnowledgeArticleMeta } from "@/lib/knowledge-data";

export function ArticleOutline({ headings }: Pick<KnowledgeArticleMeta, "headings">) {
  const locale = useLocale();
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = headings
      .map(({ id }) => document.getElementById(id))
      .filter((section) => section !== null);
    if (!sections.length) return;
    function update() {
      const bottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = bottom
        ? sections.at(-1)
        : sections.findLast((section) => section.getBoundingClientRect().top <= 160);
      setActive((current ?? sections[0]).id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [headings]);

  return (
    <aside className="sticky top-36 hidden h-fit max-h-[calc(100svh-11rem)] overflow-y-auto py-3 pr-2 pl-1 xl:block">
      <div className="mb-3 text-sm font-semibold">{locale === "ro" ? "Pe această pagină" : "On this page"}</div>
      <nav className="border-l text-sm">
        {headings.map((heading) => (
          <a
            key={heading.id}
            href={`#${heading.id}`}
            aria-current={active === heading.id ? "location" : undefined}
            className="-ml-px block border-l-2 border-transparent py-2 pl-4 text-muted-foreground transition-colors hover:text-foreground aria-[current=location]:border-[#22815a] aria-[current=location]:font-semibold aria-[current=location]:text-[#186546]"
          >
            {heading.title}
          </a>
        ))}
      </nav>
    </aside>
  );
}
