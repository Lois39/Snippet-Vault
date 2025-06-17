import { ThreeDModal } from "@/components/examples/modals/3d-modal"
import { ComponentDetail } from "@/components/component-detail"
import { Button } from "@/components/ui/button"

const code = `"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from 'lucide-react'
import { Button } from "@/components/ui/button"

interface ThreeDModalProps {
  title: string
  description: string
  trigger: React.ReactNode
}

export function ThreeDModal({ title, description, trigger }: ThreeDModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    setMousePosition({ x, y })
  }

  return (
    <>
      <div onClick={() => setIsOpen(true)}>{trigger}</div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center perspective-1000">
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
              className="relative w-full max-w-md"
              initial={{ opacity: 0, rotateX: 45, rotateY: -15, scale: 0.8 }}
              animate={{ 
                opacity: 1, 
                rotateX: 0, 
                rotateY: 0, 
                scale: 1,
                transition: {
                  type: "spring",
                  damping: 15,
                  stiffness: 200,
                }
              }}
              exit={{ 
                opacity: 0, 
                rotateX: 45, 
                rotateY: -15, 
                scale: 0.8,
                transition: { duration: 0.3 }
              }}
              onMouseMove={handleMouseMove}
              style={{
                transformStyle: "preserve-3d",
                rotateX: mousePosition.y * 0.01,
                rotateY: mousePosition.x * 0.01,
              }}
            >
              <div className="bg-background rounded-lg shadow-lg overflow-hidden border-2 border-primary/20">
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
                  
                  {/* 3D elements */}
                  <div className="mt-4 grid grid-cols-2 gap-4">
                    <motion.div 
                      className="h-20 bg-gradient rounded-lg flex items-center justify-center text-white"
                      style={{
                        transformStyle: "preserve-3d",
                        transform: "translateZ(20px)",
                      }}
                    >
                      Element 1
                    </motion.div>
                    <motion.div 
                      className="h-20 bg-secondary rounded-lg flex items-center justify-center text-white"
                      style={{
                        transformStyle: "preserve-3d",
                        transform: "translateZ(40px)",
                      }}
                    >
                      Element 2
                    </motion.div>
                  </div>
                </div>

                {/* Footer */}
                <motion.div 
                  className="flex justify-end gap-2 p-4 border-t"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: "translateZ(10px)",
                  }}
                >
                  <Button variant="outline" onClick={() => setIsOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsOpen(false)}>Confirm</Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}`

export default function ThreeDModalPage() {
  return (
    <ComponentDetail
      title="3D Modal"
      description="A modal with 3D perspective and rotation effects that respond to mouse movement."
      component={
        <div className="flex flex-col items-center gap-4">
          <ThreeDModal
            title="3D Modal"
            description="This modal features 3D perspective and rotation effects that respond to mouse movement. The layered elements create depth and visual interest, making the modal feel more interactive and engaging."
            trigger={<Button>Open 3D Modal</Button>}
          />
          <p className="text-sm text-muted-foreground">
            Click the button to open the modal, then move your mouse over it to see the 3D effect
          </p>
        </div>
      }
      code={code}
      usage="Use this component for feature highlights, product showcases, or any modal that benefits from an eye-catching presentation. The 3D effect creates a memorable and engaging user experience that draws attention to important content."
    />
  )
}
