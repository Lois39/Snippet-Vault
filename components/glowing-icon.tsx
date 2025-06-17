"use client"

import { motion } from "framer-motion"
import type { LucideIcon } from "lucide-react"

interface GlowingIconProps {
  icon?: LucideIcon
  color?: string
  size?: "sm" | "md" | "lg"
  pulse?: boolean
}

export function GlowingIcon({ icon: Icon, color = "blue", size = "md", pulse = false }: GlowingIconProps) {
  // If no icon is provided, return an empty div with the same dimensions
  if (!Icon) {
    return <div className={`${getSizeClass(size)}`} />
  }

  return (
    <motion.div
      className={`relative flex ${getSizeClass(size)} items-center justify-center rounded-full`}
      animate={
        pulse
          ? {
              scale: [1, 1.05, 1],
            }
          : {}
      }
      transition={{
        duration: 2,
        repeat: pulse ? Number.POSITIVE_INFINITY : 0,
        ease: "easeInOut",
      }}
    >
      <div
        className={`absolute inset-0 rounded-full opacity-20 blur-md ${getColorClass(color)}`}
        style={{ transform: "scale(1.35)" }}
      />
      <div
        className={`absolute inset-0 rounded-full opacity-70 ${getColorClass(color)}`}
        style={{ transform: "scale(1.15)" }}
      />
      <div className={`relative z-10 ${getIconSizeClass(size)} ${getIconColorClass(color)}`}>
        <Icon strokeWidth={1.5} />
      </div>
    </motion.div>
  )
}

function getSizeClass(size: string) {
  switch (size) {
    case "sm":
      return "h-8 w-8"
    case "lg":
      return "h-16 w-16"
    case "md":
    default:
      return "h-12 w-12"
  }
}

function getIconSizeClass(size: string) {
  switch (size) {
    case "sm":
      return "h-4 w-4"
    case "lg":
      return "h-8 w-8"
    case "md":
    default:
      return "h-6 w-6"
  }
}

function getColorClass(color: string) {
  switch (color) {
    case "blue":
      return "bg-blue-500"
    case "green":
      return "bg-green-500"
    case "red":
      return "bg-red-500"
    case "yellow":
      return "bg-yellow-500"
    case "purple":
      return "bg-purple-500"
    case "pink":
      return "bg-pink-500"
    case "indigo":
      return "bg-indigo-500"
    case "teal":
      return "bg-teal-500"
    case "orange":
      return "bg-orange-500"
    default:
      return "bg-blue-500"
  }
}

function getIconColorClass(color: string) {
  return "text-white"
}
