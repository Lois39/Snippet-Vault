"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const categoryComponents: Record<string, { name: string; slug: string }[]> = {
  cards: [
    { name: "Tilt Cards", slug: "tilt" },
    { name: "Flip Cards", slug: "flip" },
    { name: "Expanding Cards", slug: "expanding" },
    { name: "Glassmorphic Cards", slug: "glass" },
    { name: "Morphing Cards", slug: "morphing" },
  ],
  alerts: [
    { name: "Emoji Alerts", slug: "emoji" },
    { name: "Slide-in Banners", slug: "slide" },
    { name: "Swipe Dismiss", slug: "swipe" },
    { name: "Floating Alerts", slug: "floating" },
  ],
  buttons: [
    { name: "Gooey Buttons", slug: "gooey" },
    { name: "Magnetic Buttons", slug: "magnetic" },
    { name: "Loading Buttons", slug: "loading" },
    { name: "Gradient Buttons", slug: "gradient" },
    { name: "Pulse Buttons", slug: "pulse" },
  ],
  toasts: [
    { name: "Stacked Toasts", slug: "stacked" },
    { name: "Animated Toasts", slug: "animated" },
    { name: "Pull-down Toasts", slug: "pulldown" },
    { name: "Progress Toasts", slug: "progress" },
  ],
  modals: [
    { name: "Pop-in Modals", slug: "popin" },
    { name: "Split-screen Modals", slug: "split" },
    { name: "Draggable Modals", slug: "draggable" },
    { name: "3D Modals", slug: "3d" },
  ],
  loaders: [
    { name: "Text Loaders", slug: "text" },
    { name: "SVG Spinners", slug: "svg" },
    { name: "Skeleton Loaders", slug: "skeleton" },
    { name: "Liquid Loaders", slug: "liquid" },
  ],
  inputs: [
    { name: "Expanding Search", slug: "search" },
    { name: "Animated Validation", slug: "validation" },
    { name: "Tag Input", slug: "tag" },
    { name: "Voice Input", slug: "voice" },
    { name: "Animated Input", slug: "animated" },
  ],
  accordions: [
    { name: "Animated Accordions", slug: "animated" },
    { name: "Nested Accordions", slug: "nested" },
  ],
  tabs: [
    { name: "Underline Tabs", slug: "underline" },
    { name: "Vertical Tabs", slug: "vertical" },
  ],
  headers: [
    { name: "Sticky Headers", slug: "sticky" },
    { name: "Mega Menu", slug: "mega" },
    { name: "Animated Headers", slug: "animated" },
  ],
  footers: [
    { name: "Multi-Column Footers", slug: "multi" },
    { name: "Simple Footers", slug: "simple" },
    { name: "Newsletter Footers", slug: "newsletter" },
  ],
  unique: [
    { name: "Parallax Scroll", slug: "parallax" },
    { name: "Cursor Trail", slug: "cursor" },
    { name: "Text Scramble", slug: "scramble" },
    { name: "Animated Background", slug: "background" },
  ],
  experimental: [
    { name: "Theme Switcher", slug: "theme" },
    { name: "Hover Sidebars", slug: "sidebar" },
    { name: "Live Playground", slug: "playground" },
    { name: "Particle Effects", slug: "particles" },
  ],
}

export function ComponentsNav({ category }: { category: string }) {
  const pathname = usePathname()
  const components = categoryComponents[category] || []

  return (
    <div className="flex flex-col space-y-4">
      <h1 className="text-3xl font-bold capitalize">{category}</h1>
      <div className="flex flex-wrap gap-2">
        {components.map((component) => {
          const href = `/components/${category}/${component.slug}`
          const isActive = pathname === href

          return (
            <Link
              key={component.slug}
              href={href}
              className={cn(
                "px-3 py-1.5 text-sm font-medium rounded-full transition-colors",
                isActive ? "bg-primary text-primary-foreground" : "bg-muted hover:bg-muted/80",
              )}
            >
              {component.name}
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export { categoryComponents }
