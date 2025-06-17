import { ComponentDetail } from "@/components/component-detail"
import { AnimatedHeader } from "@/components/examples/headers/animated-header"

const codeSnippet = `"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Menu, X } from 'lucide-react'
import { Button } from "@/components/ui/button"

export function AnimatedHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleDropdown = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name)
  }

  const navItems = [
    {
      name: "Products",
      href: "#",
      dropdown: [
        { name: "Analytics", href: "#" },
        { name: "Engagement", href: "#" },
        { name: "Security", href: "#" },
        { name: "Automation", href: "#" },
      ],
    },
    {
      name: "Solutions",
      href: "#",
      dropdown: [
        { name: "Startups", href: "#" },
        { name: "Enterprise", href: "#" },
        { name: "Government", href: "#" },
      ],
    },
    { name: "Pricing", href: "#" },
    { name: "Resources", href: "#" },
  ]

  return (
    <div className="relative min-h-[300px] bg-gradient-to-b from-slate-100 to-white dark:from-slate-950 dark:to-slate-900">
      <header
        className={\`fixed top-0 left-0 right-0 z-50 transition-all duration-300 \${
          isScrolled
            ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-md py-2"
            : "bg-transparent py-4"
        }\`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Link href="#" className="text-2xl font-bold text-primary">
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  Brand
                </motion.div>
              </Link>
              <nav className="hidden ml-10 md:flex space-x-8">
                {navItems.map((item) => (
                  <div key={item.name} className="relative">
                    {item.dropdown ? (
                      <button
                        onClick={() => toggleDropdown(item.name)}
                        className="flex items-center text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors"
                      >
                        {item.name}
                        <ChevronDown
                          className={\`ml-1 h-4 w-4 transition-transform duration-200 \${
                            activeDropdown === item.name ? "rotate-180" : ""
                          }\`}
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        className="text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary transition-colors"
                      >
                        {item.name}
                      </Link>
                    )}

                    <AnimatePresence>
                      {activeDropdown === item.name && item.dropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white dark:bg-slate-800 ring-1 ring-black ring-opacity-5 z-50"
                        >
                          <div className="py-1" role="menu" aria-orientation="vertical">
                            {item.dropdown.map((dropdownItem) => (
                              <Link
                                key={dropdownItem.name}
                                href={dropdownItem.href}
                                className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700"
                                role="menuitem"
                              >
                                {dropdownItem.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </nav>
            </div>

            <div className="hidden md:flex items-center space-x-4">
              <Button variant="outline" size="sm">
                Log in
              </Button>
              <Button size="sm">Sign up</Button>
            </div>

            <button
              className="md:hidden text-slate-700 dark:text-slate-200"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white dark:bg-slate-900 border-t dark:border-slate-800"
            >
              <div className="container mx-auto px-4 py-4 space-y-4">
                {navItems.map((item) => (
                  <div key={item.name} className="py-2">
                    {item.dropdown ? (
                      <>
                        <button
                          onClick={() => toggleDropdown(item.name)}
                          className="flex items-center justify-between w-full text-slate-700 dark:text-slate-200"
                        >
                          {item.name}
                          <ChevronDown
                            className={\`ml-1 h-4 w-4 transition-transform duration-200 \${
                              activeDropdown === item.name ? "rotate-180" : ""
                            }\`}
                          />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mt-2 pl-4 border-l-2 border-slate-200 dark:border-slate-700"
                            >
                              {item.dropdown.map((dropdownItem) => (
                                <Link
                                  key={dropdownItem.name}
                                  href={dropdownItem.href}
                                  className="block py-2 text-sm text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary"
                                >
                                  {dropdownItem.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className="block text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-primary"
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col space-y-2">
                  <Button variant="outline" className="w-full justify-center">
                    Log in
                  </Button>
                  <Button className="w-full justify-center">Sign up</Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Content for demo purposes */}
      <div className="pt-32 pb-16 text-center">
        <h1 className="text-3xl font-bold">Scroll down to see the header change</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          The header background and padding will change as you scroll
        </p>
      </div>
    </div>
  )
}`

export default function AnimatedHeaderPage() {
  return (
    <ComponentDetail
      title="Animated Header"
      description="A responsive header with smooth animations, dropdown menus, and scroll effects."
      component={<AnimatedHeader />}
      code={codeSnippet}
      usage="This header changes appearance when scrolling and features animated dropdowns. It's fully responsive with a mobile menu."
    />
  )
}
