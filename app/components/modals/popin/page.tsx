import { PopInModal } from "@/components/examples/modals/pop-in-modal"
import { ComponentDetail } from "@/components/component-detail"
import { Button } from "@/components/ui/button"

const code = `"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from 'lucide-react'
import { Button } from "@/components/ui/button"

interface PopInModalProps {
  title: string
  description: string
  trigger: React.ReactNode
}

export function PopInModal({ title, description, trigger }: PopInModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [clickPosition, setClickPosition] = useState({ x: 0, y: 0 })

  const handleOpen = (e: React.MouseEvent) => {
    // Get click position for animation origin
    const rect = e.currentTarget.getBoundingClientRect()
    setClickPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
    setIsOpen(true)
  }

  return (
    <>
      <div onClick={handleOpen}>{trigger}</div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Modal */}
            <motion.div
              className="relative bg-background rounded-lg shadow-lg w-full max-w-md overflow-hidden"
              initial={{
                opacity: 0,
                scale: 0.8,
                x: clickPosition.x,
                y: clickPosition.y,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                x: 0,
                y: 0,
                transition: {
                  type: "spring",
                  damping: 20,
                  stiffness: 300,
                },
              }}
              exit={{
                opacity: 0,
                scale: 0.8,
                transition: { duration: 0.2 },
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-xl font-semibold">{title}</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  onClick={() => setIsOpen(false)}
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">Close</span>
                </Button>
              </div>

              {/* Content */}
              <div className="p-4">
                <p className="text-muted-foreground">{description}</p>
              </div>

              {/* Footer */}
              <div className="flex justify-end gap-2 p-4 border-t">
                <Button variant="outline" onClick={() => setIsOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setIsOpen(false)}>Confirm</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}`

export default function PopInModalPage() {
  return (
    <ComponentDetail
      title="Pop-in Modal"
      description="A modal that animates from the click position, creating a natural and engaging transition effect."
      component={
        <div className="flex flex-col items-center gap-4">
          <PopInModal
            title="Pop-in Modal"
            description="This modal animates from the position where you clicked the trigger button. The animation creates a natural connection between the trigger and the modal content, making the interaction feel more intuitive and engaging."
            trigger={<Button>Open Modal</Button>}
          />
          <p className="text-sm text-muted-foreground">Click the button to open the modal</p>
        </div>
      }
      code={code}
      usage="Use this component for confirmation dialogs, forms, or any content that benefits from a contextual connection to the triggering element. The animation helps users understand the relationship between their action and the resulting modal."
    />
  )
}
