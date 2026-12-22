"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "radix-ui"
import { cn } from "@/lib/utils"

/** Radix Tabs 루트. value·onValueChange로 고른 탭을 다룬다. */
function Tabs({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col", className)} {...props} />
}

/**
 * 탭 줄. 아래에 푸른 기 도는 `input-line` 선이 깔리고, 고른 탭 아래의 `primary` 밑줄이 옆 탭으로 미끄러진다.
 * 알약 위치는 활성 탭(`data-state=active`)을 재서 정하므로 탭 개수와 상관없이 쓴다.
 */
function TabsList({ className, children, ...props }: React.ComponentProps<typeof TabsPrimitive.List>) {
  const list = React.useRef<HTMLDivElement>(null)
  const [pill, setPill] = React.useState<{ left: number; width: number } | null>(null)

  React.useLayoutEffect(() => {
    const el = list.current
    if (!el) return
    const measure = () => {
      const on = el.querySelector<HTMLElement>('[data-state="active"]')
      setPill(on ? { left: on.offsetLeft, width: on.offsetWidth } : null)
    }
    measure()
    const mo = new MutationObserver(measure)
    mo.observe(el, { attributes: true, subtree: true, attributeFilter: ["data-state"] })
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => {
      mo.disconnect()
      ro.disconnect()
    }
  }, [])

  return (
    <TabsPrimitive.List
      ref={list}
      data-slot="tabs-list"
      className={cn("relative inline-flex w-full items-center border-b border-input-line", className)}
      {...props}
    >
      {pill && (
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-[-1px] left-0 h-0.5 rounded-pill bg-primary transition-[transform,width] duration-(--motion-duration-base) ease-(--motion-ease) motion-reduce:transition-none"
          style={{ width: pill.width, transform: `translateX(${pill.left}px)` }}
        />
      )}
      {children}
    </TabsPrimitive.List>
  )
}

/** 탭 하나. 고르면 on-surface 글자, 아니면 placeholder 글자. */
function TabsTrigger({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative h-11 flex-1 whitespace-nowrap text-label font-medium text-placeholder [-webkit-text-stroke:0.3px] transition-colors duration-(--motion-duration-fast) focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40 data-[state=active]:text-on-surface",
        className,
      )}
      {...props}
    />
  )
}

/** 탭에 딸린 내용. */
function TabsContent({ className, ...props }: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return <TabsPrimitive.Content data-slot="tabs-content" className={cn("outline-none", className)} {...props} />
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
