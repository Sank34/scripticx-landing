import { ArrowUpRight, X } from "lucide-react";
import Link from "@/components/LocalizedLink";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { CareerRole } from "@/config/careers";
import { careersEmail } from "@/config/contact";
import type { SiteLocale } from "@/config/languages";

function Details({ title, items }: { title: string; items: string[] }) {
  return (
    <section>
      <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
      <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground marker:text-[#287452]">
        {items.map(item => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}

export function RoleCard({ role, locale, preview }: { role: CareerRole; locale: SiteLocale; preview: boolean }) {
  const ro = locale === "ro";
  const title = typeof role.title === "string" ? role.title : role.title[locale];
  const workplace = [role.workMode, role.location].filter(Boolean).join(" · ");
  const applyUrl = !preview && role.status === "open" ? role.applyUrl : null;
  const status = applyUrl ? (ro ? "Poți aplica" : "Now open") : (ro ? "În curând" : "Coming soon");
  const category = role.category === "job" ? "Job" : (ro ? "Voluntariat" : "Volunteer");

  return (
    <li id={role.id} className="group relative flex flex-col gap-5 rounded-2xl border border-white/20 bg-[#162320] p-5 transition-colors hover:border-primary focus-within:border-primary sm:p-7">
      <Dialog>
        <div>
          <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            <DialogTrigger className="flex w-full cursor-pointer items-start justify-between gap-3 text-left after:absolute after:inset-0 after:rounded-2xl">
              {title}
              <ArrowUpRight aria-hidden className="mt-1 size-6 shrink-0 text-primary motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </DialogTrigger>
          </h3>
          <p className="mt-3 max-w-2xl leading-7 text-muted-foreground">{role.description[locale]}</p>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-sm">
          <span>{workplace}</span>
          <span className="font-medium text-primary">{status}</span>
        </div>
        <DialogContent showCloseButton={false} className="sx-brand max-h-[90dvh] grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden rounded-2xl bg-white p-0 text-foreground duration-200 motion-reduce:animate-none sm:max-w-xl">
          <div className="border-b bg-[var(--paper)] py-5 pr-14 pl-5 sm:pl-7">
            <p className="mb-1 text-muted-foreground">{category} · {workplace}</p>
            <DialogTitle className="text-2xl leading-tight font-bold tracking-tight sm:text-3xl">{title}</DialogTitle>
            <DialogClose aria-label={ro ? "Închide" : "Close"} className="absolute top-3 right-2 grid size-11 cursor-pointer place-items-center rounded-full hover:bg-muted">
              <X aria-hidden className="size-5" />
            </DialogClose>
          </div>
          <div tabIndex={0} role="region" aria-label={ro ? "Detalii despre rol" : "Role details"}
            className="space-y-5 overflow-y-auto overscroll-contain p-5 text-base leading-relaxed focus-visible:-outline-offset-2 sm:p-7">
            <DialogDescription className="text-base leading-relaxed">{role.description[locale]}</DialogDescription>
            {role.category === "job" && <Details title={ro ? "Cerințe" : "Requirements"} items={role.requirements[locale]} />}
            <Details title="Nice to have" items={role.niceToHave[locale]} />
            {role.category === "volunteer" && <Details title={ro ? "Ce vei învăța" : "What you’ll learn"} items={role.learning[locale]} />}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-3 border-t px-5 py-4 font-medium sm:px-7">
            {status}
            {applyUrl ? <Button asChild className="min-h-11"><Link href={applyUrl}>{ro ? "Aplică" : "Apply"}</Link></Button> : (
              <a className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-[#287452]"
                href={`mailto:${careersEmail}?subject=${encodeURIComponent(`${category} - ${title}`)}`}>
                {careersEmail}
              </a>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </li>
  );
}
