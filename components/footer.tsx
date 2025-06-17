"use client"

import type React from "react"

import Link from "next/link"
import { Github, Twitter, Linkedin, Mail, Heart, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-gradient rounded-full p-1.5">
                <Sparkles className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">React Snippet Vault</span>
            </Link>
            <p className="text-muted-foreground mb-4 max-w-md">
              A collection of beautiful, interactive React components with custom animations and styles. Copy, paste,
              and use in your projects.
            </p>
            <div className="flex gap-3">
              <FooterIconLink href="https://github.com" icon={<Github className="h-5 w-5" />} label="GitHub" />
              <FooterIconLink href="https://twitter.com" icon={<Twitter className="h-5 w-5" />} label="Twitter" />
              <FooterIconLink href="https://linkedin.com" icon={<Linkedin className="h-5 w-5" />} label="LinkedIn" />
              <FooterIconLink href="mailto:hello@example.com" icon={<Mail className="h-5 w-5" />} label="Email" />
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Components</h3>
            <ul className="space-y-2">
              <FooterLink href="/components/cards">Cards</FooterLink>
              <FooterLink href="/components/buttons">Buttons</FooterLink>
              <FooterLink href="/components/alerts">Alerts</FooterLink>
              <FooterLink href="/components/toasts">Toasts</FooterLink>
              <FooterLink href="/components/modals">Modals</FooterLink>
            </ul>
          </div>

          {/* More links */}
          <div>
            <h3 className="font-semibold mb-4 text-lg">Resources</h3>
            <ul className="space-y-2">
              <FooterLink href="/components/loaders">Loaders</FooterLink>
              <FooterLink href="/components/inputs">Inputs</FooterLink>
              <FooterLink href="/components/accordions">Accordions</FooterLink>
              <FooterLink href="/components/experimental">Experimental</FooterLink>
              <FooterLink href="#">Documentation</FooterLink>
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-border mt-12 pt-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground mb-4 md:mb-0">
            © {new Date().getFullYear()} React Snippet Vault. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-sm">
            Made with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> by React Snippet Vault Team
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-muted-foreground hover:text-foreground transition-colors">
        {children}
      </Link>
    </li>
  )
}

function FooterIconLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Button asChild variant="ghost" size="icon" className="rounded-full">
      <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
        {icon}
      </a>
    </Button>
  )
}
