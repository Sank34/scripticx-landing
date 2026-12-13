"use client";

import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";
import { languageSettings, type SiteLocale } from "@/config/languages";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function persistLocale(locale: SiteLocale) {
  document.cookie = `${languageSettings.cookieName}=${locale}; path=/; max-age=${languageSettings.cookieMaxAgeSeconds}; samesite=lax`;
}

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname() || "/";

  const setLocale = (locale: SiteLocale) => {
    persistLocale(locale);
    const segments = pathname.split("/").filter(Boolean);
    const hasLocalePrefix = languageSettings.supportedLocales.includes(segments[0] as SiteLocale);
    const pathWithoutLocale = hasLocalePrefix
      ? `/${segments.slice(1).join("/")}`
      : pathname;
    const normalizedPath = pathWithoutLocale === "/" ? "" : pathWithoutLocale;
    window.location.assign(`/${locale}${normalizedPath}${window.location.search}${window.location.hash}`);
  };

  return (
    <div
      className="inline-flex items-center bg-background text-xs"
      aria-label="Language"
    >
      {languageSettings.supportedLocales.map((option) => (
        <Button
          variant="ghost"
          size="icon"
          key={option}
          type="button"
          onClick={() => setLocale(option)}
          aria-pressed={locale === option}
          className={cn(
            "size-11 cursor-pointer rounded-full text-xs uppercase text-muted-foreground",
            locale === option && "bg-muted font-bold text-foreground",
          )}
        >
          {option}
        </Button>
      ))}
    </div>
  );
}
