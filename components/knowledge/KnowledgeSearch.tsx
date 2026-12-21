"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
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

import { sectionIcons } from "./sectionIcons";

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function rankGuide(value: string, search: string, keywords: string[] = []) {
  const query = normalize(search.trim());
  const title = normalize(keywords[0] ?? "");
  if (title.includes(query)) return 1;
  const text = normalize([value, ...keywords].join(" "));
  return query.split(/\s+/).every(word => text.includes(word)) ? 0.5 : 0;
}

export function KnowledgeSearch({ hero = false }: { hero?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const locale = useLocale();
  const ro = locale === "ro";
  const label = ro ? "Caută în ghiduri" : "Search guides";
  const knowledgeArticles = getKnowledgeArticles(locale);
  const sections = getKnowledgeSections(locale);

  const selectArticle = (href: string) => {
    setOpen(false);
    router.push(localizeHref(href, locale as SiteLocale));
  };

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        aria-label={label}
        className={hero ? "h-14 w-full max-w-xl cursor-pointer justify-start gap-3 rounded-2xl border-[#92b5a5] bg-white px-5 text-base text-[#405f51] shadow-sm hover:bg-white hover:border-[#216447]" : "h-11 w-11 cursor-pointer justify-center gap-2 rounded-xl border-border bg-background px-0 text-sm text-muted-foreground shadow-none sm:h-10 sm:w-72 sm:justify-start sm:px-3 lg:w-80"}
        onClick={() => setOpen(true)}
      >
        <Search className={hero ? "size-5" : "size-4"} />
        <span className={hero ? "text-left" : "hidden flex-1 text-left sm:inline"}>{label}</span>
      </Button>

      <CommandDialog
        className="sx-brand top-[14svh] rounded-2xl! sm:max-w-xl"
        open={open}
        onOpenChange={setOpen}
        title={label}
        description={ro ? "Caută după titlu sau subiect." : "Search by title or topic."}
      >
        <Command filter={rankGuide} className="p-2 **:data-[slot=input-group]:h-12! **:data-[slot=input-group]:bg-[var(--paper)] **:data-[slot=input-group]:focus-within:border-ring **:data-[slot=input-group]:focus-within:ring-2 **:data-[slot=input-group]:focus-within:ring-ring/20">
          <CommandInput
            className="min-w-0 pr-2 text-base focus-visible:outline-none!"
            placeholder={ro ? "Ce cauți?" : "What are you looking for?"}
          />
          <CommandList className="mt-1 max-h-[min(26rem,55svh)]">
            <CommandEmpty>{ro ? "Niciun rezultat. Încearcă alt cuvânt." : "No results. Try another word."}</CommandEmpty>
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
                        value={article.href}
                        keywords={[article.title, section.title, article.description, ...article.headings.map(h => h.title)]}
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
