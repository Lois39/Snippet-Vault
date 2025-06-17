import { ComponentDetail } from "@/components/component-detail"
import { CursorTrail } from "@/components/examples/unique/cursor-trail"

export default function CursorTrailPage() {
  return (
    <ComponentDetail
      title="Cursor Trail"
      description="An interactive cursor trail effect that follows your mouse movements with colorful dots of varying sizes."
      component={<CursorTrail />}
      snippet={`"use client"

import { useRef, useEffect, useState, useCallback } from "react"
import { motion } from "framer-motion"

export function CursorTrail() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [cursorPoints, setCursorPoints] = useState<{ x: number; y: number }[]>([])
  const containerRef = useRef<HTMLDivElement>(null)
  const [isActive, setIsActive] = useState(false)
  const boundsRef = useRef({ left: 0, top: 0, width: 0, height: 0 })

  // Update bounds only when needed, not on every render
  const updateBounds = useCallback(() => {
    if (containerRef.current) {
      const bounds = containerRef.current.getBoundingClientRect()
      boundsRef.current = {
        left: bounds.left,
        top: bounds.top,
        width: bounds.width,
        height: bounds.height,
      }
    }
  }, [])

  // Set up bounds and resize listener
  useEffect(() => {
    updateBounds()
    window.addEventListener("resize", updateBounds)
    return () => window.removeEventListener("resize", updateBounds)
  }, [updateBounds])

  // Handle mouse movement with memoized function to prevent recreating on every render
  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (containerRef.current) {
      const { clientX, clientY } = e
      const { left, top, width, height } = boundsRef.current

      // Check if mouse is within container bounds
      if (clientX >= left && clientX <= left + width && clientY >= top && clientY <= top + height) {
        setIsActive(true)
        setMousePosition({
          x: clientX - left,
          y: clientY - top,
        })
      } else {
        setIsActive(false)
      }
    }
  }, [])

  // Set up mouse move listener
  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [handleMouseMove])

  // Update cursor points only when mouse position changes
  useEffect(() => {
    if (isActive) {
      setCursorPoints((prev) => {
        const newPoints = [...prev, mousePosition]
        if (newPoints.length > 20) {
          return newPoints.slice(newPoints.length - 20)
        }
        return newPoints
      })
    }
  }, [mousePosition, isActive])

  const colors = [
    "#FF5733", // Red-Orange
    "#FFC300", // Yellow
    "#36D7B7", // Teal
    "#3498DB", // Blue
    "#9B59B6", // Purple
  ]

  return (
    <div ref={containerRef} className="relative h-[500px] w-full overflow-hidden rounded-lg bg-gray-950 text-white">
      <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <h2 className="mb-4 text-3xl font-bold">Interactive Cursor Trail</h2>
        <p className="max-w-md text-gray-300">
          Move your cursor around this container to create a colorful trail effect. The dots follow your cursor with
          varying delays and sizes.
        </p>
      </div>

      {/* Cursor trail */}
      {cursorPoints.map((point, i) => {
        const size = Math.max(5, 30 * (1 - i / cursorPoints.length))
        const delay = i * 0.01
        const colorIndex = i % colors.length

        return (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: size,
              height: size,
              backgroundColor: colors[colorIndex],
              left: point.x,
              top: point.y,
              x: "-50%",
              y: "-50%",
              opacity: 1 - i / cursorPoints.length,
              transition: \`all \${delay}s linear\`,
              zIndex: 100 - i,
            }}
          />
        )
      })}

      {/* Main cursor */}
      {isActive && (
        <motion.div
          className="absolute z-50 h-8 w-8 rounded-full border-2 border-white"
          style={{
            left: mousePosition.x,
            top: mousePosition.y,
            x: "-50%",
            y: "-50%",
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2 }}
        />
      )}
    </div>
  )
}`}
    />
  )
}
