import { ComponentDetail } from "@/components/component-detail"
import { ParallaxScroll } from "@/components/examples/unique/parallax-scroll"

export default function ParallaxScrollPage() {
  return (
    <ComponentDetail
      title="Parallax Scroll"
      description="A modern parallax scrolling effect with multiple layers moving at different speeds as the user scrolls down the page."
      component={<ParallaxScroll />}
      snippet={`"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { cn } from "@/lib/utils"

export function ParallaxScroll() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [containerHeight, setContainerHeight] = useState(0)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  useEffect(() => {
    if (containerRef.current) {
      setContainerHeight(containerRef.current.scrollHeight)
    }
  }, [])

  const sections = [
    {
      title: "Parallax Scrolling",
      description: "A modern scrolling effect with multiple layers moving at different speeds.",
      color: "from-blue-500 to-purple-500",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Smooth Animations",
      description: "Elements animate in as you scroll down the page.",
      color: "from-pink-500 to-orange-500",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Responsive Design",
      description: "Looks great on all devices, from mobile to desktop.",
      color: "from-green-500 to-teal-500",
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      title: "Easy to Customize",
      description: "Adapt this component to fit your brand and content needs.",
      color: "from-yellow-500 to-red-500",
      image: "/placeholder.svg?height=400&width=600",
    },
  ]

  return (
    <div
      ref={containerRef}
      className="relative h-[200vh] w-full overflow-hidden bg-gray-950 text-white"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background gradient that changes with scroll */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-950"
          style={{
            opacity: useTransform(scrollYProgress, [0, 1], [1, 0]),
          }}
        />

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-2 w-2 rounded-full bg-white opacity-30"
              style={{
                left: \`\${Math.random() * 100}%\`,
                top: \`\${Math.random() * 100}%\`,
                scale: useTransform(
                  scrollYProgress,
                  [0, 1],
                  [0.5 + Math.random() * 0.5, 1 + Math.random() * 1.5]
                ),
                opacity: useTransform(
                  scrollYProgress,
                  [0, 1],
                  [0.1 + Math.random() * 0.3, 0.2 + Math.random() * 0.5]
                ),
              }}
            />
          ))}
        </div>

        {/* Content sections */}
        <div className="relative h-full">
          {sections.map((section, index) => {
            // Calculate the progress range for this section
            const sectionStart = index / sections.length
            const sectionEnd = (index + 1) / sections.length
            
            // Transform values based on scroll position within this section
            const sectionProgress = useTransform(
              scrollYProgress,
              [sectionStart, sectionEnd],
              [0, 1]
            )
            
            const opacity = useTransform(
              sectionProgress,
              [0, 0.2, 0.8, 1],
              [0, 1, 1, 0]
            )
            
            const y = useTransform(
              sectionProgress,
              [0, 0.2, 0.8, 1],
              [100, 0, 0, -100]
            )
            
            const scale = useTransform(
              sectionProgress,
              [0, 0.2, 0.8, 1],
              [0.8, 1, 1, 0.8]
            )

            const imageX = useTransform(
              sectionProgress,
              [0, 1],
              [100 * (index % 2 === 0 ? 1 : -1), -100 * (index % 2 === 0 ? 1 : -1)]
            )

            return (
              <motion.div
                key={index}
                className="absolute inset-0 flex items-center justify-center"
                style={{ opacity, scale }}
              >
                <div className="container mx-auto px-4">
                  <div className="flex flex-col items-center justify-center gap-8 md:flex-row md:gap-16">
                    <motion.div
                      className="max-w-md text-center md:text-left"
                      style={{ y }}
                    >
                      <div
                        className={cn(
                          "mb-4 inline-block rounded-lg bg-gradient-to-r px-4 py-1 text-sm font-medium",
                          section.color
                        )}
                      >
                        Section {index + 1}
                      </div>
                      <h2 className="mb-4 text-4xl font-bold md:text-5xl">{section.title}</h2>
                      <p className="text-lg text-gray-300">{section.description}</p>
                    </motion.div>
                    <motion.div
                      className="relative h-64 w-full max-w-md overflow-hidden rounded-lg md:h-80"
                      style={{ x: imageX }}
                    >
                      <div
                        className={cn(
                          "absolute inset-0 bg-gradient-to-r opacity-70",
                          section.color
                        )}
                      />
                      <img
                        src={section.image || "/placeholder.svg"}
                        alt={section.title}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Progress indicator */}
        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 space-x-2">
          {sections.map((_, index) => {
            const dotProgress = useTransform(
              scrollYProgress,
              [index / sections.length, (index + 1) / sections.length],
              [0, 1]
            )
            
            const dotOpacity = useTransform(
              dotProgress,
              [0, 0.5, 1],
              [0.5, 1, 0.5]
            )
            
            const dotScale = useTransform(
              dotProgress,
              [0, 0.5, 1],
              [1, 1.5, 1]
            )

            return (
              <motion.div
                key={index}
                className="h-2 w-2 rounded-full bg-white"
                style={{
                  opacity: dotOpacity,
                  scale: dotScale,
                }}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}`}
    />
  )
}
