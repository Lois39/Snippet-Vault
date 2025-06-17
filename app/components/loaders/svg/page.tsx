import { ComponentDetail } from "@/components/component-detail"
import { SVGSpinner } from "@/components/examples/loaders/svg-spinner"

export default function SVGSpinnerPage() {
  return (
    <ComponentDetail
      title="SVG Spinner"
      description="A collection of animated SVG spinner components for loading states."
      component={<SVGSpinner />}
      sourceCode={`'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function SVGSpinner() {
  const [activeSpinner, setActiveSpinner] = useState<number>(0)
  
  const spinners = [
    // Circle spinner
    <svg key="circle" className="animate-spin h-10 w-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>,
    
    // Dots spinner
    <div key="dots" className="flex space-x-2">
      {[0, 1, 2].map((i) => (
        <div 
          key={i}
          className="h-3 w-3 rounded-full bg-primary animate-bounce" 
          style={{ animationDelay: \`\${i * 0.15}s\` }}
        ></div>
      ))}
    </div>,
    
    // Pulse spinner
    <div key="pulse" className="relative h-10 w-10">
      <div className="absolute inset-0 rounded-full bg-primary opacity-75 animate-ping"></div>
      <div className="relative rounded-full h-10 w-10 bg-primary"></div>
    </div>,
    
    // Bars spinner
    <div key="bars" className="flex space-x-1 h-10 items-center">
      {[0, 1, 2, 3, 4].map((i) => (
        <div 
          key={i}
          className="w-2 bg-primary animate-pulse" 
          style={{ 
            height: \`\${Math.max(15, Math.min(40, 15 + Math.sin(i / 2) * 25))}px\`,
            animationDelay: \`\${i * 0.15}s\` 
          }}
        ></div>
      ))}
    </div>,
    
    // Circular segments spinner
    <svg key="segments" className="h-10 w-10" viewBox="0 0 24 24">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle
          key={i}
          cx="12"
          cy="12"
          r="8"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeDasharray="12"
          strokeDashoffset="12"
          strokeLinecap="round"
          className="text-primary animate-spin"
          style={{ 
            transformOrigin: 'center',
            transform: \`rotate(\${i * 60}deg)\`,
            opacity: 1 - (i * 0.15),
            animationDelay: \`\${i * 0.15}s\` 
          }}
        />
      ))}
    </svg>
  ]

  return (
    <div className="flex flex-col items-center space-y-8 p-8 bg-background rounded-xl shadow-lg border border-border">
      <div className="flex justify-center items-center h-32 w-full">
        {spinners[activeSpinner]}
      </div>
      
      <div className="grid grid-cols-3 gap-2 w-full">
        {spinners.map((_, index) => (
          <Button
            key={index}
            variant={activeSpinner === index ? "default" : "outline"}
            onClick={() => setActiveSpinner(index)}
            className="text-sm"
          >
            Spinner {index + 1}
          </Button>
        ))}
      </div>
    </div>
  )
}`}
    />
  )
}
