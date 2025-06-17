"use client"

import { useState } from "react"
import { motion, type PanInfo, useMotionValue, useTransform } from "framer-motion"
import { AlertCircle, CheckCircle, Info } from "lucide-react"
import { cn } from "@/lib/utils"

type AlertType = "info" | "warning" | "success"

interface SwipeDismissProps {
  type?: AlertType
  title: string
  message: string
  onDismiss?: () => void
}

export function SwipeDismiss({ type = "info", title, message, onDismiss }: SwipeDismissProps) {
  const [isDismissed, setIsDismissed] = useState(false)
  const x = useMotionValue(0)
  const opacity = useTransform(x, [-200, 0, 200], [0, 1, 0])
  const scale = useTransform(x, [-200, 0, 200], [0.8, 1, 0.8])

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 100) {
      setIsDismissed(true)
      if (onDismiss) {
        setTimeout(onDismiss, 300)
      }
    }
  }

  const getAlertStyles = () => {
    switch (type) {
      case "info":
        return "bg-blue-100 dark:bg-blue-900/20 border-blue-500"
      case "warning":
        return "bg-amber-100 dark:bg-amber-900/20 border-amber-500"
      case "success":
        return "bg-green-100 dark:bg-green-900/20 border-green-500"
    }
  }

  const getAlertIcon = () => {
    switch (type) {
      case "info":
        return <Info className="h-5 w-5 text-blue-500" />
      case "warning":
        return <AlertCircle className="h-5 w-5 text-amber-500" />
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />
    }
  }

  if (isDismissed) {
    return null
  }

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={handleDragEnd}
      style={{ x, opacity, scale }}
      className={cn(
        "w-full max-w-md rounded-lg border-l-4 p-4 shadow-md cursor-grab active:cursor-grabbing",
        getAlertStyles(),
      )}
      whileTap={{ cursor: "grabbing" }}
    >
      <div className="flex items-start">
        <div className="mr-3">{getAlertIcon()}</div>
        <div className="flex-1">
          <h4 className="font-medium">{title}</h4>
          <p className="mt-1 text-sm opacity-90">{message}</p>
        </div>
      </div>
      <div className="mt-2 text-xs text-center text-muted-foreground">Swipe to dismiss</div>
    </motion.div>
  )
}
