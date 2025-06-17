import { MagneticButton } from "@/components/examples/buttons/magnetic-button"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useRef, useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function MagneticButton() {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return
    
    const rect = buttonRef.current.getBoundingClientRect()
    
    // Calculate the center of the button
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    // Calculate the distance from the mouse to the center
    const distanceX = e.clientX - centerX
    const distanceY = e.clientY - centerY
    
    // Set the position with a dampening factor
    setPosition({ x: distanceX * 0.2, y: distanceY * 0.2 })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
    setIsHovered(false)
  }

  return (
    <motion.div
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      <Button
        ref={buttonRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        className="relative px-6 py-3 text-base"
        size="lg"
      >
        <motion.span
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 10 }}
        >
          Magnetic Button
        </motion.span>
      </Button>
    </motion.div>
  )
}`

export default function MagneticButtonPage() {
  return (
    <ComponentDetail
      title="Magnetic Button"
      description="A button that follows your cursor like it's magnetically attracted, creating a playful and engaging interaction."
      component={<MagneticButton />}
      code={code}
      usage="Use this component for call-to-action buttons, important actions, or anywhere you want to add a delightful interactive element."
    />
  )
}
