"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  CreditCardIcon as Card,
  AlertTriangle,
  Layers,
  Loader,
  Search,
  ChevronDown,
  Sparkles,
  Menu,
  X,
} from "lucide-react"

const categories = [
  { name: "Cards", icon: Card, path: "/components/cards" },
  { name: "Alerts", icon: AlertTriangle, path: "/components/alerts" },
  { name: "Buttons", icon: Layers, path: "/components/buttons" },
  { name: "Toasts", icon: Layers, path: "/components/toasts" },
  { name: "Modals", icon: Layers, path: "/components/modals" },
  { name: "Loaders", icon: Loader, path: "/components/loaders" },
  { name: "Search & Inputs", icon: Search, path: "/components/inputs" },
  { name: "Accordions & Tabs", icon: ChevronDown, path: "/components/accordions" },
  { name: "Experimental", icon: Sparkles, path: "/components/experimental" },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </Button>

      <motion.div
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 bg-background border-r border-border flex flex-col",
          "md:relative md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
        )}
        initial={false}
        animate={{ x: isOpen ? 0 : -320 }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
      >
        <div className="p-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
            <Sparkles className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Snippet Vault</h1>
          </Link>
        </div>

        <div className="p-4">
          <Input
            placeholder="Search components..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="mb-4"
          />

          <nav className="space-y-1">
            {filteredCategories.map((category) => (
              <Link key={category.path} href={category.path} onClick={() => setIsOpen(false)}>
                <div
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                    pathname === category.path ? "bg-primary text-primary-foreground" : "hover:bg-muted",
                  )}
                >
                  <category.icon className="h-4 w-4" />
                  {category.name}
                </div>
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
        </div>
      </motion.div>
    </>
  )
}
