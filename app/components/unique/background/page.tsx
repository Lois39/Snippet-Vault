import { ComponentDetail } from "@/components/component-detail"
import { AnimatedBackground } from "@/components/examples/unique/animated-background"

const codeSnippet = `"use client"

import { useRef, useEffect } from "react"
import { motion } from "framer-motion"

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  color: string
}

interface AnimatedBackgroundProps {
  particleCount?: number
  particleColors?: string[]
  interactive?: boolean
}

export function AnimatedBackground({
  particleCount = 50,
  particleColors = ["#3498db", "#e74c3c", "#1abc9c", "#f39c12", "#9b59b6"],
  interactive = true,
}: AnimatedBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: 0, y: 0, radius: 100 })
  const animationRef = useRef<number>(0)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const handleResize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      initParticles()
    }

    // Initialize particles
    const initParticles = () => {
      particlesRef.current = []
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 3 + 1,
          speedX: Math.random() * 2 - 1,
          speedY: Math.random() * 2 - 1,
          color: particleColors[Math.floor(Math.random() * particleColors.length)],
        })
      }
    }

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      updateParticles()
      drawParticles()
      animationRef.current = requestAnimationFrame(animate)
    }

    // Update particle positions
    const updateParticles = () => {
      particlesRef.current.forEach((particle) => {
        // Move particles
        particle.x += particle.speedX
        particle.y += particle.speedY

        // Bounce off edges
        if (particle.x > canvas.width || particle.x < 0) {
          particle.speedX = -particle.speedX
        }
        if (particle.y > canvas.height || particle.y < 0) {
          particle.speedY = -particle.speedY
        }

        // Interactive effect - move away from mouse
        if (interactive) {
          const dx = particle.x - mouseRef.current.x
          const dy = particle.y - mouseRef.current.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < mouseRef.current.radius) {
            const angle = Math.atan2(dy, dx)
            const force = (mouseRef.current.radius - distance) / mouseRef.current.radius
            particle.speedX += Math.cos(angle) * force * 0.5
            particle.speedY += Math.sin(angle) * force * 0.5
          }
        }

        // Add some randomness to movement
        if (Math.random() < 0.01) {
          particle.speedX += (Math.random() - 0.5) * 0.2
          particle.speedY += (Math.random() - 0.5) * 0.2
        }

        // Limit speed
        const maxSpeed = 2
        const speed = Math.sqrt(particle.speedX * particle.speedX + particle.speedY * particle.speedY)
        if (speed > maxSpeed) {
          particle.speedX = (particle.speedX / speed) * maxSpeed
          particle.speedY = (particle.speedY / speed) * maxSpeed
        }
      })
    }

    // Draw particles on canvas
    const drawParticles = () => {
      particlesRef.current.forEach((particle) => {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.fill()
      })

      // Draw connections between nearby particles
      ctx.strokeStyle = "rgba(255, 255, 255, 0.1)"
      ctx.lineWidth = 0.5
      for (let i = 0; i < particlesRef.current.length; i++) {
        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const dx = particlesRef.current[i].x - particlesRef.current[j].x
          const dy = particlesRef.current[i].y - particlesRef.current[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            ctx.beginPath()
            ctx.moveTo(particlesRef.current[i].x, particlesRef.current[i].y)
            ctx.lineTo(particlesRef.current[j].x, particlesRef.current[j].y)
            ctx.stroke()
          }
        }
      }
    }

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current.x = e.clientX - rect.left
      mouseRef.current.y = e.clientY - rect.top
    }

    // Touch move handler
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect()
        mouseRef.current.x = e.touches[0].clientX - rect.left
        mouseRef.current.y = e.touches[0].clientY - rect.top
      }
    }

    // Set up event listeners
    window.addEventListener("resize", handleResize)
    if (interactive) {
      canvas.addEventListener("mousemove", handleMouseMove)
      canvas.addEventListener("touchmove", handleTouchMove)
    }

    // Initialize and start animation
    handleResize()
    animate()

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize)
      if (interactive) {
        canvas.removeEventListener("mousemove", handleMouseMove)
        canvas.removeEventListener("touchmove", handleTouchMove)
      }
      cancelAnimationFrame(animationRef.current)
    }
  }, [particleCount, particleColors, interactive])

  return (
    <div className="relative w-full h-[300px] overflow-hidden rounded-lg bg-slate-900">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ width: "100%", height: "100%" }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center z-10 px-4"
        >
          <h3 className="text-2xl font-bold text-white mb-2">Interactive Particles</h3>
          <p className="text-slate-300">Move your cursor to interact with the particles</p>
        </motion.div>
      </div>
    </div>
  )
}`

export default function AnimatedBackgroundPage() {
  return (
    <ComponentDetail
      title="Animated Background"
      description="An interactive particle background that responds to mouse or touch input."
      component={<AnimatedBackground />}
      code={codeSnippet}
      usage="Use this component as a background for hero sections, login pages, or anywhere you want to add visual interest. The particles respond to user interaction, creating an engaging experience."
    />
  )
}
