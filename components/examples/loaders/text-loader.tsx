"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface TextLoaderProps {
  text?: string
  dotCount?: number
  speed?: number
}

export function TextLoader({ text = "Loading", dotCount = 3, speed = 500 }: TextLoaderProps) {
  const [dots, setDots] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev >= dotCount ? 0 : prev + 1))
    }, speed)

    return () => clearInterval(interval)
  }, [dotCount, speed])

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="text-2xl font-bold">
        {text}
        <span className="inline-block w-16">
          {Array.from({ length: dots }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              .
            </motion.span>
          ))}
        </span>
      </div>

      <div className="flex gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="h-3 w-3 rounded-full bg-gradient"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1,
              repeat: Number.POSITIVE_INFINITY,
              delay: i * 0.2,
            }}
          />
        ))}
      </div>
    </div>
  )
}
