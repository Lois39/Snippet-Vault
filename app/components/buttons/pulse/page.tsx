import { PulseButton } from "@/components/examples/buttons/pulse-button"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Zap } from 'lucide-react'

export function PulseButton() {
  const [isPulsing, setIsPulsing] = useState(false)
  const [clickCount, setClickCount] = useState(0)

  const handleClick = () => {
    setIsPulsing(true)
    setClickCount((prev) => prev + 1)
    
    // Reset pulsing state after animation completes
    setTimeout(() => {
      setIsPulsing(false)
    }, 1000)
  }

  return (
    <div className="relative">
      <Button
        onClick={handleClick}
        className="relative px-6 py-3 text-base overflow-visible bg-gradient hover:saturate-150"
        size="lg"
      >
        <Zap className="mr-2 h-5 w-5" />
        Pulse Button {clickCount > 0 && \`(\${clickCount})\`}
        
        <AnimatePresence>
          {isPulsing && (
            <>
              {/* Inner pulse */}
              <motion.span
                initial={{ opacity: 0.8, scale: 1 }}
                animate={{ opacity: 0, scale: 1.5 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8 }}
                className="absolute inset-0 rounded-md bg-primary"
              />
              
              {/* Outer pulse */}
              <motion.span
                initial={{ opacity: 0.5, scale: 1 }}
                animate={{ opacity: 0, scale: 2 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className="absolute inset-0 rounded-md bg-primary"
              />
            </>
          )}
        </AnimatePresence>
      </Button>
      
      {/* Permanent subtle pulse effect */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.span
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.2, 0.3, 0.2],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 rounded-md bg-primary"
        />
      </div>
    </div>
  )
}`

export default function PulseButtonPage() {
  return (
    <ComponentDetail
      title="Pulse Button"
      description="A button with pulsing animation effects that create visual interest and draw attention."
      component={<PulseButton />}
      code={code}
      usage="Use this component for important call-to-action buttons or notifications that need to draw attention. The pulsing effect creates a sense of urgency and importance."
    />
  )
}
