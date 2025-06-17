import { TiltCard } from "@/components/examples/cards/tilt-card"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState, useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

export function TiltCard() {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  
  // Motion values for tracking mouse position
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  // Smooth out the mouse tracking with springs
  const springConfig = { damping: 20, stiffness: 300 }
  const smoothMouseX = useSpring(mouseX, springConfig)
  const smoothMouseY = useSpring(mouseY, springConfig)
  
  // Transform mouse position to rotation values
  const rotateX = useTransform(smoothMouseY, [0, 1], [10, -10])
  const rotateY = useTransform(smoothX, [0, 1], [-10, 10])
  
  // Handle mouse move
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    
    // Calculate normalized mouse position (0 to 1)
    const normalizedX = (e.clientX - rect.left) / width
    const normalizedY = (e.clientY - rect.top) / height
    
    mouseX.set(normalizedX)
    mouseY.set(normalizedY)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="perspective-1000 w-full max-w-md"
    >
      <motion.div
        style={{
          rotateX: isHovered ? rotateX : 0,
          rotateY: isHovered ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
      >
        <Card className="w-full overflow-hidden border-2 border-primary/20">
          <CardContent className="p-6">
            <div className="flex flex-col space-y-4 items-center text-center">
              <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-3xl">✨</span>
              </div>
              <h3 className="text-xl font-bold">Tilt Card</h3>
              <p className="text-muted-foreground">
                This card tilts based on your mouse position, creating an interactive 3D effect.
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}`

export default function TiltCardPage() {
  return (
    <ComponentDetail
      title="Tilt Card"
      description="A card that tilts based on mouse position, creating an interactive 3D effect."
      component={<TiltCard />}
      code={code}
      usage="Use this component to create an engaging hover effect for featured content, pricing cards, or testimonials."
    />
  )
}
