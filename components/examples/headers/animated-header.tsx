"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Search, User, ShoppingCart, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function AnimatedHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleDropdown = (name: string) => {
    if (activeDropdown === name) {
      setActiveDropdown(null)
    } else {
      setActiveDropdown(name)
    }
  }

  const menuItems = [
    {
      name: "Products",
      hasDropdown: true,
      dropdownItems: ["Product 1", "Product 2", "Product 3", "Product 4"],
    },
    {
      name: "Solutions",
      hasDropdown: true,
      dropdownItems: ["Solution 1", "Solution 2", "Solution 3"],
    },
    { name: "Pricing", hasDropdown: false },
    { name: "Resources", hasDropdown: false },
  ]

  return (
    <div className="relative min-h-[500px] w-full overflow-hidden bg-gradient-to-b from-purple-50 to-white dark:from-gray-900 dark:to-gray-800">
      <motion.header
        className={cn(
          "fixed left-0 top-0 z-50 w-full transition-all duration-300",
          isScrolled ? "bg-white/90 shadow-md backdrop-blur-md dark:bg-gray-900/90" : "bg-transparent",
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <motion.div
            className="flex items-center"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <a href="#" className="text-xl font-bold text-purple-600 dark:text-purple-400">
              AnimatedBrand
            </a>
          </motion.div>

          <nav className="hidden md:block">
            <ul className="flex space-x-8">
              {menuItems.map((item, index) => (
                <motion.li
                  key={item.name}
                  className="relative"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * (index + 1) }}
                >
                  {item.hasDropdown ? (
                    <div>
                      <button
                        className={cn(
                          "flex items-center space-x-1 text-sm font-medium transition-colors",
                          isScrolled ? "text-gray-700 dark:text-gray-200" : "text-gray-600 dark:text-gray-300",
                          "hover:text-purple-600 dark:hover:text-purple-400",
                        )}
                        onClick={() => toggleDropdown(item.name)}
                      >
                        <span>{item.name}</span>
                        <motion.div
                          animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {activeDropdown === item.name && (
                          <motion.div
                            className="absolute left-0 top-full z-50 mt-2 min-w-[200px] rounded-md bg-white p-2 shadow-lg dark:bg-gray-800"
                            initial={{ opacity: 0, y: 10, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: "auto" }}
                            exit={{ opacity: 0, y: 10, height: 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ul className="space-y-1">
                              {item.dropdownItems.map((dropdownItem) => (
                                <motion.li
                                  key={dropdownItem}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <a
                                    href="#"
                                    className="block rounded-md px-4 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 dark:text-gray-200 dark:hover:bg-gray-700 dark:hover:text-purple-400"
                                  >
                                    {dropdownItem}
                                  </a>
                                </motion.li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <a
                      href="#"
                      className={cn(
                        "text-sm font-medium transition-colors",
                        isScrolled ? "text-gray-700 dark:text-gray-200" : "text-gray-600 dark:text-gray-300",
                        "hover:text-purple-600 dark:hover:text-purple-400",
                      )}
                    >
                      {item.name}
                    </a>
                  )}
                </motion.li>
              ))}
            </ul>
          </nav>

          <motion.div
            className="hidden items-center space-x-4 md:flex"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Button variant="ghost" size="icon" className="rounded-full">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-800">
              Get Started
            </Button>
          </motion.div>

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 bg-white dark:bg-gray-900"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <div className="flex h-16 items-center justify-between px-4">
              <a href="#" className="text-xl font-bold text-purple-600 dark:text-purple-400">
                AnimatedBrand
              </a>
              <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
                <X className="h-6 w-6" />
              </Button>
            </div>

            <nav className="px-4 py-4">
              <ul className="space-y-4">
                {menuItems.map((item) => (
                  <li key={item.name}>
                    {item.hasDropdown ? (
                      <div>
                        <button
                          className="flex w-full items-center justify-between py-2 text-left text-lg font-medium text-gray-700 dark:text-gray-200"
                          onClick={() => toggleDropdown(item.name)}
                        >
                          <span>{item.name}</span>
                          <motion.div
                            animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                            transition={{ duration: 0.2 }}
                          >
                            <ChevronDown className="h-5 w-5" />
                          </motion.div>
                        </button>

                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              className="mt-2 space-y-2 pl-4"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              {item.dropdownItems.map((dropdownItem) => (
                                <motion.div
                                  key={dropdownItem}
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <a
                                    href="#"
                                    className="block py-2 text-gray-600 hover:text-purple-600 dark:text-gray-300 dark:hover:text-purple-400"
                                  >
                                    {dropdownItem}
                                  </a>
                                </motion.div>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <a
                        href="#"
                        className="block py-2 text-lg font-medium text-gray-700 hover:text-purple-600 dark:text-gray-200 dark:hover:text-purple-400"
                      >
                        {item.name}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="absolute bottom-0 left-0 right-0 border-t border-gray-200 px-4 py-4 dark:border-gray-700">
              <div className="flex flex-col space-y-4">
                <Button className="w-full bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-800">
                  Get Started
                </Button>
                <div className="flex justify-center space-x-4">
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Search className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <User className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <ShoppingCart className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero section for demo */}
      <div className="container mx-auto flex min-h-[500px] flex-col items-center justify-center px-4 pt-20 text-center">
        <motion.h1
          className="mb-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          Animated Header Component
        </motion.h1>
        <motion.p
          className="mb-8 max-w-2xl text-lg text-gray-600 dark:text-gray-300"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          This header features smooth animations, dropdown menus, and responsive design. Try scrolling to see the
          effect!
        </motion.p>
        <motion.div
          className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <Button size="lg" className="bg-purple-600 hover:bg-purple-700 dark:bg-purple-700 dark:hover:bg-purple-800">
            Get Started
          </Button>
          <Button size="lg" variant="outline">
            Learn More
          </Button>
        </motion.div>
      </div>
    </div>
  )
}
