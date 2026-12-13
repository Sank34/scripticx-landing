import { getLocale } from "next-intl/server";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { createDivisionPageMetadata } from "@/components/marketing/DivisionPage";
import MiniScriptDemo from "@/components/marketing/MiniScriptDemo";
import PlatformShowcase from "@/components/marketing/PlatformShowcase";
import { PlatformStorySections } from "@/components/marketing/PlatformStorySections";
import { action, container, heading, StudioHero, textLink } from "@/components/marketing/Studio";
import { Button } from "@/components/ui/button";
import { getSiteLocale } from "@/config/languages";
import { links } from "@/config/links";

export const generateMetadata = () => createDivisionPageMetadata("platform");

export default async function PlatformPage() {
  const locale = getSiteLocale(await getLocale());
  const ro = locale === "ro";
  return (
    <>
      <main className="sx-brand pt-16">
        <StudioHero
          title={ro ? "Platforma ScripticX" : "ScripticX Platform"}
          intro={ro
            ? "Înveți programare direct în browser, cu lecții, probleme și proiecte. Încearcă aici o buclă în MiniScript+. Schimbă numărul și apasă „Rulează” ca să ajungi la șoricel."
            : "Learn to code in your browser with lessons, problems and projects. Try a MiniScript+ loop here. Change the number and hit Run to reach the mouse."}
          primary={{ href: links.platform, label: ro ? "Deschide platforma" : "Open platform" }}
          secondary={{ href: "#platform-showcase", label: ro ? "Cum funcționează" : "How it works" }}
        >
          <div className="rounded-2xl shadow-[7px_8px_0_var(--marker)]"><MiniScriptDemo romanian={ro} /></div>
        </StudioHero>
        <div id="platform-showcase"><PlatformShowcase /></div>
        <PlatformStorySections locale={locale} />
        <section className={container + " flex flex-wrap items-center justify-between gap-6 py-16 sm:py-24"}>
          <h2 className={heading}>{ro ? "Scrie primul program" : "Write your first program"}</h2>
          <div className="flex flex-wrap items-center gap-6">
            <Button asChild size="lg" className={action}><Link href={links.editor}>{ro ? "Deschide editorul" : "Open editor"}</Link></Button>
            <Link href={links.login} className={textLink}>{ro ? "Autentifică-te" : "Sign in"}</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
