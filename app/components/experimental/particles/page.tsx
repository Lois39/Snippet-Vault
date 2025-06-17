import { ParticleEffects } from "@/components/examples/experimental/particle-effects"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useRef, useEffect, useState } from "react"
import { motion } from "framer-motion"

interface Particle {
  x: number
  y: number
  size: number
  color: string
  vx: number
  vy: number
  life: number
  maxLife: number
}

export function ParticleEffects() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const particlesRef = useRef<Particle[]>([])
  const animationRef = useRef<number>(0)

  // Initialize particles
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.clientWidth
      canvas.height = canvas.clientHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    // Create initial particles
    particlesRef.current = Array.from({ length: 50 }, () => createParticle(canvas.width / 2, canvas.height / 2))

    // Animation loop
    const animate = () => {
      if (!canvas || !ctx) return

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Update and draw particles
      particlesRef.current.forEach((particle, index) => {
        // Update position
        particle.x += particle.vx
        particle.y += particle.vy

        // Apply gravity towards mouse when hovered
        if (isHovered) {
          const dx = mousePosition.x - particle.x
          const dy = mousePosition.y - particle.y
          const distance = Math.sqrt(dx * dx + dy * dy)
          
          if (distance > 5) {
            particle.vx += dx * 0.01
            particle.vy += dy * 0.01
          }
          
          // Limit velocity
          const maxVelocity = 3
          const velocity = Math.sqrt(particle.vx * particle.vx + particle.vy * particle.vy)
          if (velocity > maxVelocity) {
            particle.vx = (particle.vx / velocity) * maxVelocity
            particle.vy = (particle.vy / velocity) * maxVelocity
          }
        }

        // Add some random movement
        particle.vx += (Math.random() - 0.5) * 0.1
        particle.vy += (Math.random() - 0.5) * 0.1

        // Apply friction
        particle.vx *= 0.98
        particle.vy *= 0.98

        // Decrease life
        particle.life--

        // Check if particle is dead
        if (particle.life <= 0) {
          // Reset particle
          particlesRef.current[index] = createParticle(
            Math.random() * canvas.width,
            Math.random() * canvas.height
          )
        }

        // Calculate opacity based on life
        const opacity = particle.life / particle.maxLife

        // Draw particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color.replace(")", \`, \${opacity})\`)
        ctx.fill()
      })

      animationRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationRef.current)
    }
  }, [])

  // Handle mouse movement
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return

    const rect = canvasRef.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })

    // Add new particles at mouse position
    if (isHovered) {
      for (let i = 0; i < 2; i++) {
        particlesRef.current.push(
          createParticle(
            e.clientX - rect.left,
            e.clientY - rect.top,
            true
          )
        )

        // Limit total particles
        if (particlesRef.current.length > 200) {
          particlesRef.current.shift()
        }
      }
    }
  }

  // Create a new particle
  const createParticle = (x: number, y: number, isMouseParticle = false): Particle => {
    const colors = [
      "rgba(var(--primary), 1)",
      "rgba(var(--secondary), 1)",
      "rgba(var(--accent), 1)",
    ]

    return {
      x,
      y,
      size: isMouseParticle ? Math.random() * 4 + 2 : Math.random() * 3 + 1,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * (isMouseParticle ? 4 : 1),
      vy: (Math.random() - 0.5) * (isMouseParticle ? 4 : 1),
      life: isMouseParticle ? Math.random() * 40 + 20 : Math.random() * 100 + 50,
      maxLife: isMouseParticle ? Math.random() * 40 + 20 : Math.random() * 100 + 50,
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <motion.canvas
        ref={canvasRef}
        className="w-full h-64 rounded-lg bg-black/10 dark:bg-white/5 backdrop-blur-sm"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseMove={handleMouseMove}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      <p className="text-center text-muted-foreground">
        Move your mouse over the canvas to interact with the particles
      </p>
    </div>
  )
}`

export default function ParticleEffectsPage() {
  return (
    <ComponentDetail
      title="Particle Effects"
      description="Interactive particle systems with mouse interaction, creating engaging visual effects."
      component={<ParticleEffects />}
      code={code}
      usage="Use this component to create interactive backgrounds, hero sections, or as part of creative UI elements. The particle system responds to user mouse movements, creating an engaging and playful experience that can enhance the visual appeal of your application."
    />
  )
}
