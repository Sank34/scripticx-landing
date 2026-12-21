"use client";

import { useEffect, useState } from "react";

export function BlogToc({ label }: { label: string }) {
  const [headings, setHeadings] = useState<{ id: string; text: string; nested: boolean }[]>([]);
  const [activeHeadingId, setActiveHeadingId] = useState("");
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("#blog-content h2[id], #blog-content h3[id]")
    );
    // Read compiled heading IDs rather than maintaining a second slug algorithm.
    const animationFrame = requestAnimationFrame(() =>
      setHeadings(
        elements.map((element) => ({
          id: element.id,
          text: element.textContent ?? "",
          nested: element.tagName === "H3",
        }))
      )
    );
    function updateActiveHeading() {
      const current = elements.findLast((element) => element.getBoundingClientRect().top <= 114);
      setActiveHeadingId((current ?? elements[0])?.id ?? "");
    }
    updateActiveHeading();
    window.addEventListener("scroll", updateActiveHeading, { passive: true });
    window.addEventListener("resize", updateActiveHeading);
    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("scroll", updateActiveHeading);
      window.removeEventListener("resize", updateActiveHeading);
    };
  }, []);
  if (!headings.length) return null;
  return (
    <nav
      aria-label={label}
      className="sticky top-24 max-h-[calc(100svh-8rem)] overflow-y-auto py-3 pr-2 pl-1 text-sm"
    >
      <p className="mb-3 font-semibold">{label}</p>
      <div className="border-l">
        {headings.map((heading) => (
          <a
            key={heading.id}
            href={`#${heading.id}`}
            aria-current={activeHeadingId === heading.id ? "location" : undefined}
            className={`-ml-px block border-l-2 border-transparent py-2 text-muted-foreground transition-colors hover:text-foreground aria-[current=location]:border-[#22815a] aria-[current=location]:font-semibold aria-[current=location]:text-[#186546] ${heading.nested ? "pl-7 text-xs" : "pl-4"}`}
          >
            {heading.text}
          </a>
        ))}
      </div>
    </nav>
  );
}
