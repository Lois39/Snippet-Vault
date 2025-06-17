"use client"

import { useRef, useEffect } from "react"
import { motion } from "framer-motion"

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const animationFrameRef = useRef<number | null>(null)

  class Particle {
    x: number
    y: number
    size: number
    speedX: number
    speedY: number
    color: string
    originalX: number
    originalY: number
    density: number

    constructor(x: number, y: number, size: number, color: string, canvas: HTMLCanvasElement) {
      this.x = x
      this.y = y
      this.originalX = x
      this.originalY = y
      this.size = size
      this.speedX = 0
      this.speedY = 0
      this.color = color
      this.density = Math.random() * 30 + 1
    }

    draw(ctx: CanvasRenderingContext2D) {
      ctx.beginPath()
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
      ctx.fillStyle = this.color
      ctx.fill()
    }

    update(mouse: { x: number; y: number }, canvas: HTMLCanvasElement) {
      // Calculate distance between particle and mouse
      const dx = mouse.x - this.x
      const dy = mouse.y - this.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      // Define the area of effect
      const mouseRadius = 100

      if (distance < mouseRadius) {
        // Calculate the force of repulsion
        const forceDirectionX = dx / distance
        const forceDirectionY = dy / distance
        const force = (mouseRadius - distance) / mouseRadius
        const directionX = forceDirectionX * force * this.density
        const directionY = forceDirectionY * force * this.density

        // Apply the force to the particle's speed
        this.speedX -= directionX
        this.speedY -= directionY
      }

      // Apply friction to slow down the particle
      this.speedX *= 0.95
      this.speedY *= 0.95

      // Apply gravity to return to original position
      const dx2 = this.originalX - this.x
      const dy2 = this.originalY - this.y
      this.speedX += dx2 * 0.01
      this.speedY += dy2 * 0.01

      // Update position
      this.x += this.speedX
      this.y += this.speedY

      // Ensure the particle stays within the canvas
      if (this.x < 0 || this.x > canvas.width) {
        this.speedX *= -0.5
        this.x = Math.max(0, Math.min(this.x, canvas.width))
      }

      if (this.y < 0 || this.y > canvas.height) {
        this.speedY *= -0.5
        this.y = Math.max(0, Math.min(this.y, canvas.height))
      }
    }
  }

  const initCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const handleResize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      createParticles()
    }

    handleResize()
    window.addEventListener("resize", handleResize)

    // Track mouse position
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect()
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      }
    }

    canvas.addEventListener("mousemove", handleMouseMove)

    // Handle touch events for mobile
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect()
        mouseRef.current = {
          x: e.touches[0].clientX - rect.left,
          y: e.touches[0].clientY - rect.top,
        }
        e.preventDefault()
      }
    }

    canvas.addEventListener("touchmove", handleTouchMove, { passive: false })

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach((particle) => {
        particle.update(mouseRef.current, canvas)
        particle.draw(ctx)
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize)
      canvas.removeEventListener("mousemove", handleMouseMove)
      canvas.removeEventListener("touchmove", handleTouchMove)
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }

  const createParticles = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    particlesRef.current = []

    // Create a grid of particles
    const particleSize = 3
    const gap = 30
    const colors = ["#8b5cf6", "#6366f1", "#3b82f6", "#0ea5e9", "#06b6d4"]

    for (let y = gap; y < canvas.height; y += gap) {
      for (let x = gap; x < canvas.width; x += gap) {
        const color = colors[Math.floor(Math.random() * colors.length)]
        particlesRef.current.push(new Particle(x, y, particleSize, color, canvas))
      }
    }
  }

  useEffect(() => {
    const cleanup = initCanvas()
    return cleanup
  }, [])

  return (
    <div className="relative min-h-[500px] w-full overflow-hidden rounded-lg">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full bg-gradient-to-br from-indigo-900 to-purple-900"
      />

      <div className="relative z-10 flex min-h-[500px] flex-col items-center justify-center p-8 text-center text-white">
        <motion.h2
          className="mb-4 text-3xl font-bold md:text-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Interactive Particle Background
        </motion.h2>
        <motion.p
          className="max-w-md text-lg text-white/80"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Move your cursor or finger across the screen to interact with the particles.
        </motion.p>
      </div>
    </div>
  )
}
