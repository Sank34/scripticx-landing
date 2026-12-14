import Image from "next/image";
import Link from "@/components/LocalizedLink";
import { container, heading, textLink, workshopPath } from "./Studio";

export function MadeInBraila({ romanian }: { romanian: boolean }) {
  return (
    <section id="braila" className="overflow-hidden bg-[#e6f8ef] pt-16 sm:pt-24">
      <div className={container + " relative grid items-center gap-12 md:grid-cols-[1fr_.85fr] lg:gap-24"}>
        <div>
          <h2 className={heading}>Made in Brăila</h2>
          <p className="mt-5 max-w-xl text-pretty leading-7 text-muted-foreground sm:text-lg">
            {romanian
              ? "La Biblioteca Județeană „Panait Istrati” am făcut loc printre cărți pentru un robot LEGO. Timp de trei zile, elevii au scris cod, iar robotul le-a urmat instrucțiunile. Uneori chiar prea literal."
              : "At the Panait Istrati County Library, we made room for a LEGO robot among the books. For three days, students wrote code and the robot followed their instructions. Sometimes a little too literally."}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-7">
            <Link href="/partners" className={textLink}>{romanian ? "Partenerii noștri" : "Our partners"}</Link>
            <Link href="/events" className={textLink}>{romanian ? "Evenimente în Brăila" : "Events in Brăila"}</Link>
          </div>
        </div>
        <div className="relative mx-auto aspect-[1.92] w-[92%] max-w-lg">
          <Image src={workshopPath + "/IMG_1128.jpg"} width={720} height={480}
            alt={romanian ? "Elevi care testează robotul" : "Students testing the robot"}
            className="absolute top-0 left-0 w-[63%] -rotate-8 border-[.55rem] border-white shadow-lg" sizes="(max-width: 640px) 57vw, 340px" />
          <Image src={workshopPath + "/IMG_1180.jpg"} width={720} height={480}
            alt={romanian ? "Echipa atelierului de programare din Brăila" : "The Brăila programming workshop group"}
            className="absolute right-0 bottom-0 w-[61%] rotate-6 border-[.55rem] border-white shadow-lg" sizes="(max-width: 640px) 57vw, 340px" />
          <span aria-hidden className="absolute top-[17%] right-[14%] h-[12%] w-[22%] -rotate-6 bg-[#6ee7b7e6]" />
        </div>
      </div>
      <Image unoptimized src="/brand/braila.svg" alt="" width={1440} height={310}
        className="relative left-1/2 mt-7 w-[135%] max-w-none -translate-x-1/2 sm:w-[120%] lg:w-full" />
    </section>
  );
}
