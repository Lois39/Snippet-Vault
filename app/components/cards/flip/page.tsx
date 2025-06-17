import { FlipCard } from "@/components/examples/cards/flip-card"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Sparkles, ArrowLeft } from 'lucide-react'

export function FlipCard() {
  const [isFlipped, setIsFlipped] = useState(false)

  const flipCard = () => {
    setIsFlipped(!isFlipped)
  }

  return (
    <div className="perspective-1000 w-full max-w-md h-[300px]">
      <motion.div
        className="relative w-full h-full"
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front of card */}
        <Card
          className="absolute w-full h-full backface-hidden border-2 border-primary/20"
          style={{ backfaceVisibility: "hidden" }}
        >
          <CardContent className="p-6 flex flex-col items-center justify-center h-full space-y-4 text-center">
            <div className="h-20 w-20 rounded-full bg-primary/20 flex items-center justify-center">
              <Sparkles className="h-10 w-10 text-primary" />
            </div>
            <h3 className="text-xl font-bold">Flip Card</h3>
            <p className="text-muted-foreground">
              Click the button below to reveal more information on the back of this card.
            </p>
            <Button onClick={flipCard}>Flip Card</Button>
          </CardContent>
        </Card>

        {/* Back of card */}
        <Card
          className="absolute w-full h-full backface-hidden border-2 border-primary/20"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <CardContent className="p-6 flex flex-col items-center justify-center h-full space-y-4 text-center">
            <h3 className="text-xl font-bold">Card Details</h3>
            <p className="text-muted-foreground">
              This is the back of the card. You can include additional information, details, or actions here.
            </p>
            <ul className="text-sm text-left space-y-2">
              <li>• Perfect for revealing additional content</li>
              <li>• Great for product details or features</li>
              <li>• Saves space in your UI</li>
            </ul>
            <Button variant="outline" onClick={flipCard} className="mt-4">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Flip Back
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}`

export default function FlipCardPage() {
  return (
    <ComponentDetail
      title="Flip Card"
      description="A card that flips to reveal content on the back side, perfect for showcasing additional information."
      component={<FlipCard />}
      code={code}
      usage="Use this component for product cards, team member profiles, or any situation where you want to reveal additional information without taking up extra space."
    />
  )
}
