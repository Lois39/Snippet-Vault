"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { Sparkles, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { CategoryNav } from "@/components/category-nav"
import { Footer } from "@/components/footer"
import { motion, AnimatePresence } from "framer-motion"

export default function ComponentsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <motion.header
        className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b px-4 py-3 flex justify-between items-center"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Link href="/" className="flex items-center gap-2">
          <motion.div className="bg-gradient rounded-full p-1.5" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Sparkles className="h-4 w-4 text-white" />
          </motion.div>
          <h1 className="text-xl font-bold">Snippet Vault</h1>
        </Link>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="outline" size="icon" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="h-4 w-4" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>
        </div>
      </motion.header>

      {/* Category Navigation */}
      <CategoryNav />

      {/* Main Content */}
      <AnimatePresence mode="wait">
        {isLoaded && (
          <motion.main
            className="px-4 py-8 max-w-7xl mx-auto w-full flex-1"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.main>
        )}
      </AnimatePresence>

      {/* Footer */}
      <Footer />
    </div>
  )
}
