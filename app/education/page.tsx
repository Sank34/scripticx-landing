import { getLocale } from "next-intl/server";
import Footer from "@/components/Footer";
import { createDivisionPageMetadata } from "@/components/marketing/DivisionPage";
import { EducationDetails } from "@/components/marketing/EducationDetails";
import { StudioHero, workshopPath } from "@/components/marketing/Studio";
import StudioAlbum from "@/components/marketing/StudioAlbum";
import { getSiteLocale } from "@/config/languages";

export const generateMetadata = () => createDivisionPageMetadata("education");

export default async function EducationPage() {
  const locale = getSiteLocale(await getLocale());
  const ro = locale === "ro";
  const frames = [1094, 1128, 1119, 1180].map(number => ({
    src: workshopPath + "/IMG_" + number + ".jpg",
    caption: ro ? "Atelier MiniScript+, Brăila" : "MiniScript+ workshop, Brăila",
    href: "/events",
  }));

  return (
    <>
      <main className="sx-brand pt-16">
        <StudioHero
          title={ro ? "Cursuri de programare pentru elevi" : "Coding classes for students"}
          intro={ro
            ? "Lucrăm în grupe mici, de la primele linii de cod până la pregătirea pentru BAC, algoritmi și machine learning. La ateliere, uneori trebuie să alergăm după robot."
            : "Small groups, from your first lines of code to exam prep, algorithms and machine learning. At workshops we occasionally have to chase down a robot."}
          primary={{ label: ro ? "Grupe și tarife" : "Groups and fees", href: "#learning-roadmap" }}
          secondary={{ label: ro ? "Ateliere gratuite" : "Free workshops", href: "/events" }}
        >
          <StudioAlbum frames={frames} romanian={ro} />
        </StudioHero>
        <EducationDetails locale={locale} />
      </main>
      <Footer />
    </>
  );
}
