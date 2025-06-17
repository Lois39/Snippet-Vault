"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

type AlertType = "success" | "warning" | "error" | "info"

interface EmojiAlertProps {
  type?: AlertType
  title: string
  message: string
  onClose?: () => void
}

export function EmojiAlert({ type = "info", title, message, onClose }: EmojiAlertProps) {
  const [isVisible, setIsVisible] = useState(true)

  const handleClose = () => {
    setIsVisible(false)
    if (onClose) {
      setTimeout(onClose, 300) // Call onClose after exit animation
    }
  }

  const getEmoji = (type: AlertType) => {
    switch (type) {
      case "success":
        return "✅"
      case "warning":
        return "⚠️"
      case "error":
        return "❌"
      case "info":
        return "ℹ️"
    }
  }

  const getColors = (type: AlertType) => {
    switch (type) {
      case "success":
        return "bg-green-100 dark:bg-green-900/30 border-green-500 text-green-800 dark:text-green-200"
      case "warning":
        return "bg-amber-100 dark:bg-amber-900/30 border-amber-500 text-amber-800 dark:text-amber-200"
      case "error":
        return "bg-red-100 dark:bg-red-900/30 border-red-500 text-red-800 dark:text-red-200"
      case "info":
        return "bg-blue-100 dark:bg-blue-900/30 border-blue-500 text-blue-800 dark:text-blue-200"
    }
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ type: "spring", damping: 20, stiffness: 300 }}
          className={cn("w-full max-w-md rounded-lg border-l-4 p-4 shadow-md", getColors(type))}
        >
          <div className="flex items-start">
            <div className="mr-3 text-2xl">{getEmoji(type)}</div>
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
      )}
    </AnimatePresence>
  )
}
