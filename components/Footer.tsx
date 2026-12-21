import Image from "next/image";
import { links } from "@/config/links";
import Link from "@/components/LocalizedLink";
import { ArrowRight, ArrowUp, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import {
  siBuymeacoffee,
  siGithub,
  siInstagram,
  siYoutube,
} from "simple-icons";

import { SearchTrigger } from "@/components/CommandPalette";
import { PencilMark } from "@/components/marketing/PencilMark";
import styles from "./Footer.module.css";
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
    <footer className="sx-brand">
      <div className={styles.search}>
        <h2 className="text-4xl font-bold tracking-[-0.055em] sm:text-5xl">
          <PencilMark>{translate("next")}</PencilMark>
        </h2>
        <SearchTrigger className="group mt-8 h-14 w-full max-w-[25rem] rounded-full border-transparent bg-muted/70 pr-1.5 pl-5 text-base font-normal text-muted-foreground hover:bg-muted">
          {translate("search")}
          <span aria-hidden className="ml-auto grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
            <ArrowRight className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5" />
          </span>
        </SearchTrigger>
      </div>

      <div className={`sx-brand-inverse ${styles.grid}`}>
        <div className={styles.inner}>
          <div className={styles.desk}>
            <Image unoptimized src="/brand/mascots/footer.svg" width={600} height={600} alt="" />
            <a href="#top" className={styles.key} aria-label={translate("backToTop")} title={translate("backToTop")}>
              <ArrowUp aria-hidden strokeWidth={2.5} />
            </a>
          </div>

          <div className={styles.directory}>
            <div className={styles.intro}>
              <Link href="/" className="inline-flex min-h-11 items-center">
                <Image unoptimized src="/logo-text.svg" width={203} height={41} alt="ScripticX" className="w-48 invert sm:w-56" />
              </Link>
              <p className="mt-4 max-w-[18rem] text-pretty leading-7 text-muted-foreground">
                {translate("description")}
              </p>
              <Link href={links.contact} className="mt-1 inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline">
                {translate("contact")} <ArrowUpRight aria-hidden className="size-4" />
              </Link>
              <div role="group" aria-label={translate("socials")} className="mt-4 flex flex-wrap max-sm:justify-center sm:-ml-2.5">
                {socials.map(({ href, icon, label }) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer"
                    aria-label={label} title={label}
                    className="grid size-11 place-items-center rounded-md transition-colors hover:text-primary">
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="size-[22px] fill-current">
                      <path d={icon.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {footerGroups.map(group => (
              <div key={group.key} className={group.key === "legal" ? styles.legal : undefined}>
                <h2 className={group.key === "legal" ? "sr-only" : "mb-3 text-lg font-bold tracking-tight"}>
                  {translate(`groups.${group.key}`)}
                </h2>
                <ul>
                  {group.links.map(({ key, href }) => (
                    <li key={key}>
                      <Link href={href} className="inline-flex min-h-11 min-w-11 items-center py-1 text-sm text-balance text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:text-primary lg:pointer-fine:min-h-9">
                        {translate(`links.${key}`)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className={styles.credit}>
              © {new Date().getFullYear()} ScripticX SRL <span aria-hidden>·</span> {translate("registered")}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
