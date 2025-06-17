import { ComponentDetail } from "@/components/component-detail"
import { TextScramble } from "@/components/examples/unique/text-scramble"

const codeSnippet = `"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"

interface TextScrambleProps {
  phrases?: string[]
  speed?: number
  delay?: number
}

export function TextScramble({
  phrases = [
    "Design with intention",
    "Build with precision",
    "Create with passion",
    "Develop with purpose",
  ],
  speed = 50,
  delay = 2000,
}: TextScrambleProps) {
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState("")
  const [isScrambling, setIsScrambling] = useState(false)
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Characters to use for scrambling effect
  const chars = "!<>-_\\\\/[]{}—=+*^?#________"

  useEffect(() => {
    // Start the scramble effect
    startScramble()

    // Cleanup on unmount
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPhraseIndex])

  const startScramble = () => {
    setIsScrambling(true)
    const targetPhrase = phrases[currentPhraseIndex]
    let iteration = 0
    const maxIterations = targetPhrase.length * 2

    const scramble = () => {
      // Generate scrambled text
      const progress = iteration / maxIterations
      const scrambleChars = Math.floor(targetPhrase.length * (1 - progress))

      let scrambledText = ""
      for (let i = 0; i < targetPhrase.length; i++) {
        if (i < targetPhrase.length - scrambleChars) {
          // Show the actual character
          scrambledText += targetPhrase[i]
        } else {
          // Show a random character
          scrambledText += chars[Math.floor(Math.random() * chars.length)]
        }
      }

      setDisplayedText(scrambledText)
      iteration++

      if (iteration < maxIterations) {
        // Continue scrambling
        timeoutRef.current = setTimeout(scramble, speed)
      } else {
        // Scrambling complete, show the full phrase
        setDisplayedText(targetPhrase)
        setIsScrambling(false)

        // Schedule the next phrase change
        timeoutRef.current = setTimeout(() => {
          setCurrentPhraseIndex((prevIndex) => (prevIndex + 1) % phrases.length)
        }, delay)
      }
    }

    // Start the scrambling process
    scramble()
  }

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white font-mono h-20 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <span className="inline-block min-h-[1.2em]">{displayedText}</span>
        <span
          className={\`ml-1 inline-block w-1 h-8 bg-primary \${
            isScrambling ? "animate-pulse" : "animate-blink"
          }\`}
        ></span>
      </motion.h2>
      <motion.p
        className="mt-4 text-slate-600 dark:text-slate-400 max-w-md"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        A text scramble effect that transitions between different phrases with a typewriter-like
        animation.
      </motion.p>
    </div>
  )
}`

export default function TextScramblePage() {
  return (
    <ComponentDetail
      title="Text Scramble Effect"
      description="An engaging text effect that scrambles characters when transitioning between phrases."
      component={<TextScramble />}
      code={codeSnippet}
      usage="Use this effect for headlines, introductions, or anywhere you want to draw attention with an engaging text transition."
    />
  )
}
