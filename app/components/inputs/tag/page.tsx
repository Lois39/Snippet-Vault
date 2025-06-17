import { TagInput } from "@/components/examples/inputs/tag-input"
import { ComponentDetail } from "@/components/component-detail"

const code = `"use client"

import { useState, useRef, KeyboardEvent } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from 'lucide-react'
import { Label } from "@/components/ui/label"

export function TagInput() {
  const [tags, setTags] = useState<string[]>([])
  const [inputValue, setInputValue] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && inputValue.trim()) {
      e.preventDefault()
      addTag(inputValue.trim())
    } else if (e.key === "Backspace" && !inputValue && tags.length > 0) {
      removeTag(tags.length - 1)
    }
  }

  const addTag = (tag: string) => {
    if (tag && !tags.includes(tag) && tags.length < 10) {
      setTags([...tags, tag])
      setInputValue("")
    }
  }

  const removeTag = (index: number) => {
    setTags(tags.filter((_, i) => i !== index))
  }

  const focusInput = () => {
    inputRef.current?.focus()
  }

  return (
    <div className="w-full max-w-md">
      <div className="space-y-2">
        <Label htmlFor="tags" onClick={focusInput}>
          Tags <span className="text-sm text-muted-foreground">({tags.length}/10)</span>
        </Label>
        <div
          className="flex flex-wrap gap-2 p-2 min-h-[100px] border border-border rounded-md bg-background focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all cursor-text"
          onClick={focusInput}
        >
          <AnimatePresence>
            {tags.map((tag, index) => (
              <motion.div
                key={\`\${tag}-\${index}\`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.2 } }}
                className="flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary rounded-md"
              >
                <span className="text-sm">{tag}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeTag(index)
                  }}
                  className="group p-1 rounded-full hover:bg-primary/20 transition-colors"
                >
                  <X className="h-3 w-3 text-primary/70 group-hover:text-primary" />
                  <span className="sr-only">Remove {tag}</span>
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
          
          <input
            ref={inputRef}
            id="tags"
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={tags.length === 0 ? "Add tags..." : ""}
            className="flex-1 min-w-[120px] bg-transparent outline-none text-sm"
          />
        </div>
        <p className="text-xs text-muted-foreground">
          Press Enter to add a tag, Backspace to remove the last tag
        </p>
      </div>

      <div className="mt-6 space-y-2">
        <h4 className="text-sm font-medium">Suggestions</h4>
        <div className="flex flex-wrap gap-2">
          {["React", "Next.js", "TypeScript", "Tailwind", "UI/UX"]
            .filter(suggestion => !tags.includes(suggestion))
            .map(suggestion => (
              <button
                key={suggestion}
                type="button"
                onClick={() => addTag(suggestion)}
                className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 transition-colors"
              >
                {suggestion}
              </button>
            ))}
        </div>
      </div>
    </div>
  )
}`

export default function TagInputPage() {
  return (
    <ComponentDetail
      title="Tag Input"
      description="An interactive input component for adding and managing multiple tags."
      component={<TagInput />}
      code={code}
      usage="Use this component for categorization, filtering, or any interface where users need to input multiple discrete items like tags, keywords, or labels."
    />
  )
}
