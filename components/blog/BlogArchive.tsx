"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function BlogArchive({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <>
      <div className="relative flex min-h-11 items-center justify-self-end pr-6 text-xs font-semibold sm:text-sm lg:mt-7 lg:min-h-0 lg:justify-self-start lg:px-3">
        {label}
        <Button
          variant="ghost"
          className="group absolute inset-0 h-full w-full cursor-pointer justify-end px-0 hover:bg-transparent lg:hidden"
          aria-label={label}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          <ChevronDown className="size-4 group-aria-expanded:rotate-180 motion-safe:transition-transform" />
        </Button>
      </div>
      <div id={id} className={`col-span-full space-y-5 py-4 lg:block ${open ? "" : "hidden"}`}>
        {children}
      </div>
    </>
  );
}
