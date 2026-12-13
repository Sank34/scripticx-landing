"use client";

import { usePathname } from "next/navigation";
import { stripLocale } from "@/lib/locale-path";
import { BlogTransition } from "@/components/blog/BlogTransition";

const knowledgeRouteRoots = ["/knowledge", "/docs", "/legal", "/trust"];

function isKnowledgeRoute(pathname: string) {
  return knowledgeRouteRoots.some(
    (root) => pathname === root || pathname.startsWith(`${root}/`)
  );
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = stripLocale(usePathname() ?? "/");

  if (pathname === "/blog" || pathname.startsWith("/blog/")) {
    return <BlogTransition>{children}</BlogTransition>;
  }

  if (isKnowledgeRoute(pathname)) {
    return <div className="min-h-full">{children}</div>;
  }

  return (
    <div
      key={pathname}
      className="min-h-full motion-safe:animate-in motion-safe:fade-in motion-safe:duration-[420ms] motion-safe:ease-[cubic-bezier(.22,1,.36,1)]"
    >
      {children}
    </div>
  );
}
