import { HoverSidebar } from "@/components/examples/experimental/hover-sidebar"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Home, Settings, User, Bell, Calendar, MessageSquare, BarChart, FileText, Folder, ChevronRight } from 'lucide-react'

interface SidebarItem {
  icon: React.ElementType
  label: string
  href: string
  badge?: number
}

export function HoverSidebar() {
  const [isExpanded, setIsExpanded] = useState(false)
  const [activeItem, setActiveItem] = useState("dashboard")

  const sidebarItems: SidebarItem[] = [
    { icon: Home, label: "Dashboard", href: "#dashboard" },
    { icon: FileText, label: "Documents", href: "#documents", badge: 3 },
    { icon: MessageSquare, label: "Messages", href: "#messages", badge: 12 },
    { icon: Calendar, label: "Calendar", href: "#calendar" },
    { icon: User, label: "Profile", href: "#profile" },
    { icon: BarChart, label: "Analytics", href: "#analytics" },
    { icon: Folder, label: "Projects", href: "#projects" },
    { icon: Bell, label: "Notifications", href: "#notifications", badge: 5 },
    { icon: Settings, label: "Settings", href: "#settings" },
  ]

  return (
    <div className="flex h-[500px] border rounded-lg overflow-hidden">
      {/* Sidebar */}
      <motion.div
        className={cn(
          "h-full bg-muted/50 border-r flex flex-col transition-all duration-300 relative",
          isExpanded ? "w-64" : "w-16"
        )}
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
        animate={{ width: isExpanded ? 256 : 64 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* Logo */}
        <div className="h-16 border-b flex items-center justify-center px-4">
          <motion.div
            className="flex items-center"
            initial={false}
            animate={{ justifyContent: isExpanded ? "flex-start" : "center" }}
          >
            <div className="bg-gradient rounded-md w-8 h-8 flex items-center justify-center">
              <span className="text-white font-bold">SV</span>
            </div>
            <motion.span
              className="ml-3 font-semibold"
              initial={{ opacity: 0, width: 0 }}
              animate={{
                opacity: isExpanded ? 1 : 0,
                width: isExpanded ? "auto" : 0,
              }}
              transition={{ duration: 0.2 }}
            >
              Sidebar
            </motion.span>
          </motion.div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <ul className="space-y-1 px-2">
            {sidebarItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={cn(
                    "flex items-center h-10 px-3 rounded-md transition-colors relative",
                    activeItem === item.href.replace("#", "")
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  )}
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveItem(item.href.replace("#", ""))
                  }}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  <motion.span
                    className="ml-3 whitespace-nowrap"
                    initial={{ opacity: 0, width: 0 }}
                    animate={{
                      opacity: isExpanded ? 1 : 0,
                      width: isExpanded ? "auto" : 0,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.label}
                  </motion.span>

                  {item.badge && (
                    <motion.div
                      className={cn(
                        "ml-auto rounded-full px-2 py-0.5 text-xs font-medium",
                        activeItem === item.href.replace("#", "")
                          ? "bg-primary-foreground text-primary"
                          : "bg-muted-foreground/20"
                      )}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{
                        opacity: isExpanded ? 1 : 0,
                        scale: isExpanded ? 1 : 0.8,
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.badge}
                    </motion.div>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Toggle button */}
        <motion.div
          className="absolute top-1/2 -right-3 transform -translate-y-1/2 bg-background border rounded-full p-1 cursor-pointer shadow-md"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight
            className={cn("h-4 w-4 transition-transform", isExpanded ? "rotate-180" : "rotate-0")}
          />
        </motion.div>
      </motion.div>

      {/* Content */}
      <div className="flex-1 p-6 bg-background">
        <h2 className="text-2xl font-bold mb-4 capitalize">{activeItem}</h2>
        <p className="text-muted-foreground mb-4">
          This is the {activeItem} page. Hover over the sidebar to expand it.
        </p>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-32 rounded-lg bg-muted/50 flex items-center justify-center">Content Block</div>
          <div className="h-32 rounded-lg bg-muted/50 flex items-center justify-center">Content Block</div>
          <div className="h-32 rounded-lg bg-muted/50 flex items-center justify-center">Content Block</div>
          <div className="h-32 rounded-lg bg-muted/50 flex items-center justify-center">Content Block</div>
        </div>
      </div>
    </div>
  )
}`

export default function HoverSidebarPage() {
  return (
    <ComponentDetail
      title="Hover Sidebar"
      description="A sidebar that expands on hover, providing a space-efficient navigation solution for dashboards and admin panels."
      component={<HoverSidebar />}
      code={code}
      usage="Use this component in dashboards, admin panels, or any application where screen real estate is valuable. The hover interaction provides a clean, minimal interface while still allowing easy access to navigation options."
    />
  )
}
