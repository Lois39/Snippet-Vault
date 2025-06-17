import { MorphingCard } from "@/components/examples/cards/morphing-card"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Zap, User, Calendar, MessageSquare, BarChart } from 'lucide-react'

type CardMode = "default" | "stats" | "profile" | "calendar"

export function MorphingCard() {
  const [mode, setMode] = useState<CardMode>("default")

  const shapes = {
    default: "rounded-lg",
    stats: "rounded-3xl",
    profile: "rounded-full",
    calendar: "rounded-lg",
  }

  const icons = {
    default: Zap,
    stats: BarChart,
    profile: User,
    calendar: Calendar,
  }

  const CurrentIcon = icons[mode]

  return (
    <div className="w-full max-w-md">
      <motion.div
        layout
        transition={{
          layout: { type: "spring", damping: 20, stiffness: 300 },
        }}
      >
        <Card
          className={\`overflow-hidden border-2 border-primary/20 transition-all duration-500 \${shapes[mode]}\`}
        >
          <motion.div
            layout
            className="bg-gradient h-2 w-full"
            animate={{
              height: mode === "profile" ? "100%" : "0.5rem",
              opacity: mode === "profile" ? 0.2 : 1,
            }}
          />
          <CardContent className="p-6 relative">
            <motion.div layout className="flex flex-col space-y-4">
              <motion.div
                layout
                className="flex items-center gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <motion.div
                  layout
                  className={\`rounded-full bg-primary/20 flex items-center justify-center \${
                    mode === "profile" ? "h-20 w-20" : "h-12 w-12"
                  }\`}
                >
                  <CurrentIcon className={\`\${mode === "profile" ? "h-10 w-10" : "h-6 w-6"} text-primary\`} />
                </motion.div>
                <motion.div layout>
                  <motion.h3 layout className="text-xl font-bold">
                    Morphing Card
                  </motion.h3>
                  <motion.p layout className="text-muted-foreground">
                    {mode === "default" && "This card morphs between different shapes and content"}
                    {mode === "stats" && "View your analytics and statistics"}
                    {mode === "profile" && "User profile and settings"}
                    {mode === "calendar" && "Upcoming events and schedule"}
                  </motion.p>
                </motion.div>
              </motion.div>

              {mode === "stats" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="bg-muted/50 rounded-lg p-3">
                    <div className="text-sm font-medium">Views</div>
                    <div className="text-2xl font-bold">2.4K</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3">
                    <div className="text-sm font-medium">Likes</div>
                    <div className="text-2xl font-bold">1.8K</div>
                  </div>
                </motion.div>
              )}

              {mode === "calendar" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between items-center py-2 border-b">
                    <span>Team Meeting</span>
                    <span className="text-sm text-muted-foreground">9:00 AM</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b">
                    <span>Project Review</span>
                    <span className="text-sm text-muted-foreground">11:30 AM</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span>Client Call</span>
                    <span className="text-sm text-muted-foreground">2:00 PM</span>
                  </div>
                </motion.div>
              )}

              {mode === "profile" && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-primary" />
                    <span>john.doe@example.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>Joined April 2023</span>
                  </div>
                </motion.div>
              )}

              <motion.div layout className="flex flex-wrap gap-2 pt-2">
                <Button
                  size="sm"
                  variant={mode === "default" ? "default" : "outline"}
                  onClick={() => setMode("default")}
                >
                  Default
                </Button>
                <Button
                  size="sm"
                  variant={mode === "stats" ? "default" : "outline"}
                  onClick={() => setMode("stats")}
                >
                  Stats
                </Button>
                <Button
                  size="sm"
                  variant={mode === "profile" ? "default" : "outline"}
                  onClick={() => setMode("profile")}
                >
                  Profile
                </Button>
                <Button
                  size="sm"
                  variant={mode === "calendar" ? "default" : "outline"}
                  onClick={() => setMode("calendar")}
                >
                  Calendar
                </Button>
              </motion.div>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}`

export default function MorphingCardPage() {
  return (
    <ComponentDetail
      title="Morphing Card"
      description="A card that morphs between different shapes and content types with smooth layout animations."
      component={<MorphingCard />}
      code={code}
      usage="Use this component for multi-purpose UI elements that need to display different types of content based on user interaction. Perfect for dashboards, profile pages, or any context where space is limited but multiple views are needed."
    />
  )
}
