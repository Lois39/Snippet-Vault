"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Sparkles,
  Layers,
  AlertTriangle,
  Loader,
  Search,
  ChevronDown,
  CreditCard,
  MessageSquare,
  Layout,
  ChevronRight,
  ChevronLeft,
  ArrowUp,
  ArrowDown,
  Wand2,
} from "lucide-react"
import { Button } from "@/components/ui/button"

const categories = [
  { name: "Cards", icon: CreditCard, path: "/components/cards", color: "bg-pink-500" },
  { name: "Buttons", icon: Layers, path: "/components/buttons", color: "bg-purple-500" },
  { name: "Alerts", icon: AlertTriangle, path: "/components/alerts", color: "bg-amber-500" },
  { name: "Toasts", icon: MessageSquare, path: "/components/toasts", color: "bg-green-500" },
  { name: "Modals", icon: Layout, path: "/components/modals", color: "bg-blue-500" },
  { name: "Loaders", icon: Loader, path: "/components/loaders", color: "bg-violet-500" },
  { name: "Inputs", icon: Search, path: "/components/inputs", color: "bg-red-500" },
  { name: "Accordions", icon: ChevronDown, path: "/components/accordions", color: "bg-teal-500" },
  { name: "Headers", icon: ArrowUp, path: "/components/headers", color: "bg-cyan-500" },
  { name: "Footers", icon: ArrowDown, path: "/components/footers", color: "bg-indigo-500" },
  { name: "Unique", icon: Wand2, path: "/components/unique", color: "bg-orange-500" },
  { name: "Experimental", icon: Sparkles, path: "/components/experimental", color: "bg-fuchsia-500" },
]

export function CategoryNav() {
  const pathname = usePathname()
  const [scrollX, setScrollX] = useState(0)
  const [scrollWidth, setScrollWidth] = useState(0)
  const [containerWidth, setContainerWidth] = useState(0)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(true)

  const scrollContainer = (direction: "left" | "right") => {
    const scrollAmount = 200
    const container = document.getElementById("category-scroll-container")
    if (container) {
      if (direction === "left") {
        container.scrollBy({ left: -scrollAmount, behavior: "smooth" })
      } else {
        container.scrollBy({ left: scrollAmount, behavior: "smooth" })
      }
    }
  }

  const handleScroll = () => {
    const container = document.getElementById("category-scroll-container")
    if (container) {
      setScrollX(container.scrollLeft)
      setScrollWidth(container.scrollWidth)
      setContainerWidth(container.clientWidth)
      setShowLeftArrow(container.scrollLeft > 0)
      setShowRightArrow(container.scrollLeft < container.scrollWidth - container.clientWidth - 10)
    }
  }

  useEffect(() => {
    const container = document.getElementById("category-scroll-container")
    if (container) {
      setScrollWidth(container.scrollWidth)
      setContainerWidth(container.clientWidth)
      setShowRightArrow(container.scrollWidth > container.clientWidth)
      container.addEventListener("scroll", handleScroll)
      window.addEventListener("resize", handleScroll)
    }

    return () => {
      const container = document.getElementById("category-scroll-container")
      if (container) {
        container.removeEventListener("scroll", handleScroll)
      }
      window.removeEventListener("resize", handleScroll)
    }
  }, [])

  return (
    <div className="relative bg-muted/30 border-b">
      {showLeftArrow && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm shadow-md rounded-full"
          onClick={() => scrollContainer("left")}
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>
      )}

      <div
        id="category-scroll-container"
        className="flex overflow-x-auto py-3 px-4 scrollbar-hide"
        onScroll={handleScroll}
      >
        <div className="flex gap-2 mx-auto">
          {categories.map((category) => {
            const isActive = pathname.startsWith(category.path)

            return (
              <Link key={category.path} href={category.path}>
                <div
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 rounded-full transition-all whitespace-nowrap",
                    isActive ? "bg-gradient text-white font-medium shadow-md" : "bg-background hover:bg-muted",
                  )}
                >
                  <category.icon className="h-4 w-4" />
                  <span>{category.name}</span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>

      {showRightArrow && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-background/80 backdrop-blur-sm shadow-md rounded-full"
          onClick={() => scrollContainer("right")}
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      )}
    </div>
  )
}
