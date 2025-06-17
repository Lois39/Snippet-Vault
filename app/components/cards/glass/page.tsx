import { GlassCard } from "@/components/examples/cards/glass-card"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"

export function GlassCard() {
  return (
    <div className="w-full max-w-md">
      <motion.div
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        <Card className="overflow-hidden border-0 bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-lg shadow-xl dark:from-white/10 dark:to-white/5">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 opacity-30" />
          <CardContent className="p-6 relative z-10">
            <div className="flex flex-col space-y-4">
              <div className="h-12 w-12 rounded-full bg-gradient flex items-center justify-center">
                <span className="text-xl text-white">✨</span>
              </div>
              <h3 className="text-xl font-bold">Glassmorphic Card</h3>
              <p className="text-muted-foreground">
                This card uses a frosted glass effect with blur and transparency to create a modern, elegant look.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <div className="bg-white/20 dark:bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                  <div className="text-sm font-medium">Views</div>
                  <div className="text-2xl font-bold">2.4K</div>
                </div>
                <div className="bg-white/20 dark:bg-white/10 rounded-lg p-3 backdrop-blur-sm">
                  <div className="text-sm font-medium">Likes</div>
                  <div className="text-2xl font-bold">1.8K</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}`

export default function GlassCardPage() {
  return (
    <ComponentDetail
      title="Glassmorphic Card"
      description="A beautiful frosted glass effect card with blur and transparency, perfect for modern UIs."
      component={<GlassCard />}
      code={code}
      usage="Use this component for featured content, pricing cards, or statistics displays. The glass effect works best against colorful or image backgrounds."
    />
  )
}
