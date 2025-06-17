"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"

export function TextScramble() {
  const [text, setText] = useState("Text Scramble Effect")
  const [isScrambling, setIsScrambling] = useState(false)
  const phrases = [
    "Text Scramble Effect",
    "Interactive Animation",
    "Dynamic Typography",
    "Creative UI Element",
    "Engaging Experience",
  ]
  const phrasesRef = useRef(phrases)
  const indexRef = useRef(0)
  const frameRequestRef = useRef<number | null>(null)
  const frameRef = useRef(0)
  const resolveRef = useRef<(() => void) | null>(null)
  const charsRef = useRef("!<>-_\\/[]{}—=+*^?#________")

  const scramble = (newText: string) => {
    return new Promise<void>((resolve) => {
      const oldText = text
      const newTextLength = Math.max(oldText.length, newText.length)
      const scrambleText = oldText
      let doneCount = 0
      const maxFrames = 30

      setIsScrambling(true)
      resolveRef.current = resolve

      const update = () => {
        frameRef.current++

        if (frameRef.current === maxFrames) {
          setIsScrambling(false)
          setText(newText)
          resolveRef.current?.()
          return
        }

        let output = ""
        let complete = 0

        for (let i = 0; i < newTextLength; i++) {
          // If it's already correct, skip
          if (i < doneCount) {
            output += newText[i]
            complete++
            continue
          }

          // If we need to add a character
          if (i >= oldText.length) {
            // Add a random character first, then the correct one later
            if (frameRef.current > maxFrames * 0.5) {
              output += newText[i]
              complete++
            } else {
              output += charsRef.current[Math.floor(Math.random() * charsRef.current.length)]
            }
            continue
          }

          // If we need to change a character
          if (i >= newText.length) {
            // Just remove it
            continue
          }

          // If the character is already correct
          if (oldText[i] === newText[i]) {
            output += newText[i]
            complete++
            continue
          }

          // Otherwise, scramble it
          const progress = frameRef.current / maxFrames
          const randomChar = charsRef.current[Math.floor(Math.random() * charsRef.current.length)]

          // As we get further in the animation, increase the chance of showing the correct character
          if (Math.random() < progress * 1.5) {
            output += newText[i]
            complete++
          } else {
            output += randomChar
          }
        }

        // Update the done count for the next frame
        doneCount = complete
        setText(output)

        // Request the next frame
        frameRequestRef.current = requestAnimationFrame(update)
      }

      // Reset frame counter
      frameRef.current = 0

      // Start the animation
      frameRequestRef.current = requestAnimationFrame(update)
    })
  }

  const nextPhrase = async () => {
    if (isScrambling) return

    const nextIndex = (indexRef.current + 1) % phrasesRef.current.length
    indexRef.current = nextIndex
    await scramble(phrasesRef.current[nextIndex])
  }

  useEffect(() => {
    return () => {
      if (frameRequestRef.current) {
        cancelAnimationFrame(frameRequestRef.current)
      }
    }
  }, [])

  return (
    <div className="flex min-h-[400px] w-full flex-col items-center justify-center space-y-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-700 p-8 text-white">
      <div className="text-center">
        <h2 className="mb-2 text-2xl font-bold">Text Scramble Effect</h2>
        <p className="text-white/80">Click the button to see the text scramble into a new phrase</p>
      </div>

      <div className="flex h-32 items-center justify-center">
        <motion.h1 className="text-center text-4xl font-bold md:text-5xl" layout>
          {text}
        </motion.h1>
      </div>

      <Button onClick={nextPhrase} disabled={isScrambling} className="bg-white text-purple-700 hover:bg-white/90">
        Scramble Text
      </Button>

      <div className="text-center text-sm text-white/70">
        <p>This effect creates a scrambled transition between different text phrases.</p>
        <p>Perfect for creating engaging text animations on your website.</p>
      </div>
    </div>
  )
}
