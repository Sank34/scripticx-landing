"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { CornerDownLeft, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut,
} from "@/components/ui/command";
import { getSiteLocale } from "@/config/languages";
import type { CommandSection } from "@/lib/site-commands";
import { localizeHref } from "@/lib/locale-path";
import { cn } from "@/lib/utils";

const openEvent = "scripticx:search";

export function SearchTrigger({ children, className }: { children?: ReactNode; className?: string }) {
  const label = useLocale() === "ro" ? "Caută în ScripticX" : "Search ScripticX";
  return (
    <Button
      variant={children ? "outline" : "ghost"}
      aria-label={label} aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k"
      title={label + " (⌘ K / Ctrl K)"}
      className={cn(children ? "h-12 cursor-pointer rounded-xl border-input px-5 font-semibold" : "size-11 cursor-pointer rounded-xl", className)}
      onClick={() => window.dispatchEvent(new Event(openEvent))}
    >
      <Search aria-hidden className="size-[18px]" />{children}
    </Button>
  );
}

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

export function CommandPalette({ sections }: { sections: CommandSection[] }) {
  const locale = getSiteLocale(useLocale());
  const ro = locale === "ro";
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const title = ro ? "Caută în ScripticX" : "Search ScripticX";

  useEffect(() => {
    const show = () => setOpen(true);
    function shortcut(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey ||
        event.key.toLowerCase() !== "k" || event.defaultPrevented || event.isComposing) return;
      if (!open && document.querySelector('[role="dialog"][data-state="open"]')) return;
      event.preventDefault();
      if (!event.repeat) setOpen(!open);
    }
    window.addEventListener("keydown", shortcut);
    window.addEventListener(openEvent, show);
    return () => {
      window.removeEventListener("keydown", shortcut);
      window.removeEventListener(openEvent, show);
    };
  }, [open]);

  function select(href: string) {
    setOpen(false);
    const target = localizeHref(href, locale);
    const [path, anchor] = target.split("#");
    if (path === location.pathname && anchor) {
      window.history.pushState(null, "", target);
      document.getElementById(anchor)?.scrollIntoView();
    } else {
      router.push(target);
    }
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen} title={title}
      description={ro ? "Caută pagini, proiecte și articole." : "Search pages, projects and articles."}
      className="sx-brand top-[6dvh] rounded-2xl! sm:top-[14dvh] sm:max-w-xl">
      <Command loop label={title} filter={(value, search, keywords) => {
        const query = normalize(search.trim());
        const [name, terms = ""] = keywords ?? [];
        const text = normalize(name ?? value);
        if (text.startsWith(query)) return 1;
        if (text.includes(query)) return 0.8;
        const full = normalize([name, terms, value].join(" "));
        return query.split(/\s+/).every(word => full.includes(word)) ? 0.5 : 0;
      }} className="p-2 **:data-[slot=input-group]:h-12! **:data-[slot=input-group]:bg-[var(--paper)]">
        <div className="grid grid-cols-[1fr_auto] items-center gap-1">
          <CommandInput className="min-w-0 text-base focus-visible:outline-none!" placeholder={title + "…"} />
          <Button aria-label={ro ? "Închide" : "Close"} size="icon" variant="ghost" className="size-11 cursor-pointer" onClick={() => setOpen(false)}>
            <X />
          </Button>
        </div>
        <CommandList className="mt-2 max-h-[min(26rem,55dvh)]">
          <CommandEmpty>{ro ? "Niciun rezultat. Încearcă alt cuvânt." : "No results. Try another word."}</CommandEmpty>
          {sections.map(section => (
            <CommandGroup key={section.title} heading={section.title}>
              {section.entries.map(item => (
                <CommandItem key={item.href} value={item.href} keywords={[item.title, item.keywords ?? ""]}
                  onSelect={() => select(item.href)}
                  className="min-h-11 cursor-pointer px-3 font-medium data-selected:bg-[#def6ea]">
                  {item.title}
                  <CommandShortcut><CornerDownLeft className="opacity-0 group-data-selected/command-item:opacity-100" /></CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
        <div className="hidden gap-5 border-t px-3 pt-3 pb-1 text-xs text-muted-foreground sm:flex">
          <span>↑ ↓ &nbsp;{ro ? "Navighează" : "Navigate"}</span>
          <span>↵ &nbsp;{ro ? "Deschide" : "Open"}</span>
          <span>Esc &nbsp;{ro ? "Închide" : "Close"}</span>
        </div>
      </Command>
    </CommandDialog>
  );
}
