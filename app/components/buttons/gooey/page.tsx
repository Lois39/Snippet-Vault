import { GooeyButton } from "@/components/examples/buttons/gooey-button"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function GooeyButton() {
  const [isHovered, setIsHovered] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  return (
    <div className="relative">
      {/* SVG Filter for Gooey Effect */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <filter id="gooey">
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9"
            result="gooey"
          />
        </filter>
      </svg>

      <div className="relative">
        <Button
          className="relative z-10 px-6 py-3 text-base overflow-visible bg-gradient hover:saturate-150"
          size="lg"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onMouseDown={() => setIsPressed(true)}
          onMouseUp={() => setIsPressed(false)}
        >
          Gooey Button
        </Button>

        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ filter: "url(#gooey)" }}
        >
          {/* Background blobs */}
          <motion.div
            className="absolute w-12 h-12 rounded-full bg-primary"
            animate={{
              x: isHovered ? -15 : 0,
              y: isHovered ? -10 : 0,
              scale: isPressed ? 1.2 : isHovered ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          />
          <motion.div
            className="absolute w-10 h-10 rounded-full bg-secondary"
            animate={{
              x: isHovered ? 15 : 0,
              y: isHovered ? 10 : 0,
              scale: isPressed ? 1.2 : isHovered ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          />
          <motion.div
            className="absolute w-8 h-8 rounded-full bg-accent"
            animate={{
              x: isHovered ? 20 : 0,
              y: isHovered ? -15 : 0,
              scale: isPressed ? 1.2 : isHovered ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          />
        </div>
      </div>
    </div>
  )
}`

export default function GooeyButtonPage() {
  return (
    <ComponentDetail
      title="Gooey Button"
      description="A button with a liquid-like gooey effect using SVG filters and animated blobs."
      component={<GooeyButton />}
      code={code}
      usage="Use this component for primary call-to-action buttons or anywhere you want to add a playful, eye-catching element to your UI."
    />
  )
}
