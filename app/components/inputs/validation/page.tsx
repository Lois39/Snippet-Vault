import { AnimatedValidation } from "@/components/examples/inputs/animated-validation"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check, X, AlertCircle } from 'lucide-react'
import { Label } from "@/components/ui/label"

type ValidationState = "idle" | "valid" | "invalid" | "validating"

export function AnimatedValidation() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [emailState, setEmailState] = useState<ValidationState>("idle")
  const [passwordState, setPasswordState] = useState<ValidationState>("idle")

  const validateEmail = (value: string) => {
    setEmailState("validating")
    
    // Simulate API validation delay
    setTimeout(() => {
      const isValid = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(value)
      setEmailState(isValid ? "valid" : "invalid")
    }, 600)
  }

  const validatePassword = (value: string) => {
    setPasswordState("validating")
    
    // Simulate API validation delay
    setTimeout(() => {
      const isValid = value.length >= 8
      setPasswordState(isValid ? "valid" : "invalid")
    }, 600)
  }

  const getValidationColor = (state: ValidationState) => {
    switch (state) {
      case "valid":
        return "border-green-500"
      case "invalid":
        return "border-red-500"
      case "validating":
        return "border-blue-500"
      default:
        return "border-border"
    }
  }

  const getValidationIcon = (state: ValidationState) => {
    switch (state) {
      case "valid":
        return <Check className="h-4 w-4 text-green-500" />
      case "invalid":
        return <X className="h-4 w-4 text-red-500" />
      case "validating":
        return (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          >
            <AlertCircle className="h-4 w-4 text-blue-500" />
          </motion.div>
        )
      default:
        return null
    }
  }

  const getValidationMessage = (state: ValidationState, field: "email" | "password") => {
    if (state === "invalid") {
      return field === "email" 
        ? "Please enter a valid email address" 
        : "Password must be at least 8 characters"
    }
    return null
  }

  return (
    <div className="w-full max-w-md p-6 space-y-6 bg-background rounded-xl border border-border">
      <h3 className="text-xl font-semibold text-center">Sign Up</h3>
      
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <div className="relative">
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (e.target.value === "") {
                  setEmailState("idle")
                }
              }}
              onBlur={() => {
                if (email) validateEmail(email)
              }}
              className={\`w-full h-10 px-3 py-2 rounded-md border-2 transition-colors duration-300 focus:outline-none \${getValidationColor(
                emailState
              )}\`}
              placeholder="you@example.com"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              {getValidationIcon(emailState)}
            </div>
          </div>
          <AnimatePresence>
            {getValidationMessage(emailState, "email") && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="text-sm text-red-500 mt-1"
              >
                {getValidationMessage(emailState, "email")}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value)
                if (e.target.value === "") {
                  setPasswordState("idle")
                }
              }}
              onBlur={() => {
                if (password) validatePassword(password)
              }}
              className={\`w-full h-10 px-3 py-2 rounded-md border-2 transition-colors duration-300 focus:outline-none \${getValidationColor(
                passwordState
              )}\`}
              placeholder="••••••••"
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              {getValidationIcon(passwordState)}
            </div>
          </div>
          <AnimatePresence>
            {getValidationMessage(passwordState, "password") && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="text-sm text-red-500 mt-1"
              >
                {getValidationMessage(passwordState, "password")}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <button
          className="w-full py-2 px-4 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
        >
          Sign Up
        </button>
      </div>
    </div>
  )
}`

export default function AnimatedValidationPage() {
  return (
    <ComponentDetail
      title="Animated Validation Input"
      description="Form inputs with real-time validation feedback and smooth animations."
      component={<AnimatedValidation />}
      code={code}
      usage="Use this component to provide immediate visual feedback during form validation, enhancing the user experience with clear indicators of input validity."
    />
  )
}
