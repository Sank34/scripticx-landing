import { links } from "@/config/links";
import Link from "@/components/LocalizedLink";
import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import {
  siBuymeacoffee,
  siGithub,
  siInstagram,
  siYoutube,
} from "simple-icons";

import { BrandMark } from "@/components/BrandMark";

import { footerGroups } from "@/config/navigation";

const socials = [
  {
    label: "GitHub",
    href: links.github,
    icon: siGithub,
  },
  {
    label: "YouTube",
    href: links.youtube,
    icon: siYoutube,
  },
  {
    label: "Instagram",
    href: links.instagram,
    icon: siInstagram,
  },
  {
    label: "LinkedIn",
    href: links.linkedin,
    icon: {
      path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z",
    },
  },
  {
    label: "Buy Me a Coffee",
    href: links.donations,
    icon: siBuymeacoffee,
  },
] as const;

export default async function Footer() {
  const translate = await getTranslations("MarketingFooter");

  return (
    <footer className="sx-brand border-t bg-secondary">
      <div className="mx-auto max-w-[var(--sx-max-content)] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr]">
          <div>
            <BrandMark className="text-xl" />
            <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">
              {translate("description")}
            </p>
            <div className="mt-6">
              <h2 className="text-sm font-medium">{translate("socials")}</h2>
              <div className="mt-3 flex flex-wrap gap-2.5 text-muted-foreground">
                {socials.map(({ href, icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`ScripticX on ${label}`}
                    title={label}
                    className="flex size-11 items-center justify-center rounded-[var(--sx-radius-control)] border bg-background transition-colors hover:border-foreground/20 hover:bg-muted hover:text-foreground"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="size-[17px] fill-current"
                    >
                      <path d={icon.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <Link
              href={links.contact}
              className="mt-6 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium hover:underline"
            >
              {translate("contact")}
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerGroups.map((group) => (
              <div key={group.key}>
                <h2 className="text-sm font-medium">{translate(`groups.${group.key}`)}</h2>
                <ul className="mt-2">
                  {group.links.map(({ key, href }) => (
                    <li key={key}>
                      <Link
                        href={href}
                        className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {translate(`links.${key}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} ScripticX SRL</span>
          <span>{translate("registered")}</span>
        </div>
      </div>
    </footer>
  );
}
