import { AnimatedToast } from "@/components/examples/toasts/animated-toast"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { X, Check, AlertTriangle, Info, AlertCircle } from 'lucide-react'
import { GlowingIcon } from "@/components/glowing-icon"

interface Toast {
  id: string
  title: string
  description: string
  type: "success" | "error" | "info" | "warning"
}

export function AnimatedToast() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = (type: "success" | "error" | "info" | "warning") => {
    const newToast: Toast = {
      id: Date.now().toString(),
      title: \`\${type.charAt(0).toUpperCase() + type.slice(1)} Toast\`,
      description: \`This is a \${type} toast notification with a message.\`,
      type,
    }

    setToasts((prev) => [newToast, ...prev].slice(0, 3))

    // Auto remove after 5 seconds
    setTimeout(() => {
      removeToast(newToast.id)
    }, 5000)
  }

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  const getToastIcon = (type: "success" | "error" | "info" | "warning") => {
    switch (type) {
      case "success":
        return Check
      case "error":
        return AlertCircle
      case "info":
        return Info
      case "warning":
        return AlertTriangle
    }
  }

  const getToastColor = (type: "success" | "error" | "info" | "warning") => {
    switch (type) {
      case "success":
        return "bg-green-100 dark:bg-green-900/20 border-green-500"
      case "error":
        return "bg-red-100 dark:bg-red-900/20 border-red-500"
      case "info":
        return "bg-blue-100 dark:bg-blue-900/20 border-blue-500"
      case "warning":
        return "bg-amber-100 dark:bg-amber-900/20 border-amber-500"
    }
  }

  const animations = [
    {
      name: "slide",
      initial: { opacity: 0, x: 50 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: 100 },
    },
    {
      name: "fade",
      initial: { opacity: 0, scale: 0.8 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: 0.8 },
    },
    {
      name: "flip",
      initial: { opacity: 0, rotateX: 90 },
      animate: { opacity: 1, rotateX: 0 },
      exit: { opacity: 0, rotateX: 90 },
    },
  ]

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-2">
        <Button onClick={() => addToast("success")} variant="outline" className="border-green-500">
          Success
        </Button>
        <Button onClick={() => addToast("error")} variant="outline" className="border-red-500">
          Error
        </Button>
        <Button onClick={() => addToast("info")} variant="outline" className="border-blue-500">
          Info
        </Button>
        <Button onClick={() => addToast("warning")} variant="outline" className="border-amber-500">
          Warning
        </Button>
      </div>

      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-80">
        <AnimatePresence>
          {toasts.map((toast, index) => {
            const animation = animations[index % animations.length]
            const Icon = getToastIcon(toast.type)

            return (
              <motion.div
                key={toast.id}
                initial={animation.initial}
                animate={animation.animate}
                exit={animation.exit}
                transition={{ type: "spring", damping: 20, stiffness: 300 }}
                className={\`relative p-4 rounded-lg shadow-lg border-2 backdrop-blur-sm \${getToastColor(toast.type)}\`}
                style={{ zIndex: 100 - index }}
              >
                <div className="flex items-start gap-3">
                  <GlowingIcon icon={Icon} color={toast.type} size="sm" pulse />
                  <div className="flex-1">
                    <h4 className="font-medium">{toast.title}</h4>
                    <p className="text-sm opacity-80">{toast.description}</p>
                  </div>
                  <button onClick={() => removeToast(toast.id)} className="text-muted-foreground hover:text-foreground">
                    <X className="h-4 w-4" />
                  </button>
                </div>
                
                {/* Progress bar */}
                <motion.div
                  className="absolute bottom-0 left-0 h-1 bg-gradient"
                  initial={{ width: "100%" }}
                  animate={{ width: "0%" }}
                  transition={{ duration: 5, ease: "linear" }}
                />
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}`

export default function AnimatedToastPage() {
  return (
    <ComponentDetail
      title="Animated Toast"
      description="Toast notifications with various entrance and exit animations, creating a dynamic and engaging user experience."
      component={<AnimatedToast />}
      code={code}
      usage="Use these toasts to provide feedback to users about actions they've taken or important information they need to know. The variety of animations keeps the UI fresh and engaging, especially when multiple notifications appear in sequence."
    />
  )
}
