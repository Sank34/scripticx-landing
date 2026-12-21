"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Tabs as TabsPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"
import styles from "./tabs.module.css"

const TabsContext = React.createContext<{
  selected?: string
  select: (value: string) => void
} | null>(null)

const IndicatorLabelContext = React.createContext<string | undefined>(undefined)

function Tabs({
  className,
  orientation = "horizontal",
  value,
  defaultValue,
  onValueChange,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  const [selected, setSelected] = React.useState(defaultValue)
  const current = value ?? selected
  function select(next: string) {
    if (value === undefined) setSelected(next)
    onValueChange?.(next)
  }

  return (
    <TabsContext.Provider value={{ selected: current, select }}>
      <TabsPrimitive.Root
        data-slot="tabs"
        orientation={orientation}
        value={current}
        onValueChange={select}
        className={cn("group/tabs flex gap-2 data-horizontal:flex-col", className)}
        {...props}
      />
    </TabsContext.Provider>
  )
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center rounded-lg p-[3px] text-muted-foreground group-data-horizontal/tabs:h-8 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col data-[variant=line]:rounded-none",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent",
        segmented: "h-auto! w-full max-w-full gap-1 rounded-xl bg-secondary p-1 sm:w-fit",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function TabsList({
  className,
  variant = "default",
  indicatorClassName = variant === "segmented" ? "rounded-lg bg-primary" : undefined,
  indicatorLabelClassName = variant === "segmented" ? "bg-primary text-primary-foreground" : undefined,
  children,
  onKeyDown,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants> & { indicatorClassName?: string; indicatorLabelClassName?: string }) {
  // Radix handles the horizontal axis. In a two-row layout, also let users
  // reach the button directly above or below the focused one.
  function navigateRows(event: React.KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (variant !== "segmented" || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return
    const current = event.target
    if (!(current instanceof HTMLButtonElement)) return
    const direction = event.key === "ArrowDown" ? 1 : -1
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>(':scope > [role="tab"]:enabled')
    const next = Array.from(buttons).find(tab =>
      tab.offsetLeft === current.offsetLeft && (tab.offsetTop - current.offsetTop) * direction > 0
    )
    if (next) {
      event.preventDefault()
      next.focus()
    }
  }

  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      onKeyDown={navigateRows}
      className={cn(tabsListVariants({ variant }), variant === "segmented" && styles.segments, indicatorClassName && "relative", className)}
      {...props}
    >
      {indicatorClassName && <TabsIndicator className={indicatorClassName} />}
      <IndicatorLabelContext.Provider value={indicatorLabelClassName}>
        {children}
      </IndicatorLabelContext.Provider>
    </TabsPrimitive.List>
  )
}

function TabsIndicator({ className }: { className: string }) {
  const selected = React.useContext(TabsContext)?.selected
  const ref = React.useRef<HTMLSpanElement>(null)

  React.useLayoutEffect(() => {
    const indicator = ref.current
    const list = indicator?.parentElement
    if (!indicator || !list) return

    // Measure in local coordinates so the rotated hero and laptop zoom work too.
    const buttons = list.querySelectorAll<HTMLElement>(':scope > [role="tab"]')
    const update = () => {
      const tab = list.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')
      if (!tab) return
      const { offsetLeft: x, offsetTop: y, offsetWidth: width, offsetHeight: height } = tab
      indicator.style.transform = `translate(${x}px, ${y}px)`
      indicator.style.width = `${width}px`
      indicator.style.height = `${height}px`

      // Reveal the contrasting label only where the sliding indicator covers it.
      buttons.forEach(button => {
        const label = button.querySelector<HTMLElement>('[data-slot="indicator-label"]')
        if (!label) return
        const left = x - button.offsetLeft
        const top = y - button.offsetTop
        const right = button.offsetWidth - left - width
        const bottom = button.offsetHeight - top - height
        label.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round var(--radius))`
      })
    }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(list)
    buttons.forEach(button => observer.observe(button))
    return () => observer.disconnect()
  }, [selected])

  return <span aria-hidden ref={ref} data-slot="tabs-indicator" className={cn(styles.indicator, className)} />
}

function TabsTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const labelClassName = React.useContext(IndicatorLabelContext)
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1.5 rounded-md border border-transparent px-1.5 py-0.5 text-sm font-medium whitespace-nowrap text-foreground/60 transition-all group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 dark:text-muted-foreground dark:hover:text-foreground group-data-[variant=default]/tabs-list:data-active:shadow-sm group-data-[variant=line]/tabs-list:data-active:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
        "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        className
      )}
      {...props}
    >
      {labelClassName && !props.asChild ? (
        <>
          {children}
          <span aria-hidden="true" data-slot="indicator-label" className={cn(styles.indicatorLabel, labelClassName)}>
            {children}
          </span>
        </>
      ) : children}
    </TabsPrimitive.Trigger>
  )
}

function TabsPanels({ className, swipe, ...props }: React.ComponentProps<"div"> & { swipe?: boolean }) {
  const tabs = React.useContext(TabsContext)
  const start = React.useRef<React.Touch | null>(null)

  function begin(event: React.TouchEvent<HTMLDivElement>) {
    start.current = null
    const touch = event.touches[0]
    // Leave edge navigation, form controls and pinch gestures to the browser.
    if (event.touches.length !== 1 || touch.clientX < 24 || touch.clientX > window.innerWidth - 24) return
    if ((event.target as Element).closest("a, input, textarea, select, [contenteditable]")) return
    start.current = touch
  }

  function finish(event: React.TouchEvent<HTMLDivElement>) {
    const origin = start.current
    start.current = null
    if (!origin || !tabs || window.getSelection()?.isCollapsed === false) return
    const end = event.changedTouches[0]
    const dx = end.clientX - origin.clientX
    const dy = end.clientY - origin.clientY
    if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy) * 2) return

    const active = event.currentTarget.querySelector(':scope > [data-state="active"]')
    const next = dx < 0 ? active?.nextElementSibling : active?.previousElementSibling
    const value = next?.getAttribute("data-value")
    if (value) tabs.select(value)
  }

  return (
    <div
      data-slot="tabs-panels"
      data-swipe={swipe || undefined}
      className={cn(styles.panels, className)}
      onTouchStart={swipe ? begin : undefined}
      onTouchEnd={swipe ? finish : undefined}
      onTouchCancel={swipe ? () => { start.current = null } : undefined}
      {...props}
    />
  )
}

function TabsContent({
  className,
  forceMount,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  const selected = React.useContext(TabsContext)?.selected
  const inactive = forceMount && selected !== props.value
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      data-value={props.value}
      forceMount={forceMount}
      inert={inactive}
      aria-hidden={inactive}
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  )
}

export { Tabs, TabsList, TabsTrigger, TabsPanels, TabsContent, tabsListVariants }
