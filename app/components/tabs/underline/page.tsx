import { ComponentDetail } from "@/components/component-detail"
import { UnderlineTabs } from "@/components/examples/tabs/underline-tabs"

export default function UnderlineTabsPage() {
  return (
    <ComponentDetail
      title="Underline Tabs"
      description="Tabs with an animated underline indicator that smoothly transitions between selected tabs."
      component={<UnderlineTabs />}
      snippet={`"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

interface Tab {
  id: string
  label: string
  content: React.ReactNode
}

export function UnderlineTabs() {
  const [activeTab, setActiveTab] = useState("code")

  const tabs: Tab[] = [
    {
      id: "code",
      label: "Code",
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Clean Code Principles</h3>
          <p>
            Writing clean, maintainable code is essential for collaborative development. Follow these principles to
            improve your code quality:
          </p>
          <ul className="list-inside list-disc space-y-2 pl-4">
            <li>Write meaningful variable and function names</li>
            <li>Keep functions small and focused on a single task</li>
            <li>Avoid deep nesting and complex conditionals</li>
            <li>Write tests for your code</li>
            <li>Refactor regularly to improve code structure</li>
          </ul>
        </div>
      ),
    },
    {
      id: "design",
      label: "Design",
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-medium">UI Design Fundamentals</h3>
          <p>
            Good design creates intuitive, accessible interfaces that users love. Consider these fundamentals in your
            next design:
          </p>
          <ul className="list-inside list-disc space-y-2 pl-4">
            <li>Maintain consistent visual hierarchy</li>
            <li>Use whitespace effectively to create balance</li>
            <li>Choose accessible color combinations</li>
            <li>Design with responsive layouts in mind</li>
            <li>Prioritize usability over aesthetics</li>
          </ul>
        </div>
      ),
    },
    {
      id: "deployment",
      label: "Deployment",
      content: (
        <div className="space-y-4">
          <h3 className="text-lg font-medium">Deployment Best Practices</h3>
          <p>
            Smooth deployments ensure your application reaches users without interruption. Follow these practices for
            reliable deployments:
          </p>
          <ul className="list-inside list-disc space-y-2 pl-4">
            <li>Implement CI/CD pipelines for automated testing</li>
            <li>Use environment-specific configuration</li>
            <li>Deploy to staging environments before production</li>
            <li>Implement feature flags for controlled rollouts</li>
            <li>Monitor application performance after deployment</li>
          </ul>
        </div>
      ),
    },
  ]

  return (
    <div className="w-full max-w-3xl">
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "relative py-4 text-sm font-medium transition-colors",
                activeTab === tab.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground hover:text-primary/80"
              )}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary"
                  layoutId="underline"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>
      <div className="py-4">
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
