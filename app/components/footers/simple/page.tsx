import { ComponentDetail } from "@/components/component-detail"
import { SimpleFooter } from "@/components/examples/footers/simple"

export default function SimpleFooterPage() {
  return (
    <ComponentDetail
      title="Simple Footer"
      description="A clean and minimal footer with essential links and social media icons."
      component={<SimpleFooter />}
      snippet={`"use client"

import { Facebook, Instagram, Twitter } from 'lucide-react'
import { Button } from "@/components/ui/button"

export function SimpleFooter() {
  return (
    <footer className="bg-white shadow-md dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex flex-col items-center gap-2 md:flex-row md:gap-6">
            <div className="font-bold text-gray-900 dark:text-white">
              <span className="text-primary">React</span> Snippet Vault
            </div>
            <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
              <a href="#" className="hover:text-gray-900 hover:underline dark:hover:text-white">
                About
              </a>
              <a href="#" className="hover:text-gray-900 hover:underline dark:hover:text-white">
                Features
              </a>
              <a href="#" className="hover:text-gray-900 hover:underline dark:hover:text-white">
                Pricing
              </a>
              <a href="#" className="hover:text-gray-900 hover:underline dark:hover:text-white">
                Contact
              </a>
              <a href="#" className="hover:text-gray-900 hover:underline dark:hover:text-white">
                Terms
              </a>
              <a href="#" className="hover:text-gray-900 hover:underline dark:hover:text-white">
                Privacy
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Facebook className="h-5 w-5" />
              <span className="sr-only">Facebook</span>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <Instagram className="h-5 w-5" />
              <span className="sr-only">Instagram</span>
            </Button>
          </div>
        </div>
        <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
          &copy; {new Date().getFullYear()} React Snippet Vault. All rights reserved.
        </div>
      </div>
    </footer>
  )
}`}
    />
  )
}
