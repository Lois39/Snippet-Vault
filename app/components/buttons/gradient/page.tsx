import { GradientButton } from "@/components/examples/buttons/gradient-button"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function GradientButton() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  // Animate gradient position
  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setPosition({
          x: Math.random() * 100,
          y: Math.random() * 100,
        })
      }, 2000)

      return () => clearInterval(interval)
    }
  }, [isHovered])

  return (
    <Button
      className="relative overflow-hidden px-6 py-3 text-base border-0"
      size="lg"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-80"
        animate={{
          backgroundPosition: \`\${position.x}% \${position.y}%\`,
        }}
        transition={{
          duration: isHovered ? 0.8 : 2,
          ease: "easeInOut",
        }}
        style={{
          backgroundSize: "200% 200%",
        }}
      />
      <span className="relative z-10 font-medium text-white">Gradient Button</span>
    </Button>
  )
}`

export default function GradientButtonPage() {
  return (
    <ComponentDetail
      title="Gradient Button"
      description="A button with an animated gradient background that shifts colors and positions."
      component={<GradientButton />}
      code={code}
      usage="Use this component for primary call-to-action buttons or anywhere you want to add a vibrant, eye-catching element to your UI. The animated gradient draws attention and creates visual interest."
    />
  )
}
