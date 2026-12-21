"use client";

import Link from "@/components/LocalizedLink";
import { usePathname } from "next/navigation";
import { stripLocale } from "@/lib/locale-path";
import { LayoutGrid, PanelLeft } from "lucide-react";
import { useLocale } from "next-intl";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { getKnowledgeArticles, getKnowledgeSections } from "@/lib/knowledge-data";
import { cn } from "@/lib/utils";

import { sectionIcons } from "./sectionIcons";

function SidebarContent({ closeOnSelect = false }: { closeOnSelect?: boolean }) {
  const pathname = stripLocale(usePathname() ?? "/");
  const locale = useLocale();
  const articles = getKnowledgeArticles(locale);
  const sections = getKnowledgeSections(locale);

  const overview = (
    <Link
      href="/knowledge"
      aria-current={pathname === "/knowledge" ? "page" : undefined}
      className="flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm font-semibold hover:bg-muted/60 aria-[current=page]:bg-[#cdf4df] aria-[current=page]:text-[#124930]"
    >
      <LayoutGrid className="size-4" />
      {locale === "ro" ? "Toate ghidurile" : "All guides"}
    </Link>
  );

  return (
    <nav aria-label={locale === "ro" ? "Navigare în ghiduri" : "Knowledge Center navigation"} className="space-y-6 p-1">
      {closeOnSelect ? <SheetClose asChild>{overview}</SheetClose> : overview}
      {sections.map((section) => {
        const Icon = sectionIcons[section.id];
        return (
          <div key={section.id}>
            <div className="mb-1.5 flex items-center gap-2.5 px-3 text-sm font-semibold">
              <Icon className="size-4 text-[#216447]" />
              {section.title}
            </div>
            <div className="ml-5 border-l pl-2">
              {articles
                .filter((article) => article.section === section.id)
                .map((article) => {
                  const isActive = pathname === article.href;
                  const link = (
                    <Link
                      href={article.href}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "flex min-h-11 items-center rounded-lg px-3 py-2 text-sm leading-5 transition-colors lg:min-h-9",
                        isActive
                          ? "bg-[#cdf4df] font-semibold text-[#124930]"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                      )}
                    >
                      {article.title}
                    </Link>
                  );

                  return closeOnSelect ? (
                    <SheetClose key={article.href} asChild>
                      {link}
                    </SheetClose>
                  ) : (
                    <div key={article.href}>{link}</div>
                  );
                })}
            </div>
          </div>
        );
      })}
    </nav>
  );
}

export function KnowledgeSidebar() {
  if (stripLocale(usePathname() ?? "/") === "/knowledge") return null;
  return (
    <aside className="sticky top-[7.5rem] hidden h-[calc(100svh-7.5rem)] w-[16rem] shrink-0 self-start border-r lg:block xl:w-[18rem]">
      <div className="h-full px-3 py-5 xl:px-4">
        <ScrollArea className="h-full pr-1">
          <SidebarContent />
        </ScrollArea>
      </div>
    </aside>
  );
}

export function KnowledgeMobileNavigation() {
  const ro = useLocale() === "ro";
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-11 min-w-11 cursor-pointer rounded-xl px-2.5 sm:h-10 lg:hidden"
          aria-label={ro ? "Deschide meniul" : "Open navigation"}
        >
          <PanelLeft className="size-4" />
          <span className="hidden sm:inline">{ro ? "Meniu" : "Browse"}</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="sx-brand w-[min(88vw,330px)] gap-0 p-0">
        <SheetHeader className="border-b">
          <SheetTitle>Knowledge Center</SheetTitle>
          <SheetDescription className="sr-only">
            {ro ? "Ghiduri și politici ScripticX" : "Browse ScripticX guides and policies."}
          </SheetDescription>
        </SheetHeader>
        <ScrollArea className="min-h-0 flex-1 px-3 py-4">
          <SidebarContent closeOnSelect />
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
