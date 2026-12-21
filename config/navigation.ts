import { links } from "./links";

export const navigationItems = [
  { href: "/education", key: "education" },
  { href: "/development", key: "development" },
  { href: "/platform", key: "platform" },
  { href: "/labs", key: "labs" },
  { href: "/events", key: "events" },
  { href: "/about", key: "about" },
] as const;

export const footerGroups = [
  {
    key: "company",
    links: [
      { key: "about", href: "/about" },
      { key: "education", href: "/education" },
      { key: "events", href: "/events" },
      { key: "development", href: "/development" },
      { key: "platform", href: "/platform" },
      { key: "brandKit", href: "/brand-kit" },
      { key: "mascots", href: "/mascots" },
      { key: "team", href: "/#team" },
      { key: "careers", href: "/careers" },
      { key: "partners", href: "/partners" },
    ],
  },
  {
    key: "resources",
    links: [
      { key: "labs", href: "/labs" },
      { key: "playground", href: "/education#playground" },
      { key: "knowledge", href: "/knowledge" },
      { key: "login", href: links.login },
      { key: "blog", href: "/blog" },
      { key: "docs", href: "/docs" },
      { key: "trust", href: "/trust" },
      { key: "status", href: links.status },
      { key: "verify", href: "/verify" },
    ],
  },
  {
    key: "legal",
    links: [
      { key: "privacy", href: "/legal/privacy" },
      { key: "terms", href: "/legal/terms" },
      { key: "cookies", href: "/legal/cookies" },
      { key: "acceptableUse", href: "/legal/acceptable-use" },
    ],
  },
] as const;
