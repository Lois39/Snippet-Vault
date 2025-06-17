"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"

export function LoadingButton() {
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState(0)

  const handleClick = () => {
    setIsLoading(true)
    setProgress(0)

    // Simulate progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsLoading(false)
            setProgress(0)
          }, 500)
          return 100
        }
        return prev + 5
      })
    }, 100)
  }

  return (
    <Button
      onClick={handleClick}
      disabled={isLoading}
      className="relative overflow-hidden px-6 py-3 min-w-[150px]"
      size="lg"
    >
      <span className={`transition-opacity ${isLoading ? "opacity-0" : "opacity-100"}`}>Click Me</span>

      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="h-5 w-5 animate-spin" />
        </div>
      )}

      {isLoading && (
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-primary-foreground/50"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
        />
      )}
    </Button>
  )
}
