import Image from "next/image";
import { getLocale } from "next-intl/server";

import Footer from "@/components/Footer";
import Link from "@/components/LocalizedLink";
import { ContactForm } from "@/components/marketing/ContactForm";
import { BracketWaveField } from "@/components/events/BracketWaveField";
import { contactContent, contactDepartments, contactInboxes, type ContactDepartment } from "@/config/contact";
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
      <main className="studio-intro sx-brand pt-16">
        <div className="studio-wave bottom-auto! h-[25rem]" aria-hidden="true"><BracketWaveField theme="light" /></div>
        <div className="relative mx-auto max-w-[78rem] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <header className="max-w-xl">
            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-[-0.05em] sm:text-7xl">{content.title}</h1>
            <Link href="#contact-team" className="mt-2 inline-flex min-h-11 items-center text-sm font-medium underline underline-offset-4 lg:hidden">
              {content.team}
            </Link>
          </header>

          <div className="mt-6 grid items-start gap-10 sm:mt-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,.9fr)] lg:gap-16">
            <ContactForm locale={locale} quote={source === "development"} />

            <section id="contact-team" aria-labelledby="contact-team-heading" className="min-w-0 scroll-mt-20 lg:pt-3">
              <h2 id="contact-team-heading" className="flex items-end justify-between gap-4 text-2xl font-bold tracking-tight">
                {content.team}
                <Image src="/brand/mascota-soricel.png" width={402} height={677} alt="" className="-mt-16 -mb-5 mr-4 w-16 rotate-6" />
              </h2>
              <div className="mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))] gap-x-4 gap-y-2 border-t py-4">
                {contactInboxes.map((inbox) => (
                  <a key={inbox.email} href={`mailto:${inbox.email}`}
                    className="group flex min-h-11 flex-col justify-center rounded-sm text-sm focus-visible:outline-2 focus-visible:outline-offset-4">
                    <span className="text-xs font-medium text-muted-foreground">{inbox[locale]}</span>
                    <span className="font-semibold leading-6 underline-offset-4 group-hover:underline [overflow-wrap:anywhere]">{inbox.email}</span>
                  </a>
                ))}
              </div>
              <ul className="divide-y border-y">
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
