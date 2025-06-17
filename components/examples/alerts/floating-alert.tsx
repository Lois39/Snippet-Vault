"use client"

import type React from "react"

import { useState } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"
import { X, AlertTriangle } from "lucide-react"
import { cn } from "@/lib/utils"
import { GlowingIcon } from "@/components/glowing-icon"

interface FloatingAlertProps {
  title: string
  message: string
  type?: "info" | "warning" | "error" | "success"
  onClose?: () => void
}

export function FloatingAlert({ title, message, type = "warning", onClose }: FloatingAlertProps) {
  const [isVisible, setIsVisible] = useState(true)

  // Motion values for physics-based animation
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotation = useMotionValue(0)

  // Springs for smoother movement
  const springX = useSpring(x, { stiffness: 100, damping: 10 })
  const springY = useSpring(y, { stiffness: 100, damping: 10 })
  const springRotation = useSpring(rotation, { stiffness: 200, damping: 15 })

  // Handle mouse movement to create floating effect
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2

    // Calculate distance from center
    const distanceX = (e.clientX - centerX) * 0.05
    const distanceY = (e.clientY - centerY) * 0.05

    // Set motion values
    x.set(distanceX)
    y.set(distanceY)
    rotation.set(distanceX * 0.2)
  }

  const handleClose = () => {
    setIsVisible(false)
    if (onClose) {
      setTimeout(onClose, 500)
    }
  }

  const getTypeColor = () => {
    switch (type) {
      case "info":
        return "border-blue-500 bg-blue-100/30 dark:bg-blue-900/20"
      case "warning":
        return "border-amber-500 bg-amber-100/30 dark:bg-amber-900/20"
      case "error":
        return "border-red-500 bg-red-100/30 dark:bg-red-900/20"
      case "success":
        return "border-green-500 bg-green-100/30 dark:bg-green-900/20"
    }
  }

  const getTypeIcon = () => {
    switch (type) {
      case "info":
        return "info"
      case "warning":
        return "warning"
      case "error":
        return "error"
      case "success":
        return "success"
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : -20 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
      style={{ x: springX, y: springY, rotate: springRotation }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
        rotation.set(0)
      }}
      className={cn("w-full max-w-md rounded-lg border-2 p-4 shadow-lg backdrop-blur-sm", getTypeColor())}
    >
      <div className="flex items-start">
        <div className="mr-3">
          <GlowingIcon icon={AlertTriangle} color={getTypeIcon()} size="sm" pulse />
        </div>
        <div className="flex-1">
          <h4 className="font-medium">{title}</h4>
          <p className="mt-1 text-sm opacity-90">{message}</p>
        </div>
        <button
          onClick={handleClose}
          className="ml-4 rounded-full p-1 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </button>
      </div>
    </motion.div>
  )
}
