import { getTranslations } from "next-intl/server";
import { navigationItems } from "@/config/navigation";
import { developmentClientProjects } from "@/config/development-projects";
import { researchProjects } from "@/config/labs";
import { teamMembers } from "@/config/team";
import type { SiteLocale } from "@/config/languages";
import { getBlogPosts } from "./blog";
import { getKnowledgeArticles } from "./knowledge-data";

export type CommandEntry = { title: string; href: string; keywords?: string };
export type CommandSection = { title: string; entries: CommandEntry[] };

export async function getSiteCommands(locale: SiteLocale): Promise<CommandSection[]> {
  const ro = locale === "ro";
  const nav = await getTranslations("MarketingNav");
  const footer = await getTranslations("MarketingFooter.links");
  const posts = await getBlogPosts(locale);
  return [
    {
      title: ro ? "Pagini" : "Pages",
      entries: [
        { title: ro ? "Acasă" : "Home", href: "/" },
        ...navigationItems.map(({ key, href }) => ({ title: nav(key), href, keywords: key })),
        { title: footer("brandKit"), href: "/brand-kit", keywords: "logo svg png colors culori mascote" },
        { title: footer("mascots"), href: "/mascots", keywords: "mascot universe mascote wallpapers fundaluri astronaut" },
        { title: ro ? "Stickere ScripticX" : "ScripticX stickers", href: "/brand-kit#stickers", keywords: "mousey robotrix png svg zip" },
        { title: footer("blog"), href: "/blog" },
        { title: "ScripticX Playground", href: "/education#playground", keywords: "experimente experiments BFS k-NN robot sortare" },
        { title: ro ? "Cum am construit editorul foto" : "Behind the build", href: "/development#behind-the-build", keywords: "uprintpro" },
        { title: footer("knowledge"), href: "/knowledge" },
        { title: footer("partners"), href: "/partners" },
        { title: footer("careers"), href: "/careers", keywords: "jobs careers roles hiring cariere angajări posturi roluri" },
        { title: footer("verify"), href: "/verify" },
        { title: nav("contact"), href: "/contact" },
      ],
    },
    {
      title: ro ? "Pe pagina principală" : "On the homepage",
      entries: [
        { title: "Made in Brăila", href: "/#braila", keywords: "Dunăre Danube ferry boat vapor pod" },
        { title: ro ? "Găsește șoricelul" : "Find the mouse", href: "/#demo", keywords: "mouse joc game" },
        { title: ro ? "Caută roboțelul" : "Find the robot", href: "/#workshops", keywords: "robot atelier LEGO" },
        { title: footer("team"), href: "/#team" },
        { title: ro ? "Ce mai facem la ScripticX" : "What’s happening at ScripticX", href: "/#updates", keywords: "updates noutăți" },
        { title: ro ? "Sponsori" : "Sponsors", href: "/#sponsors" },
      ],
    },
    {
      title: ro ? "Proiecte" : "Projects",
      entries: [
        ...developmentClientProjects[locale].map(project => ({
          title: project.name, href: "/development#project-" + project.key, keywords: project.domain,
        })),
        ...researchProjects.map(project => ({
          title: typeof project.title === "string" ? project.title : project.title[locale],
          href: "/labs#" + project.id,
        })),
      ],
    },
    {
      title: "Knowledge Center",
      entries: getKnowledgeArticles(locale).map(article => ({
        title: article.title, href: article.href,
        keywords: [article.description, ...article.headings.map(h => h.title)].join(" "),
      })),
    },
    {
      title: "Blog",
      entries: posts.map(post => ({
        title: post.title, href: "/blog/" + post.slug, keywords: post.tags.join(" "),
      })),
    },
    {
      title: footer("team"),
      entries: teamMembers.map(member => ({ title: member.name, href: "/members/" + member.slug })),
    },
  ].filter(section => section.entries.length);
}
