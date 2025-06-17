"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, AlertTriangle, Info, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type BannerType = "info" | "warning" | "success"

interface SlideBannerProps {
  type?: BannerType
  title: string
  message: string
  position?: "top" | "bottom"
  onClose?: () => void
}

export function SlideBanner({ type = "info", title, message, position = "top", onClose }: SlideBannerProps) {
  const [isVisible, setIsVisible] = useState(true)

  const handleClose = () => {
    setIsVisible(false)
    if (onClose) {
      setTimeout(onClose, 500)
    }
  }

  const getBannerStyles = () => {
    switch (type) {
      case "info":
        return "bg-blue-500 text-white"
      case "warning":
        return "bg-amber-500 text-white"
      case "success":
        return "bg-green-500 text-white"
    }
  }

  const getBannerIcon = () => {
    switch (type) {
      case "info":
        return <Info className="h-5 w-5" />
      case "warning":
        return <AlertTriangle className="h-5 w-5" />
      case "success":
        return <CheckCircle className="h-5 w-5" />
    }
  }

  return (
    <div className="relative w-full">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className={cn(
              "w-full p-4 shadow-lg flex items-center justify-between",
              getBannerStyles(),
              position === "top" ? "rounded-b-lg" : "rounded-t-lg",
            )}
            initial={{ y: position === "top" ? -100 : 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: position === "top" ? -100 : 100, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
          >
            <div className="flex items-center gap-3">
              {getBannerIcon()}
              <div>
                <h4 className="font-medium">{title}</h4>
                <p className="text-sm opacity-90">{message}</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={handleClose} className="text-white hover:bg-white/20">
              <X className="h-4 w-4" />
              <span className="sr-only">Close</span>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
