import { ThemeSwitcher } from "@/components/examples/experimental/theme-switcher"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const [isAnimating, setIsAnimating] = useState(false)

  const toggleTheme = () => {
    setIsAnimating(true)
    setTimeout(() => {
      setTheme(theme === "light" ? "dark" : "light")
    }, 300)
    setTimeout(() => {
      setIsAnimating(false)
    }, 600)
  }

  const moonVariants = {
    initial: { scale: 0, rotate: -90 },
    animate: { scale: 1, rotate: 0, transition: { duration: 0.4 } },
  }

  const sunVariants = {
    initial: { scale: 0, rotate: 90 },
    animate: { scale: 1, rotate: 0, transition: { duration: 0.4 } },
  }

  const isLight = theme === "light"

  return (
    <div className="flex flex-col items-center gap-6">
      <Button
        onClick={toggleTheme}
        className="relative h-16 w-16 rounded-full bg-gradient p-0 shadow-lg"
        disabled={isAnimating}
      >
        <div className="absolute inset-0 overflow-hidden rounded-full">
          {/* Sun */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial="initial"
            animate={isLight ? "animate" : "initial"}
            variants={sunVariants}
          >
            <div className="h-8 w-8 rounded-full bg-yellow-300 shadow-inner">
              {/* Sun rays */}
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute h-1.5 w-6 bg-yellow-300 left-1/2 top-1/2 -ml-3 -mt-0.5"
                  style={{
                    transform: \`rotate(\${i * 45}deg) translateX(6px)\`,
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Moon */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial="initial"
            animate={!isLight ? "animate" : "initial"}
            variants={moonVariants}
          >
            <div className="relative h-8 w-8 rounded-full bg-slate-200">
              {/* Moon craters */}
              <div className="absolute top-2 left-1 h-2 w-2 rounded-full bg-slate-300" />
              <div className="absolute bottom-2 right-2 h-1.5 w-1.5 rounded-full bg-slate-300" />
              <div className="absolute top-4 right-1 h-1 w-1 rounded-full bg-slate-300" />
            </div>
          </motion.div>
        </div>
      </Button>

      <div className="text-center">
        <p className="text-lg font-medium">Current theme: {theme}</p>
        <p className="text-sm text-muted-foreground">Click the icon to toggle theme</p>
      </div>
    </div>
  )
}`

export default function ThemeSwitcherPage() {
  return (
    <ComponentDetail
      title="Animated Theme Switcher"
      description="A beautiful theme switcher with sun/moon morphing animation for toggling between light and dark modes."
      component={<ThemeSwitcher />}
      code={code}
      usage="Use this component to provide users with an engaging way to switch between light and dark themes in your application. The animated transition adds a delightful touch to the user experience."
    />
  )
}
