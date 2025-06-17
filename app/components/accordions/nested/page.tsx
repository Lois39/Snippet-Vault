import { ComponentDetail } from "@/components/component-detail"
import { NestedAccordion } from "@/components/examples/accordions/nested-accordion"

export default function NestedAccordionPage() {
  return (
    <ComponentDetail
      title="Nested Accordion"
      description="An accordion component with multiple levels of nesting for organizing hierarchical content."
      component={<NestedAccordion />}
      snippet={`"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, ChevronRight } from 'lucide-react'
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
        "  level = 0 }: AccordionItemProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border",
        level === 0
          ? "border-gray-200 dark:border-gray-700"
          : level === 1
          ? "border-gray-100 dark:border-gray-800"
          : "border-transparent"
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
          isOpen && level === 0 && "border-b border-gray-200 dark:border-gray-700"
        )}
      >
        <h3 className={cn("font-medium", level === 0 ? "text-lg" : level === 1 ? "text-base" : "text-sm")}>
          {title}
        </h3>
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
            key={\`content-\${title}\`}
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
                  : "bg-gray-100 dark:bg-gray-950"
              )}
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}`}
    />
  )
}
