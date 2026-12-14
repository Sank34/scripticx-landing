"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, Code2, FileText, Search, ShieldCheck } from "lucide-react";
import { useLocale } from "next-intl";

import { Button } from "@/components/ui/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { getKnowledgeArticles, getKnowledgeSections } from "@/lib/knowledge-data";
import { localizeHref } from "@/lib/locale-path";
import type { SiteLocale } from "@/config/languages";

const sectionIcons = {
  Learn: BookOpen,
  Developers: Code2,
  Trust: ShieldCheck,
  Legal: FileText,
};

export function KnowledgeSearch() {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const locale = useLocale();
  const knowledgeArticles = getKnowledgeArticles(locale);
  // Search chrome stays English; only article titles follow the locale.
  const sections = getKnowledgeSections("en");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const selectArticle = (href: string) => {
    setOpen(false);
    router.push(localizeHref(href, locale as SiteLocale));
  };

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        aria-label="Search the Knowledge Center"
        className="h-11 w-11 cursor-pointer justify-center gap-2 rounded-xl border-border bg-background px-0 text-sm text-muted-foreground shadow-none sm:h-10 sm:w-72 sm:justify-start sm:px-3 lg:w-80"
        onClick={() => setOpen(true)}
      >
        <Search className="size-4" />
        <span className="hidden flex-1 text-left sm:inline">Search knowledge</span>
        <kbd className="hidden rounded border bg-[var(--paper)] px-1.5 py-0.5 font-mono text-xs sm:inline">
          ⌘ K
        </kbd>
      </Button>

      <CommandDialog
        className="sx-brand top-[14svh] rounded-2xl! sm:max-w-xl"
        open={open}
        onOpenChange={setOpen}
        title="Search ScripticX Knowledge"
        description="Search documentation, trust, and legal articles."
      >
        <Command className="p-2 **:data-[slot=input-group]:h-12! **:data-[slot=input-group]:bg-[var(--paper)] **:data-[slot=input-group]:focus-within:border-ring **:data-[slot=input-group]:focus-within:ring-2 **:data-[slot=input-group]:focus-within:ring-ring/20">
          <CommandInput
            className="min-w-0 pr-2 text-base focus-visible:outline-none!"
            placeholder="Search articles..."
          />
          <CommandList className="mt-1 max-h-[min(26rem,55svh)]">
            <CommandEmpty>No article found.</CommandEmpty>
            {sections.map((section) => (
              <CommandGroup key={section.id} heading={section.title}>
                {knowledgeArticles
                  .filter((article) => article.section === section.id)
                  .map((article) => {
                    const Icon = sectionIcons[article.section];
                    return (
                      <CommandItem
                        className="cursor-pointer gap-3 p-3 data-selected:bg-[#def6ea]"
                        key={article.href}
                        value={`${article.title} ${article.description}`}
                        onSelect={() => selectArticle(article.href)}
                      >
                        <Icon className="text-muted-foreground" />
                        <div className="min-w-0">
                          <div className="font-medium">{article.title}</div>
                          <div className="line-clamp-1 text-xs text-muted-foreground">
                            {article.description}
                          </div>
                        </div>
                      </CommandItem>
                    );
                  })}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
