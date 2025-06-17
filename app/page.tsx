"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"
import { Footer } from "@/components/footer"
import {
  Sparkles,
  Layers,
  AlertTriangle,
  Loader,
  Search,
  ChevronDown,
  CreditCard,
  MessageSquare,
  Layout,
  Github,
} from "lucide-react"

const categories = [
  { name: "Cards", icon: CreditCard, path: "/components/cards", color: "from-pink-500 to-rose-500" },
  { name: "Buttons", icon: Layers, path: "/components/buttons", color: "from-purple-500 to-indigo-500" },
  { name: "Alerts", icon: AlertTriangle, path: "/components/alerts", color: "from-amber-500 to-orange-500" },
  { name: "Toasts", icon: MessageSquare, path: "/components/toasts", color: "from-green-500 to-emerald-500" },
  { name: "Modals", icon: Layout, path: "/components/modals", color: "from-blue-500 to-cyan-500" },
  { name: "Loaders", icon: Loader, path: "/components/loaders", color: "from-violet-500 to-purple-500" },
  { name: "Inputs", icon: Search, path: "/components/inputs", color: "from-red-500 to-pink-500" },
  { name: "Accordions", icon: ChevronDown, path: "/components/accordions", color: "from-teal-500 to-green-500" },
  { name: "Experimental", icon: Sparkles, path: "/components/experimental", color: "from-fuchsia-500 to-purple-500" },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" } },
}

export default function Home() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  if (!isLoaded) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <motion.header
        className="relative z-10 px-4 py-6 flex justify-between items-center"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <Link href="/" className="flex items-center gap-2">
          <motion.div className="bg-gradient rounded-full p-2" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Sparkles className="h-6 w-6 text-white" />
          </motion.div>
          <h1 className="text-2xl font-bold">Snippet Vault</h1>
        </Link>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Button variant="outline" size="icon" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
          </Button>
        </div>
      </motion.header>

      {/* Hero Section */}
      <motion.section
        className="relative px-4 py-20 md:py-32 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="absolute inset-0 overflow-hidden -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.15),transparent_40%)]"></div>
          <div className="absolute bottom-0 left-0 right-0 bg-[radial-gradient(circle_at_bottom_left,hsl(var(--secondary)/0.15),transparent_40%)]"></div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1
            className="text-5xl md:text-7xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <span className="text-gradient">React Snippet Vault</span>
          </motion.h1>
          <motion.p
            className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Explore, copy, and use beautiful React UI components with unique animations and styles
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Button asChild size="lg" className="bg-gradient hover:saturate-200">
              <Link href="/components/cards">
                Explore Components <Sparkles className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Categories Grid */}
      <motion.section className="px-4 py-16" variants={container} initial="hidden" animate="show">
        <motion.h2 className="text-3xl font-bold text-center mb-12" variants={item}>
          Component Categories
        </motion.h2>
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {categories.map((category, index) => (
            <motion.div key={category.path} variants={item}>
              <Link href={category.path}>
                <motion.div
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  whileHover={{ y: -5 }}
                  className="h-full"
                >
                  <Card className="h-full overflow-hidden border-2 transition-all duration-300 hover:shadow-xl">
                    <CardContent className="p-0">
                      <div className={cn("h-2 w-full bg-gradient-to-r", category.color)} />
                      <div className="p-6 flex flex-col items-center text-center">
                        <div
                          className={cn(
                            "rounded-full p-3 mb-4 transition-all duration-300",
                            `bg-gradient-to-br ${category.color} bg-opacity-10`,
                            hoveredIndex === index ? "scale-110" : "",
                          )}
                        >
                          <category.icon className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                        <p className="text-muted-foreground">
                          Explore unique {category.name.toLowerCase()} with custom animations
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Features Section */}
      <motion.section
        className="px-4 py-16 bg-muted/30"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <div className="max-w-6xl mx-auto">
          <motion.h2 className="text-3xl font-bold text-center mb-12" variants={item}>
            Why Use Snippet Vault?
          </motion.h2>
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div variants={item}>
              <FeatureCard
                title="Copy & Paste Ready"
                description="All components come with full source code that you can copy with one click and use in your projects."
                icon={<Sparkles className="h-10 w-10 text-primary" />}
              />
            </motion.div>
            <motion.div variants={item}>
              <FeatureCard
                title="Unique Animations"
                description="Each component features custom animations and interactions that make your UI stand out."
                icon={<Layers className="h-10 w-10 text-secondary" />}
              />
            </motion.div>
            <motion.div variants={item}>
              <FeatureCard
                title="Modern Design"
                description="Built with the latest design trends and techniques to give your projects a professional look."
                icon={<Layout className="h-10 w-10 text-accent" />}
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <Footer />
    </div>
  )
}

function FeatureCard({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <Card className="border-2 hover:border-primary/50 transition-all duration-300 h-full">
      <CardContent className="pt-6">
        <div className="flex flex-col items-center text-center">
          <motion.div
            className="mb-4"
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            {icon}
          </motion.div>
          <h3 className="text-xl font-bold mb-2">{title}</h3>
          <p className="text-muted-foreground">{description}</p>
        </div>
      </CardContent>
    </Card>
  )
}
