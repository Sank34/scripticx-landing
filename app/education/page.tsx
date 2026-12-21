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
          mark="wave"
          title={ro ? "Cursuri de programare pentru elevi" : "Coding classes for students"}
          intro={ro
            ? "Abia începi sau te pregătești pentru BAC? Lucrăm în grupe mici. Dacă ai deja bazele, poți aprofunda algoritmii sau încerca machine learning."
            : "Just starting out or getting ready for the BAC? We work in small groups. If you already know the basics, you can dive deeper into algorithms or try machine learning."}
          primary={{ label: ro ? "Grupe și tarife" : "Groups and fees", href: "#learning-roadmap" }}
          secondary={{ label: "Playground", href: "#playground" }}
        >
          <StudioAlbum frames={frames} romanian={ro} />
        </StudioHero>
        <EducationDetails locale={locale} />
      </main>
      <Footer />
    </>
  );
}
