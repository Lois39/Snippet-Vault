"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { categoryComponents } from "@/lib/component-data"
import { cn } from "@/lib/utils"
import { GlowingIcon } from "@/components/glowing-icon"

export default function CategoryPage({ params }: { params: { category: string } }) {
  const components = categoryComponents[params.category] || []
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div className="space-y-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-3 capitalize">{params.category}</h1>
        <p className="text-muted-foreground text-lg">
          Explore our collection of unique {params.category} components with custom animations and styles
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {components.map((component, index) => (
          <Link key={component.slug} href={`/components/${params.category}/${component.slug}`}>
            <motion.div
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              whileHover={{ y: -5 }}
              className="h-full"
            >
              <Card
                className={cn(
                  "h-full overflow-hidden border-2 transition-all duration-300",
                  hoveredIndex === index ? "border-primary/50 shadow-lg" : "border-muted",
                )}
              >
                <div className="h-2 w-full bg-gradient" />
                <div className="p-6">
                  <div className="aspect-video rounded-lg bg-muted/30 flex items-center justify-center mb-4">
                    <GlowingIcon
                      icon={component.icon}
                      color={component.color}
                      size="lg"
                      pulse={hoveredIndex === index}
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{component.name}</h3>
                  <p className="text-muted-foreground">{component.description}</p>
                </div>
              </Card>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  )
}
