"use client"

import type React from "react"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface AccordionItemProps {
  title: string
  children: React.ReactNode
  isOpen: boolean
  toggleAccordion: () => void
  level?: number
}

function AccordionItem({ title, children, isOpen, toggleAccordion, level = 0 }: AccordionItemProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border",
        level === 0
          ? "border-gray-200 dark:border-gray-700"
          : level === 1
            ? "border-gray-100 dark:border-gray-800"
            : "border-transparent",
      )}
    >
      <motion.header
        initial={false}
        onClick={toggleAccordion}
        className={cn(
          "flex cursor-pointer items-center justify-between p-4",
          level === 0
            ? "bg-white dark:bg-gray-800"
            : level === 1
              ? "bg-gray-50 dark:bg-gray-900"
              : "bg-gray-100 dark:bg-gray-950",
          isOpen && level === 0 && "border-b border-gray-200 dark:border-gray-700",
        )}
      >
        <h3 className={cn("font-medium", level === 0 ? "text-lg" : level === 1 ? "text-base" : "text-sm")}>{title}</h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-gray-500 dark:text-gray-400"
        >
          {level < 2 ? <ChevronDown className="h-5 w-5" /> : <ChevronRight className="h-4 w-4" />}
        </motion.div>
      </motion.header>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key={`content-${title}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div
              className={cn(
                "p-4",
                level === 0
                  ? "bg-white dark:bg-gray-800"
                  : level === 1
                    ? "bg-gray-50 dark:bg-gray-900"
                    : "bg-gray-100 dark:bg-gray-950",
              )}
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function NestedAccordion() {
  const [openItems, setOpenItems] = useState<{ [key: string]: boolean }>({
    "web-development": true,
    "front-end": true,
  })

  const toggleAccordion = (id: string) => {
    setOpenItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  return (
    <div className="w-full max-w-2xl space-y-4">
      <AccordionItem
        title="Web Development"
        isOpen={!!openItems["web-development"]}
        toggleAccordion={() => toggleAccordion("web-development")}
      >
        <div className="space-y-3">
          <AccordionItem
            title="Front-end Development"
            isOpen={!!openItems["front-end"]}
            toggleAccordion={() => toggleAccordion("front-end")}
            level={1}
          >
            <div className="space-y-3">
              <AccordionItem
                title="HTML & CSS"
                isOpen={!!openItems["html-css"]}
                toggleAccordion={() => toggleAccordion("html-css")}
                level={2}
              >
                <ul className="list-inside list-disc space-y-1 text-sm">
                  <li>HTML5 Semantic Elements</li>
                  <li>CSS Flexbox & Grid</li>
                  <li>Responsive Design</li>
                  <li>CSS Animations</li>
                </ul>
              </AccordionItem>

              <AccordionItem
                title="JavaScript"
                isOpen={!!openItems["javascript"]}
                toggleAccordion={() => toggleAccordion("javascript")}
                level={2}
              >
                <ul className="list-inside list-disc space-y-1 text-sm">
                  <li>ES6+ Features</li>
                  <li>DOM Manipulation</li>
                  <li>Asynchronous JavaScript</li>
                  <li>Web APIs</li>
                </ul>
              </AccordionItem>

              <AccordionItem
                title="Frameworks"
                isOpen={!!openItems["frameworks"]}
                toggleAccordion={() => toggleAccordion("frameworks")}
                level={2}
              >
                <ul className="list-inside list-disc space-y-1 text-sm">
                  <li>React</li>
                  <li>Vue</li>
                  <li>Angular</li>
                  <li>Svelte</li>
                </ul>
              </AccordionItem>
            </div>
          </AccordionItem>

          <AccordionItem
            title="Back-end Development"
            isOpen={!!openItems["back-end"]}
            toggleAccordion={() => toggleAccordion("back-end")}
            level={1}
          >
            <div className="space-y-3">
              <AccordionItem
                title="Server-side Languages"
                isOpen={!!openItems["server-languages"]}
                toggleAccordion={() => toggleAccordion("server-languages")}
                level={2}
              >
                <ul className="list-inside list-disc space-y-1 text-sm">
                  <li>Node.js</li>
                  <li>Python</li>
                  <li>PHP</li>
                  <li>Ruby</li>
                  <li>Java</li>
                </ul>
              </AccordionItem>

              <AccordionItem
                title="Databases"
                isOpen={!!openItems["databases"]}
                toggleAccordion={() => toggleAccordion("databases")}
                level={2}
              >
                <ul className="list-inside list-disc space-y-1 text-sm">
                  <li>MySQL</li>
                  <li>PostgreSQL</li>
                  <li>MongoDB</li>
                  <li>Redis</li>
                </ul>
              </AccordionItem>
            </div>
          </AccordionItem>
        </div>
      </AccordionItem>

      <AccordionItem title="Design" isOpen={!!openItems["design"]} toggleAccordion={() => toggleAccordion("design")}>
        <div className="space-y-3">
          <AccordionItem
            title="UI Design"
            isOpen={!!openItems["ui-design"]}
            toggleAccordion={() => toggleAccordion("ui-design")}
            level={1}
          >
            <ul className="list-inside list-disc space-y-1 text-sm">
              <li>Color Theory</li>
              <li>Typography</li>
              <li>Layout Principles</li>
              <li>Design Systems</li>
            </ul>
          </AccordionItem>

          <AccordionItem
            title="UX Design"
            isOpen={!!openItems["ux-design"]}
            toggleAccordion={() => toggleAccordion("ux-design")}
            level={1}
          >
            <ul className="list-inside list-disc space-y-1 text-sm">
              <li>User Research</li>
              <li>Wireframing</li>
              <li>Prototyping</li>
              <li>Usability Testing</li>
            </ul>
          </AccordionItem>
        </div>
      </AccordionItem>
    </div>
  )
}
