import { ComponentDetail } from "@/components/component-detail"
import { VerticalTabs } from "@/components/examples/tabs/vertical-tabs"

export default function VerticalTabsPage() {
  return (
    <ComponentDetail
      title="Vertical Tabs"
      description="A vertically oriented tab navigation component with animated indicators."
      component={<VerticalTabs />}
      snippet={`"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { Code, Palette, Rocket } from 'lucide-react'

interface Tab {
  id: string
  label: string
  icon: React.ElementType
  content: React.ReactNode
}

export function VerticalTabs() {
  const [activeTab, setActiveTab] = useState("development")

  const tabs: Tab[] = [
    {
      id: "development",
      label: "Development",
      icon: Code,
      content: (
        <div className="space-y-4">
          <h3 className="text-xl font-medium">Development Tools</h3>
          <p>
            Modern web development requires a robust set of tools to build, test, and deploy applications efficiently.
            Here are some essential tools for your development workflow:
          </p>
          <ul className="list-inside list-disc space-y-2 pl-4">
            <li>
              <span className="font-medium">VS Code:</span> Feature-rich code editor with extensive plugin support
            </li>
            <li>
              <span className="font-medium">Git:</span> Version control system for tracking changes and collaboration
            </li>
            <li>
              <span className="font-medium">Webpack:</span> Module bundler for JavaScript applications
            </li>
            <li>
              <span className="font-medium">ESLint:</span> Static code analysis tool for identifying problematic patterns
            </li>
            <li>
              <span className="font-medium">Jest:</span> JavaScript testing framework with a focus on simplicity
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "design",
      label: "Design",
      icon: Palette,
      content: (
        <div className="space-y-4">
          <h3 className="text-xl font-medium">Design Resources</h3>
          <p>
            Great design is essential for creating intuitive and engaging user experiences. Here are some valuable design
            resources to enhance your projects:
          </p>
          <ul className="list-inside list-disc space-y-2 pl-4">
            <li>
              <span className="font-medium">Figma:</span> Collaborative interface design tool
            </li>
            <li>
              <span className="font-medium">Adobe Creative Cloud:</span> Suite of design applications for various needs
            </li>
            <li>
              <span className="font-medium">Unsplash:</span> High-quality, free stock photos
            </li>
            <li>
              <span className="font-medium">Coolors:</span> Color scheme generator for harmonious palettes
            </li>
            <li>
              <span className="font-medium">Google Fonts:</span> Library of free, open-source fonts
            </li>
          </ul>
        </div>
      ),
    },
    {
      id: "deployment",
      label: "Deployment",
      icon: Rocket,
      content: (
        <div className="space-y-4">
          <h3 className="text-xl font-medium">Deployment Platforms</h3>
          <p>
            Choosing the right deployment platform can significantly impact your application's performance, scalability,
            and maintenance. Consider these popular options:
          </p>
          <ul className="list-inside list-disc space-y-2 pl-4">
            <li>
              <span className="font-medium">Vercel:</span> Platform optimized for frontend frameworks and static sites
            </li>
            <li>
              <span className="font-medium">Netlify:</span> All-in-one platform for automating modern web projects
            </li>
            <li>
              <span className="font-medium">AWS:</span> Comprehensive cloud platform with extensive services
            </li>
            <li>
              <span className="font-medium">Google Cloud:</span> Suite of cloud computing services
            </li>
            <li>
              <span className="font-medium">Heroku:</span> Platform as a service for building and running applications
            </li>
          </ul>
        </div>
      ),
    },
  ]

  return (
    <div className="flex w-full max-w-4xl flex-col gap-6 md:flex-row">
      <div className="relative w-full md:w-64 md:shrink-0">
        <div className="sticky top-4 space-y-1 rounded-lg border border-gray-200 p-2 dark:border-gray-700">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors",
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    className="absolute right-2 h-2 w-2 rounded-full bg-primary-foreground"
                    layoutId="indicator"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
      <div className="flex-1 rounded-lg border border-gray-200 p-6 dark:border-gray-700">
        {tabs.map((tab) => (
          <div key={tab.id} className={cn(activeTab === tab.id ? "block" : "hidden")}>
            {tab.content}
          </div>
        ))}
      </div>
    </div>
  )
}`}
    />
  )
}
