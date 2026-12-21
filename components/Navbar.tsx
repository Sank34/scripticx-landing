"use client";
import { links } from "@/config/links";

import Link from "@/components/LocalizedLink";
import { usePathname } from "next/navigation";
import { stripLocale } from "@/lib/locale-path";
import { ArrowUpRight, Menu } from "lucide-react";
import { useTranslations } from "next-intl";

import { SearchTrigger } from "@/components/CommandPalette";
import { BrandMark } from "@/components/BrandMark";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

import { navigationItems } from "@/config/navigation";

export default function Navbar() {
  const translate = useTranslations("MarketingNav");
  const pathname = stripLocale(usePathname() ?? "/");

  return (
    <header className="sx-brand fixed inset-x-0 top-0 z-50 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-[var(--sx-max-content)] items-center gap-5 px-4 sm:px-6 lg:gap-2 xl:gap-5 xl:px-8">
        <BrandMark className="studio-wordmark min-h-11 shrink-0 text-xl font-bold sm:text-2xl" />

        <nav className="ml-auto hidden items-center min-[73rem]:flex xl:gap-1" aria-label={translate("ariaLabel")}>
          {navigationItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-1.5 py-3 text-sm font-medium whitespace-nowrap transition-colors hover:bg-muted xl:px-3",
                  active && "bg-muted text-foreground",
                )}
              >
                {translate(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto hidden items-center gap-1 min-[73rem]:flex xl:gap-3">
          <SearchTrigger />
          <LanguageSwitcher />
          <Button variant="ghost" className="min-h-11" asChild>
            <Link href={links.platform}>
              {translate("openPlatform")}
              <ArrowUpRight />
            </Link>
          </Button>
          <Button asChild className="min-h-11 rounded-xl px-5">
            <Link href={links.contact}>{translate("contact")}</Link>
          </Button>
        </div>

        <div className="ml-auto flex items-center gap-2 min-[73rem]:hidden">
          <SearchTrigger />
          <div className="hidden min-[380px]:block"><LanguageSwitcher /></div>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="size-11" aria-label={translate("openMenu")}>
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent className="sx-brand w-[min(88vw,360px)] overflow-y-auto p-0">
              <SheetHeader className="border-b p-5 text-left">
                <SheetTitle>
                  <BrandMark className="text-lg" />
                </SheetTitle>
                <SheetDescription>{translate("menuDescription")}</SheetDescription>
              </SheetHeader>
              <div className="px-5 min-[380px]:hidden"><LanguageSwitcher /></div>
              <nav className="grid gap-1 p-4" aria-label={translate("ariaLabel")}>
                {navigationItems.map((item) => (
                  <SheetClose asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="rounded-lg px-3 py-3 text-base font-medium transition-colors hover:bg-muted"
                    >
                      {translate(item.key)}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto grid gap-2 border-t p-4">
                <Button variant="outline" className="min-h-11" asChild>
                  <Link href={links.platform}>{translate("openPlatform")}</Link>
                </Button>
                <SheetClose asChild>
                  <Button asChild className="min-h-11 rounded-full">
                    <Link href={links.contact}>{translate("contact")}</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
