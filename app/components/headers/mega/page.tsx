import { ComponentDetail } from "@/components/component-detail"
import { MegaMenu } from "@/components/examples/headers/mega-menu"

export default function MegaMenuPage() {
  return (
    <ComponentDetail
      title="Mega Menu"
      description="A responsive mega menu navigation with rich dropdown panels for desktop and accordion-style navigation for mobile devices."
      component={<MegaMenu />}
      snippet={`"use client"

import { useState } from "react"
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function MegaMenu() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  const menuItems = [
    {
      title: "Products",
      submenu: [
        {
          title: "Analytics",
          description: "Track and visualize your data in real-time",
          icon: "📊",
        },
        {
          title: "Automation",
          description: "Streamline your workflow with smart automation",
          icon: "⚙️",
        },
        {
          title: "Integration",
          description: "Connect with your favorite tools seamlessly",
          icon: "🔄",
        },
        {
          title: "Security",
          description: "Enterprise-grade security for your data",
          icon: "🔒",
        },
      ],
    },
    {
      title: "Solutions",
      submenu: [
        {
          title: "For Startups",
          description: "Scale your business with affordable solutions",
          icon: "🚀",
        },
        {
          title: "For Enterprise",
          description: "Custom solutions for large organizations",
          icon: "🏢",
        },
        {
          title: "For Developers",
          description: "APIs and tools for building custom integrations",
          icon: "👨‍💻",
        },
        {
          title: "For Teams",
          description: "Collaborative tools for productive teams",
          icon: "👥",
        },
      ],
    },
    {
      title: "Resources",
      submenu: [
        {
          title: "Documentation",
          description: "Comprehensive guides and API references",
          icon: "📚",
        },
        {
          title: "Blog",
          description: "Latest news, tips, and best practices",
          icon: "📝",
        },
        {
          title: "Community",
          description: "Join our community of users and developers",
          icon: "💬",
        },
        {
          title: "Support",
          description: "Get help from our support team",
          icon: "🙋‍♂️",
        },
      ],
    },
    {
      title: "Pricing",
      submenu: null,
    },
  ]

  const toggleMenu = (title: string) => {
    if (activeMenu === title) {
      setActiveMenu(null)
    } else {
      setActiveMenu(title)
    }
  }

  return (
    <div className="relative w-full">
      <header className="bg-white shadow-sm dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <a href="#" className="text-xl font-bold text-blue-600 dark:text-blue-400">
                MegaMenu
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:block">
              <ul className="flex space-x-8">
                {menuItems.map((item) => (
                  <li key={item.title} className="relative">
                    {item.submenu ? (
                      <button
                        className={cn(
                          "group flex items-center space-x-1 text-sm font-medium text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400",
                          activeMenu === item.title && "text-blue-600 dark:text-blue-400"
                        )}
                        onClick={() => toggleMenu(item.title)}
                      >
                        <span>{item.title}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform",
                            activeMenu === item.title && "rotate-180"
                          )}
                        />
                      </button>
                    ) : (
                      <a
                        href="#"
                        className="text-sm font-medium text-gray-700 transition-colors hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400"
                      >
                        {item.title}
                      </a>
                    )}

                    {/* Mega Menu Dropdown */}
                    {item.submenu && activeMenu === item.title && (
                      <div className="absolute left-0 top-full z-50 mt-2 w-[600px] rounded-lg bg-white p-6 shadow-lg dark:bg-gray-800">
                        <div className="grid grid-cols-2 gap-6">
                          {item.submenu.map((subitem) => (
                            <a
                              key={subitem.title}
                              href="#"
                              className="group flex items-start rounded-md p-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
                            >
                              <div className="mr-4 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-md bg-blue-50 text-xl dark:bg-gray-700">
                                {subitem.icon}
                              </div>
                              <div>
                                <h4 className="mb-1 text-sm font-medium text-gray-900 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                                  {subitem.title}
                                </h4>
                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                  {subitem.description}
                                </p>
                              </div>
                            </a>
                          ))}
                        </div>
                        <div className="mt-6 border-t border-gray-100 pt-4 dark:border-gray-700">
                          <a
                            href="#"
                            className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                          >
                            <span>View all {item.title}</span>
                            <ChevronRight className="ml-1 h-4 w-4" />
                          </a>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden items-center space-x-4 md:flex">
              <a
                href="#"
                className="text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400"
              >
                Sign In
              </a>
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
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-50 transform bg-white transition-transform duration-300 ease-in-out dark:bg-gray-900",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between px-4">
          <a href="#" className="text-xl font-bold text-blue-600 dark:text-blue-400">
            MegaMenu
          </a>
          <Button variant="ghost" size="icon" onClick={() => setIsMobileMenuOpen(false)}>
            <X className="h-6 w-6" />
          </Button>
        </div>

        <nav className="px-4 py-4">
          <ul className="space-y-4">
            {menuItems.map((item) => (
              <li key={item.title}>
                {item.submenu ? (
                  <div>
                    <button
                      className={cn(
                        "flex w-full items-center justify-between py-2 text-left text-lg font-medium text-gray-700 dark:text-gray-200",
                        activeMenu === item.title && "text-blue-600 dark:text-blue-400"
                      )}
                      onClick={() => toggleMenu(item.title)}
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={cn(
                          "h-5 w-5 transition-transform",
                          activeMenu === item.title && "rotate-180"
                        )}
                      />
                    </button>

                    {activeMenu === item.title && item.submenu && (
                      <div className="mt-2 space-y-2 pl-4">
                        {item.submenu.map((subitem) => (
                          <a
                            key={subitem.title}
                            href="#"
                            className="flex items-start rounded-md p-2 hover:bg-gray-50 dark:hover:bg-gray-800"
                          >
                            <div className="mr-3 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-blue-50 text-lg dark:bg-gray-700">
                              {subitem.icon}
                            </div>
                            <div>
                              <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                                {subitem.title}
                              </h4>
                              <p className="text-xs text-gray-500 dark:text-gray-400">
                                {subitem.description}
                              </p>
                            </div>
                          </a>
                        ))}
                        <a
                          href="#"
                          className="mt-2 flex items-center py-2 text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                        >
                          <span>View all {item.title}</span>
                          <ChevronRight className="ml-1 h-4 w-4" />
                        </a>
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    href="#"
                    className="block py-2 text-lg font-medium text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400"
                  >
                    {item.title}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="absolute bottom-0 left-0 right-0 border-t border-gray-200 px-4 py-4 dark:border-gray-700">
          <div className="flex flex-col space-y-4">
            <a
              href="#"
              className="text-center text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-200 dark:hover:text-blue-400"
            >
              Sign In
            </a>
            <Button className="w-full">Get Started</Button>
          </div>
        </div>
      </div>

      {/* Content for demo */}
      <div className="container mx-auto px-4 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Mega Menu Navigation
          </h1>
          <p className="mb-8 text-lg text-gray-600 dark:text-gray-300">
            A responsive mega menu with dropdown panels for desktop and accordion-style navigation for mobile devices.
          </p>
          <div className="flex flex-col justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Button size="lg">Get Started</Button>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}`}
    />
  )
}
