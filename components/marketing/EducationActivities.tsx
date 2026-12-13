"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { ActivityDetail } from "@/types/education";

export function EducationActivities({ items }: { items: ActivityDetail[] }) {
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {items.map(activity => (
        <Dialog key={activity.id}>
          <DialogTrigger className="group flex w-full cursor-pointer flex-col text-left">
              <span className="relative block aspect-[1.48] w-full overflow-hidden rounded-xl border-4 border-white">
                <Image src={activity.cover} alt="" fill sizes="(max-width: 768px) 100vw, 32vw"
                  className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
              </span>
              <span className="mt-4 flex w-full items-center justify-between gap-4 text-xl font-bold tracking-tight group-hover:underline lg:text-2xl">
                {activity.title}<ArrowUpRight aria-hidden className="size-5 shrink-0" />
              </span>
          </DialogTrigger>
          <DialogContent className="sx-brand max-h-[90svh] gap-0 overflow-y-auto p-0 sm:max-w-2xl">
            <div className="relative aspect-[1.8]">
              <Image src={activity.cover} alt="" fill sizes="(max-width: 680px) 100vw, 660px" className="object-cover" />
            </div>
            <DialogHeader className="p-6 sm:p-8">
              <DialogTitle className="text-3xl font-bold tracking-tight">{activity.title}</DialogTitle>
              <DialogDescription className="mt-2 text-base leading-7">{activity.longDescription}</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
