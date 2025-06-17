import { ComponentDetail } from "@/components/component-detail"
import { MultiColumnFooter } from "@/components/examples/footers/multi-column"

export default function MultiColumnFooterPage() {
  return (
    <ComponentDetail
      title="Multi-Column Footer"
      description="A comprehensive footer with multiple columns for navigation, resources, and a newsletter subscription form."
      component={<MultiColumnFooter />}
      snippet={`"use client"

import { useState } from "react"
import { ArrowRight, Facebook, Github, Instagram, Linkedin, Twitter } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function MultiColumnFooter() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setTimeout(() => {
        setSubscribed(false)
        setEmail("")
      }, 3000)
    }
  }

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Company</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Press
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  News
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Resources</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Community
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Tutorials
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Support
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Cookie Policy
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  GDPR
                </a>
              </li>
              <li>
                <a href="#" className="inline-block hover:text-white hover:underline">
                  Licenses
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white">Subscribe</h3>
            <p className="text-sm">
              Subscribe to our newsletter to get the latest updates and news.
            </p>
            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="flex max-w-sm items-center space-x-2">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-gray-800 text-white placeholder:text-gray-400"
                  required
                />
                <Button type="submit" variant="default" size="sm">
                  {subscribed ? "Subscribed!" : "Subscribe"}
                </Button>
              </div>
              {subscribed && (
                <p className="text-xs text-green-400">
                  Thank you for subscribing to our newsletter!
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
            <div className="flex items-center space-x-4">
              <a
                href="#"
                className="rounded-full bg-gray-800 p-2 text-gray-400 transition-colors hover:bg-gray-700 hover:text-white"
              >
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href="#"
                className="rounded-full bg-gray-800 p-2 text-gray-400 transition-colors hover:bg-gray-700 hover:text-white"
              >
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </a>
              <a
                href="#"
                className="rounded-full bg-gray-800 p-2 text-gray-400 transition-colors hover:bg-gray-700 hover:text-white"
              >
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="#"
                className="rounded-full bg-gray-800 p-2 text-gray-400 transition-colors hover:bg-gray-700 hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </a>
              <a
                href="#"
                className="rounded-full bg-gray-800 p-2 text-gray-400 transition-colors hover:bg-gray-700 hover:text-white"
              >
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
              </a>
            </div>

            <div className="text-center text-sm md:text-right">
              <p>&copy; {new Date().getFullYear()} Your Company. All rights reserved.</p>
              <p className="mt-1">
                <a href="#" className="text-blue-400 hover:underline">
                  Privacy Policy
                </a>{" "}
                &middot;{" "}
                <a href="#" className="text-blue-400 hover:underline">
                  Terms of Service
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}`}
    />
  )
}
