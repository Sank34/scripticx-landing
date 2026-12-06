import Image from "next/image";
import { getLocale } from "next-intl/server";

import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { ContactForm } from "@/components/marketing/ContactForm";
import { contactContent, contactDepartments, type ContactDepartment } from "@/config/contact";
import { getSiteLocale } from "@/config/languages";
import { links } from "@/config/links";
import { teamMembers } from "@/config/team";
import { createPageMetadata } from "@/lib/metadata";

const departments = Object.keys(contactDepartments) as ContactDepartment[];

export async function generateMetadata() {
  return createPageMetadata({
    locale: await getLocale(),
    path: links.contact,
    title: { ro: contactContent.ro.title, en: contactContent.en.title },
    description: { ro: contactContent.ro.description, en: contactContent.en.description },
  });
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ source?: string | string[] }> }) {
  const locale = getSiteLocale(await getLocale());
  const { source } = await searchParams;
  const content = contactContent[locale];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="pt-16">
        <div className="mx-auto max-w-[74rem] px-5 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
          <header className="max-w-xl">
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.05em] sm:text-6xl">{content.title}</h1>
            <p className="mt-4 text-pretty leading-7 text-muted-foreground sm:text-lg">{content.description}</p>
            <Link href="#contact-team" className="mt-2 inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4 lg:hidden">
              {content.team}
            </Link>
          </header>

          <div className="mt-6 grid items-start gap-10 sm:mt-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.9fr)] lg:gap-16">
            <ContactForm locale={locale} quote={source === "development"} />

            <section id="contact-team" aria-labelledby="contact-team-heading" className="min-w-0 scroll-mt-20 lg:pt-3">
              <h2 id="contact-team-heading" className="text-xl font-semibold tracking-tight">{content.team}</h2>
              <ul className="mt-4 divide-y border-y">
                {departments.map((department) => {
                  const person = teamMembers.find(({ slug }) => slug === contactDepartments[department]);
                  if (!person?.email) return null;

                  return (
                    <li key={department}>
                      <Link
                        href={`mailto:${person.email}`}
                        className="group flex items-center gap-3 rounded-sm py-4 focus-visible:outline-2 focus-visible:outline-offset-4 sm:gap-4"
                      >
                        <Image src={person.image} alt="" width={44} height={44} className="size-11 shrink-0 rounded-full object-cover" />
                        <div className="min-w-0 text-sm leading-6">
                          <span className="block text-xs font-medium text-muted-foreground">{content.departments[department]}</span>
                          <span className="block font-semibold">{person.name}</span>
                          <span className="block [overflow-wrap:anywhere] text-muted-foreground underline-offset-4 group-hover:underline">{person.email}</span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Link href={links.platformContact} className="mt-3 inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4">
                {content.platformSupport}
              </Link>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
