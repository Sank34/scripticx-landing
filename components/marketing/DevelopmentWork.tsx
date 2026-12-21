"use client";

import Image from "next/image";
import Link from "@/components/LocalizedLink";
import { ArrowDown, ArrowUpRight, Check, Globe, ImageIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { developmentContent } from "@/config/development";
import type { SiteLocale } from "@/config/languages";

export function DevelopmentWork({ locale }: { locale: SiteLocale }) {
  const content = developmentContent[locale].work;

  return (
        <div className="mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {content.items.map((project) => (
              <Dialog key={project.key}>
                <DialogTrigger asChild>
                  <button
                    id={`project-${project.key}`}
                    type="button"
                    aria-label={`${content.openLabel}: ${project.name}`}
                    className="group flex min-w-0 cursor-pointer flex-col text-left"
                  >
                    <span className="relative block aspect-[1.8] w-full overflow-hidden rounded-xl border-4 border-white bg-white">
                      {project.cover ? (
                        <Image
                          src={project.cover}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, 48vw"
                          className={project.previewDimensions ? "object-cover object-top motion-safe:transition-[object-position] motion-safe:duration-[1600ms] motion-safe:group-hover:object-bottom motion-safe:group-focus-visible:object-bottom" : "object-contain p-2"}
                        />
                      ) : (
                        <span className="flex size-full items-center justify-center text-muted-foreground/35">
                          <ImageIcon className="size-7" aria-hidden="true" />
                        </span>
                      )}
                    </span>

                    <span className="mt-5 flex w-full items-center justify-between gap-3 text-2xl font-semibold tracking-tight group-hover:text-primary sm:text-3xl">
                      {project.name}<ArrowUpRight aria-hidden className="shrink-0 text-primary" />
                    </span>
                    <span className="mt-2 max-w-xl leading-6 text-muted-foreground">{project.description}</span>
                  </button>
                </DialogTrigger>

                <DialogContent className="sx-brand max-h-[min(92svh,860px)] w-[min(calc(100vw-1.5rem),1180px)] max-w-none overflow-hidden rounded-[20px] p-0 sm:max-w-none">
                  <div className="max-h-[min(92svh,860px)] overflow-y-auto">
                    {project.cover && project.previewDimensions ? (
                      <div className="border-b bg-muted/25 p-3 sm:p-6">
                        <div className="overflow-hidden rounded-lg border bg-background">
                          <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b bg-muted/40 px-4 py-2 pr-14 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-2"><Globe className="size-3.5" aria-hidden="true" />{project.domain}</span>
                            <span className="hidden items-center gap-1.5 sm:inline-flex"><ArrowDown className="size-3.5" aria-hidden="true" />{locale === "ro" ? "Derulează pentru a explora pagina" : "Scroll to explore the page"}</span>
                          </div>
                          <div
                            role="region"
                            aria-label={`${locale === "ro" ? "Previzualizare" : "Preview"}: ${project.name}`}
                            tabIndex={0}
                            className="max-h-[min(50svh,460px)] overflow-y-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
                          >
                            <Image
                              src={project.cover}
                              alt={`${project.name} ${locale === "ro" ? "pagina principală" : "homepage"}`}
                              width={project.previewDimensions.width}
                              height={project.previewDimensions.height}
                              loading="eager"
                              unoptimized
                              sizes="(max-width: 768px) 100vw, 1120px"
                              className="block h-auto w-full"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                    <div className="relative h-64 w-full overflow-hidden border-b bg-[#eef0f3] sm:h-[24rem]">
                      {project.cover ? (
                        <Image
                          src={project.cover}
                          alt={`${project.name} interface`}
                          fill
                          loading="eager"
                          unoptimized
                          sizes="(max-width: 768px) 100vw, 1180px"
                          className="h-full w-full object-contain object-center p-3 sm:p-5"
                        />
                      ) : (
                        <span className="flex size-full items-center justify-center text-muted-foreground/35">
                          <ImageIcon className="size-8" aria-hidden="true" />
                        </span>
                      )}
                    </div>
                    )}

                    <div className="grid gap-10 p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:p-10">
                      <div>
                        <DialogHeader>
                          <p className="font-mono text-xs text-muted-foreground">{content.showcaseEyebrow} · {project.year}</p>
                          <DialogTitle className="mt-2 text-balance text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">{project.name}</DialogTitle>
                          <DialogDescription className="mt-2 max-w-2xl text-base leading-7">{project.overview}</DialogDescription>
                        </DialogHeader>

                        <div className="mt-8 grid border-y sm:grid-cols-3 sm:divide-x">
                          {project.capabilities.map((capability, capabilityIndex) => (
                            <div key={capability.title} className="border-b py-5 last:border-b-0 sm:border-b-0 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                              <span className="font-mono text-xs text-muted-foreground">0{capabilityIndex + 1}</span>
                              <h3 className="mt-3 text-base font-semibold tracking-[-0.02em]">{capability.title}</h3>
                              <p className="mt-2 text-sm leading-6 text-muted-foreground">{capability.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <aside className="flex flex-col rounded-[14px] border bg-muted/25 p-6">
                        <p className="text-sm font-semibold">{content.scopeLabel}</p>
                        <div className="mt-5 space-y-3">
                          {project.scope.map((item) => (
                            <div key={item} className="flex items-center gap-3 text-sm">
                              <span className="flex size-6 shrink-0 items-center justify-center rounded-full border bg-background">
                                <Check className="size-3.5" aria-hidden="true" />
                              </span>
                              {item}
                            </div>
                          ))}
                        </div>
                        <div className="mt-6 border-t pt-5">
                          <p className="text-sm font-semibold">{content.techStackLabel}</p>
                          <p className="mt-3 text-sm leading-6 text-muted-foreground">{project.techStack.join(" · ")}</p>
                        </div>
                        <Button className="mt-8 h-10 w-full" asChild>
                          <Link href={`https://${project.domain}`}>
                            {content.visitLabel}
                            <ArrowUpRight />
                          </Link>
                        </Button>
                      </aside>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
          ))}
        </div>
  );
}
