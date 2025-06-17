import { StackedToast } from "@/components/examples/toasts/stacked-toast"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { X } from 'lucide-react'

interface Toast {
  id: string
  title: string
  description: string
  type: "success" | "error" | "info"
}

export function StackedToast() {
  const [toasts, setToasts] = useState<Toast[]>([])

  const addToast = (type: "success" | "error" | "info") => {
    const newToast: Toast = {
      id: Date.now().toString(),
      title: \`\${type.charAt(0).toUpperCase() + type.slice(1)} Toast\`,
      description: \`This is a \${type} toast notification with a message.\`,
      type,
    }
    
    setToasts(prev => [newToast, ...prev].slice(0, 3))
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      removeToast(newToast.id)
    }, 5000)
  }

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }

  const getToastIcon = (type: "success" | "error" | "info") => {
    switch (type) {
      case "success":
        return "✅"
      case "error":
        return "❌"
      case "info":
        return "ℹ️"
    }
  }

  const getToastColor = (type: "success" | "error" | "info") => {
    switch (type) {
      case "success":
        return "bg-green-100 dark:bg-green-900/20 border-green-500"
      case "error":
        return "bg-red-100 dark:bg-red-900/20 border-red-500"
      case "info":
        return "bg-blue-100 dark:bg-blue-900/20 border-blue-500"
    }
  }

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
      </div>
      
      <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 w-80">
        <AnimatePresence>
          {toasts.map((toast, index) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.8 }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
                transition: { type: "spring", damping: 20, stiffness: 300 }
              }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
              className={\`relative p-4 rounded-lg shadow-lg border \${getToastColor(toast.type)}\`}
              style={{ zIndex: 100 - index }}
            >
              <div className="flex items-start gap-3">
                <div className="text-xl">{getToastIcon(toast.type)}</div>
                <div className="flex-1">
                  <h4 className="font-medium">{toast.title}</h4>
                  <p className="text-sm opacity-80">{toast.description}</p>
                </div>
                <button 
                  onClick={() => removeToast(toast.id)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}`

export default function StackedToastPage() {
  return (
    <ComponentDetail
      title="Stacked Toast"
      description="Toast notifications that stack with a vertical offset and fade animations, providing a clean way to display multiple notifications."
      component={<StackedToast />}
      code={code}
      usage="Use this component for displaying success messages, errors, or informational alerts in your application. The stacked design ensures multiple notifications are visible without overwhelming the UI."
    />
  )
}
