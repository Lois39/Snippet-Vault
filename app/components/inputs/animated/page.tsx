import { AnimatedInput } from "@/components/examples/inputs/animated-input"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import type React from "react"

import { useState } from "react"

export function AnimatedInput() {
  const [focusedInput, setFocusedInput] = useState<string | null>(null)
  const [values, setValues] = useState({
    name: '',
    email: '',
    message: ''
  })
  
  const handleFocus = (id: string) => {
    setFocusedInput(id)
  }
  
  const handleBlur = () => {
    setFocusedInput(null)
  }
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues({
      ...values,
      [e.target.name]: e.target.value
    })
  }
  
  const isActive = (id: string) => {
    return focusedInput === id || values[id as keyof typeof values]
  }
  
  return (
    <div className="w-full max-w-md p-8 bg-background rounded-xl shadow-lg border border-border">
      <h3 className="text-xl font-semibold mb-6 text-center">Contact Form</h3>
      
      <form className="space-y-6">
        <div className="relative">
          <input
            id="name"
            name="name"
            type="text"
            className={\`
              peer w-full p-4 pt-6 outline-none bg-transparent border-2 rounded-lg transition-all duration-300
              \${isActive('name') 
                ? 'border-primary' 
                : 'border-border'
              }
            \`}
            onFocus={() => handleFocus('name')}
            onBlur={handleBlur}
            onChange={handleChange}
            value={values.name}
          />
          <label 
            htmlFor="name"
            className={\`
              absolute left-4 transition-all duration-300
              \${isActive('name') 
                ? 'top-2 text-xs text-primary' 
                : 'top-1/2 -translate-y-1/2 text-muted-foreground'
              }
            \`}
          >
            Your Name
          </label>
        </div>
        
        <div className="relative">
          <input
            id="email"
            name="email"
            type="email"
            className={\`
              peer w-full p-4 pt-6 outline-none bg-transparent border-2 rounded-lg transition-all duration-300
              \${isActive('email') 
                ? 'border-primary' 
                : 'border-border'
              }
            \`}
            onFocus={() => handleFocus('email')}
            onBlur={handleBlur}
            onChange={handleChange}
            value={values.email}
          />
          <label 
            htmlFor="email"
            className={\`
              absolute left-4 transition-all duration-300
              \${isActive('email') 
                ? 'top-2 text-xs text-primary' 
                : 'top-1/2 -translate-y-1/2 text-muted-foreground'
              }
            \`}
          >
            Email Address
          </label>
        </div>
        
        <div className="relative">
          <textarea
            id="message"
            name="message"
            rows={4}
            className={\`
              peer w-full p-4 pt-6 outline-none bg-transparent border-2 rounded-lg transition-all duration-300 resize-none
              \${isActive('message') 
                ? 'border-primary' 
                : 'border-border'
              }
            \`}
            onFocus={() => handleFocus('message')}
            onBlur={handleBlur}
            onChange={handleChange}
            value={values.message}
          />
          <label 
            htmlFor="message"
            className={\`
              absolute left-4 transition-all duration-300
              \${isActive('message') 
                ? 'top-2 text-xs text-primary' 
                : 'top-4 text-muted-foreground'
              }
            \`}
          >
            Your Message
          </label>
        </div>
        
        <button 
          type="button" 
          className="w-full py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
        >
          Send Message
        </button>
      </form>
    </div>
  )
}`

export default function AnimatedInputPage() {
  return (
    <ComponentDetail
      title="Animated Input"
      description="Form inputs with floating labels and animated borders for a modern, interactive experience."
      component={<AnimatedInput />}
      code={code}
      usage="Use these animated input components to create engaging forms with visual feedback that enhances the user experience and makes form completion more intuitive."
    />
  )
}
