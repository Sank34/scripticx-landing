"use client";

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";

type AccordionItem = {
  key: string;
  anchor?: string;
  intro?: ReactNode;
  title: ReactNode;
  content: ReactNode;
};

type AccordionProps = {
  items: AccordionItem[];
  className?: string;
  triggerClassName?: string;
};

export function StudioAccordion({ items, className, triggerClassName }: AccordionProps) {
  const [active, setActive] = useState<string | null>(items.find(item => item.content)?.key ?? null);
  const [height, setHeight] = useState<number>();
  const headers = useRef<Array<HTMLDivElement | null>>([]);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const panels = useRef<Array<HTMLDivElement | null>>([]);
  const id = useId();

  useLayoutEffect(() => {
    // Measure the natural content, never the animated wrappers. Keep the space
    // for the tallest answer even when every row is closed.
    const measure = () => {
      const headerHeight = headers.current.reduce((total, header) => total + (header?.getBoundingClientRect().height ?? 0), 0);
      // Rows without content leave gaps in the refs array. Reduce skips those gaps.
      const tallest = panels.current.reduce((max, panel) =>
        Math.max(max, panel?.getBoundingClientRect().height ?? 0), 0);
      setHeight(Math.ceil(headerHeight + tallest + items.length + 1));
    };
    measure();
    const observer = new ResizeObserver(measure);
    for (const element of [...headers.current, ...panels.current]) {
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [items]);

  function toggle(index: number, button: HTMLButtonElement) {
    const key = items[index].key;
    if (active === key) {
      setActive(null);
      return;
    }

    // A long answer above the selected row can pull its title behind the navbar.
    // Use the current (possibly mid-transition) heights of the closing rows.
    const closingHeight = headers.current.slice(0, index).reduce((total, header) =>
      total + (header?.nextElementSibling?.getBoundingClientRect().height ?? 0), 0);
    if (closingHeight > 0) {
      const top = button.getBoundingClientRect().top - closingHeight;
      const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
      if (top < inset) window.scrollBy({ top: top - inset });
    }
    setActive(key);
  }

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const triggers = buttons.current.filter(button => button !== null);
    const position = triggers.indexOf(event.currentTarget);
    const next = event.key === "ArrowDown" ? (position + 1) % triggers.length
      : event.key === "ArrowUp" ? (position + triggers.length - 1) % triggers.length
      : event.key === "Home" ? 0 : event.key === "End" ? triggers.length - 1 : undefined;
    if (next !== undefined) {
      event.preventDefault();
      triggers[next]?.focus();
    }
  }

  return (
    <div data-studio-accordion className={cn("min-w-0 border-t", className)} style={{ height }}>
      {items.map((item, index) => {
        const Heading = item.intro ? "div" : "h3";
        const expanded = active === item.key;
        const triggerId = `${id}-trigger-${index}`;
        const panelId = `${id}-panel-${index}`;
        return (
          <div key={item.key} id={item.anchor} className="border-b border-inherit">
            <div ref={element => { headers.current[index] = element; }} className="flow-root">
              {item.intro}
              {item.content && <Heading>
                <button
                  ref={element => { buttons.current[index] = element; }}
                  id={triggerId}
                  type="button"
                  aria-expanded={expanded}
                  aria-controls={panelId}
                  onClick={event => toggle(index, event.currentTarget)}
                  onKeyDown={navigate}
                  className={cn("group flex w-full cursor-pointer items-center gap-5 overflow-clip py-5 text-left text-lg font-semibold focus-visible:outline-2 focus-visible:outline-offset-4", triggerClassName)}
                >
                  {item.title}
                  <Plus aria-hidden className="ml-auto size-5 shrink-0 transition-transform duration-300 group-aria-expanded:rotate-45 motion-reduce:transition-none" />
                </button>
              </Heading>}
            </div>
            {item.content && <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!expanded}
              inert={!expanded}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="min-h-0 overflow-hidden">
                <div ref={element => { panels.current[index] = element; }} className="flow-root">
                  {item.content}
                </div>
              </div>
            </div>}
          </div>
        );
      })}
    </div>
  );
}
