"use client";

import { usePathname } from "next/navigation";
import { stripLocale } from "@/lib/locale-path";
import Link from "@/components/LocalizedLink";
import { BookOpen } from "lucide-react";
import { KnowledgeSearch } from "@/components/knowledge/KnowledgeSearch";
import { KnowledgeMobileNavigation } from "@/components/knowledge/KnowledgeSidebar";

export function KnowledgeHeader() {
  const overview = stripLocale(usePathname() ?? "/") === "/knowledge";
  return (
    <div className="sticky top-16 z-30 border-b bg-[var(--paper)]">
      <div className="mx-auto flex h-14 max-w-[96rem] items-center gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <Link
          href="/knowledge"
          className="flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold tracking-tight hover:underline sm:text-lg"
        >
          <BookOpen className="size-5 text-[#216447]" />
          Knowledge Center
        </Link>
        <span className="hidden border-l pl-4 text-sm text-muted-foreground lg:inline">
          ScripticX
        </span>
        <div className="ml-auto flex items-center gap-1.5 sm:gap-3">
          {!overview && <KnowledgeSearch />}
          <KnowledgeMobileNavigation />
        </div>
      </div>
    </div>
  );
}
