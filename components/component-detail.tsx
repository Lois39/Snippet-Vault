"use client"

import type React from "react"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check, Copy, Code, Play, Maximize2, Minimize2 } from "lucide-react"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism"
import { useToast } from "@/hooks/use-toast"
import { cn } from "@/lib/utils"

interface ComponentDetailProps {
  title: string
  description: string
  component: React.ReactNode
  code: string
  usage?: string
}

export function ComponentDetail({ title, description, component, code, usage }: ComponentDetailProps) {
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    toast({
      title: "Copied to clipboard! 🎉",
      description: "The code has been copied to your clipboard.",
    })
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-8">
      <div className="text-center max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">{title}</h1>
        <p className="text-muted-foreground text-lg">{description}</p>
      </div>

      <Card
        className={cn(
          "overflow-hidden border-2 border-primary/20 transition-all duration-300",
          expanded ? "fixed inset-4 z-50 overflow-auto" : "relative",
        )}
      >
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setExpanded(!expanded)}
            className="bg-background/80 backdrop-blur-sm"
          >
            {expanded ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </Button>
        </div>

        <Tabs defaultValue="preview" className="w-full">
          <TabsList className="w-full grid grid-cols-2 p-0 h-12 rounded-none bg-muted/50">
            <TabsTrigger value="preview" className="rounded-none data-[state=active]:bg-background">
              <Play className="h-4 w-4 mr-2" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="code" className="rounded-none data-[state=active]:bg-background">
              <Code className="h-4 w-4 mr-2" />
              Code
            </TabsTrigger>
          </TabsList>

          <TabsContent value="preview" className="m-0">
            <div className="flex justify-center items-center min-h-[300px] p-8 bg-background/50">{component}</div>
          </TabsContent>

          <TabsContent value="code" className="m-0">
            <div className="relative">
              <div className="absolute top-4 right-4 z-10">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={copyToClipboard}
                  className="bg-background/80 backdrop-blur-sm"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 mr-2 text-green-500" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 mr-2" />
                      Copy Code
                    </>
                  )}
                </Button>
              </div>
              <SyntaxHighlighter
                language="tsx"
                style={vscDarkPlus}
                customStyle={{
                  margin: 0,
                  borderRadius: 0,
                  fontSize: "0.9rem",
                  padding: "1.5rem",
                  backgroundColor: "hsl(240, 10%, 3.9%)",
                }}
                showLineNumbers
              >
                {code}
              </SyntaxHighlighter>
            </div>
            {usage && (
              <div className="p-4 border-t bg-muted/30">
                <h3 className="text-sm font-medium mb-2">Usage Tips</h3>
                <p className="text-sm text-muted-foreground">{usage}</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}
