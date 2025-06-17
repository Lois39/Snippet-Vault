import { DraggableModal } from "@/components/examples/modals/draggable-modal"
import { ComponentDetail } from "@/components/component-detail"
import { Button } from "@/components/ui/button"

const code = `"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence, useDragControls, PanInfo } from "framer-motion"
import { X, GripVertical } from 'lucide-react'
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
                }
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

export default function DraggableModalPage() {
  return (
    <ComponentDetail
      title="Draggable Modal"
      description="A modal that can be dragged around the screen, providing a more interactive and flexible user experience."
      component={
        <div className="flex flex-col items-center gap-4">
          <DraggableModal
            title="Draggable Modal"
            description="This modal can be dragged around the screen by clicking and dragging the header. This functionality is particularly useful for complex interfaces where users might want to reference other content while keeping the modal open. Drag the header to move this modal around."
            trigger={<Button>Open Draggable Modal</Button>}
          />
          <p className="text-sm text-muted-foreground">
            Click the button to open the modal, then drag the header to move it
          </p>
        </div>
      }
      code={code}
      usage="Use this component for modals that users might want to reposition, such as tool palettes, configuration panels, or any dialog that benefits from being movable. The draggable behavior gives users more control over their workspace."
    />
  )
}
