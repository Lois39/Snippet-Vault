import { ComponentDetail } from "@/components/component-detail"
import { ExpandingCard } from "@/components/examples/cards/expanding-card"

export default function ExpandingCardPage() {
  return (
    <ComponentDetail
      title="Expanding Card"
      description="A card component that expands to reveal additional content when clicked."
      component={<ExpandingCard />}
      snippet={`"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronDown } from 'lucide-react'

interface ExpandingCardProps {
  title: string
  description: string
  content: React.ReactNode
  image: string
}

export function ExpandingCard() {
  const cards: ExpandingCardProps[] = [
    {
      title: "Mountain Retreat",
      description: "A peaceful getaway in the mountains",
      image: "/placeholder.svg?height=400&width=600",
      content: (
        <div className="space-y-4">
          <p>
            Nestled in the heart of the mountains, this retreat offers a perfect escape from the hustle and bustle of
            city life. Wake up to the sound of birds chirping and enjoy breathtaking views of the surrounding peaks.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium">Amenities</h4>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
                <li>Private hot tub</li>
                <li>Fully equipped kitchen</li>
                <li>Fireplace</li>
                <li>Hiking trails</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium">Details</h4>
              <ul className="mt-2 space-y-1 text-sm">
                <li>
                  <span className="font-medium">Sleeps:</span> 4 guests
                </li>
                <li>
                  <span className="font-medium">Bedrooms:</span> 2
                </li>
                <li>
                  <span className="font-medium">Bathrooms:</span> 2
                </li>
                <li>
                  <span className="font-medium">Price:</span> $250/night
                </li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Beachfront Villa",
      description: "Luxury living with ocean views",
      image: "/placeholder.svg?height=400&width=600",
      content: (
        <div className="space-y-4">
          <p>
            Experience the ultimate luxury in this stunning beachfront villa. Fall asleep to the sound of waves and wake
            up to panoramic ocean views. Direct beach access allows you to enjoy the sand and surf whenever you want.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium">Amenities</h4>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
                <li>Infinity pool</li>
                <li>Outdoor kitchen</li>
                <li>Private beach access</li>
                <li>Home theater</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium">Details</h4>
              <ul className="mt-2 space-y-1 text-sm">
                <li>
                  <span className="font-medium">Sleeps:</span> 8 guests
                </li>
                <li>
                  <span className="font-medium">Bedrooms:</span> 4
                </li>
                <li>
                  <span className="font-medium">Bathrooms:</span> 3.5
                </li>
                <li>
                  <span className="font-medium">Price:</span> $500/night
                </li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
    {
      title: "Urban Loft",
      description: "Modern living in the heart of the city",
      image: "/placeholder.svg?height=400&width=600",
      content: (
        <div className="space-y-4">
          <p>
            This stylish urban loft puts you right in the center of the action. With restaurants, shops, and
            entertainment just steps away, you'll never run out of things to do. The modern design and high-end finishes
            make this a truly special place to stay.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium">Amenities</h4>
              <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
                <li>Rooftop terrace</li>
                <li>Smart home features</li>
                <li>Fitness center</li>
                <li>Concierge service</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium">Details</h4>
              <ul className="mt-2 space-y-1 text-sm">
                <li>
                  <span className="font-medium">Sleeps:</span> 2 guests
                </li>
                <li>
                  <span className="font-medium">Bedrooms:</span> 1
                </li>
                <li>
                  <span className="font-medium">Bathrooms:</span> 1
                </li>
                <li>
                  <span className="font-medium">Price:</span> $300/night
                </li>
              </ul>
            </div>
          </div>
        </div>
      ),
    },
  ]

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index)
  }

  return (
    <div className="w-full max-w-3xl space-y-4">
      {cards.map((card, index) => (
        <motion.div
          key={index}
          className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800"
          initial={{ height: "auto" }}
          animate={{
            height: expandedIndex === index ? "auto" : "120px",
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          <div
            className={\`relative h-full cursor-pointer transition-all \${expandedIndex === index ? "pb-6" : ""}\`}
            onClick={() => toggleExpand(index)}
          >
            <div className="flex h-[120px] items-center overflow-hidden">
              <div className="h-full w-1/3">
                <img src={card.image || "/placeholder.svg"} alt={card.title} className="h-full w-full object-cover" />
              </div>
              <div className="flex w-2/3 flex-col justify-between p-4">
                <div>
                  <h3 className="text-lg font-medium">{card.title}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">{card.description}</p>
                </div>
                <motion.div
                  animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-4 right-4"
                >
                  <ChevronDown className="h-5 w-5 text-gray-500" />
                </motion.div>
              </div>
            </div>
              />
                </motion.div>
              </div>
            </div>
            {expandedIndex === index && <div className="p-4 pt-0">{card.content}</div>}
          </div>
        </motion.div>
      ))}
    </div>
  )
}`}
    />
  )
}
