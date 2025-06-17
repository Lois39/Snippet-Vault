"use client"

import { useState } from "react"
import { EmojiAlert } from "@/components/examples/alerts/emoji-alert"
import { ComponentDetail } from "@/components/component-detail"
import { Button } from "@/components/ui/button"

const code = `"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from 'lucide-react'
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
          className={cn(
            "w-full max-w-md rounded-lg border-l-4 p-4 shadow-md",
            getColors(type)
          )}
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
}`

export default function EmojiAlertPage() {
  const [alerts, setAlerts] = useState<{ id: number; type: "success" | "warning" | "error" | "info" }[]>([
    { id: 1, type: "success" },
  ])
  const [nextId, setNextId] = useState(2)

  const addAlert = (type: "success" | "warning" | "error" | "info") => {
    setAlerts((prev) => [...prev, { id: nextId, type }])
    setNextId((prev) => prev + 1)
  }

  const removeAlert = (id: number) => {
    setAlerts((prev) => prev.filter((alert) => alert.id !== id))
  }

  const getAlertProps = (type: "success" | "warning" | "error" | "info") => {
    switch (type) {
      case "success":
        return {
          title: "Success!",
          message: "Your changes have been saved successfully.",
        }
      case "warning":
        return {
          title: "Warning",
          message: "This action might have unexpected consequences.",
        }
      case "error":
        return {
          title: "Error",
          message: "There was a problem processing your request.",
        }
      case "info":
        return {
          title: "Information",
          message: "Here's something you might want to know.",
        }
    }
  }

  return (
    <ComponentDetail
      title="Emoji Alert"
      description="Alert components enhanced with expressive emojis for better communication and visual appeal."
      component={
        <div className="w-full space-y-6">
          <div className="flex flex-wrap gap-2 justify-center">
            <Button onClick={() => addAlert("success")} variant="outline" className="border-green-500">
              Success
            </Button>
            <Button onClick={() => addAlert("warning")} variant="outline" className="border-amber-500">
              Warning
            </Button>
            <Button onClick={() => addAlert("error")} variant="outline" className="border-red-500">
              Error
            </Button>
            <Button onClick={() => addAlert("info")} variant="outline" className="border-blue-500">
              Info
            </Button>
          </div>

          <div className="space-y-3">
            {alerts.map((alert) => (
              <EmojiAlert
                key={alert.id}
                type={alert.type}
                {...getAlertProps(alert.type)}
                onClose={() => removeAlert(alert.id)}
              />
            ))}
          </div>
        </div>
      }
      code={code}
      usage="Use these alerts to provide feedback to users about actions they've taken or important information they need to know. The emojis help convey the message's tone and improve visual scanning."
    />
  )
}
