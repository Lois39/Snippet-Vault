"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion, AnimatePresence, useDragControls, type PanInfo } from "framer-motion"
import { X, GripVertical } from "lucide-react"
import { Button } from "@/components/ui/button"

interface DraggableModalProps {
  title: string
  description: string
  trigger: React.ReactNode
}

export function DraggableModal({ title, description, trigger }: DraggableModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const dragControls = useDragControls()
  const constraintsRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)

  const handleDragStart = () => {
    setIsDragging(true)
  }

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false)
  }

  return (
    <>
      <div onClick={() => setIsOpen(true)}>{trigger}</div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden" ref={constraintsRef}>
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !isDragging && setIsOpen(false)}
            />

            {/* Modal */}
            <motion.div
              drag
              dragControls={dragControls}
              dragListener={false}
              dragMomentum={false}
              dragConstraints={constraintsRef}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              className="relative bg-background rounded-lg shadow-lg w-full max-w-md overflow-hidden"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                  type: "spring",
                  damping: 20,
                  stiffness: 300,
                },
              }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
              {/* Header with drag handle */}
              <div
                className="flex items-center justify-between p-4 border-b cursor-move"
                onPointerDown={(e) => {
                  dragControls.start(e)
                  e.preventDefault()
                }}
              >
                <div className="flex items-center gap-2">
                  <GripVertical className="h-4 w-4 text-muted-foreground" />
                  <h2 className="text-xl font-semibold">{title}</h2>
                </div>
                <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setIsOpen(false)}>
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
}
