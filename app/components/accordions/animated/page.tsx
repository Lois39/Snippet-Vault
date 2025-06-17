import { ComponentDetail } from "@/components/component-detail"
import { AnimatedAccordion } from "@/components/examples/accordions/animated-accordion"

export default function AnimatedAccordionPage() {
  return (
    <ComponentDetail
      title="Animated Accordion"
      description="An accordion component with smooth animations and transitions."
      component={<AnimatedAccordion />}
      snippet={`"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown } from 'lucide-react'
import { cn } from "@/lib/utils"

interface AccordionItemProps {
  title: string
  children: React.ReactNode
  isOpen: boolean
  toggleAccordion: () => void
  index: number
}

function AccordionItem({ title, children, isOpen, toggleAccordion, index }: AccordionItemProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
      <motion.header
        initial={false}
        onClick={toggleAccordion}
        className={cn(
          "flex cursor-pointer items-center justify-between bg-white p-4 dark:bg-gray-800",
          isOpen && "border-b border-gray-200 dark:border-gray-700"
        )}
        animate={{ backgroundColor: isOpen ? "rgba(249, 250, 251, 1)" : "rgba(255, 255, 255, 1)" }}
      >
        <h3 className="text-lg font-medium">{title}</h3>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-gray-500 dark:text-gray-400"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.header>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key={\`content-\${index}\`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="bg-white p-4 dark:bg-gray-800">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function AnimatedAccordion() {
  const [openItems, setOpenItems] = useState<number[]>([0])

  const toggleAccordion = (index: number) => {
    setOpenItems((prevOpenItems) =>
      prevOpenItems.includes(index)
        ? prevOpenItems.filter((item) => item !== index)
        : [...prevOpenItems, index]
    )
  }

  const accordionData = [
    {
      title: "What are animated accordions?",
      content:
        "Animated accordions are expandable content sections that use animations to smoothly transition between open and closed states. They help organize content in a compact way while providing visual feedback to users.",
    },
    {
      title: "How do these animations work?",
      content:
        "These animations use Framer Motion to create smooth height transitions and rotation effects. The AnimatePresence component ensures that exit animations play properly when an accordion section is closed.",
    },
    {
      title: "When should I use accordions?",
      content:
        "Accordions are ideal for organizing related information into digestible sections, especially when space is limited. They're commonly used for FAQs, product details, settings panels, and any content that benefits from progressive disclosure.",
    },
    {
      title: "Can multiple sections be open simultaneously?",
      content:
        "Yes! This implementation allows multiple sections to be open at once. This provides flexibility for users to compare information across different sections without having to repeatedly open and close them.",
    },
  ]

  return (
    <div className="w-full max-w-2xl space-y-4">
      {accordionData.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          isOpen={openItems.includes(index)}
          toggleAccordion={() => toggleAccordion(index)}
          index={index}
        >
          <p>{item.content}</p>
        </AccordionItem>
      ))}
    </div>
  )
}`}
    />
  )
}
