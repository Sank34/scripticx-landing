import { links } from "@/config/links";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/LocalizedLink";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";

import Footer from "@/components/Footer";
import { LinkedInIcon } from "@/components/icons/LinkedInIcon";
import { Reveal } from "@/components/marketing/Reveal";
import { MarkedTitle } from "@/components/marketing/PencilMark";
import { Button } from "@/components/ui/button";
import { absoluteUrl, createPageMetadata, localizedPath, siteConfig } from "@/lib/metadata";
import { getPersonId, getTeamMember } from "@/lib/team-data";
import { teamMembers } from "@/config/team";

type MemberPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return teamMembers.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: MemberPageProps): Promise<Metadata> {
  const { slug } = await params;
  const member = getTeamMember(slug);

  if (!member) {
    return {};
  }

  const locale = await getLocale();
  const translate = await getTranslations("Team");
  const roles = member.roles.map((role) => translate(`roles.${role}`));
  const title = `${member.name} · ${roles.slice(0, 2).join(", ")}`;
  const description = translate("profile.metaDescription", {
    name: member.name,
    roles: roles.join(", "),
    bio: translate(`members.${member.slug}.bio`),
  });

  return createPageMetadata({
    locale,
    path: `/members/${member.slug}`,
    title: {
      en: title,
      ro: title,
    },
    description: {
      en: description,
      ro: description,
    },
  });
}

export default async function MemberPage({ params }: MemberPageProps) {
  const { slug } = await params;
  const member = getTeamMember(slug);

  if (!member) {
    notFound();
  }

  const locale = (await getLocale()) === "ro" ? "ro" : "en";
  const translate = await getTranslations("Team");
  const otherMembers = teamMembers.filter((candidate) => candidate.slug !== member.slug);
  const emailHref = member.email
    ? `mailto:${member.email}`
    : `${links.contact}?member=${member.slug}`;

  const profileUrl = absoluteUrl(localizedPath(`/members/${member.slug}`, locale));
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": profileUrl,
    url: profileUrl,
    name: member.name,
    inLanguage: locale,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    mainEntity: {
      "@type": "Person",
      "@id": getPersonId(member.slug),
      name: member.name,
      url: profileUrl,
      image: absoluteUrl(member.image),
      jobTitle: member.roles.map((role) => translate(`roles.${role}`)).join(", "),
      description: translate(`members.${member.slug}.bio`),
      worksFor: { "@id": `${siteConfig.url}/#organization` },
      ...(member.linkedin && { sameAs: [member.linkedin] }),
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <main className="sx-brand pt-16">
        <section className="studio-intro border-b">
          <div className="mx-auto max-w-6xl px-5 pt-5 pb-12 sm:px-8 sm:pt-8 lg:pb-20">
            <Link href="/about#team" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:underline">
              <ArrowLeft className="size-4" aria-hidden />
              {translate("profile.back")}
            </Link>
            <div className="mt-7 grid items-center gap-10 md:grid-cols-[.8fr_1.2fr] md:gap-14 lg:gap-24">
              <Reveal className="relative mx-auto w-[65%] max-w-64 md:w-[90%] md:max-w-sm">
                <div className="absolute inset-0 rotate-[5deg] rounded-lg bg-(--leaf)" aria-hidden />
                <div className="relative aspect-square -rotate-2 overflow-hidden rounded-lg border-[7px] border-white bg-muted shadow-lg sm:border-[10px]">
                  <Image src={member.image} alt={member.name} fill priority
                    sizes="(min-width: 1024px) 384px, (min-width: 768px) 34vw, 256px"
                    className="object-cover object-top" />
                </div>
                <svg aria-hidden className="absolute -top-[8%] -right-[12%] w-[19%] text-[#137355]" viewBox="0 0 70 70" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="4">
                  <path d="M9 29Q15 11 14 5M24 37Q39 18 51 14M34 52L63 47" />
                </svg>
              </Reveal>
              <Reveal delay={0.06} className="min-w-0 text-center md:text-left">
                <h1 className="text-[clamp(2.5rem,5.4vw,4.75rem)] leading-[1.05] font-extrabold tracking-[-.065em] text-balance">
                  <MarkedTitle text={member.name} />
                </h1>
                <p className="mt-6 text-base leading-6 font-semibold text-[#12664b] sm:text-lg">
                  {member.roles.map(role => translate(`roles.${role}`)).join(" · ")}
                </p>
                <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-pretty text-muted-foreground md:mx-0 lg:text-lg lg:leading-8">
                  {translate(`members.${member.slug}.bio`)}
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
                  <Button asChild size="lg" className="min-h-12 rounded-xl">
                    <Link href={emailHref}>
                      <Mail aria-hidden />
                      {member.email ? translate("email") : translate("contactMember")}
                    </Link>
                  </Button>
                  {member.linkedin && (
                    <Button variant="outline" asChild size="lg" className="min-h-12 rounded-xl border-input bg-transparent hover:bg-secondary hover:text-foreground">
                      <a href={member.linkedin} target="_blank" rel="noreferrer">
                        <LinkedInIcon className="size-4" />
                        {translate("linkedin")}
                      </a>
                    </Button>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section aria-labelledby="team-heading" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
          <h2 id="team-heading" className="text-3xl font-bold tracking-[-.05em] sm:text-4xl">
            {translate("profile.teamTitle")}
          </h2>
          <ul className="mt-6 grid gap-x-5 gap-y-1 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {otherMembers.map(candidate => (
              <li key={candidate.slug} className="border-b lg:border-0">
                <Link
                  href={`/members/${candidate.slug}`}
                  className="group flex h-full items-center gap-4 rounded-lg py-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring lg:block"
                >
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted lg:aspect-[5/4] lg:size-auto">
                    <Image src={candidate.image} alt="" fill sizes="(min-width: 1024px) 200px, 64px"
                      className="object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
                  </div>
                  <div className="min-w-0 flex-1 lg:mt-4">
                    <p className="flex items-center justify-between gap-1 font-semibold tracking-tight group-hover:text-[#12664b]">
                      {candidate.name}
                      <ArrowUpRight className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" aria-hidden />
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground">{translate(`roles.${candidate.roles[0]}`)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
