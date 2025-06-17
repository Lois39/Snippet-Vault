"use client"

import { motion } from "framer-motion"

export function LiquidLoader() {
  return (
    <div className="relative w-32 h-32">
      {/* SVG Filter for Gooey Effect */}
      <svg style={{ position: "absolute", width: 0, height: 0 }}>
        <filter id="gooey-liquid">
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
          <feColorMatrix
            in="blur"
            mode="matrix"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
            result="gooey-liquid"
          />
        </filter>
      </svg>

      <div className="absolute inset-0 flex items-center justify-center" style={{ filter: "url(#gooey-liquid)" }}>
        {/* Container for the liquid */}
        <div className="relative w-24 h-24 rounded-full">
          {/* Base circle */}
          <motion.div
            className="absolute w-24 h-24 rounded-full bg-gradient"
            animate={{
              scale: [0.9, 1.1, 0.9],
            }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />

          {/* Liquid blobs */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-8 h-8 rounded-full bg-gradient"
              initial={{
                x: 0,
                y: 0,
              }}
              animate={{
                x: [0, Math.cos((i / 8) * Math.PI * 2) * 15, 0],
                y: [0, Math.sin((i / 8) * Math.PI * 2) * 15, 0],
                scale: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 3,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          ))}

          {/* Small floating particles */}
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`particle-${i}`}
              className="absolute w-3 h-3 rounded-full bg-white/30"
              initial={{
                x: 0,
                y: 0,
                opacity: 0,
              }}
              animate={{
                x: [0, Math.cos((i / 5) * Math.PI * 2) * 10],
                y: [0, Math.sin((i / 5) * Math.PI * 2) * 10],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeInOut",
                delay: i * 0.3,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
