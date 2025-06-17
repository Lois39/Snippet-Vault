import { ComponentDetail } from "@/components/component-detail"
import { StickyHeader } from "@/components/examples/headers/sticky-header"

export default function StickyHeaderPage() {
  return (
    <ComponentDetail
      title="Sticky Header"
      description="A header that changes appearance when scrolling down the page. It starts transparent and becomes solid with a backdrop blur effect when scrolled."
      component={<StickyHeader />}
      snippet={`"use client"

import { useState, useEffect } from "react"
import { Menu, X, Search, User, ShoppingCart } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function StickyHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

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

  return (
    <div className="relative min-h-[500px] w-full overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-gray-900 dark:to-gray-800">
      <header
        className={cn(
          "fixed left-0 top-0 z-50 w-full transition-all duration-300",
          isScrolled
            ? "bg-white/90 shadow-md backdrop-blur-md dark:bg-gray-900/90"
            : "bg-transparent"
        )}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center">
            <a href="#" className="text-xl font-bold text-blue-600 dark:text-blue-400">
              Brand
            </a>
          </div>

          <nav className="hidden md:block">
            <ul className="flex space-x-8">
              {["Home", "Features", "Pricing", "About", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400",
                      isScrolled ? "text-gray-700 dark:text-gray-200" : "text-gray-600 dark:text-gray-300"
                    )}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="hidden items-center space-x-4 md:flex">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button>Get Started</Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 transform bg-white p-4 transition-transform duration-300 ease-in-out dark:bg-gray-900",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between">
          <a href="#" className="text-xl font-bold text-blue-600 dark:text-blue-400">
            Brand
          </a>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="h-6 w-6" />
          </Button>
        </div>

        <nav className="mt-8">
          <ul className="space-y-4">
            {["Home", "Features", "Pricing", "About", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="block py-2 text-lg font-medium text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 space-y-4">
          <Button className="w-full">Get Started</Button>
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

      {/* Hero section for demo */}
      <div className="container mx-auto flex min-h-[500px] flex-col items-center justify-center px-4 pt-20 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
          Sticky Header Component
        </h1>
        <p className="mb-8 max-w-2xl text-lg text-gray-600 dark:text-gray-300">
          This header changes appearance when you scroll down the page. Try scrolling to see the effect!
        </p>
        <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
          <Button size="lg">Get Started</Button>
          <Button size="lg" variant="outline">
            Learn More
          </Button>
        </div>
      </div>
    </div>
  )
}`}
    />
  )
}
