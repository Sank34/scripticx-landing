import { Check } from "lucide-react";
import type { DevelopmentContent } from "@/types/development";
import { StudioAccordion } from "./StudioAccordion";

export function DevelopmentCapabilities({ items }: { items: DevelopmentContent["capabilities"]["items"] }) {
  return (
    <StudioAccordion
      triggerClassName="min-h-16 gap-3 sm:gap-8 [&>svg]:size-6"
      items={items.map((item, index) => ({
        key: item.key,
        title: (
          <>
            <span className="font-mono text-xs font-normal tracking-normal text-muted-foreground">0{index + 1}</span>
            <span className="text-xl font-semibold tracking-[-0.035em] sm:text-3xl">{item.title}</span>
          </>
        ),
        content: (
          <div className="max-w-3xl pb-9 sm:pl-14">
            <p className="text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">{item.description}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-3">
              {item.points.map(point => (
                <li key={point} className="flex items-start gap-2.5 text-sm">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ),
      }))}
    />
  );
}
