"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Facebook, Twitter, Instagram, Linkedin, Github, ArrowRight, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function NewsletterFooter() {
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setTimeout(() => {
        setEmail("")
        setIsSubmitted(false)
      }, 3000)
    }
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <footer className="bg-gradient-to-r from-teal-500 to-blue-500 text-white">
      <div className="container mx-auto px-4 py-12">
        {/* Newsletter Section */}
        <div className="mx-auto max-w-4xl rounded-xl bg-white/10 p-8 backdrop-blur-sm">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
              <Mail className="h-8 w-8" />
            </div>
            <h2 className="mb-2 text-3xl font-bold">Stay Updated</h2>
            <p className="mb-6 text-white/80">
              Subscribe to our newsletter to receive updates, news, and exclusive offers.
            </p>
            <form onSubmit={handleSubmit} className="mx-auto max-w-md">
              <div className="flex flex-col space-y-3 sm:flex-row sm:space-x-3 sm:space-y-0">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow border-white/20 bg-white/10 text-white placeholder:text-white/60 focus:border-white"
                  required
                />
                <Button type="submit" className="bg-white text-blue-600 hover:bg-white/90" disabled={isSubmitted}>
                  {isSubmitted ? "Subscribed!" : "Subscribe"}
                  {!isSubmitted && <ArrowRight className="ml-2 h-4 w-4" />}
                </Button>
              </div>
              {isSubmitted && (
                <motion.p className="mt-2 text-sm text-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  Thank you for subscribing to our newsletter!
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Footer Links */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <motion.h3 variants={item} className="text-lg font-bold">
              Company
            </motion.h3>
            <motion.ul variants={container} className="space-y-2">
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  About Us
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Careers
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Press
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  News
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Contact
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <motion.h3 variants={item} className="text-lg font-bold">
              Resources
            </motion.h3>
            <motion.ul variants={container} className="space-y-2">
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Blog
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Documentation
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Community
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Tutorials
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Support
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <motion.h3 variants={item} className="text-lg font-bold">
              Legal
            </motion.h3>
            <motion.ul variants={container} className="space-y-2">
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Terms of Service
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Privacy Policy
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Cookie Policy
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  GDPR
                </a>
              </motion.li>
              <motion.li variants={item}>
                <a href="#" className="inline-block hover:underline">
                  Licenses
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <motion.h3 variants={item} className="text-lg font-bold">
              Connect
            </motion.h3>
            <motion.div variants={item} className="flex space-x-4">
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <Github className="h-5 w-5" />
              </a>
            </motion.div>
            <motion.p variants={item} className="text-sm text-white/80">
              Follow us on social media for news, updates, and inspiration.
            </motion.p>
          </motion.div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-white/20 pt-8 text-center text-sm text-white/60">
          <p>&copy; {new Date().getFullYear()} Your Company. All rights reserved.</p>
          <p className="mt-1">
            Designed and built with <span className="text-red-400">♥</span> by the Your Company team.
          </p>
        </div>
      </div>
    </footer>
  )
}
