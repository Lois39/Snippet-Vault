import { SplitModal } from "@/components/examples/modals/split-modal"
import { ComponentDetail } from "@/components/component-detail"
import { Button } from "@/components/ui/button"

const code = `"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from 'lucide-react'
import { Button } from "@/components/ui/button"

interface SplitModalProps {
  title: string
  description: string
  imageSrc?: string
  trigger: React.ReactNode
}

export function SplitModal({ title, description, imageSrc, trigger }: SplitModalProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div onClick={() => setIsOpen(true)}>{trigger}</div>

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
              className="relative bg-background rounded-lg shadow-lg w-full max-w-4xl overflow-hidden flex flex-col md:flex-row"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                transition: {
                  type: "spring",
                  damping: 25,
                  stiffness: 300,
                }
              }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              {/* Image Section */}
              <motion.div 
                className="w-full md:w-1/2 bg-gradient"
                initial={{ x: -50, opacity: 0 }}
                animate={{ 
                  x: 0, 
                  opacity: 1,
                  transition: {
                    delay: 0.1,
                    type: "spring",
                    damping: 25,
                    stiffness: 300,
                  }
                }}
              >
                {imageSrc ? (
                  <img 
                    src={imageSrc || "/placeholder.svg"} 
                    alt={title} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[200px] md:min-h-[400px] flex items-center justify-center">
                    <span className="text-4xl text-white">✨</span>
                  </div>
                )}
              </motion.div>

              {/* Content Section */}
              <motion.div 
                className="w-full md:w-1/2 p-6 flex flex-col"
                initial={{ x: 50, opacity: 0 }}
                animate={{ 
                  x: 0, 
                  opacity: 1,
                  transition: {
                    delay: 0.2,
                    type: "spring",
                    damping: 25,
                    stiffness: 300,
                  }
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-semibold">{title}</h2>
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

                <div className="flex-1">
                  <p className="text-muted-foreground">{description}</p>
                </div>

                <div className="flex justify-end gap-2 mt-6 pt-4 border-t">
                  <Button variant="outline" onClick={() => setIsOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setIsOpen(false)}>Confirm</Button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}`

export default function SplitModalPage() {
  return (
    <ComponentDetail
      title="Split-screen Modal"
      description="A modal with a split-screen layout featuring an image or gradient on one side and content on the other."
      component={
        <div className="flex flex-col items-center gap-4">
          <SplitModal
            title="Split-screen Modal"
            description="This modal features a split-screen layout with a visual element on the left and content on the right. The split design creates a visually appealing presentation that's perfect for showcasing products, features, or important information. Each side animates separately, creating a dynamic entrance effect."
            trigger={<Button>Open Split Modal</Button>}
          />
          <p className="text-sm text-muted-foreground">Click the button to open the modal</p>
        </div>
      }
      code={code}
      usage="Use this component for product showcases, feature highlights, or any content that benefits from a visual element alongside text. The split layout provides more space for content while maintaining visual interest."
    />
  )
}
