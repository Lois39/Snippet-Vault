import { ExpandingSearch } from "@/components/examples/inputs/expanding-search"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState, useRef, useEffect } from "react"
import { Search, X } from 'lucide-react'
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"

export function ExpandingSearch() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [searchValue, setSearchValue] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const toggleSearch = () => {
    setIsExpanded(!isExpanded)
  }

  const clearSearch = () => {
    setSearchValue("")
    inputRef.current?.focus()
  }

  // Focus input when expanded
  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isExpanded])

  // Handle click outside to collapse
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        isExpanded &&
        inputRef.current &&
        !inputRef.current.contains(e.target as Node) &&
        !(e.target as HTMLElement).closest("button")
      ) {
        setIsExpanded(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isExpanded])

  return (
    <div className="relative flex items-center justify-center w-full max-w-md">
      <div className="relative flex items-center w-full">
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "100%", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="relative"
            >
              <input
                ref={inputRef}
                type="text"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="Search..."
                className="w-full h-10 pl-10 pr-10 rounded-full border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              {searchValue && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={clearSearch}
                  className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0"
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Clear search</span>
                </Button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <Button
          variant={isExpanded ? "ghost" : "outline"}
          size="icon"
          onClick={toggleSearch}
          className={\`\${
            isExpanded ? "ml-2" : "ml-0"
          } flex-shrink-0 h-10 w-10 rounded-full transition-all\`}
        >
          <Search className="h-4 w-4" />
          <span className="sr-only">
            {isExpanded ? "Close search" : "Open search"}
          </span>
        </Button>
      </div>
    </div>
  )
}`

export default function ExpandingSearchPage() {
  return (
    <ComponentDetail
      title="Expanding Search Input"
      description="A search input that expands and collapses with smooth animations when clicked."
      component={<ExpandingSearch />}
      code={code}
      usage="Use this component to create a compact search interface that expands when needed, saving space in navigation bars and headers."
    />
  )
}
