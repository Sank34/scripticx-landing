import Image from "next/image";
import { getLocale } from "next-intl/server";
import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { PencilMark } from "@/components/marketing/PencilMark";
import { StarField } from "@/components/marketing/StarField";
import { action, container, heading, StudioNight, workshopPath } from "@/components/marketing/Studio";
import { Button } from "@/components/ui/button";
import { careerRoles, sampleRoles, showSampleRoles } from "@/config/careers";
import { careersEmail } from "@/config/contact";
import { getSiteLocale } from "@/config/languages";
import { teamMembers } from "@/config/team";
import { createPageMetadata } from "@/lib/metadata";
import { RoleCard } from "./RoleCard";

const photos = [
  { file: 1126, style: "hidden aspect-[4/5] rotate-3 lg:block" },
  { file: 1119, style: "aspect-[3/5] -rotate-3 sm:aspect-square" },
  { file: 1178, style: "aspect-[3/2] rotate-1" },
  { file: 1153, style: "aspect-[3/5] rotate-3 sm:aspect-square" },
  { file: 1137, style: "hidden aspect-[4/5] -rotate-3 lg:block" },
];

const description = {
  en: "Meet the team behind ScripticX and find out about upcoming roles in Brăila.",
  ro: "Cunoaște echipa ScripticX și află ce roluri pregătim în Brăila.",
};

export async function generateMetadata() {
  return createPageMetadata({
    locale: await getLocale(),
    path: "/careers",
    title: { en: "Careers", ro: "Cariere" },
    description,
  });
}

export default async function CareersPage() {
  const locale = getSiteLocale(await getLocale());
  const ro = locale === "ro";
  const preview = showSampleRoles && !careerRoles.length;
  const roles = preview ? sampleRoles : careerRoles;
  const groups = [
    { id: "roles", title: ro ? "Joburi" : "Jobs", roles: roles.filter(role => role.category === "job") },
    { id: "volunteers", title: ro ? "Voluntariat" : "Volunteers", roles: roles.filter(role => role.category === "volunteer") },
  ].filter(group => group.roles.length);
  const comingSoon = ro ? "În curând publicăm primele posturi" : "Roles coming soon";

  return (
    <>
      <main className="sx-brand pt-16">
        <section className="sx-brand-inverse relative overflow-clip bg-background text-foreground">
          <StarField compact />
          <div className={container + " relative pt-16 pb-14 text-center sm:pt-24 sm:pb-20"}>
            <h1 className="text-[clamp(2.75rem,6.6vw,6.5rem)] leading-[1.05] font-bold tracking-[-0.06em] text-balance">
              {ro ? "Cariere la " : "Careers at "}<PencilMark>ScripticX</PencilMark>
            </h1>
            <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-balance text-muted-foreground sm:text-xl">
              {ro ? "Fie că îți place să scrii cod, să proiectezi sisteme performante sau să-ți exprimi creativitatea prin graphic design, îți poți găsi locul în echipa ScripticX."
                : "Whether you love writing code, designing high-performance systems or bringing ideas to life through graphic design, there’s a place for you on the ScripticX team."}
            </p>
            {groups.length ? (
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                {groups.map(group => (
                  <Button key={group.id} asChild className={action}>
                    <a href={`#${group.id}`}>{group.title} ({group.roles.length})</a>
                  </Button>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-lg font-semibold text-primary">{comingSoon}</p>
            )}
          </div>
          <div className="relative before:absolute before:inset-x-0 before:bottom-0 before:h-1/2 before:bg-white">
            <div className="relative mx-auto grid max-w-[108rem] grid-cols-[1fr_2.3fr_1fr] items-center gap-2 px-3 py-4 sm:grid-cols-[1fr_1.5fr_1fr] sm:gap-4 sm:px-6 lg:grid-cols-[.8fr_1fr_1.55fr_1fr_.8fr] lg:gap-5">
              {photos.map(({ file, style }) => (
                <div key={file} className={`relative overflow-hidden rounded-lg border-[3px] border-white bg-white shadow-md sm:rounded-xl sm:border-[5px] ${style}`}>
                  <Image src={workshopPath + "/IMG_" + file + ".jpg"} fill priority={file === 1178}
                    alt={file === 1178 ? (ro ? "Echipa și elevii la atelierul din Brăila" : "Our team and students at the Brăila workshop") : ""}
                    sizes={file === 1178 ? "(min-width:1024px) 30vw, 55vw" : "(min-width:1024px) 19vw, 26vw"}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:hover:scale-105" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={container + " py-12 text-center sm:py-20"}>
          <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
            {ro ? "Echipa ScripticX" : "Our team"}
          </h2>
          <ul className="mx-auto mt-8 grid max-w-5xl grid-cols-3 gap-x-2 gap-y-7 sm:grid-cols-6 sm:gap-4">
            {teamMembers.map(member => (
              <li key={member.slug}>
                <Link href={"/members/" + member.slug} className="group flex flex-col items-center gap-3 text-sm font-medium underline-offset-4 hover:underline sm:text-base">
                  <Image src={member.image} width={176} height={176} alt=""
                    className="size-20 rounded-full bg-muted object-cover object-top motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 lg:size-24" />
                  {member.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {groups.length > 0 && (
          <StudioNight>
            {groups.map(group => (
              <section key={group.id} id={group.id} className="scroll-mt-24 not-first:mt-16">
                <h2 className={heading}>{group.title}</h2>
                {group.id === "volunteers" && (
                  <p className="mt-4 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
                    {ro ? "Nu ai nevoie de experiență. Înveți lucruri noi alături de echipa noastră, lucrând la proiecte și ateliere."
                      : "No experience needed. You’ll learn new skills as you work alongside our team on projects and workshops."}
                  </p>
                )}
                <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">
                  {group.id === "volunteers"
                    ? (ro ? "Pentru voluntariat, scrie-ne la " : "To volunteer, email ")
                    : (ro ? "Ca să aplici, scrie-ne la " : "To apply, email ")}
                  <a href={`mailto:${careersEmail}`} className="font-semibold text-primary underline underline-offset-4 hover:text-foreground">{careersEmail}</a>
                  {ro ? " și spune-ne ce rol te interesează." : " and tell us which role interests you."}
                </p>
                <ul data-nosnippet={preview || undefined} className="mt-8 grid gap-4 md:grid-cols-2 md:[&>li:last-child:nth-child(odd)]:col-span-2">
                  {group.roles.map(role => (
                    <RoleCard key={role.id} role={role} locale={locale} preview={preview} />
                  ))}
                </ul>
              </section>
            ))}
          </StudioNight>
        )}
      </main>
      <Footer />
    </>
  );
}
